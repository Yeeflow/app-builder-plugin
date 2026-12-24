import "./chunk-3DYTH6TW-part21.js";
import { getRequiredApplicationScopeFromToolContext, NativeApplicationScopeValidationError, NativeChildRuntimeError, NativeFormJsonPointer, evaluateEmbeddedSchema, NativeJsonDomNode, nativeFormFindById, nativeFormDomView, nativeFormDomNode, NativeJsonDomValue, nativeJsonDomTypes, nativeControlStyleParentFrameKind, nativeControlStyleParentContextJsonType, nativeChildAgentRequest, NativeChildAgentStartMode, NativeJsonElement, exact, object, text, requireValue, formPointerSet, nativeListObject, singleNativeDataListField, isProtectedNativeDataListField, trimBuilderWhitespace, hasNativeConfiguredListFieldMetadata, isBuilderWhitespace, validateNativeNewLookupSource, requiredNativeConfiguredListFieldString, ensureNativeConfiguredListFieldTypeChange, requiredNativeConfiguredListFieldValue, rejectDirectFieldLookupFilter, NativeJsonDomObject, validateFieldLookupRebind, ensureNativeDataListFieldCreatePlaceholder, datePickerMode, applyNativeConfiguredListFieldMetadata, mapNativeListSequence, concatNativeListSequence, getNextNativeDataListFieldIndex, createNativeDataListFieldName, validateNativeConfiguredListFieldConstraints, createNativeNotificationConditionRows, NativeJsonValueError, NativeJsonSerializerError, cloneNativeReminderWithConditions, nativeListEnumerable, validateNativeListNotifications, updateNativePendingNotificationConditions, nativeContextScopeChainJsonType, emptyNativeContextScope, getNativeAuthoritativeExpressionMode, parseNativeWorkflowExpressionIntent, serializeNativeJson, deserializeNativeJson, tryNativeListJsonInteger, nativeWorkflowNodeExpressionOwnerJsonType, NativeJsonParseError, getNativeWorkflowExpressionMode, buildNativeExpressionCompactCatalog, getNativeExpressionSchema, buildNativeExpressionCompactSampleIndex, getNativeExpressionSampleIndex, getNativeExpressionEmailDefaultSample, getNativeExpressionDefaultSample, nativeContextFramesJsonType, getNativeExpressionSnapshotJson, nativeExpressionResourcePaths, NativeAgentArtifactSource, NativeJsonDictionary, nativeExpressionSampleSupportsScope, normalizeNativeWorkflowExpressionMode, serializeNativeWorkflowExpression, compileNativeJsonSchemaRaw, getNativeSchemaListDetails, enumerateNativeExpressionRichTextReferences, nativeExpressionReferenceKey, nativeExpressionCurrentTaskLabels, nativeFormulaWorkflowFrameJsonType, requireNativeWorkflowNodeReference, normalizeNativeWorkflowNodeExpressionSchemaPath, getNativeWorkflowNodeExpressionKind, NativeWorkflowNodeExpressionKind, parseNativeWorkflowNodeGraph, findNativeWorkflowNodeGraphElement, resolveNativeWorkflowNodeExpressionOwner, isNativeWorkflowTaskAssignmentExpressionPath, nativeWorkflowNodeExpressionKindMode, nativeWorkflowNodeExpressionKindName, nativePortalUserFormOperationJsonType, NativeServicePortalResumeDefinition, writeNativeServicePortalAgentRequirements, readNativeServicePortalAgentRequirements, writeNativeServicePortalAgentState, readNativeServicePortalAgentState, nativeApplicationScopeJsonType, nativeServicePortalBasicInput, readNativeServicePortalUserFormChanges, nativePlanRefEquals, anyNativeListSequence, isNativeDesignPlanAppChild, NativeDesignPlanAgentTypes, NativeBusinessChatDomains, NativeAppExecutionPlan, validateCompleteNativeAkAgentModel, validateNativeAkAgentTemperatureValue, resolveNativeDesignPlanCopilotTargets, validateNativeCallApiConnectionDetails, validateNativeApiConnectionConfig, createNativeDesignPlanContract, resolveNativeAppPlanRequirements, NativeDesignPlanValidator, nativeDesignPlanBlank, filterSequence, nativeDesignObjectRefEquals, NativeConnectionConfigurationBuilderCore, NativeResourcePermissionChanges, NativeDesignPlanNodeStatus, nativeSingleNodeInputHashJsonType, NativeDesignPlanTree, createNativePlanRef, nativePlanRefJsonType, nativeDesignPlanJsonPolicy, NativePlanConfirmationStatus, nativeSingleNodeExecutionInstructions } from "./chunk-3DYTH6TW-part0.js";
import { NativeFormContextSupport, NativeFormControlMutationSupport, nativeFieldLookupError, validateNativeDataListFieldRulesAsync, resolveNativeFieldLookupRules, configureNativeListDatePickerDefault } from "./chunk-3DYTH6TW-part20.js";
import { NativeWorkflowControlAgentContext, NativeListAgentState } from "./chunk-3DYTH6TW-part19.js";
import { nativeContextFrameData, NativeAgentContextRuntime, NativeAgentContextRegistrationRuntime, nativeChildRequired, nativeChildArgument, nativeExecutionStateError, nativeChildNotNull, appendNativeContextFrame, appendNativeContextFrames, createNativeContextFrame } from "./chunk-3DYTH6TW-part10.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform, getInitializedNativeWorkflowNodeContext, loadNativeWorkflowNodeBuildContract, applyNativeWorkflowNodeValidatedExpressionArtifact, NativeWorkflowNodeAgentContext, NativeWorkflowNodeExpressionArtifactApplicator } from "./chunk-3DYTH6TW-part11.js";
import { createNativeChildAgentSequence } from "./chunk-3DYTH6TW-part17.js";
import { tryGetNativeFormulaCatalogJson, validateCompleteNativeAkAgentApplicationSource } from "./chunk-3DYTH6TW-part18.js";


// dist/runtime/native-form-control-styles.js
var artifactType2 = "workflow-control-style-changes";
async function readNativeApplicationStyleOptions(bindings, includeFonts, includeColors, signal) {
  const empty = { fonts: [], colors: [] };
  const host = bindings.HostServices?.AppResources;
  if (host == null || bindings.RunContext == null)
    return empty;
  let scope2;
  try {
    scope2 = getRequiredApplicationScopeFromToolContext(bindings);
  } catch (error2) {
    if (error2 instanceof NativeApplicationScopeValidationError)
      return empty;
    throw error2;
  }
  let app;
  try {
    app = await host.GetAppAsync(signal);
  } catch (error2) {
    if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "NotSupportedException")
      return empty;
    throw error2;
  }
  if (app == null)
    return empty;
  if (app.ID.toString() !== scope2.ListSetId)
    throw new Error("The style application query returned another scope.");
  const layout = app.LayoutView == null ? null : JSON.parse(app.LayoutView.getRawText());
  return applicationStyleOptions(layout, includeFonts, includeColors);
}
function applicationStyleOptions(layout, includeFonts, includeColors) {
  const attrs = isObject(layout) && isObject(layout.attrs) ? layout.attrs : {};
  function read3(section, color) {
    const entries = attrs[section];
    if (entries == null)
      return [];
    if (!Array.isArray(entries))
      throw new Error(`${section} must be an array.`);
    const options = [];
    for (const entry of entries) {
      if (entry == null)
        continue;
      if (!isObject(entry) || entry.label != null && typeof entry.label !== "string")
        throw new Error(`Invalid ${section} label.`);
      if (typeof entry.label !== "string" || entry.label.trim().length === 0)
        continue;
      const normalized = entry.label.replace(/\s+/g, "_");
      const key2 = color ? entry.id === "extra-color-1" || entry.id === "extra-color-2" ? `var(--c--${entry.id})` : `var(--cus-c--${normalized})` : `cus-f--${normalized}`;
      options.push({ key: key2, label: entry.label });
    }
    const counts = /* @__PURE__ */ new Map();
    for (const option of options)
      counts.set(option.key, (counts.get(option.key) ?? 0) + 1);
    return options.filter((option) => counts.get(option.key) === 1);
  }
  return { fonts: includeFonts ? read3("CustomFonts", false) : [], colors: includeColors ? read3("CustomColors", true) : [] };
}
async function readNativeCustomTypographyOptions(bindings, signal) {
  return (await readNativeApplicationStyleOptions(bindings, true, false, signal)).fonts;
}
function mergeNativeColorOptions(defaults, custom) {
  return [...new Map([...defaults, ...custom].map((option) => [option.key, option])).values()];
}
function colorPaths(schema, path2 = "") {
  const paths2 = new Set(schema.$comment === "global-color" ? [path2] : []);
  if (isObject(schema.properties)) {
    for (const [name, child3] of Object.entries(schema.properties))
      if (isObject(child3))
        for (const member3 of colorPaths(child3, `${path2}/${name.replaceAll("~", "~0").replaceAll("/", "~1")}`))
          paths2.add(member3);
  }
  for (const keyword of ["oneOf", "anyOf", "allOf"])
    if (Array.isArray(schema[keyword])) {
      for (const child3 of schema[keyword])
        if (isObject(child3))
          for (const member3 of colorPaths(child3, path2))
            paths2.add(member3);
    }
  return [...paths2];
}
function prepareColorChanges(fields, changes, control, options) {
  const appliedColors = {};
  const custom = /* @__PURE__ */ new Set();
  let allowed2;
  for (const { path: path2, value } of changes) {
    const members = fields.get(path2)?.colorPaths;
    if (!members?.length)
      continue;
    const previous = readPointer(control, path2);
    for (const member3 of members) {
      const color = member3 === "" ? value : readPointer(value, member3);
      const oldColor = member3 === "" ? previous : readPointer(previous ?? null, member3);
      if (typeof color !== "string" || color === oldColor)
        continue;
      appliedColors[path2 + member3] = color;
      const isCustom = color.startsWith("var(--cus-c--");
      if (!isCustom && !color.startsWith("var(--c--"))
        continue;
      allowed2 ??= new Set(options.map((option) => option.key));
      if (!allowed2.has(color))
        throw new Error("Unknown global color reference. Use an available color option.");
      if (isCustom)
        custom.add(color);
    }
  }
  return { appliedColors, colorReferences: [...custom] };
}
function bindNativeCustomTypographyOptions(fields, options) {
  return fields.map((field) => field.path === field.typographyPath ? {
    ...field,
    typographyOptions: options,
    schema: { ...field.schema, enum: [...field.schema.enum, ...options.map((option) => option.key)] }
  } : field);
}
function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function readPointer(root, path2) {
  let current = root;
  for (const part of NativeFormJsonPointer.Parse(path2)) {
    if (!isObject(current) || !Object.hasOwn(current, part))
      return void 0;
    current = current[part];
  }
  return current;
}
async function readNativeControlStyleCatalog(catalog, scopes, type3, target2, mode, state2, signal, parentType) {
  async function load(path2) {
    const document = await catalog.GetAsync(path2, scopes, signal);
    if (document === null)
      throw new Error(`Style resource '${path2}' is unavailable.`);
    return document.Content;
  }
  async function loadSchema(path2) {
    if (!path2.startsWith("schemas/control/shared/") || path2.includes("..") || path2.includes("\\"))
      throw new Error(`Invalid shared control schema reference '${path2}'.`);
    return JSON.parse(await load(path2));
  }
  const directory2 = JSON.parse(await load("schemas/control/styles/catalog.json"));
  let fontFamilySchema;
  if (directory2.version !== 1)
    throw new Error("Unsupported control style catalog version.");
  const seen = /* @__PURE__ */ new Set(), fields = [];
  const unavailable3 = [];
  const ids = Object.hasOwn(directory2.index, type3) ? directory2.index[type3] : [];
  for (const id3 of ids) {
    for (const rule2 of directory2.groups[id3].configurations) {
      const location = { path: rule2.path, target: rule2.target, mode: rule2.mode ?? null, state: rule2.state ?? null };
      if (seen.has(rule2.path))
        throw new Error(`Duplicate style path '${rule2.path}' for '${type3}'.`);
      seen.add(rule2.path);
      if (target2 != null && target2 !== location.target || mode != null && location.mode != null && mode !== location.mode || state2 != null && state2 !== location.state)
        continue;
      if (rule2.review != null || !matchesParent(rule2.condition, parentType)) {
        unavailable3.push({ ...location, availability: "unsupported", reason: rule2.review ?? rule2.condition ?? null });
        continue;
      }
      let schema = rule2.enum === void 0 ? { type: rule2.valueType } : { type: "string", enum: Object.keys(rule2.enum) };
      const schemaRef = rule2.schemaRefByControl?.[type3] ?? rule2.schemaRef;
      if (schemaRef !== void 0) {
        schema = await loadSchema(schemaRef);
      }
      if (schemaRef === "schemas/control/shared/typography.json") {
        const definitions = schema.$defs;
        const referenceSchema = definitions?.globalTypography;
        if (referenceSchema)
          fields.push({
            ...location,
            description: referenceSchema.description,
            device: true,
            schema: structuredClone(referenceSchema),
            condition: rule2.condition ?? null,
            typographyPath: rule2.path
          });
        const properties3 = schema.properties;
        for (const [name, member3] of Object.entries(properties3 ?? {})) {
          if (!member3)
            throw new Error(`Missing nested style field '${rule2.path}/${name}'.`);
          const child3 = name === "fam" && directory2.fontFamilySchemaRef !== void 0 ? fontFamilySchema ??= await loadSchema(directory2.fontFamilySchemaRef) : member3;
          const alternatives = child3.oneOf;
          const device = alternatives?.some((candidate3) => candidate3.type === "array") ?? false;
          fields.push(withSpacingVariables({
            ...location,
            path: `${rule2.path}/${name}`,
            description: child3.description,
            device,
            schema: deviceSchema(child3, device),
            condition: rule2.condition ?? null,
            typographyPath: rule2.path
          }, directory2.systemSpacingVariables));
        }
      } else {
        const spacingVariables = rule2.useSystemSpacingVariables ? directory2.systemSpacingVariables : rule2.spacingVariables ?? directory2.systemSpacingVariables;
        if (rule2.useSystemSpacingVariables && spacingVariables === void 0)
          throw new Error("Missing system spacing variables in the control style catalog.");
        const fieldSchema = deviceSchema(schema, rule2.allowDevice === true);
        const colors = rule2.isColor ? [""] : colorPaths(fieldSchema);
        fields.push(withSpacingVariables({
          ...location,
          description: rule2.description,
          device: rule2.allowDevice === true,
          schema: fieldSchema,
          colorPaths: colors.length > 0 ? colors : null,
          condition: rule2.condition ?? null,
          requiredStringMembers: null,
          ...rule2.enum === void 0 ? {} : { enumLabels: rule2.enum }
        }, spacingVariables));
      }
    }
  }
  let colorOptions = [];
  if (fields.some((field) => (field.colorPaths?.length ?? 0) > 0) && directory2.globalColorOptionsRef !== void 0) {
    const schema = await loadSchema(directory2.globalColorOptionsRef);
    colorOptions = schema.oneOf.map((option) => ({ key: option.const, label: option.title }));
  }
  return { fields, unavailable: unavailable3, colorOptions };
}
function fieldsForLayout(control, fields) {
  if (control.type !== "list")
    return fields;
  const attrs = isObject(control.attrs) ? control.attrs : {};
  const pattern = attrs["list-pattern"], layout = attrs["list-display-preference"];
  const dynamic = pattern === "dynamic" || !pattern && layout === "dynamic";
  const table = layout !== "card", card = layout !== "list";
  const summary = Array.isArray(attrs["list-fields-summary"]) && attrs["list-fields-summary"].length > 0;
  return fields.filter(({ target: target2, path: path2 }) => {
    switch (target2) {
      case "body":
        return dynamic && table;
      case "items":
        return dynamic && card;
      case "footer":
        return dynamic;
      case "card":
        return !dynamic && card;
      case "add":
      case "delete":
      case "fallback":
        return !dynamic;
      case "header":
        return table && (dynamic || !path2.endsWith("/iconColor") && !path2.endsWith("/sortingColor"));
      case "table":
        if (!table)
          return false;
        switch (path2.split("/")[3]) {
          case "tw":
          case "twu":
          case "ta":
          case "cwt":
            return true;
          case "border":
          case "row":
            return !dynamic;
          case "summary":
          case "title":
          case "value":
            return !dynamic && summary;
          default:
            return dynamic;
        }
      default:
        return true;
    }
  });
}
function matchesParent(condition, parentType) {
  return condition == null || condition === "parent-grid" && parentType === "flex_grid" || condition === "parent-container" && parentType === "container";
}
function deviceSchema(schema, device) {
  const alternatives = schema.oneOf;
  if (!device || !alternatives?.some((candidate3) => candidate3.type === "array"))
    return schema;
  const scalar4 = alternatives.filter((candidate3) => candidate3.type !== "array");
  if (scalar4.length !== 1)
    throw new Error("The device style has no unique single-device schema.");
  return scalar4[0];
}
function withSpacingVariables(field, variables) {
  if (!variables?.length)
    return field;
  const keys = variables.map((variable) => variable.key);
  return allowVariables(field.schema) ? { ...field, spacingVariables: variables } : field;
  function allowVariables(child3) {
    const types2 = Array.isArray(child3.type) ? child3.type : [child3.type];
    if (types2.includes("number") || types2.includes("integer")) {
      if (!types2.includes("string")) {
        const numeric = { ...child3 };
        for (const key2 of Object.keys(child3))
          delete child3[key2];
        child3.anyOf = [numeric, { enum: keys }];
      }
      return true;
    }
    const properties3 = isObject(child3.properties) ? Object.values(child3.properties) : [];
    const alternatives = [child3.oneOf, child3.anyOf].flatMap((value) => Array.isArray(value) ? value : []);
    let supportsVariables = false;
    for (const member3 of [...properties3, child3.items, ...alternatives]) {
      if (isObject(member3) && allowVariables(member3))
        supportsVariables = true;
    }
    return supportsVariables;
  }
}
function merge3(previous, next, path2, schema) {
  if (!Array.isArray(next) && schema !== void 0) {
    const singleDeviceSchema = deviceSchema(schema, true);
    if (singleDeviceSchema !== schema)
      return mergeSlot(previous, 1, next, path2, singleDeviceSchema);
  }
  if (!isObject(next))
    return structuredClone(next);
  if (previous != null && !isObject(previous))
    throw new Error(`Cannot merge the existing style object at '${path2}'.`);
  const result = Object.assign(/* @__PURE__ */ Object.create(null), structuredClone(previous ?? {}));
  const properties3 = schema?.properties;
  for (const [key2, value] of Object.entries(next))
    result[key2] = value === null ? null : merge3(result[key2], value, `${path2}/${key2}`, properties3?.[key2]);
  return result;
}
function readDeviceSlots(current, path2) {
  let slots;
  if (Array.isArray(current)) {
    if (current.length < 2 || current.length > 4 || current[0] !== null)
      throw new Error(`Cannot merge the existing device values at '${path2}'.`);
    slots = structuredClone(current);
  } else if (isObject(current) && Object.keys(current).length > 0 && Object.keys(current).every((key2) => ["1", "2", "3"].includes(key2))) {
    slots = [null, current["1"] ?? null, current["2"] ?? null, current["3"] ?? null].map((value) => structuredClone(value));
  } else {
    slots = [null, structuredClone(current ?? null), null, null];
  }
  while (slots.length < 4)
    slots.push(null);
  return slots;
}
function mergeSlot(current, slot2, value, path2, schema) {
  const slots = readDeviceSlots(current, path2);
  slots[slot2] = merge3(slots[slot2], value, path2, schema);
  return slots;
}
var typographyDeviceFields = /* @__PURE__ */ new Set(["size", "sizeu", "lh", "lhu", "ls", "lsu"]);
function mergeTypographySlot(current, slot2, value, path2) {
  const slots = mergeSlot(current, slot2, value, path2);
  if (path2.startsWith("/attrs/heads/ty/"))
    while (slots.length > 2 && slots.at(-1) === null)
      slots.pop();
  return slots;
}
function readTypography(previous, editedFields, path2) {
  function readLocal(value) {
    if (value == null)
      return {};
    if (isObject(value))
      return structuredClone(value);
    throw new Error("The typography is not a local object.");
  }
  if (typeof previous === "string")
    return {};
  if (isObject(previous) && Object.keys(previous).length > 0 && Object.keys(previous).every((key2) => ["1", "2", "3"].includes(key2)))
    return readTypography(readDeviceSlots(previous, path2), editedFields, path2);
  if (!Array.isArray(previous))
    return readLocal(previous);
  const slots = readDeviceSlots(previous, path2);
  if (slots.some((value) => typeof value === "string"))
    return {};
  const desktop = readLocal(slots[1]);
  const local = structuredClone(desktop);
  for (const slot2 of [2, 3]) {
    if (slots[slot2] == null)
      continue;
    const device = readLocal(slots[slot2]);
    for (const field of /* @__PURE__ */ new Set([...Object.keys(desktop), ...Object.keys(device)])) {
      if (!typographyDeviceFields.has(field)) {
        if (!editedFields.has(field) && JSON.stringify(desktop[field]) !== JSON.stringify(device[field]))
          throw new Error(`Cannot convert legacy typography with different device values for '${field}'.`);
        continue;
      }
      const values = readDeviceSlots(device[field], `${path2}/${field}`);
      const value = values[slot2] ?? values[1];
      if (value != null)
        local[field] = mergeTypographySlot(local[field], slot2, value, `${path2}/${field}`);
      else if (desktop[field] != null)
        throw new Error(`Cannot preserve a legacy typography device default for '${field}'.`);
    }
  }
  return local;
}
function mergeTypography(previous, edits, path2) {
  const editedFields = new Set(edits.map((edit) => edit.field));
  const local = readTypography(previous, editedFields, path2);
  for (const slot2 of [1, 2, 3]) {
    const device = edits.filter((edit) => edit.slot === slot2);
    if (device.length === 0)
      continue;
    for (const { field, value } of device.sort((first2, second) => first2.field.localeCompare(second.field))) {
      local[field] = typographyDeviceFields.has(field) ? mergeTypographySlot(local[field], slot2, value, `${path2}/${field}`) : structuredClone(value);
    }
    if (device.some((edit) => edit.field === "size" || edit.field === "sizeu")) {
      const sizes = readDeviceSlots(local.size, `${path2}/size`);
      const units3 = readDeviceSlots(local.sizeu, `${path2}/sizeu`);
      const size = sizes[slot2] ?? sizes[1], usesCalc = (units3[slot2] ?? units3[1]) === "calc";
      const requiredUnit = typeof size === "number" && usesCalc ? "px" : typeof size === "string" && !usesCalc && size.includes("(") ? "calc" : null;
      if (requiredUnit !== null) {
        if (device.some((edit) => edit.field === "sizeu"))
          throw new Error("The font size is incompatible with its CSS unit.");
        local.sizeu = mergeTypographySlot(local.sizeu, slot2, requiredUnit, `${path2}/sizeu`);
      }
    }
  }
  return local;
}
function normalizeNativeControlStyleProposal(fields, changes) {
  if (!Array.isArray(changes) || changes.length === 0 || changes.length > 30)
    throw new Error("Provide between 1 and 30 style changes.");
  const rules = new Map(fields.map((field) => [field.path, field]));
  const entries = [];
  for (const change of changes) {
    if (!isObject(change) || Object.keys(change).some((key2) => !["path", "value", "device"].includes(key2)) || typeof change.path !== "string" || change.value == null)
      throw new Error("The proposal contains an unsupported style path or value.");
    if (change.device != null && typeof change.device !== "string")
      throw new Error(`Invalid device at '${change.path}'.`);
    const device = typeof change.device === "string" ? change.device : null;
    const direct2 = rules.get(change.path);
    if (direct2 !== void 0) {
      entries.push({ change: { path: change.path, value: structuredClone(change.value), device }, source: change.path, field: direct2, device, alias: false });
      continue;
    }
    const source2 = change.path;
    const parents = fields.filter((field) => field.colorPaths?.some((member3) => member3.length > 0 && field.path + member3 === source2) && colorPaths(field.schema).some((member3) => member3.length > 0 && field.path + member3 === source2));
    if (parents.length !== 1) {
      const suggestions = fields.filter((field) => source2.startsWith(field.path + "/")).map((field) => field.path);
      throw new Error(`Unsupported style path '${source2}': expected one declared color member. Authorized parent fields: ${suggestions.join(", ")}.`);
    }
    const parent = parents[0];
    if (device !== null || parent.device || typeof change.value !== "string")
      throw new Error(`Invalid color member '${source2}': use a string with no device override. Authorized parent: '${parent.path}'.`);
    let patch = {};
    const value = patch;
    const segments = NativeFormJsonPointer.Parse(source2.slice(parent.path.length));
    for (const segment of segments.slice(0, -1)) {
      const child3 = {};
      Object.defineProperty(patch, segment, { value: child3, enumerable: true, configurable: true, writable: true });
      patch = child3;
    }
    Object.defineProperty(patch, segments.at(-1), { value: change.value, enumerable: true, configurable: true, writable: true });
    entries.push({ change: { path: parent.path, value }, source: source2, field: parent, device: null, alias: true });
  }
  const groups = /* @__PURE__ */ new Map();
  const keyOf = (entry) => JSON.stringify([entry.field.path, entry.device ?? "desktop"]);
  for (const entry of entries) {
    const key2 = keyOf(entry), group = groups.get(key2) ?? [];
    group.push(entry);
    groups.set(key2, group);
  }
  function combine(first2, next, path2, source2) {
    if (!isObject(first2) || !isObject(next)) {
      if (evaluateEquality(first2, next))
        return first2;
      throw new Error(`Conflicting style values at '${path2}' from '${source2}'.`);
    }
    for (const [name, value] of Object.entries(next)) {
      const merged = Object.hasOwn(first2, name) ? combine(first2[name], value, `${path2}/${name}`, source2) : structuredClone(value);
      Object.defineProperty(first2, name, { value: merged, enumerable: true, configurable: true, writable: true });
    }
    return first2;
  }
  function evaluateEquality(first2, next) {
    if (Array.isArray(first2) && Array.isArray(next))
      return first2.length === next.length && first2.every((value, index) => evaluateEquality(value, next[index]));
    return first2 === next;
  }
  function constants5(patch, schema) {
    if (!isObject(schema.properties))
      return;
    for (const name of Array.isArray(schema.required) ? schema.required : []) {
      if (typeof name !== "string")
        continue;
      const member3 = schema.properties[name];
      if (!Object.hasOwn(patch, name) && isObject(member3) && Object.hasOwn(member3, "const"))
        Object.defineProperty(patch, name, { value: structuredClone(member3.const), enumerable: true, configurable: true, writable: true });
    }
    for (const [name, value] of Object.entries(patch)) {
      const member3 = schema.properties[name];
      if (isObject(value) && isObject(member3))
        constants5(value, member3);
    }
  }
  const emitted = /* @__PURE__ */ new Set(), result = [];
  for (const entry of entries) {
    const key2 = keyOf(entry), group = groups.get(key2);
    if (!group.some((candidate3) => candidate3.alias)) {
      result.push(entry.change);
      continue;
    }
    if (emitted.has(key2))
      continue;
    emitted.add(key2);
    if (group.some((candidate3) => candidate3.device !== null))
      throw new Error(`Invalid device selection at '${entry.field.path}': colors are shared across devices.`);
    if (group.filter((candidate3) => !candidate3.alias).length > 1)
      throw new Error(`Duplicate style parent '${entry.field.path}'.`);
    let merged = structuredClone(group[0].change.value);
    for (const candidate3 of group.slice(1))
      merged = combine(merged, candidate3.change.value, entry.field.path, candidate3.source);
    if (isObject(merged))
      constants5(merged, entry.field.schema);
    result.push({ path: entry.field.path, value: merged });
  }
  return result;
}
function prepareNativeControlStyleChanges(control, fields, changes, parentType, colorOptions = []) {
  return prepareStyleProposal(control, fields, changes, parentType, colorOptions).changes;
}
function prepareStyleProposal(control, fields, rawChanges, parentType, colorOptions = []) {
  fields = fieldsForLayout(control, fields);
  const changes = normalizeNativeControlStyleProposal(fields, rawChanges);
  const rules = new Map(fields.map((field) => [field.path, field]));
  const seen = /* @__PURE__ */ new Set(), proposed = /* @__PURE__ */ new Map();
  const headingTypography = "/attrs/heads/ty";
  const typographyEdits = /* @__PURE__ */ new Map();
  const referencePaths = /* @__PURE__ */ new Set();
  const fontReferences = /* @__PURE__ */ new Set();
  for (const change of changes) {
    const rule2 = rules.get(change.path);
    if (!matchesParent(rule2.condition, parentType))
      throw new Error(`Style '${rule2.path}' requires '${rule2.condition}'.`);
    const slot2 = change.device == null ? rule2.device ? 1 : 0 : change.device === "desktop" ? 1 : change.device === "tablet" ? 2 : change.device === "mobile" ? 3 : -1;
    const key2 = `${rule2.path}:${slot2}`;
    if (slot2 < 0 || change.device != null && !rule2.device || seen.has(key2))
      throw new Error(`Invalid or duplicate device selection at '${rule2.path}'.`);
    seen.add(key2);
    if (rule2.device && Array.isArray(change.value) || evaluateEmbeddedSchema(JSON.stringify(rule2.schema), change.value).length > 0)
      throw new Error(`Invalid style value at '${rule2.path}'.`);
    const typographyPath = rule2.typographyPath ?? (rule2.path.startsWith(headingTypography + "/") ? headingTypography : null);
    if (typographyPath !== null) {
      if (typographyPath === rule2.path) {
        if (typographyEdits.has(rule2.path))
          throw new Error("Choose global or local typography for one region in a batch.");
        referencePaths.add(rule2.path);
        const previous = proposed.get(rule2.path) ?? readPointer(control, rule2.path);
        const slots = isObject(previous) && !["1", "2", "3"].some((key3) => Object.hasOwn(previous, key3)) ? [null, null, null, null] : readDeviceSlots(previous, rule2.path);
        if (typeof change.value === "string" && change.value.startsWith("cus-f--") && slots[slot2] !== change.value)
          fontReferences.add(change.value);
        slots[slot2] = structuredClone(change.value);
        while (slots.length > 2 && slots.at(-1) === null)
          slots.pop();
        proposed.set(rule2.path, slots);
        continue;
      }
      if (referencePaths.has(typographyPath))
        throw new Error("Choose global or local typography for one region in a batch.");
      const edits = typographyEdits.get(typographyPath) ?? [];
      edits.push({ field: rule2.path.slice(typographyPath.length + 1), slot: Math.max(1, slot2), value: change.value });
      typographyEdits.set(typographyPath, edits);
      continue;
    }
    let current = proposed.get(rule2.path) ?? readPointer(control, rule2.path);
    if (rule2.path === "/attrs/content/bdr" && Array.isArray(current)) {
      const radiusSlots = readDeviceSlots(current, rule2.path);
      if (radiusSlots[2] === null && radiusSlots[3] === null)
        current = radiusSlots[1];
    }
    const merged = slot2 === 0 ? merge3(current, change.value, rule2.path, rule2.schema) : mergeSlot(current, slot2, change.value, rule2.path, rule2.schema);
    if ((rule2.path === "/attrs/common/background/normal" || rule2.path === "/attrs/common/background/hover") && isObject(merged) && merged.type == null && isObject(change.value)) {
      const classic = isObject(change.value.classic) && Object.keys(change.value.classic).length > 0;
      const gradient = isObject(change.value.gradient) && Object.keys(change.value.gradient).length > 0;
      if (classic !== gradient)
        merged.type = classic ? "classic" : "gradient";
    }
    proposed.set(rule2.path, merged);
  }
  for (const [path2, edits] of typographyEdits)
    proposed.set(path2, mergeTypography(readPointer(control, path2), edits, path2));
  const result = [];
  for (const [path2, value] of proposed) {
    if (JSON.stringify(readPointer(control, path2)) === JSON.stringify(value))
      continue;
    for (const name of rules.get(path2)?.requiredStringMembers ?? []) {
      const member3 = isObject(value) ? value[name] : null;
      if (typeof member3 !== "string" || !member3.trim())
        throw new Error(`Style '${path2}' requires '${name}'.`);
    }
    result.push({ path: path2, value });
  }
  return { changes: result, fontReferences: [...fontReferences], ...prepareColorChanges(rules, result, control, colorOptions) };
}
function describeStyleFields(control, fields) {
  const readonly = control.readonly === true || readPointer(control, "/attrs/readonly") === true;
  return fields.map((field) => ({
    ...field,
    currentValue: readPointer(control, field.path) ?? null,
    availability: field.state === "focus" || field.mode === "readonly" && !readonly || field.mode === "editable" && readonly ? "configurable-inactive" : "effective"
  }));
}
function readUpdateRequirement(intent, controlId, type3) {
  if (intent.valueKind !== "Object")
    return;
  const read3 = (name) => {
    const value = intent.tryGetProperty(name);
    return value?.valueKind === "String" ? value.getString() : void 0;
  };
  if (read3("operation") !== "update" || read3("targetControlId") !== controlId || read3("controlType") !== type3)
    return;
  const requirement = read3("requirement");
  return requirement?.trim() ? requirement : void 0;
}
function readTarget(bindings, controlId) {
  const definition = NativeFormContextSupport.ReadDefinition(bindings, "editing control styles");
  const root = NativeJsonDomNode.parse(definition.getRawText(), void 0, {}, bindings.JsonDomHashContext)?.asObject();
  if (root == null)
    throw new Error("Form definition must contain a JSON object.");
  const found = bindings.AgentContext.Current.AgentType === "FormControlAgent" ? nativeFormFindById(nativeFormDomView(root), controlId) : NativeFormControlMutationSupport.Find(root, controlId);
  if (found === void 0)
    return null;
  const node = nativeFormDomNode(found.control).asObject();
  const control = JSON.parse(node.toJsonString());
  const parent = nativeFormDomNode(found.parent)?.get("type");
  let parentType = parent instanceof NativeJsonDomValue ? parent.tryGetValue(nativeJsonDomTypes.string).value : null;
  const current = bindings.AgentContext.Current;
  if (node === root && current instanceof NativeWorkflowControlAgentContext) {
    const frame2 = [...current.Requirements.ContextScope.Frames].reverse().find((frame3) => frame3.Kind === nativeControlStyleParentFrameKind && frame3.ObjectKey === controlId);
    const scope2 = frame2 === void 0 ? null : nativeContextFrameData(frame2, nativeControlStyleParentContextJsonType);
    parentType = scope2?.ParentType ?? null;
  }
  return {
    root,
    node,
    control,
    type: typeof control.type === "string" ? control.type : "",
    parentType: typeof parentType === "string" ? parentType : null
  };
}
var NativeFormControlStylesHandler = class {
  bindings;
  AgentContext;
  constructor(bindings) {
    this.bindings = bindings;
    this.AgentContext = bindings.AgentContext;
  }
  async RunAsync(controlId, requirement, target2, mode, state2, cancellationToken) {
    if (!controlId?.trim() || requirement != null && !requirement.trim())
      return NativeToolExecutionResult.Reject("control_style_invalid", "Provide a control ID and omit requirement for inspection.");
    const found = readTarget(this.bindings, controlId);
    if (found === null)
      return NativeToolExecutionResult.Reject("control_not_found", `Form control '${controlId}' was not found.`);
    const { control, type: type3, parentType } = found;
    if (requirement != null && type3 === "line" && target2 === "line-type") {
      const propertyTool = this.AgentContext.Current.AgentType !== "FormControlAgent" ? "Use form_set_properties with the same controlId." : found.node === found.root ? "Use control_set_properties without controlId." : "Return the control ID and requested property change to the parent for form_set_properties.";
      return NativeToolExecutionResult.Reject("control_style_invalid_filter", `/attrs/line-type is a divider control property. ${propertyTool}`);
    }
    if (requirement != null && mode != null && mode !== "editable" && mode !== "readonly")
      return NativeToolExecutionResult.Reject("control_style_invalid_filter", "Mode must be a single value: 'editable' or 'readonly'. Omit it when editing across regions.");
    let catalog;
    try {
      catalog = await readNativeControlStyleCatalog(this.bindings.ResourceCatalog, ["control"], type3, target2, mode, state2, cancellationToken, parentType);
      catalog.fields = fieldsForLayout(control, catalog.fields);
      if (requirement != null && catalog.fields.length === 0 && (target2 != null || mode != null || state2 != null))
        return NativeToolExecutionResult.Reject("control_style_invalid_filter", "No configurable style fields match the filters. Inspect the control using only its ID, then use one exact catalog value per filter or omit filters for catalog fields. If the setting has no catalog field, use the control type's Schema to find its property.");
      const fonts = catalog.fields.some((field) => field.path === field.typographyPath);
      const colors = catalog.fields.some((field) => (field.colorPaths?.length ?? 0) > 0);
      if (fonts || colors) {
        const options = await readNativeApplicationStyleOptions(this.bindings, fonts, colors, cancellationToken);
        catalog.fields = bindNativeCustomTypographyOptions(catalog.fields, options.fonts);
        catalog.colorOptions = mergeNativeColorOptions(catalog.colorOptions, options.colors);
      }
    } catch (error2) {
      if (cancellationToken?.aborted)
        throw error2;
      this.bindings.Logger?.LogWarning("Could not resolve control styles for {ControlType}.", type3);
      return NativeToolExecutionResult.Reject("control_style_catalog_invalid", "The configured control style catalog is unavailable or invalid.");
    }
    const result = { controlId, controlType: type3, parentType, fields: describeStyleFields(control, catalog.fields), colorOptions: catalog.colorOptions };
    if (requirement == null)
      return new NativeToolExecutionResult({ ...result, unavailable: catalog.unavailable });
    const current = this.AgentContext.Current;
    const original = found.node === found.root && current instanceof NativeWorkflowControlAgentContext ? readUpdateRequirement(current.Requirements.ControlIntent, controlId, type3) : void 0;
    const styleScope = original && original !== requirement ? requirement : void 0;
    const sequence2 = await createNativeChildAgentSequence(this.bindings.ChildFactory, [nativeChildAgentRequest({
      AgentType: "ControlStyleAgent",
      TargetObjectKey: controlId,
      DisplayTitle: "Choose control styles",
      UserMessage: JSON.stringify({ ...result, requirement: original ?? requirement, styleScope }),
      StartMode: NativeChildAgentStartMode.ExecuteApprovedPlan
    })], cancellationToken);
    const scope2 = { controlId, controlType: type3, fields: catalog.fields, colorOptions: catalog.colorOptions };
    return NativeToolExecutionResult.WaitForChildAgents(sequence2, scope2, {
      SerializeStorageToElement: (value) => new NativeJsonElement(JSON.stringify(value))
    });
  }
  async ResumeAsync(context, cancellationToken) {
    const scope2 = JSON.parse(context.ContinuationState.getRawText());
    const child3 = context.ChildResults.length === 1 ? context.ChildResults[0] : null;
    if (child3?.IsSuccessful !== true || child3.Task.AgentType !== "ControlStyleAgent" || child3.Artifact?.ArtifactType !== artifactType2 || child3.Artifact.SchemaVersion !== "1.0" || child3.Artifact.RunId !== child3.Task.RunId)
      return NativeToolExecutionResult.Reject("control_style_agent_failed", "The Style Agent did not return a validated style proposal. No styles were applied by this call; this failure does not establish that the requested styles are unsupported." + (child3?.ErrorMessage ? ` Reason: ${child3.ErrorMessage}` : ""));
    const found = readTarget(this.bindings, scope2.controlId);
    if (found?.type !== scope2.controlType)
      return NativeToolExecutionResult.Reject("control_style_target_changed", "The style target changed before the proposal could be applied.");
    let prepared2;
    try {
      const proposal = JSON.parse(child3.Artifact.Content);
      if (!isObject(proposal) || proposal.controlId !== scope2.controlId)
        return NativeToolExecutionResult.Reject("control_style_target_changed", "The Style Agent returned a different control ID.");
      if (Object.hasOwn(proposal, "changes") === Object.hasOwn(proposal, "clarification"))
        throw new Error("The style proposal must contain exactly one of changes or clarification; never both.");
      if (typeof proposal.clarification === "string" && proposal.changes == null)
        return NativeToolExecutionResult.Reject("control_style_clarification", proposal.clarification);
      prepared2 = prepareStyleProposal(found.control, scope2.fields, proposal.changes, found.parentType, scope2.colorOptions);
      const { fontReferences: requested, colorReferences } = prepared2;
      if (requested.length > 0 || colorReferences.length > 0) {
        const current = await readNativeApplicationStyleOptions(this.bindings, requested.length > 0, colorReferences.length > 0, cancellationToken);
        const fonts = new Set(current.fonts.map((option) => option.key)), colors = new Set(current.colors.map((option) => option.key));
        if (requested.some((value) => !fonts.has(value)))
          throw new Error("The requested custom typography no longer exists or its normalized label is ambiguous. Query the current application fonts again.");
        if (colorReferences.some((value) => !colors.has(value)))
          throw new Error("The requested custom color no longer exists or its normalized label is ambiguous. Query the current application colors again.");
      }
    } catch (error2) {
      if (cancellationToken?.aborted)
        throw error2;
      return NativeToolExecutionResult.Reject("control_style_invalid", error2.message);
    }
    const { changes, appliedColors } = prepared2;
    const receipt = { controlId: scope2.controlId, paths: changes.map((change) => change.path), appliedColors, completionSummary: child3.CompletionSummary ?? null };
    if (changes.length === 0)
      return new NativeToolExecutionResult(receipt);
    try {
      for (const { path: path2, value } of changes)
        NativeFormJsonPointer.SetElement(found.node, path2, new NativeJsonElement(JSON.stringify(value)), this.bindings.JsonDomHashContext);
    } catch (error2) {
      return NativeToolExecutionResult.Reject("control_style_invalid", error2.message);
    }
    await NativeFormContextSupport.SaveAsync(this.bindings, found.root, cancellationToken);
    return new NativeToolExecutionResult(receipt);
  }
};
var parameters = [
  { Name: "controlId", ClrType: "System.String", Description: "The control ID from the current state.", Optional: false },
  ...["requirement", "target", "mode", "state"].map((Name) => ({
    Name,
    ClrType: "System.String",
    Description: Name === "requirement" ? "Optional style requirement. Omit to inspect coverage only." : null,
    Optional: true,
    DefaultValue: null
  })),
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeFormControlStylesTool = class _NativeFormControlStylesTool extends NativeAIBuilderTool {
  platform;
  static ToolName = "form_control_styles";
  constructor(platform) {
    super(createNativeBuilderToolPlatform(platform.Base, platform.Factory));
    this.platform = platform;
  }
  get Name() {
    return _NativeFormControlStylesTool.ToolName;
  }
  get EventDisplayName() {
    return "Inspect or Edit Control Styles";
  }
  get Description() {
    return "Inspect an initialized control's style coverage, or apply a style requirement to that control in the current state. For edits, omit filters unless the request needs one exact scope from the inspected catalog. Each filter takes one value. Heading text uses target 'heads'.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["controlId", "target"]);
  }
  CreateHandler(context) {
    return this.platform.BindHandler(new NativeFormControlStylesHandler(this.platform.GetExecutionBindings(context)), parameters);
  }
  CreateContinuationHandler(context) {
    return this.platform.MaterializeContinuation(new NativeFormControlStylesHandler(this.platform.GetExecutionBindings(context)));
  }
};

// dist/runtime/control-styles.js
async function runControlStyles(catalog, raw2, signal) {
  const input2 = exact(raw2, ["control"], ["requirement", "parentType", "target", "mode", "state", "applicationLayout", "proposal"], "controlStyle");
  const control = object(input2.control, "control");
  const controlId = text(control.id, "control.id"), controlType = text(control.type, "control.type");
  const requirement = input2.requirement == null ? null : text(input2.requirement, "requirement");
  const target2 = input2.target == null ? null : text(input2.target, "target");
  const mode = input2.mode == null ? null : text(input2.mode, "mode");
  const state2 = input2.state == null ? null : text(input2.state, "state");
  requireValue(mode == null || mode === "editable" || mode === "readonly", "InvalidStyleMode", "mode");
  const parentType = input2.parentType == null ? null : text(input2.parentType, "parentType");
  const owner = await catalog.resolveInstruction("FormControlAgent", signal);
  const styles = await readNativeControlStyleCatalog({
    async GetAsync(path2, scopes, token) {
      return { Content: (await catalog.get(path2, scopes, token)).content };
    }
  }, owner.allowedScopes, controlType, target2, mode, state2, signal, parentType);
  styles.fields = fieldsForLayout(control, styles.fields);
  const options = applicationStyleOptions(input2.applicationLayout, styles.fields.some((field) => field.typographyPath === field.path), styles.fields.some((field) => field.colorPaths?.length));
  const fields = bindNativeCustomTypographyOptions(styles.fields, options.fonts);
  const colorOptions = mergeNativeColorOptions(styles.colorOptions, options.colors);
  const task = { controlId, controlType, parentType, requirement, fields: describeStyleFields(control, fields), colorOptions };
  if (requirement === null && input2.proposal === void 0)
    return { status: "Ready", ...task, unavailable: styles.unavailable };
  const snapshot = await catalog.resolveBuilderSnapshot("ControlStyleAgent", signal);
  requireValue(snapshot.resultSchemaJson, "ControlStyleResultSchemaUnavailable", "ControlStyleAgent");
  if (input2.proposal === void 0)
    return {
      status: "AwaitingProposal",
      agentType: snapshot.agentType,
      instructions: snapshot.instructions,
      resultSchema: JSON.parse(snapshot.resultSchemaJson),
      task,
      unavailable: styles.unavailable
    };
  const proposal = object(input2.proposal, "proposal");
  const diagnostics = evaluateEmbeddedSchema(snapshot.resultSchemaJson, proposal);
  if (diagnostics.length)
    return { status: "InvalidProposal", diagnostics };
  requireValue(proposal.controlId === controlId, "ControlStyleTargetMismatch", "proposal.controlId");
  if (proposal.clarification)
    return { status: "Clarification", clarification: proposal.clarification };
  try {
    const changes = prepareNativeControlStyleChanges(control, fields, proposal.changes, parentType, colorOptions);
    const updated = structuredClone(control);
    for (const change of changes)
      formPointerSet(updated, change.path, change.value);
    return { status: "Prepared", control: updated, changedPaths: changes.map((change) => change.path) };
  } catch (error2) {
    if (!(error2 instanceof Error))
      throw error2;
    return { status: "InvalidProposal", reason: error2.message };
  }
}

// dist/runtime/native-control-style-context.js
var StyleRequirements = class {
};
var StyleState = class {
  get Definition() {
    return null;
  }
  WithDefinition() {
    throw new NativeChildRuntimeError("InvalidOperationException", "The Style Agent only proposes control changes.");
  }
};
var requirementsType3 = {
  name: "EmptyAIAgentRequirements",
  is: (value) => value instanceof StyleRequirements,
  serialize: () => "{}",
  deserialize: (json25) => JSON.parse(json25) === null ? null : new StyleRequirements()
};
var stateType4 = {
  name: "ControlStyleAgentState",
  is: (value) => value instanceof StyleState,
  serialize: () => "{}",
  deserialize: (json25) => JSON.parse(json25) === null ? null : new StyleState()
};
var NativeControlStyleAgentContext = class _NativeControlStyleAgentContext extends NativeAgentContextRuntime {
  AgentType = "ControlStyleAgent";
  constructor(execution, requirements2, state2, hashContext) {
    super(execution, requirements2, state2, requirementsType3, stateType4, hashContext);
  }
  static CreateRegistration(hashContext, getRuntimeTypeName) {
    return NativeAgentContextRegistrationRuntime.Create("ControlStyleAgent", (execution, requirements2, state2) => new _NativeControlStyleAgentContext(execution, requirements2, state2, hashContext), StyleState, {
      requirementsType: requirementsType3,
      stateType: stateType4,
      getRuntimeTypeName,
      childRequirementsFactory: () => new StyleRequirements(),
      stateContextIs: (context) => context instanceof _NativeControlStyleAgentContext
    });
  }
};

// dist/runtime/native-list-field-configure.js
var invalid9 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var invalidOperation10 = (message2) => {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
};
var nativeListConfigureOneParameters = [
  { Name: "list", ClrType: "Akmii.AIBuilder.Engine.Context.DataListDefinition", Description: null, Optional: false },
  { Name: "reservedFields", ClrType: "System.Collections.Generic.IReadOnlyList<Akmii.AIBuilder.Engine.Context.DataListFieldDefinition>", Description: null, Optional: false },
  { Name: "fieldName", ClrType: "System.String", Description: null, Optional: false },
  { Name: "type", ClrType: "System.String", Description: "Exact field control Type.", Optional: false },
  { Name: "displayName", ClrType: "System.String", Description: "Editable display name.", Optional: true, DefaultValue: null },
  { Name: "internalName", ClrType: "System.String", Description: "Unique internal field name, immutable after creation.", Optional: true, DefaultValue: null },
  { Name: "defaultValue", ClrType: "System.Nullable<System.Text.Json.JsonElement>", Description: "Editable default value.", Optional: true, DefaultValue: null },
  { Name: "isUnique", ClrType: "System.Nullable<System.Boolean>", Description: "Editable uniqueness flag.", Optional: true, DefaultValue: null },
  { Name: "rules", ClrType: "System.Nullable<System.Text.Json.JsonElement>", Description: "Editable Rules object.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeListFieldConfigure = class {
  Services;
  constructor(Services) {
    this.Services = Services;
  }
  async GetOrCreateAsync(existingField, requestedType, ct) {
    if (existingField !== null)
      return NativeJsonDomNode.parse(this.Services.SerializeDefaultField(existingField), void 0, {}, this.Services.HashContext)?.asObject() ?? invalid9("Existing List field is invalid.");
    const document = await this.Services.ResourceCatalog.GetAsync(`samples/datalist/field/${requestedType ?? ""}/default.json`, ["datalist/field"], ct);
    if (document === null)
      invalidOperation10(`Default sample for Data List field Type '${requestedType ?? ""}' is unavailable.`);
    const field = NativeJsonDomNode.parse(document.Content, void 0, {}, this.Services.HashContext)?.asObject() ?? invalid9(`Default sample '${document.RelativePath}' must be a JSON object.`);
    if ((field.get("Type")?.getValue(nativeJsonDomTypes.string) ?? null) !== requestedType)
      invalid9(`Default sample '${document.RelativePath}' does not match Type '${requestedType ?? ""}'.`);
    field.set("FieldID", NativeJsonDomValue.create(this.Services.IdGenerator.NextStringId(), nativeJsonDomTypes.string, void 0, field.hashContext));
    field.set("DefaultValue", null);
    return field;
  }
  async CreateTypeChangedFieldAsync(existing, targetType, ct) {
    const document = await this.Services.ResourceCatalog.GetAsync(`samples/datalist/field/${targetType ?? ""}/default.json`, ["datalist/field"], ct);
    if (document === null)
      invalidOperation10(`Default sample for Data List field Type '${targetType ?? ""}' is unavailable.`);
    const replacement = NativeJsonDomNode.parse(document.Content, void 0, {}, this.Services.HashContext)?.asObject() ?? invalid9(`Default sample '${document.RelativePath}' must be a JSON object.`);
    if ((replacement.get("Type")?.getValue(nativeJsonDomTypes.string) ?? null) !== targetType)
      invalid9(`Default sample '${document.RelativePath}' does not match Type '${targetType ?? ""}'.`);
    for (const identity2 of ["FieldID", "FieldName", "InternalName", "DisplayName", "IsUnique", "IsSystem"])
      replacement.set(identity2, existing.get(identity2)?.deepClone() ?? null);
    return replacement;
  }
  async ConfigurePortalFieldsAsync(list, changes, ct) {
    for (const value of nativeListObject(changes)) {
      const change = nativeListObject(value), existing = change.FieldName === null ? null : singleNativeDataListField(nativeListObject(list).Fields, (field) => field.FieldName === change.FieldName);
      if (change.FieldName !== null && (existing === null || isProtectedNativeDataListField(existing, nativeListObject(list.ListInfo).Type)))
        invalid9("A PortalUser field update must target an existing custom field.");
      if (existing !== null && existing.Type !== change.Type)
        invalid9("Changing a PortalUser field type is not supported.");
      const defaultValue2 = change.DefaultValue.valueKind === "Undefined" ? null : change.DefaultValue;
      const result = await this.ConfigureOneAsync(list, [], change.FieldName, change.Type, change.DisplayName, change.InternalName, defaultValue2, change.IsUnique, change.Rules, ct);
      list = result.Definition;
    }
    return list;
  }
  async ConfigureOneAsync(list, reservedFields, fieldName, type3, displayName = null, internalName = null, defaultValue2 = null, isUnique = null, rules = null, ct) {
    nativeChildRequired(type3, "type");
    type3 = trimBuilderWhitespace(nativeListObject(type3));
    if (!hasNativeConfiguredListFieldMetadata(type3) && type3 !== "calculated-column")
      nativeChildArgument(`Unsupported Data List field Type '${type3}'.`, "type");
    const existingField = isBuilderWhitespace(fieldName ?? "") ? null : singleNativeDataListField(nativeListObject(list).Fields, (field2) => field2.FieldName === trimBuilderWhitespace(nativeListObject(fieldName)));
    if (!isBuilderWhitespace(fieldName ?? "") && existingField === null)
      nativeChildArgument(`Data List field '${fieldName ?? ""}' does not exist.`, "fieldName");
    const isCreate = existingField === null;
    if (existingField !== null && internalName !== null && internalName !== existingField.InternalName)
      invalidOperation10("InternalName is immutable after a Data List field is created.");
    if (isCreate && (displayName === null || internalName === null))
      nativeChildArgument("Creating a Data List field requires displayName and internalName.");
    if (isCreate && type3 === "lookup")
      validateNativeNewLookupSource(rules);
    let field = await this.GetOrCreateAsync(existingField, type3, ct);
    if (isCreate)
      this.Services.Rules.NormalizeRules(field, true);
    const isSystemField = !isCreate && field.get("IsSystem")?.getValue(nativeJsonDomTypes.boolean) === true, isSystemTitle = isSystemField && field.get("FieldName")?.getValue(nativeJsonDomTypes.string) === "Title";
    if (isSystemField && !isSystemTitle)
      invalidOperation10("System-defined Data List fields cannot be edited.");
    if (isSystemTitle && isUnique !== null)
      invalidOperation10("System Title field permits only DisplayName, Type, DefaultValue, and Rules updates.");
    const originalType = requiredNativeConfiguredListFieldString(field, "Type");
    ensureNativeConfiguredListFieldTypeChange(originalType, type3, field);
    if (originalType !== type3)
      field = await this.CreateTypeChangedFieldAsync(field, type3, ct);
    if (displayName !== null)
      field.set("DisplayName", NativeJsonDomValue.create(requiredNativeConfiguredListFieldValue(displayName, "displayName"), nativeJsonDomTypes.string, void 0, field.hashContext));
    if (isCreate && internalName !== null)
      field.set("InternalName", NativeJsonDomValue.create(requiredNativeConfiguredListFieldValue(internalName, "internalName"), nativeJsonDomTypes.string, void 0, field.hashContext));
    if (defaultValue2 !== null) {
      const normalizedDefault = this.Services.Rules.NormalizeDefaultValue(type3, defaultValue2);
      field.set("DefaultValue", NativeJsonDomNode.parse(normalizedDefault.getRawText(), void 0, {}, this.Services.HashContext));
    }
    if (isUnique !== null)
      field.set("IsUnique", NativeJsonDomValue.create(isUnique, nativeJsonDomTypes.boolean, void 0, field.hashContext));
    if (rules !== null) {
      const requestedRules = rules;
      if (requestedRules.valueKind !== "Object")
        nativeChildArgument("rules must be a JSON object.", "rules");
      if (type3 === "lookup")
        rejectDirectFieldLookupFilter(requestedRules, nativeFieldLookupError(type3));
      const baseline = !isCreate && originalType === type3 ? field.get("Rules") : null;
      const normalizedRules = this.Services.Rules.NormalizeRequestedRules(type3, requestedRules, isCreate, baseline instanceof NativeJsonDomObject ? baseline : void 0);
      const changes = nativeListObject(NativeJsonDomNode.parse(normalizedRules.getRawText(), void 0, {}, this.Services.HashContext)).asObject();
      let appliedRules = changes, validationRules = normalizedRules;
      if (!isCreate && originalType === type3) {
        const original = field.get("Rules");
        appliedRules = original instanceof NativeJsonDomObject ? original.deepClone().asObject() : new NativeJsonDomObject(void 0, void 0, this.Services.HashContext);
        this.Services.Rules.MergeRules(appliedRules, changes);
        if (type3 === "lookup")
          validateFieldLookupRebind(appliedRules, original instanceof NativeJsonDomObject ? original : null, changes, requestedRules, nativeFieldLookupError(type3));
        validationRules = this.Services.SerializeDefaultNodeToElement(appliedRules);
      }
      const sampleRules = this.Services.SerializeContextNodeToElement(field.get("Rules"));
      await validateNativeDataListFieldRulesAsync(this.Services.ResourceCatalog, type3, validationRules, ct, sampleRules, false, !isCreate && originalType === type3 ? nativeListObject(existingField).Rules : null, this.Services.HashContext);
      await resolveNativeFieldLookupRules(type3, appliedRules, isCreate || originalType !== type3 ? null : requestedRules, this.Services.DataLists, ct);
      field.set("Rules", appliedRules);
      if (isCreate || originalType !== type3)
        this.Services.Rules.NormalizeRules(field, isCreate);
    }
    if (isCreate)
      ensureNativeDataListFieldCreatePlaceholder(type3, requiredNativeConfiguredListFieldString(field, "DisplayName"), nativeListObject(field.get("Rules")).asObject());
    if (type3 === "datepicker") {
      const dateRules = nativeListObject(field.get("Rules")).asObject();
      const modeSupplied = rules?.tryGetProperty(datePickerMode) !== void 0;
      if (isCreate || modeSupplied || defaultValue2 !== null && dateRules.containsKey(datePickerMode)) {
        const date = await configureNativeListDatePickerDefault(dateRules, defaultValue2, isCreate && !modeSupplied, this.Services, this.Services.UtcNow ?? (() => (/* @__PURE__ */ new Date()).toISOString()), ct);
        if (date === null)
          field.remove("DefaultValue");
        else
          field.set("DefaultValue", NativeJsonDomValue.create(date.getString(), nativeJsonDomTypes.string, void 0, field.hashContext));
      }
    }
    if (isCreate || originalType !== type3 || rules !== null && rules.tryGetProperty("show_color") !== void 0)
      applyNativeConfiguredListFieldMetadata(field);
    if (isCreate) {
      const fieldType = requiredNativeConfiguredListFieldString(field, "FieldType");
      const identities2 = mapNativeListSequence(concatNativeListSequence(nativeListObject(list).Fields, reservedFields), (item) => ({ FieldType: nativeListObject(item).FieldType, FieldIndex: item.FieldIndex, IsSystem: item.IsSystem, FieldName: item.FieldName }));
      const fieldIndex = getNextNativeDataListFieldIndex(identities2, fieldType);
      field.set("FieldIndex", NativeJsonDomValue.create(fieldIndex, nativeJsonDomTypes.int32, void 0, field.hashContext));
      field.set("FieldName", NativeJsonDomValue.create(createNativeDataListFieldName(fieldType, fieldIndex), nativeJsonDomTypes.string, void 0, field.hashContext));
    }
    const existingFields = [...mapNativeListSequence(nativeListObject(list).Fields, (item) => this.Services.SerializeDefaultFieldToElement(item))];
    validateNativeConfiguredListFieldConstraints(existingFields, field, this.Services.HashContext);
    const configured = this.Services.DeserializeDefaultFieldFromNode(field) ?? invalid9("Configured Data List field is invalid.");
    const updated = { ...list, Fields: isCreate ? [...nativeListObject(list.Fields), configured] : [...mapNativeListSequence(list.Fields, (item) => nativeListObject(item).FieldId === configured.FieldId ? configured : item)] };
    return { Field: configured, Definition: updated };
  }
};

// dist/runtime/native-notification-condition-tool.js
function createNativeNotificationConditionHandler(services) {
  return async (notificationId, conditions, signal) => {
    const id3 = services.Numbers.TryParseInt64(notificationId);
    if (id3 === null || id3 <= 0n)
      nativeChildArgument("notificationId must be a positive reminder ID.", "notificationId");
    if (conditions.valueKind !== "Array")
      nativeChildArgument("conditions must be an array.", "conditions");
    const list = services.AgentContext.GetRequired(services.ContextType), definition = list.State.ListDefinition ?? nativeExecutionStateError("Data List definition is not initialized.");
    nativeChildNotNull(definition.Notifications, "source");
    let selected2 = null;
    for (const value of definition.Notifications)
      if (nativeListObject(value).ID === id3) {
        if (selected2 !== null)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
        selected2 = value;
      }
    const notification = selected2 ?? nativeExecutionStateError("notificationId must identify an existing reminder.");
    if (notification.Type === 2)
      return NativeToolExecutionResult.Reject("scheduled_reminder_conditions_not_supported", "Scheduled reminders do not support item trigger conditions.");
    let rows3;
    try {
      rows3 = createNativeNotificationConditionRows(conditions, () => list.State.ListDefinition, list.Requirements.ContextScope, services);
    } catch (error2) {
      if ((error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
        return NativeToolExecutionResult.Reject("invalid_condition", error2.message);
      throw error2;
    }
    const updated = cloneNativeReminderWithConditions(notification, rows3, services), next = { ...definition, Notifications: definition.Notifications.map((item) => nativeListObject(item).ID === id3 ? updated : item) };
    try {
      const mappings = [...nativeListEnumerable(next.ListFlowMappings)], pending = nativeListObject(list.State.PendingListWorkflows);
      validateNativeListNotifications(next.Notifications, [...mappings, ...[...pending.values()].map((item) => nativeListObject(item).Mapping)], services.DefinitionGlobalization);
    } catch (error2) {
      if (error2 instanceof NativeChildRuntimeError && error2.exceptionType === "AIExecutionStateException")
        return NativeToolExecutionResult.Reject("datalist_notification_invalid", error2.message);
      throw error2;
    }
    await services.AgentContext.UpdateStateAsync(services.ContextType, (current) => new NativeListAgentState(current.State.Codecs, {
      ...current.State,
      ListDefinition: next,
      PendingNotificationConditions: updateNativePendingNotificationConditions(current.State.PendingNotificationConditions, updated)
    }), signal);
    return NativeToolExecutionResult.Ok({ updated: true, notificationId: String(id3), conditions: services.SerializeDefaultNodeToElement(rows3) });
  };
}
var nativeNotificationConditionParameters = [
  { Name: "notificationId", ClrType: "System.String", Description: null, Optional: false },
  { Name: "conditions", ClrType: "System.Text.Json.JsonElement", Description: "Child conditions. Every child supplies op, optionally static literal left/right, pre, and group/type.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeAddConditionTool = class _NativeAddConditionTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "add_condition";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeAddConditionTool.ToolName;
  }
  get EventDisplayName() {
    return "Add Data List Reminder Conditions";
  }
  get Description() {
    return "Replace one Data List reminder's item-trigger conditions with canonical native rows, or pass an empty array to clear them. The tool generates each row key and writes only key, pre, left, op, and right; left and right accept static literal text, while leftField/rightField resolve a trusted Data List field according to the current Form Context Frame. Delegate an omitted dynamic left or right operand to WorkflowExpressionAgent afterwards.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return nativeNotificationConditionInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["notificationId"]);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeNotificationConditionHandler(this.bindings.GetExecutionServices(context)), nativeNotificationConditionParameters);
  }
};
var nativeNotificationConditionInputSchema = `{"type":"object","additionalProperties":false,"required":["notificationId","conditions"],"properties":{"notificationId":{"type":"string","pattern":"^[1-9][0-9]*$"},"conditions":{"type":"array","items":{"$ref":"#/$defs/condition"}}},"$defs":{"condition":{"type":"object","additionalProperties":false,"required":["op"],"properties":{"pre":{"type":"string","enum":["and","or"],"default":"and"},"left":{"type":"string","minLength":1,"description":"Static literal left operand only."},"leftField":{"type":"string","minLength":1,"description":"Trusted Data List field reference for the left operand."},"op":{"type":"string","enum":["isNull","isNotNull","s.=","s.!=","startWith","endWith","contains","notContains","n.=","n.!=","n.>","n.>=","n.<","n.<=","b.=","b.!=","b.isTrue","b.isFalse","dt.=","dt.!=","dt.>","dt.>=","dt.<","dt.<="],"description":"Canonical native operator: string s.= / s.!=; number n.= / n.!= / n.> / n.>= / n.< / n.<=; boolean b.= / b.!=; datetime dt.= / dt.!= / dt.> / dt.>= / dt.< / dt.<=."},"right":{"type":"string","minLength":1,"description":"Static literal right operand only."},"rightField":{"type":"string","minLength":1,"description":"Trusted Data List field reference for the right operand."},"group":{"type":"string","enum":["general","string","number","boolean","datetime"]},"type":{"type":"string","enum":["general","string","number","boolean","datetime"]},"conditions":{"type":"array","items":{"$ref":"#/$defs/condition"}}}}}}`;

// dist/runtime/native-expression-catalog.js
async function getNativeExpressionCatalogJson(context, path2, signal) {
  const document = await tryGetNativeFormulaCatalogJson(context, path2, signal);
  if (document === null)
    throw new NativeChildRuntimeError("InvalidOperationException", `Expression resource '${path2}' was not found.`);
  return document;
}

// dist/runtime/native-expression-context.js
var ns7 = "Akmii.AIBuilder.Engine.Context.";
var string11 = { kind: "string" };
var raw = { kind: "json-element", nullable: true };
var requirementsType4 = { kind: "object", name: ns7 + "WorkflowExpressionAgentRequirements", constructorParameters: true, members: [
  { name: "ExpressionIntent", type: { kind: "json-element" } },
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] }, constructorParameter: false },
  { name: "InitialDefinition", type: raw, constructorParameter: false }
] };
var requirementsWriteType2 = { ...requirementsType4, members: [...requirementsType4.members, { name: "Operation", type: string11 }, { name: "Scope", type: string11 }] };
var stateType5 = { kind: "object", name: ns7 + "WorkflowExpressionAgentState", members: [
  { name: "Definition", type: raw },
  { name: "IsSubmitted", type: { kind: "boolean" } },
  { name: "LoadedSamples", type: { kind: "array", element: string11 }, defaultValue: [] }
] };
var NativeWorkflowExpressionRequirements = class {
  ExpressionIntent;
  Bindings;
  ContextScope;
  InitialDefinition;
  constructor(ExpressionIntent, Bindings, ContextScope = emptyNativeContextScope, InitialDefinition = null) {
    this.ExpressionIntent = ExpressionIntent;
    this.Bindings = Bindings;
    this.ContextScope = ContextScope;
    this.InitialDefinition = InitialDefinition;
  }
  get Operation() {
    return this.InitialDefinition === null ? "create" : "update";
  }
  get Scope() {
    return resolveNativeWorkflowExpressionScope(this.ContextScope);
  }
  get AuthoritativeExpressionMode() {
    return getNativeAuthoritativeExpressionMode(this.ExpressionIntent, this.Bindings.InvariantTextContext);
  }
  get Intent() {
    return parseNativeWorkflowExpressionIntent(this.ExpressionIntent, this.Bindings.InvariantTextContext);
  }
};
var NativeWorkflowExpressionState = class _NativeWorkflowExpressionState {
  Definition;
  InitialDefinition;
  IsSubmitted;
  LoadedSamples;
  constructor(values = {}) {
    this.Definition = values.Definition === void 0 ? null : values.Definition;
    this.InitialDefinition = values.InitialDefinition === void 0 ? null : values.InitialDefinition;
    this.IsSubmitted = values.IsSubmitted ?? false;
    this.LoadedSamples = values.LoadedSamples === void 0 ? [] : values.LoadedSamples;
  }
  WithDefinition(definition) {
    return new _NativeWorkflowExpressionState({ ...this, ...!this.IsSubmitted && this.Definition === null ? { InitialDefinition: definition.clone() } : { Definition: definition.clone() } });
  }
};
function createNativeExpressionRequirementsType(bindings) {
  return {
    name: "WorkflowExpressionAgentRequirements",
    is: (value) => value instanceof NativeWorkflowExpressionRequirements,
    scopedRequirements: (value) => value,
    serialize(value) {
      const projection = {
        get ExpressionIntent() {
          return value.ExpressionIntent;
        },
        get ContextScope() {
          return value.ContextScope;
        },
        get InitialDefinition() {
          return value.InitialDefinition;
        },
        get Operation() {
          return value.Operation;
        },
        get Scope() {
          return value.Scope;
        }
      };
      return serializeNativeJson(projection, requirementsWriteType2, "context");
    },
    deserialize(json25) {
      const value = deserializeNativeJson(json25, requirementsType4, "context");
      return value === null ? null : new NativeWorkflowExpressionRequirements(value.ExpressionIntent, bindings, value.ContextScope, value.InitialDefinition);
    }
  };
}
var nativeExpressionStateType = {
  name: "WorkflowExpressionAgentState",
  is: (value) => value instanceof NativeWorkflowExpressionState,
  serialize(value) {
    const projection = { get Definition() {
      return value.Definition;
    }, get IsSubmitted() {
      return value.IsSubmitted;
    }, get LoadedSamples() {
      return value.LoadedSamples;
    } };
    return serializeNativeJson(projection, stateType5, "context");
  },
  deserialize(json25) {
    const value = deserializeNativeJson(json25, stateType5, "context");
    return value === null ? null : new NativeWorkflowExpressionState(value);
  }
};
function createNativeExpressionContextType(bindings) {
  return {
    name: "WorkflowExpressionAgentContext",
    is: (value) => value instanceof NativeWorkflowExpressionAgentContext,
    serialize: (value) => bindings.SerializeContext(value),
    deserialize: (json25) => bindings.DeserializeContext(json25)
  };
}
function nullReference11() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function lastFrame2(scope2, predicate) {
  const frames3 = scope2.Frames;
  nativeChildNotNull(frames3, "source");
  for (let index = frames3.length - 1; index >= 0; index--)
    if (predicate(frames3[index] ?? nullReference11()))
      return frames3[index];
  return null;
}
function resolveNativeWorkflowExpressionScope(scope2) {
  nativeChildNotNull(scope2, "contextScope");
  const nearest = lastFrame2(scope2, (frame2) => frame2.Kind !== "workflow.expression");
  if (nearest?.Kind === "copilot")
    return "copilot";
  if (nearest?.Kind === "datalist")
    return "list.notification";
  const workflow = lastFrame2(scope2, (frame2) => frame2.Kind === "workflow"), data3 = workflow?.Data;
  if (data3 == null || data3.valueKind !== "Object")
    return "workflow";
  const type3 = data3.tryGetProperty("WorkflowType") ?? data3.tryGetProperty("workflowType");
  return type3?.valueKind === "Number" && tryNativeListJsonInteger(type3, "System.Int32") === 1 ? "list.workflow" : "workflow";
}
function tryGetNativeWorkflowNodeExpressionOwner(scope2) {
  nativeChildNotNull(scope2, "contextScope");
  const frame2 = lastFrame2(scope2, (item) => item.Kind === "workflow.node.expression-owner");
  return frame2?.Data == null ? null : deserializeNativeJson(frame2.Data.getRawText(), nativeWorkflowNodeExpressionOwnerJsonType, "context");
}
function parseChildIntent(taskInput) {
  const element7 = (value) => new NativeJsonElement(serializeNativeJson(value, string11, "default"));
  if (isBuilderWhitespace(taskInput ?? ""))
    return element7("");
  try {
    const value = new NativeJsonElement(taskInput);
    return value.valueKind === "Object" ? value.clone() : element7(taskInput);
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return element7(taskInput);
  }
}
function normalizeNativeExpressionInitialDefinition(source2, mode, parser) {
  if (source2 === null)
    return null;
  let segments;
  if (source2.valueKind === "String") {
    const requireHtml = () => source2.getString() ?? nativeChildArgument("Expression InitialDefinition cannot be null.");
    segments = mode === "email" || parser.ContainsEmailMarkup(requireHtml()) ? parser.ParseEmail(requireHtml()) : parser.Parse(requireHtml());
  } else if (source2.valueKind === "Array" && mode === "flow" || source2.valueKind === "Object" && mode === "email")
    segments = source2.clone();
  else
    nativeChildArgument("Expression InitialDefinition must be HTML, a flow segment array, or an email rich-text document matching ExpressionMode.");
  const content = segments.valueKind === "Object" ? segments.tryGetProperty("content") : void 0;
  if (segments.valueKind === "Array" && segments.getArrayLength() === 0 || content?.valueKind === "Array" && content.getArrayLength() === 0)
    nativeChildArgument("Expression InitialDefinition cannot be empty.");
  return segments;
}
function createNativeWorkflowExpressionChildRequirements(creation2, bindings) {
  const intent = parseChildIntent(creation2.Task.TaskInput), parent = creation2.ParentContext;
  const inherited = bindings.Parents.Copilot.ContextType.is(parent) ? bindings.GetCopilotContextScope(parent) : bindings.Parents.List.ContextType.is(parent) ? bindings.Parents.List.InheritScope(creation2) : bindings.Parents.Workflow.InheritScope(creation2);
  const scope2 = appendNativeContextFrame(appendNativeContextFrames(inherited, creation2.AdditionalContextFrames), createNativeContextFrame("workflow.expression", creation2.TargetObjectKey));
  return new NativeWorkflowExpressionRequirements(intent, bindings, scope2, normalizeNativeExpressionInitialDefinition(creation2.InitialDefinition, getNativeWorkflowExpressionMode(intent, bindings.InvariantTextContext), bindings.InitialHtmlParser));
}
function createNativeWorkflowExpressionRootRequirements(workflow, intent, bindings) {
  nativeChildNotNull(workflow, "workflow");
  const clone = intent.clone();
  return new NativeWorkflowExpressionRequirements(clone, bindings, appendNativeContextFrame(bindings.Parents.CreateRootWorkflowScope(workflow), createNativeContextFrame("workflow.expression", null)));
}
var NativeWorkflowExpressionAgentContext = class extends NativeAgentContextRuntime {
  Bindings;
  static FrameKind = "workflow.expression";
  AgentType = "WorkflowExpressionAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, createNativeExpressionRequirementsType(Bindings), nativeExpressionStateType);
    this.Bindings = Bindings;
  }
  BuildModelInstructions(snapshot) {
    nativeChildNotNull(snapshot, "resourceSnapshot");
    const scope2 = this.Requirements.Scope, owner = tryGetNativeWorkflowNodeExpressionOwner(this.Requirements.ContextScope)?.Type ?? null;
    const catalog = buildNativeExpressionCompactCatalog(getNativeExpressionSchema(snapshot), this.Bindings, scope2, owner), index = buildNativeExpressionCompactSampleIndex(getNativeExpressionSampleIndex(snapshot), scope2);
    const email = this.Requirements.AuthoritativeExpressionMode === "email", sample = email ? getNativeExpressionEmailDefaultSample(snapshot) : getNativeExpressionDefaultSample(snapshot);
    const inputType3 = { kind: "object", name: "System.Object", members: [
      { name: "Context", type: nativeContextFramesJsonType },
      { name: "InitialDefinition", type: raw },
      { name: "ExpressionScope", type: string11 },
      { name: "ExpressionCatalog", type: raw },
      { name: "EmailRichTextSchema", type: raw },
      { name: "ExpressionDefaultSample", type: raw },
      { name: "ExpressionSampleIndex", type: raw }
    ] };
    const input2 = {
      Context: this.Requirements.ContextScope.Frames,
      InitialDefinition: this.Requirements.InitialDefinition?.clone() ?? null,
      ExpressionScope: scope2,
      ExpressionCatalog: catalog,
      EmailRichTextSchema: email ? getNativeExpressionSnapshotJson(snapshot, nativeExpressionResourcePaths.EmailExpressionSchema) : null,
      ExpressionDefaultSample: sample,
      ExpressionSampleIndex: index
    };
    return "Expression Agent trusted inputs (the Intent is the current user message):\n" + serializeNativeJson(input2, inputType3, "context");
  }
};
function createNativeWorkflowExpressionRegistration(bindings) {
  return NativeAgentContextRegistrationRuntime.Create("WorkflowExpressionAgent", (execution, requirements2, state2) => new NativeWorkflowExpressionAgentContext(execution, requirements2, state2, bindings), NativeWorkflowExpressionState, {
    requirementsType: createNativeExpressionRequirementsType(bindings),
    stateType: nativeExpressionStateType,
    getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
    childRequirementsFactory: (creation2) => createNativeWorkflowExpressionChildRequirements(creation2, bindings),
    stateContextIs: (context) => context instanceof NativeWorkflowExpressionAgentContext,
    artifactSource: NativeAgentArtifactSource.ContextStateDefinition
  });
}

// dist/runtime/native-expression-samples-tool.js
function createNativeExpressionSamplesHandler(services) {
  return async (sampleIds, signal) => {
    const requested = [];
    for (const value of sampleIds ?? [])
      if (!isBuilderWhitespace(value ?? "")) {
        const id3 = trimBuilderWhitespace(value);
        if (!requested.includes(id3))
          requested.push(id3);
      }
    if (requested.length < 1 || requested.length > 3)
      nativeChildArgument("Select between one and three unique sample ids.", "sampleIds");
    const index = getNativeExpressionSnapshotJson(services.ResourceSnapshot, nativeExpressionResourcePaths.SampleIndex), scope2 = services.AgentContext.GetRequired(services.ContextType).Requirements.Scope;
    const entries = new NativeJsonDictionary({ kind: "json-element" });
    for (const item of index.getProperty("samples").enumerateArray()) {
      const id3 = item.getProperty("id").getString();
      const clone = item.clone();
      entries.add(id3, clone);
    }
    const loaded = [];
    for (const id3 of requested) {
      const entry = entries.get(id3);
      if (entry === void 0)
        nativeChildArgument(`Expression sample id '${id3}' is not indexed.`, "sampleIds");
      if (!nativeExpressionSampleSupportsScope(entry, scope2))
        nativeChildArgument(`Expression sample id '${id3}' does not support scope '${scope2}'.`, "sampleIds");
      const file = entry.getProperty("file").getString(), sample = await getNativeExpressionCatalogJson(services, `samples/workflow/expression/${file ?? ""}`, signal);
      loaded.push({ id: id3, sample });
    }
    await services.AgentContext.UpdateStateAsync(services.ContextType, (current) => {
      nativeChildNotNull(current.State.LoadedSamples, "first");
      const samples2 = /* @__PURE__ */ new Set([...current.State.LoadedSamples, ...requested]);
      return new NativeWorkflowExpressionState({ ...current.State, LoadedSamples: [...samples2].sort((a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1) });
    }, signal);
    return new NativeToolExecutionResult({ samples: loaded });
  };
}
var nativeExpressionSamplesParameters = [
  { Name: "sampleIds", ClrType: "System.String[]", Description: "One to three exact sample ids from the preloaded Expression sample index.", Optional: false },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeExpressionGetSamplesTool = class _NativeExpressionGetSamplesTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "expression_get_samples";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeExpressionGetSamplesTool.ToolName;
  }
  get EventDisplayName() {
    return "Get Expression Samples";
  }
  get Description() {
    return "Load up to three approved workflow Expression samples selected by exact id from the preloaded sample index.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    return this.bindings.BindHandler(createNativeExpressionSamplesHandler(this.bindings.GetExecutionBindings(context)), nativeExpressionSamplesParameters);
  }
};

// dist/runtime/native-expression-submit-tool.js
var text8 = { kind: "string" };
var variableReferenceType = { kind: "object", name: "System.Object", members: [
  { name: "type", type: text8 },
  { name: "param", type: { kind: "object", name: "System.Object", members: [{ name: "id", type: text8 }] } },
  { name: "label", type: text8 }
] };
var fieldReferenceType = { kind: "object", name: "System.Object", members: ["type", "prop", "label"].map((name) => ({ name, type: text8 })) };
function issue3(issues, code, message2, path2 = "$") {
  issues.push({ code, path: path2, message: message2 });
}
function tryString(source2, first2, second) {
  if (source2.valueKind !== "Object")
    return null;
  const value = source2.tryGetProperty(first2) ?? source2.tryGetProperty(second);
  if (value?.valueKind !== "String")
    return null;
  const string20 = value.getString();
  return string20 === null || isBuilderWhitespace(string20) ? null : string20;
}
function* listFrameFields(scope2) {
  for (const frame2 of nativeListEnumerable(nativeListObject(scope2).Frames))
    if (nativeListObject(frame2).Kind === "datalist") {
      const data3 = frame2.Data;
      if (data3 == null || data3.valueKind !== "Object")
        continue;
      const fields = data3.tryGetProperty("fields") ?? data3.tryGetProperty("Fields");
      if (fields?.valueKind === "Array")
        yield* fields.enumerateArray();
    }
}
var NativeExpressionSubmitHandler = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  number(value) {
    return this.Context.FormatCurrentCultureInt64(BigInt(value));
  }
  async ExecuteAsync(segments, expressionMode = null, signal) {
    const expression = this.Context.AgentContext.GetRequired(this.Context.ContextType);
    let mode, authoritative;
    const argument27 = (error2) => error2 instanceof NativeChildRuntimeError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType) || this.Context.ExceptionIs(error2, "ArgumentException");
    try {
      mode = normalizeNativeWorkflowExpressionMode(expressionMode, this.Context.InvariantTextContext);
    } catch (error2) {
      if (!argument27(error2))
        throw error2;
      return new NativeToolExecutionResult({ accepted: false, issues: [{ code: "EXPRESSION_MODE_INVALID", path: "$.expressionMode", message: error2.message }] });
    }
    try {
      authoritative = expression.Requirements.AuthoritativeExpressionMode;
    } catch (error2) {
      if (!argument27(error2))
        throw error2;
      return new NativeToolExecutionResult({ accepted: false, issues: [{ code: "EXPRESSION_INTENT_MODE_INVALID", path: "$.intent.expressionMode", message: error2.message }] });
    }
    if (authoritative !== null && authoritative !== mode)
      return new NativeToolExecutionResult({ accepted: false, issues: [{ code: "EXPRESSION_MODE_MISMATCH", path: "$.expressionMode", message: `Submitted expressionMode '${mode}' does not match the authoritative intent mode '${authoritative}'.` }] });
    const issues = [];
    this.ValidateCatalogMetadataLeaks(segments, "$", false, false, issues);
    if (issues.length === 0)
      this.ValidateSchema(segments, mode, issues);
    if (issues.length === 0 && mode === "email")
      this.ValidateEmailStructure(segments, issues);
    if (issues.length === 0)
      this.ValidateReferences(segments, expression, mode, issues);
    if (issues.length > 0)
      return new NativeToolExecutionResult({ accepted: false, issues });
    const html = serializeNativeWorkflowExpression(segments, this.Context, mode);
    await this.Context.AgentContext.UpdateStateAsync(this.Context.ContextType, (current) => new NativeWorkflowExpressionState({
      ...current.State,
      Definition: new NativeJsonElement(serializeNativeJson(html, text8, "default")),
      IsSubmitted: true
    }), signal);
    return new NativeToolExecutionResult({ accepted: true, version: this.Context.AgentContext.Current.Version });
  }
  ValidateCatalogMetadataLeaks(value, path2, nested, referenceParam, issues) {
    if (value.valueKind === "Array") {
      let index = 0;
      for (const item of value.enumerateArray()) {
        this.ValidateCatalogMetadataLeaks(item, `${path2}[${this.number(index)}]`, false, false, issues);
        index++;
      }
      return;
    }
    if (value.valueKind !== "Object")
      return;
    if (nested && value.tryGetProperty("label") !== void 0)
      issue3(issues, "NESTED_REFERENCE_LABEL_NOT_ALLOWED", "Nested reference values under param.id must omit label. Keep label only on the outer expression segment and use the catalog nestedReferenceTemplate for the nested value.", path2 + ".label");
    for (const property of value.enumerateObject()) {
      const childPath = path2 + "." + property.name;
      if (["derivedProperties", "derivedPropertySchema", "nestedReferenceTemplate", "segmentTemplate"].includes(property.name))
        issue3(issues, "CATALOG_METADATA_NOT_ALLOWED", `'${property.name}' is Expression Catalog metadata and must not be submitted as part of an expression segment.`, childPath);
      this.ValidateCatalogMetadataLeaks(property.value, childPath, referenceParam && property.name === "id" && property.value.valueKind === "Object", property.name === "param" && property.value.valueKind === "Object", issues);
    }
  }
  ValidateSchema(segments, mode, issues) {
    const schema = getNativeExpressionSnapshotJson(this.Context.ResourceSnapshot, mode === "email" ? nativeExpressionResourcePaths.EmailExpressionSchema : nativeExpressionResourcePaths.ExpressionSchema);
    const result = compileNativeJsonSchemaRaw(schema.getRawText()).evaluateHierarchyText(segments.getRawText());
    if (result.valid)
      return;
    const messages = [];
    for (const detail2 of getNativeSchemaListDetails(result))
      if (!detail2.valid && Object.keys(detail2.errors).length > 0)
        messages.push(...Object.values(detail2.errors));
    issue3(issues, "EXPRESSION_SCHEMA_INVALID", messages.join("; "));
  }
  ValidateReferences(segments, expression, mode, issues) {
    const variables = this.BuildWorkflowVariableWhitelist(expression), userIds = this.BuildWorkflowUserVariableWhitelist(expression), fields = this.BuildListFieldDefinitions(expression.Requirements.ContextScope), fieldKeys2 = this.BuildListFieldWhitelist(expression.Requirements.ContextScope), fixed = this.BuildFixedReferenceWhitelist(expression.Requirements.Scope), allowedTypes = this.BuildAllowedReferenceTypes(expression.Requirements.Scope), constants5 = this.BuildAllowedConstantWhitelist(expression.Requirements.Scope);
    const references = mode === "email" ? enumerateNativeExpressionRichTextReferences(segments) : segments.enumerateArray();
    for (const segment of references) {
      const typeElement = segment.valueKind === "Object" ? segment.tryGetProperty("type") : void 0;
      if (segment.valueKind !== "Object" || typeElement === void 0) {
        if (segment.valueKind === "Object") {
          const value = segment.tryGetProperty("value"), label3 = segment.tryGetProperty("label");
          if (value !== void 0 && label3 !== void 0 && !constants5.has((value.getString() ?? "") + "" + (label3.getString() ?? "")))
            issue3(issues, "REFERENCE_NOT_AVAILABLE", `Expression constant '${label3.getString() ?? ""}' is not available for scope '${expression.Requirements.Scope}'.`);
        }
        continue;
      }
      const type3 = typeElement.getString();
      if (type3 === null || type3 === "text")
        continue;
      this.ValidateNestedWorkflowVariable(segment, userIds, issues);
      this.ValidateNestedListFieldReference(segment, fields, issues);
      this.ValidateTaskReferences(segment, expression.Requirements.ContextScope, false, issues);
      const key2 = nativeExpressionReferenceKey(segment, this.Context), available = allowedTypes.has(type3) && (type3 === "variable" ? variables.has(key2) : ["application", "instance", "list"].includes(type3) ? fixed.has(key2) : type3 === "listitem" ? fieldKeys2.has(key2) : true);
      if (!available)
        issue3(issues, "REFERENCE_NOT_AVAILABLE", `Expression reference '${segment.getProperty("label").getString() ?? ""}' does not match the current Workflow Variables or a fixed Expression Context element.`);
    }
  }
  ValidateTaskReferences(reference2, scope2, nested, issues) {
    if (reference2.valueKind !== "Object")
      return;
    const type3 = reference2.tryGetProperty("type");
    if (type3 !== void 0 && type3.getString() === "task") {
      const param2 = reference2.tryGetProperty("param"), hasParam = param2?.valueKind === "Object";
      if (!hasParam || param2.tryGetProperty("defid")?.valueKind !== "String")
        this.ValidateCurrentTaskReference(reference2, scope2, nested, hasParam, issues);
    }
    const param = reference2.tryGetProperty("param"), id3 = param?.valueKind === "Object" ? param.tryGetProperty("id") : void 0;
    if (id3?.valueKind === "Object")
      this.ValidateTaskReferences(id3, scope2, true, issues);
  }
  ValidateCurrentTaskReference(reference2, scope2, nested, hasParam, issues) {
    const owner = tryGetNativeWorkflowNodeExpressionOwner(scope2);
    if (owner === null || owner.Type !== "MultiAssignmentTask" && owner.Type !== "CandidateTask") {
      issue3(issues, "CURRENT_TASK_CONTEXT_NOT_AVAILABLE", "Current Task Context is available only for expressions owned by a MultiAssignmentTask or CandidateTask node.");
      return;
    }
    if (hasParam) {
      issue3(issues, "CURRENT_TASK_CONTEXT_PARAM_NOT_ALLOWED", "Current Task Context must omit param and defid; use type 'task' with one supported prop.");
      return;
    }
    const property = reference2.tryGetProperty("prop"), prop = property?.valueKind === "String" ? property.getString() : null, expected = prop === null ? void 0 : nativeExpressionCurrentTaskLabels.get(prop);
    if (prop === null || expected === void 0) {
      issue3(issues, "CURRENT_TASK_CONTEXT_PROPERTY_NOT_AVAILABLE", `Current Task Context property '${prop ?? ""}' is not supported. Allowed properties are AssigneeID, DueDate, TaskID, Name, and TaskURL.`);
      return;
    }
    if (nested && prop !== "AssigneeID") {
      issue3(issues, "CURRENT_TASK_CONTEXT_NESTED_PROPERTY_NOT_AVAILABLE", "Only Current Task Context AssigneeID is a User reference that may be nested under another expression property.");
      return;
    }
    if (!nested) {
      const label3 = reference2.tryGetProperty("label");
      if (label3 === void 0 || label3.getString() !== expected)
        issue3(issues, "CURRENT_TASK_CONTEXT_LABEL_INVALID", `Current Task Context property '${prop}' must use label '${expected}'.`);
    }
  }
  ValidateEmailStructure(document, issues) {
    for (const block of document.getProperty("content").enumerateArray()) {
      if (block.getProperty("type").getString() !== "table")
        continue;
      const count = block.getProperty("columns").getArrayLength();
      let index = 0;
      for (const row of block.getProperty("rows").enumerateArray()) {
        const cells = row.getProperty("cells").getArrayLength();
        if (cells !== count)
          issue3(issues, "EMAIL_TABLE_COLUMN_MISMATCH", `Email table row ${this.number(index)} has ${this.number(cells)} cells but the table defines ${this.number(count)} columns.`, `$.content.table.rows[${this.number(index)}].cells`);
        index++;
      }
    }
  }
  BuildAllowedReferenceTypes(scope2) {
    const catalog = this.BuildScopedCatalog(scope2), sources = catalog.getProperty("sources");
    sources.getArrayLength();
    const derived = catalog.getProperty("userDerivedProperties");
    derived.getArrayLength();
    const schemas = catalog.tryGetProperty("derivedPropertySchemas");
    const templates = function* () {
      yield* sources.enumerateArray();
      yield* derived.enumerateArray();
      if (schemas !== void 0)
        for (const property of schemas.enumerateObject())
          yield* property.value.enumerateArray();
    };
    const result = /* @__PURE__ */ new Set();
    for (const item of templates()) {
      const template = item.getProperty("template");
      if (template.tryGetProperty("type") !== void 0)
        result.add(template.getProperty("type").getString());
    }
    return result;
  }
  BuildAllowedConstantWhitelist(scope2) {
    const result = /* @__PURE__ */ new Set(), catalog = this.BuildScopedCatalog(scope2);
    for (const item of catalog.getProperty("sources").enumerateArray()) {
      const template = item.getProperty("template"), value = template.tryGetProperty("value");
      if (value?.valueKind !== "String")
        continue;
      const label3 = template.tryGetProperty("label");
      if (label3?.valueKind === "String" && !template.getRawText().includes("{{"))
        result.add((template.getProperty("value").getString() ?? "") + "" + (template.getProperty("label").getString() ?? ""));
    }
    return result;
  }
  ValidateNestedWorkflowVariable(reference2, userIds, issues) {
    const param = reference2.tryGetProperty("param"), id3 = param?.valueKind === "Object" ? param.tryGetProperty("id") : void 0;
    if (id3?.valueKind !== "Object")
      return;
    const type3 = id3.tryGetProperty("type");
    if (type3 !== void 0 && type3.getString() === "variable") {
      const param2 = id3.tryGetProperty("param"), identifier = param2?.valueKind === "Object" ? param2.tryGetProperty("id") : void 0, variableId = identifier?.valueKind === "String" ? identifier.getString() : null;
      if (variableId === null || !userIds.has(variableId))
        issue3(issues, "REFERENCE_NOT_AVAILABLE", `Nested user Workflow Variable '${variableId ?? ""}' is not available as a user-type variable in the inherited Workflow Context.`);
    }
    this.ValidateNestedWorkflowVariable(id3, userIds, issues);
  }
  ValidateNestedListFieldReference(reference2, fields, issues) {
    if (!this.ContainsReferenceType(reference2, "listitem"))
      return;
    const result = this.TryResolveListFieldReference(reference2, fields);
    if (result.resolution === null) {
      issue3(issues, "LIST_FIELD_REFERENCE_INVALID", result.error);
      return;
    }
    const label3 = reference2.tryGetProperty("label"), actual = label3?.valueKind === "String" ? label3.getString() : null;
    if (actual !== result.resolution.Label)
      issue3(issues, "LIST_FIELD_REFERENCE_INVALID", `List field reference label must be '${result.resolution.Label}', but was '${actual ?? ""}'.`);
  }
  ContainsReferenceType(reference2, expected) {
    if (reference2.valueKind !== "Object")
      return false;
    const type3 = reference2.tryGetProperty("type");
    if (type3 !== void 0 && type3.getString() === expected)
      return true;
    const param = reference2.tryGetProperty("param"), id3 = param?.valueKind === "Object" ? param.tryGetProperty("id") : void 0;
    return id3 !== void 0 && this.ContainsReferenceType(id3, expected);
  }
  TryResolveListFieldReference(reference2, fields) {
    const failure = (error2) => ({ resolution: null, error: error2 });
    const typeElement = reference2.tryGetProperty("type");
    if (typeElement?.valueKind !== "String")
      return failure("Nested List field reference is missing its type.");
    const type3 = typeElement.getString();
    if (type3 === "listitem") {
      const prop2 = reference2.tryGetProperty("prop");
      if (prop2?.valueKind !== "String")
        return failure("Nested List field reference is missing its InternalName prop.");
      const name = prop2.getString();
      let field = null;
      for (const item of fields)
        if (nativeListObject(item).InternalName === name) {
          field = item;
          break;
        }
      if (field === null)
        return failure(`List field InternalName '${name}' is not available in the inherited Data List Context.`);
      return { resolution: { EntityType: this.GetListFieldEntityType(field.Type), Label: "List field:" + field.DisplayName, RootField: field }, error: null };
    }
    const param = reference2.tryGetProperty("param"), id3 = param?.valueKind === "Object" ? param.tryGetProperty("id") : void 0;
    if (id3?.valueKind !== "Object")
      return failure(`List field derived reference '${type3}' is missing a valid nested param.id.`);
    const source2 = this.TryResolveListFieldReference(id3, fields);
    if (source2.resolution === null)
      return source2;
    const valid = source2.resolution;
    if (valid.EntityType !== type3)
      return failure(valid.EntityType === null ? `List field path '${valid.Label}' is a terminal value and cannot be expanded.` : `List field path '${valid.Label}' exposes '${valid.EntityType}' properties, not '${type3}'.`);
    const property = reference2.tryGetProperty("prop"), prop = property?.valueKind === "String" ? property.getString() : "", derived = this.TryResolveDerivedProperty(type3, prop);
    if (derived === null)
      return failure(`Property '${prop}' is not available for List field derived type '${type3}'.`);
    if (type3 === "metadata") {
      const expected = valid.RootField.CategoryId, category2 = param.tryGetProperty("categoryId"), actual = category2?.valueKind === "String" ? category2.getString() : null;
      if (isBuilderWhitespace(expected ?? "") || actual !== expected)
        return failure(`Metadata List field '${valid.RootField.InternalName}' must use its Context Rules.categoryId '${expected ?? ""}'.`);
    }
    return { resolution: { EntityType: derived[0], Label: valid.Label + ":" + derived[1], RootField: valid.RootField }, error: null };
  }
  TryResolveDerivedProperty(type3, prop) {
    switch (type3) {
      case "user":
        switch (prop) {
          case "OrganizationID":
            return ["org", "Department"];
          case "Email":
            return [null, "Email"];
          case "JobGrade":
            return [null, "Job grade"];
          case "LineManager":
            return ["user", "Line Manager"];
          case "LocationID":
            return ["loc", "Location"];
          case "Name":
            return [null, "Name"];
        }
        break;
      case "org":
        switch (prop) {
          case "Manager":
            return ["user", "Manager"];
          case "Name":
            return [null, "Name"];
          case "Parent":
            return ["org", "The superior department"];
        }
        break;
      case "loc":
        switch (prop) {
          case "Addresses":
            return [null, "Address"];
          case "LocationManger":
            return ["user", "Location Management"];
          case "LocationNum":
            return [null, "Location Number"];
          case "Location":
            return [null, "Name"];
          case "PhoneNumber":
            return [null, "Phone"];
        }
        break;
      case "metadata":
        switch (prop) {
          case "Code":
            return [null, "Code"];
          case "Ext":
            return [null, "Extension"];
          case "":
            return [null, "Id"];
          case "Name":
            return [null, "Name"];
        }
        break;
      case "costcenter":
        switch (prop) {
          case "OrgID":
            return [null, "Department"];
          case "Managers":
            return [null, "Manager"];
          case "Name":
            return [null, "Name"];
          case "Code":
            return [null, "Number"];
          case "Status":
            return [null, "Status"];
        }
        break;
    }
    return null;
  }
  GetListFieldEntityType(type3) {
    switch (type3) {
      case "identity-picker":
        return "user";
      case "location-picker":
        return "loc";
      case "metadata":
        return "metadata";
      case "organization-picker":
        return "org";
      case "cost-center-picker":
        return "costcenter";
      default:
        return null;
    }
  }
  TryGetWorkflowContext(scope2) {
    let selected2 = null;
    const frames3 = nativeListObject(scope2).Frames;
    nativeChildNotNull(frames3, "source");
    for (let index = nativeListObject(frames3).length - 1; index >= 0; index--) {
      const frame2 = nativeListObject(frames3[index]);
      if (frame2.Kind === "workflow") {
        selected2 = frame2;
        break;
      }
    }
    return selected2?.Data?.valueKind === "Object" ? deserializeNativeJson(selected2.Data.getRawText(), nativeFormulaWorkflowFrameJsonType, "context") : null;
  }
  BuildWorkflowVariableWhitelist(expression) {
    const workflow = this.TryGetWorkflowContext(expression.Requirements.ContextScope), result = /* @__PURE__ */ new Set();
    if (workflow?.Variables == null)
      return result;
    for (const variable of nativeListEnumerable(workflow.Variables.Basic)) {
      const source2 = nativeListObject(variable), id3 = source2.Id, label3 = this.BuildWorkflowVariableLabel(source2.Name);
      result.add(nativeExpressionReferenceKey(new NativeJsonElement(serializeNativeJson({ type: "variable", param: { id: id3 }, label: label3 }, variableReferenceType, "default")), this.Context));
    }
    return result;
  }
  BuildWorkflowUserVariableWhitelist(expression) {
    const workflow = this.TryGetWorkflowContext(expression.Requirements.ContextScope), result = /* @__PURE__ */ new Set();
    if (workflow?.Variables == null)
      return result;
    for (const variable of nativeListEnumerable(workflow.Variables.Basic))
      if (nativeListObject(variable).Type === "user")
        result.add(variable.Id);
    return result;
  }
  BuildListFieldDefinitions(scope2) {
    const result = [];
    for (const field of listFrameFields(scope2)) {
      const name = tryString(field, "InternalName", "internalName");
      if (name === null)
        continue;
      const display = tryString(field, "DisplayName", "displayName");
      if (display === null)
        continue;
      const type3 = tryString(field, "Type", "type");
      if (type3 === null)
        continue;
      const rules = field.tryGetProperty("Rules") ?? field.tryGetProperty("rules"), category2 = rules?.valueKind === "Object" ? rules.tryGetProperty("categoryId") ?? rules.tryGetProperty("CategoryId") : void 0;
      result.push({ InternalName: name, DisplayName: display, Type: type3, CategoryId: category2?.valueKind === "String" ? category2.getString() : null });
    }
    return result;
  }
  BuildListFieldWhitelist(scope2) {
    const result = /* @__PURE__ */ new Set();
    for (const field of listFrameFields(scope2)) {
      const name = tryString(field, "InternalName", "internalName");
      if (name === null)
        continue;
      const display = tryString(field, "DisplayName", "displayName");
      if (display === null)
        continue;
      result.add(nativeExpressionReferenceKey(new NativeJsonElement(serializeNativeJson({ type: "listitem", prop: name, label: "List field:" + display }, fieldReferenceType, "default")), this.Context));
    }
    return result;
  }
  BuildFixedReferenceWhitelist(scope2) {
    const result = /* @__PURE__ */ new Set(), catalog = this.BuildScopedCatalog(scope2);
    for (const source2 of catalog.getProperty("sources").enumerateArray()) {
      const value = source2.getProperty("template");
      if (value.tryGetProperty("type") === void 0)
        continue;
      const label3 = value.tryGetProperty("label");
      if (label3 === void 0 || value.getRawText().includes("{{") || label3.getString() === null)
        continue;
      result.add(nativeExpressionReferenceKey(value, this.Context));
    }
    return result;
  }
  BuildScopedCatalog(scope2) {
    return buildNativeExpressionCompactCatalog(getNativeExpressionSchema(this.Context.ResourceSnapshot), this.Context, scope2, tryGetNativeWorkflowNodeExpressionOwner(this.Context.AgentContext.GetRequired(this.Context.ContextType).Requirements.ContextScope)?.Type ?? null);
  }
  BuildWorkflowVariableLabel(name) {
    const prefix2 = "Workflow Variables:";
    return nativeListObject(name).startsWith(prefix2) ? name : prefix2 + name;
  }
};
var nativeExpressionSubmitParameters = [
  { Name: "segments", ClrType: "System.Text.Json.JsonElement", Description: "The complete definition: a non-empty segment array in flow mode, or a rich-text document object in email mode.", Optional: false },
  { Name: "expressionMode", ClrType: "System.String", Description: "Final serialization mode. Use 'email' only when the intent explicitly targets isEmailExpr or an email body; otherwise use 'flow'.", Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var NativeExpressionSubmitTool = class _NativeExpressionSubmitTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "expression_submit";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeExpressionSubmitTool.ToolName;
  }
  get EventDisplayName() {
    return "Submit Expression";
  }
  get Description() {
    return "Validate and persist one complete workflow Expression definition. Flow mode accepts the legacy segment array. Email mode accepts a rich-text document with paragraphs, lists, tables, marks, and structured references. Select email only for an explicitly requested isEmailExpr or email body; recipient Email fields, to, cc, and subject remain flow.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const handler = new NativeExpressionSubmitHandler(this.bindings.GetExecutionBindings(context));
    return this.bindings.BindHandler((segments, mode, signal) => handler.ExecuteAsync(segments, mode, signal), nativeExpressionSubmitParameters);
  }
};

// dist/runtime/native-expression-tool-set.js
var NativeWorkflowExpressionAgentToolSet = class {
  Name = "WorkflowExpressionAgentToolSet";
  Bindings;
  constructor(platform) {
    this.Bindings = [
      platform.CreateBinding(new NativeExpressionGetSamplesTool(platform.Samples).CreateRegistration(), ["WorkflowExpressionAgent"]),
      platform.CreateBinding(new NativeExpressionSubmitTool(platform.Submit).CreateRegistration(), ["WorkflowExpressionAgent"])
    ];
  }
};

// dist/runtime/native-workflow-node-delegation-text.js
function findNativeWorkflowNodeInvalidUnicode(value, primitives) {
  if (value !== null)
    for (let index = 0; index < value.length; index++) {
      const current = value.charCodeAt(index);
      if (current === 65533)
        return { index, codePoint: "U+FFFD" };
      if (primitives.IsHighSurrogate(current)) {
        if (index + 1 < value.length && primitives.IsLowSurrogate(value.charCodeAt(index + 1))) {
          index++;
          continue;
        }
        return { index, codePoint: "U+" + primitives.FormatInt32Hex4(current) };
      }
      if (primitives.IsLowSurrogate(current))
        return { index, codePoint: "U+" + primitives.FormatInt32Hex4(current) };
    }
  return null;
}
function validateNativeWorkflowNodeDelegationText(task, title, primitives) {
  for (const [parameter2, value] of [["task", task], ["title", title]]) {
    const invalid69 = findNativeWorkflowNodeInvalidUnicode(value, primitives);
    if (invalid69 !== null)
      return NativeToolExecutionResult.Reject("invalid_unicode_in_workflow_node_delegation", `Delegation parameter '${parameter2}' contains invalid Unicode text. Rebuild it from the authoritative workflow requirements and retry; do not copy the rejected text.`, { parameter: parameter2, index: invalid69.index, codePoint: invalid69.codePoint });
  }
  return null;
}

// dist/runtime/native-workflow-node-expression-tools.js
var string12 = { kind: "string" };
var continuationType2 = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.WorkflowNodesDelegateExpressionTool+ContinuationState", constructorParameters: true, members: [
  ...["Alias", "Path", "TargetKey", "ExpectedArtifactType", "ChildRunId", "ExpressionMode", "CacheKey"].map((name) => ({ name, type: string12 })),
  { name: "ReplaceExisting", type: { kind: "boolean" } }
] };
function copy(dictionary6) {
  nativeChildNotNull(dictionary6, "dictionary");
  return new Map(dictionary6);
}
function set2(dictionary6, key2, value) {
  nativeChildNotNull(key2, "key");
  dictionary6.set(key2, value);
}
function remove(dictionary6, key2) {
  nativeChildNotNull(key2, "key");
  dictionary6.delete(key2);
}
function argument8(error2, services) {
  return error2 instanceof NativeChildRuntimeError && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType) || services.ExceptionIs(error2, "ArgumentException");
}
async function delegateNativeWorkflowNodeExpression(services, alias, path2, task, cacheKey = null, replaceExisting = false, title = null, signal) {
  const current = getInitializedNativeWorkflowNodeContext(services.AgentContext, services.ContextType);
  alias = trimBuilderWhitespace(nativeListObject(alias));
  path2 = trimBuilderWhitespace(nativeListObject(path2));
  task = trimBuilderWhitespace(nativeListObject(task));
  cacheKey = isBuilderWhitespace(cacheKey ?? "") ? null : trimBuilderWhitespace(cacheKey);
  if (alias.length === 0 || path2.length === 0 || task.length === 0)
    return NativeToolExecutionResult.Reject("invalid_expression_delegation_input", "alias, path, and task must be non-empty strings.");
  const invalid69 = validateNativeWorkflowNodeDelegationText(task, title, services);
  if (invalid69 !== null)
    return invalid69;
  let reference2;
  try {
    reference2 = requireNativeWorkflowNodeReference(current.State, alias);
  } catch (error2) {
    if (!argument8(error2, services))
      throw error2;
    return NativeToolExecutionResult.Reject("expression_target_not_found", error2.message, { alias, path: path2 });
  }
  const contract4 = await loadNativeWorkflowNodeBuildContract(services.ResourceCatalog, nativeListObject(reference2).StencilId, services.ContractPrimitives, signal), schemaPath = normalizeNativeWorkflowNodeExpressionSchemaPath(path2), kind2 = getNativeWorkflowNodeExpressionKind(contract4, schemaPath);
  if (kind2 === NativeWorkflowNodeExpressionKind.None)
    return NativeToolExecutionResult.Reject("expression_path_not_allowed", `Path '${path2}' is not an isFlowExpr or isEmailExpr path for workflow node '${reference2.StencilId ?? ""}'.`, { alias, path: path2, nodeType: reference2.StencilId });
  const graph = parseNativeWorkflowNodeGraph(current.State.Definition, current.Bindings.JsonDomHashContext), element7 = findNativeWorkflowNodeGraphElement(nativeListObject(graph.get("nodes")).asArray(), reference2.Id), properties3 = element7.get("properties")?.asObject();
  if (properties3 == null)
    throw new NativeChildRuntimeError("InvalidDataException", `Workflow element '${alias}' has no properties object.`);
  let owner, property;
  try {
    [owner, property] = resolveNativeWorkflowNodeExpressionOwner(properties3, path2);
  } catch (error2) {
    if (!argument8(error2, services))
      throw error2;
    return NativeToolExecutionResult.Reject("expression_target_unresolved", error2.message, { alias, path: path2, nodeType: reference2.StencilId });
  }
  if (isNativeWorkflowTaskAssignmentExpressionPath(path2, "title|value") && owner.get("method")?.getValue(nativeJsonDomTypes.string) === "direct")
    return NativeToolExecutionResult.Reject("direct_assignment_expression_not_allowed", `Assignment target '${alias}:${path2}' uses method 'direct'; preserve its trusted user ID and display title without delegating WorkflowExpressionAgent.`, { alias, path: path2, nodeType: reference2.StencilId });
  const mode = nativeWorkflowNodeExpressionKindMode(kind2), target2 = alias + ":" + path2;
  for (const value of nativeListObject(current.State.PendingExpressionTargets).values())
    if (value === target2)
      return NativeToolExecutionResult.Reject("expression_target_delegation_pending", `Expression target '${target2}' already has a pending WorkflowExpressionAgent delegation.`, { alias, path: path2 });
  const existing = owner.get(property), existingValue = existing instanceof NativeJsonDomValue ? existing.tryGetValue(nativeJsonDomTypes.string) : null, html = existingValue?.success && !isBuilderWhitespace(existingValue.value ?? "") ? existingValue.value : null;
  let required3 = false;
  for (const value of nativeListEnumerable(current.State.RequiredExpressionTargets))
    if (value === target2) {
      required3 = true;
      break;
    }
  if (html !== null && !replaceExisting && !required3) {
    const applied = nativeListObject(current.State.AppliedExpressionBindings);
    if (applied.has(target2))
      return new NativeToolExecutionResult({ delegated: false, alreadyApplied: true, alias, path: path2, expressionArtifactRunId: applied.get(target2) });
    return NativeToolExecutionResult.Reject("expression_target_already_populated", `Expression target '${target2}' already contains a trusted value. Set replaceExisting to true only for an intentional edit.`, { alias, path: path2, expressionKind: nativeWorkflowNodeExpressionKindName(kind2) });
  }
  if (html === null && cacheKey !== null && nativeListObject(current.State.ExpressionCache).has(cacheKey)) {
    const cached = nativeListObject(current.State.ExpressionCache.get(cacheKey));
    if (cached.ExpressionMode !== mode)
      return NativeToolExecutionResult.Reject("expression_cache_mode_mismatch", `Expression cache key '${cacheKey}' was created for mode '${cached.ExpressionMode ?? ""}', not '${mode}'.`, { alias, path: path2, cacheKey, expressionMode: mode, cachedExpressionMode: cached.ExpressionMode });
    await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => {
      const targets = copy(context.State.PendingExpressionTargets);
      set2(targets, cached.ArtifactRunId, target2);
      return context.State.With({ PendingExpressionTargets: targets });
    }, signal);
    await applyNativeWorkflowNodeValidatedExpressionArtifact(services.AgentContext, services, alias, path2, cached.ArtifactRunId, { ContentHash: cached.ContentHash, Html: cached.Html }, null, signal);
    return new NativeToolExecutionResult({ delegated: false, cacheHit: true, cacheKey, expressionArtifactRunId: cached.ArtifactRunId, alias, path: path2, expressionKind: nativeWorkflowNodeExpressionKindName(kind2), expressionMode: mode, applied: true });
  }
  const intent = new NativeJsonDomObject([
    ["expressionMode", NativeJsonDomValue.create(mode, nativeJsonDomTypes.string, void 0, current.Bindings.JsonDomHashContext)],
    ["requirement", NativeJsonDomValue.create(task, nativeJsonDomTypes.string, void 0, current.Bindings.JsonDomHashContext)]
  ], void 0, current.Bindings.JsonDomHashContext), input2 = intent.toJsonString("default");
  const child3 = services.ChildFactory.AgentRegistry.GetRequired("WorkflowExpressionAgent"), delegation = services.AgentContext.GetRequired(services.ContextType);
  const sequence2 = await createNativeChildAgentSequence(services.ChildFactory, [nativeChildAgentRequest({
    AgentType: "WorkflowExpressionAgent",
    UserMessage: input2,
    DisplayTitle: isBuilderWhitespace(title ?? "") ? child3.Name : trimBuilderWhitespace(title),
    TargetObjectKey: target2,
    InitialDefinition: html === null ? null : new NativeJsonElement(serializeNativeJson(html, string12, "default")),
    AdditionalContextFrames: [NativeWorkflowNodeAgentContext.CreateReferencesFrame(delegation.State, delegation.Bindings), createNativeContextFrame("workflow.node.expression-owner", reference2.Id, { value: { Alias: alias, Id: reference2.Id, Type: reference2.StencilId, Path: path2 }, type: nativeWorkflowNodeExpressionOwnerJsonType })]
  })], signal);
  const ids = sequence2.ChildRunIds;
  if (ids.length !== 1)
    throw new NativeChildRuntimeError("InvalidOperationException", ids.length === 0 ? "Sequence contains no elements" : "Sequence contains more than one element");
  const childKey = String(ids[0]);
  await services.AgentContext.UpdateStateAsync(services.ContextType, (context) => {
    const targets = copy(context.State.PendingExpressionTargets);
    set2(targets, childKey, target2);
    const cache = copy(context.State.PendingExpressionCacheRequests), failures = copy(context.State.ExpressionDelegationFailures);
    failures.delete(target2);
    if (html === null && cacheKey !== null && !replaceExisting)
      set2(cache, childKey, { CacheKey: cacheKey, ExpressionMode: mode });
    return context.State.With({ PendingExpressionTargets: targets, PendingExpressionCacheRequests: cache, ExpressionDelegationFailures: failures });
  }, signal);
  const state2 = { Alias: alias, Path: path2, TargetKey: target2, ExpectedArtifactType: child3.OutputArtifactType, ChildRunId: childKey, ExpressionMode: mode, CacheKey: cacheKey, ReplaceExisting: replaceExisting };
  return NativeToolExecutionResult.WaitForChildAgents(sequence2, { value: state2, type: continuationType2 }, services.ResultSerializer);
}
async function completeWithWarning(services, state2, code, message2, signal) {
  await services.AgentContext.UpdateStateAsync(services.ContextType, (current) => {
    const targets = copy(current.State.PendingExpressionTargets), cache = copy(current.State.PendingExpressionCacheRequests), failures = copy(current.State.ExpressionDelegationFailures);
    set2(failures, state2.TargetKey, { Code: code, Message: message2, ChildRunId: state2.ChildRunId });
    const required3 = new Set(nativeListEnumerable(current.State.RequiredExpressionTargets));
    remove(targets, state2.ChildRunId);
    remove(cache, state2.ChildRunId);
    required3.delete(state2.TargetKey);
    return current.State.With({ PendingExpressionTargets: targets, PendingExpressionCacheRequests: cache, RequiredExpressionTargets: [...required3].sort((a, b) => a === b ? 0 : a === null ? -1 : b === null ? 1 : a < b ? -1 : 1), ExpressionDelegationFailures: failures });
  }, signal);
  return new NativeToolExecutionResult({ delegated: true, applied: false, alias: state2.Alias, path: state2.Path, expressionArtifactRunId: state2.ChildRunId, warning: { code, message: message2 } });
}
async function resumeNativeWorkflowNodeExpression(services, resume, signal) {
  const state2 = deserializeNativeJson(resume.ContinuationState.getRawText(), continuationType2, "default");
  if (state2 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow expression delegation continuation state is invalid.");
  const children = nativeListObject(resume.ChildResults);
  if (children.length !== 1)
    throw new NativeChildRuntimeError("InvalidDataException", "Workflow expression delegation must receive exactly one child result.");
  const child3 = nativeListObject(children[0]);
  if (!child3.IsSuccessful || child3.Artifact === null)
    return completeWithWarning(services, state2, child3.ErrorCode ?? "workflow_expression_agent_failed", child3.ErrorMessage ?? "WorkflowExpressionAgent did not produce a completed expression.", signal);
  if (child3.Artifact.ArtifactType !== state2.ExpectedArtifactType)
    return completeWithWarning(services, state2, "unexpected_workflow_expression_artifact", `WorkflowExpressionAgent returned Artifact type '${child3.Artifact.ArtifactType}', expected '${state2.ExpectedArtifactType ?? ""}'.`, signal);
  const [targetKey2, stateChanged] = await new NativeWorkflowNodeExpressionArtifactApplicator(services).ApplyAsync(services.AgentContext, child3.Artifact, state2.TargetKey, signal);
  return new NativeToolExecutionResult({ delegated: true, applied: true, alias: state2.Alias, path: state2.Path, expressionArtifactRunId: state2.ChildRunId, expressionMode: state2.ExpressionMode, cacheKey: state2.CacheKey, replaceExisting: state2.ReplaceExisting, targetKey: targetKey2, stateChanged });
}
async function applyNativeWorkflowNodeLegacyExpression(services, alias, path2, artifactRunId, signal) {
  const current = getInitializedNativeWorkflowNodeContext(services.AgentContext, services.ContextType);
  alias = trimBuilderWhitespace(nativeListObject(alias));
  path2 = trimBuilderWhitespace(nativeListObject(path2));
  const runId2 = services.Numbers.TryParseInt64(artifactRunId);
  if (runId2 === null || runId2 <= 0n)
    nativeChildArgument("expressionArtifactRunId must be a positive integer.", "expressionArtifactRunId");
  const key2 = String(runId2), artifacts = nativeListObject(current.State.PendingExpressionArtifacts);
  if (!artifacts.has(key2))
    nativeChildArgument(`Validated Expression Artifact '${key2}' is not pending for this WorkflowNodeAgent.`, "expressionArtifactRunId");
  const artifact = artifacts.get(key2), target2 = alias + ":" + path2, targets = nativeListObject(current.State.PendingExpressionTargets);
  if (!targets.has(key2) || targets.get(key2) !== target2)
    nativeChildArgument(`Expression Artifact '${key2}' is not delegated for target '${target2}'.`, "expressionArtifactRunId");
  const reference2 = nativeListObject(requireNativeWorkflowNodeReference(current.State, alias)), contract4 = await loadNativeWorkflowNodeBuildContract(services.ResourceCatalog, reference2.StencilId, services.ContractPrimitives, signal), schemaPath = normalizeNativeWorkflowNodeExpressionSchemaPath(path2), kind2 = getNativeWorkflowNodeExpressionKind(contract4, schemaPath);
  if (kind2 === NativeWorkflowNodeExpressionKind.None)
    nativeChildArgument(`Path '${path2}' is not an isFlowExpr or isEmailExpr path for workflow node '${reference2.StencilId ?? ""}'.`, "path");
  await applyNativeWorkflowNodeValidatedExpressionArtifact(services.AgentContext, services, alias, path2, key2, artifact, null, signal);
  return new NativeToolExecutionResult({ applied: true, alias, path: path2, expressionArtifactRunId: key2, version: services.AgentContext.Current.Version });
}
var delegateParameters = [
  ...["alias", "path", "task"].map((Name) => ({ Name, ClrType: "System.String", Description: null, Optional: false })),
  { Name: "cacheKey", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  { Name: "replaceExisting", ClrType: "System.Boolean", Description: null, Optional: true, DefaultValue: false },
  { Name: "title", ClrType: "System.String", Description: null, Optional: true, DefaultValue: null },
  { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }
];
var applyParameters = [...["alias", "path", "expressionArtifactRunId"].map((Name) => ({ Name, ClrType: "System.String", Description: null, Optional: false })), { Name: "cancellationToken", ClrType: "System.Threading.CancellationToken", Description: null, Optional: true }];
var NativeWorkflowNodesDelegateExpressionTool = class _NativeWorkflowNodesDelegateExpressionTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_delegate_expression";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesDelegateExpressionTool.ToolName;
  }
  get EventDisplayName() {
    return "Delegate Workflow Node Expression";
  }
  get Description() {
    return "Delegate one workflow expression for an existing workflow-node isFlowExpr or isEmailExpr path. isEmailExpr is the rich-text email-body variant and produces the same validated HTML Artifact. Set the same cacheKey for creation targets that require exactly the same complete expression. Current Task Context is available only when this target belongs to CandidateTask or MultiAssignmentTask; its Assignee is a User root that supports every Schema-defined User property without a defid. For task-assignment entries in usertaskassignment or reminder notifyrules.to, delegate only the value path; its validated assignee expression is copied to the sibling title deterministically. For a dynamic assignee, use method expression with empty value/title placeholders and delegate the value path. Preserve the exact complete ordered relationship path from the approved requirement verbatim: Applicant Department Manager means Applicant -> Department -> Manager, while Applicant Line Manager means Applicant -> LineManager, and the two must never be substituted. Do not add parenthetical clarifications, synonyms, aliases, or inferred properties to the delegated task. InstanceContext.Applicant is a platform-owned fixed reference rooted at ApplicantUserID; Schema-supported Applicant properties and paths, including LineManager and Department -> Manager, do not require an applicantInfo control ID/name/value type or tenant-specific property metadata. Never request those values from the user and never treat their absence as a dependency. Existing populated targets are idempotent and are not overwritten unless replaceExisting is true; omit cacheKey when replacing. Describe exactly one expression in natural language. Use exact Workflow variable names from Context Frames (include the ID when ambiguous). Only for tenant-specific Metadata, a named Task, Position, Collection Item, Sublist, or other external references not defined by the Workflow Expression Schema and not confirmed by Context, include the real ID, name, value type, and property; a Sublist also requires its list-variable ID as ctx. Never guess tenant-specific reference metadata. This delegation may be queued after add/connect in the same model response only when alias and concrete indexed path are already determined; its child-Agent continuation completes before later queued calls execute.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["alias","path","task"],"properties":{"alias":{"type":"string","minLength":1},"path":{"type":"string","minLength":1},"task":{"type":"string","minLength":1},"cacheKey":{"type":"string","pattern":"^[a-z0-9][a-z0-9._:-]{0,199}$"},"replaceExisting":{"type":"boolean","default":false},"title":{"type":"string","minLength":1,"maxLength":200}}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((...args) => delegateNativeWorkflowNodeExpression(services, ...args), delegateParameters);
  }
  CreateContinuationHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindContinuation((resume, signal) => resumeNativeWorkflowNodeExpression(services, resume, signal));
  }
};
var NativeWorkflowNodesApplyExpressionTool = class _NativeWorkflowNodesApplyExpressionTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "workflow_nodes_apply_expression";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeWorkflowNodesApplyExpressionTool.ToolName;
  }
  get EventDisplayName() {
    return "Apply Workflow Node Expression";
  }
  get Description() {
    return "Recover a legacy pending WorkflowExpressionAgent Artifact for an isFlowExpr or isEmailExpr path. Successful expression delegations are applied automatically and do not require this tool.";
  }
  get AgentContextType() {
    return this.bindings.GetAgentContextType();
  }
  get InputSchemaJson() {
    return '{"type":"object","additionalProperties":false,"required":["alias","path","expressionArtifactRunId"],"properties":{"alias":{"type":"string","minLength":1},"path":{"type":"string","minLength":1},"expressionArtifactRunId":{"type":"string","pattern":"^[1-9][0-9]*$"}}}';
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, null);
  }
  CreateHandler(context) {
    const services = this.bindings.GetExecutionBindings(context);
    return this.bindings.BindHandler((...args) => applyNativeWorkflowNodeLegacyExpression(services, ...args), applyParameters);
  }
};

// dist/runtime/native-service-portal-context.js
var string13 = { kind: "string" };
var element6 = { kind: "json-element" };
var invalid10 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeServicePortalAgentRequirements = class {
  ContextScope;
  Context;
  ExistingPortal;
  UploadedImages;
  ApprovedDomain;
  ApprovedType;
  ApprovedStatus;
  ApprovedSections;
  constructor(values = {}) {
    this.ContextScope = values.ContextScope === void 0 ? emptyNativeContextScope : values.ContextScope;
    this.Context = values.Context === void 0 ? new NativeJsonDictionary(element6) : values.Context;
    this.ExistingPortal = values.ExistingPortal === void 0 ? null : values.ExistingPortal;
    this.UploadedImages = values.UploadedImages === void 0 ? [] : values.UploadedImages;
    this.ApprovedDomain = values.ApprovedDomain === void 0 ? null : values.ApprovedDomain;
    this.ApprovedType = values.ApprovedType === void 0 ? null : values.ApprovedType;
    this.ApprovedStatus = values.ApprovedStatus === void 0 ? null : values.ApprovedStatus;
    this.ApprovedSections = values.ApprovedSections === void 0 ? null : values.ApprovedSections;
  }
};
var NativeServicePortalAgentState = class _NativeServicePortalAgentState {
  PortalConfiguration;
  AppliedChildArtifacts;
  PendingForms;
  UserFormIds;
  CompletedUserFormKeys;
  ExecutionScope;
  SavedConfiguration;
  NativeCreation;
  NativeCreateStarted;
  InitializationInput;
  SectionInputs;
  DeferredSectionInputs;
  PendingWrites;
  ScopedResourceWrite;
  SavedObjects;
  ExecutionResult;
  #bindings;
  constructor(bindings, values = {}) {
    this.#bindings = bindings;
    this.PortalConfiguration = values.PortalConfiguration === void 0 ? null : values.PortalConfiguration;
    this.AppliedChildArtifacts = values.AppliedChildArtifacts === void 0 ? new NativeJsonDictionary(string13) : values.AppliedChildArtifacts;
    this.PendingForms = values.PendingForms === void 0 ? new NativeJsonDictionary(nativePortalUserFormOperationJsonType) : values.PendingForms;
    this.UserFormIds = values.UserFormIds === void 0 ? new NativeJsonDictionary(string13) : values.UserFormIds;
    this.CompletedUserFormKeys = values.CompletedUserFormKeys === void 0 ? [] : values.CompletedUserFormKeys;
    this.ExecutionScope = values.ExecutionScope === void 0 ? null : values.ExecutionScope;
    this.SavedConfiguration = values.SavedConfiguration === void 0 ? null : values.SavedConfiguration;
    this.NativeCreation = values.NativeCreation === void 0 ? null : values.NativeCreation;
    this.NativeCreateStarted = values.NativeCreateStarted === void 0 ? false : values.NativeCreateStarted;
    this.InitializationInput = values.InitializationInput === void 0 ? null : values.InitializationInput;
    this.SectionInputs = values.SectionInputs === void 0 ? new NativeJsonDictionary(element6) : values.SectionInputs;
    this.DeferredSectionInputs = values.DeferredSectionInputs === void 0 ? new NativeJsonDictionary(element6) : values.DeferredSectionInputs;
    this.PendingWrites = values.PendingWrites === void 0 ? new NativeJsonDictionary(element6) : values.PendingWrites;
    this.ScopedResourceWrite = values.ScopedResourceWrite === void 0 ? false : values.ScopedResourceWrite;
    this.SavedObjects = values.SavedObjects === void 0 ? [] : values.SavedObjects;
    this.ExecutionResult = values.ExecutionResult === void 0 ? null : values.ExecutionResult;
  }
  get SaveStatus() {
    return nativeListObject(this.PendingWrites).size > 0 ? "pending_confirmation" : nativeListObject(this.SavedObjects).length > 0 ? "saved_verified" : "already_matches";
  }
  get Definition() {
    return this.ExecutionResult !== null ? new NativeJsonElement(serializeNativeJson(this.ExecutionResult, this.#bindings.JsonTypes.ExecutionResult, "context"), { maxDepth: 224 }) : this.PortalConfiguration !== null || this.NativeCreateStarted ? this.CreateResumeDefinition() : null;
  }
  CreateResumeDefinition() {
    return new NativeJsonElement(serializeNativeJson(new NativeServicePortalResumeDefinition(this), this.#bindings.JsonTypes.ResumeDefinition, "context"), { maxDepth: 224 });
  }
  WithDefinition(definition) {
    const resume = definition.tryGetProperty("ResumeState");
    if (resume !== void 0)
      return createNativeServicePortalAgentStateType(this.#bindings).deserialize(resume.getRawText()) ?? invalid10("The Portal resume state is invalid.");
    const portal = deserializeNativeJson(definition.getRawText(), this.#bindings.JsonTypes.PortalDefinition, "context") ?? invalid10("The Portal draft is invalid.");
    return new _NativeServicePortalAgentState(this.#bindings, { ...this, PortalConfiguration: this.#bindings.MaterializeClrValue(portal, this.#bindings.JsonTypes.PortalDefinition) });
  }
};
function createNativeServicePortalAgentRequirementsType(bindings) {
  const types2 = bindings.JsonTypes;
  return {
    name: "ServicePortalAgentRequirements",
    is: (value) => value instanceof NativeServicePortalAgentRequirements,
    scopedRequirements: (value) => value,
    serialize: (value) => writeNativeServicePortalAgentRequirements(value, types2),
    deserialize: (json25) => {
      const value = readNativeServicePortalAgentRequirements(json25, types2);
      if (value === null)
        return null;
      return materializeRequirements(value, bindings);
    }
  };
}
function materializeRequirements(value, bindings) {
  const types2 = bindings.JsonTypes;
  return new NativeServicePortalAgentRequirements({
    ...value,
    ContextScope: bindings.MaterializeClrValue(value.ContextScope, nativeContextScopeChainJsonType),
    ExistingPortal: bindings.MaterializeClrValue(value.ExistingPortal, types2.PortalDefinition),
    UploadedImages: bindings.MaterializeClrValue(value.UploadedImages, { kind: "array", element: types2.ImageAttachment, collection: "System.Collections.Generic.IReadOnlyList`1" }),
    ApprovedSections: bindings.MaterializeClrValue(value.ApprovedSections, types2.Sections)
  });
}
function createNativeServicePortalAgentStateType(bindings) {
  const types2 = bindings.JsonTypes;
  return {
    name: "ServicePortalAgentState",
    is: (value) => value instanceof NativeServicePortalAgentState,
    serialize: (value) => writeNativeServicePortalAgentState(value, types2),
    deserialize: (json25) => {
      const value = readNativeServicePortalAgentState(json25, types2);
      if (value === null)
        return null;
      return new NativeServicePortalAgentState(bindings, {
        ...value,
        PortalConfiguration: bindings.MaterializeClrValue(value.PortalConfiguration, types2.PortalDefinition),
        ExecutionScope: bindings.MaterializeClrValue(value.ExecutionScope, nativeApplicationScopeJsonType),
        SavedConfiguration: bindings.MaterializeClrValue(value.SavedConfiguration, types2.PortalDefinition),
        NativeCreation: bindings.MaterializeClrValue(value.NativeCreation, types2.PortalDefinition),
        SavedObjects: bindings.MaterializeClrValue(value.SavedObjects, { kind: "array", element: types2.SavedObject, collection: "System.Collections.Generic.IReadOnlyList`1" }),
        ExecutionResult: bindings.MaterializeClrValue(value.ExecutionResult, types2.ExecutionResult)
      });
    }
  };
}
var existingFormsJsonType = { kind: "array", element: { kind: "object", name: "System.AnonymousType", members: [
  { name: "formId", type: string13 },
  { name: "title", type: string13 }
] }, collection: "System.Collections.Generic.IEnumerable`1" };
var NativeServicePortalAgentContext = class _NativeServicePortalAgentContext extends NativeAgentContextRuntime {
  Bindings;
  AgentType = "ServicePortalAgent";
  constructor(execution, requirements2, state2, Bindings) {
    super(execution, requirements2, state2, createNativeServicePortalAgentRequirementsType(Bindings), createNativeServicePortalAgentStateType(Bindings), Bindings.JsonDomHashContext, Bindings.InstructionSerializer);
    this.Bindings = Bindings;
  }
  BuildModelInstructions(snapshot) {
    let instructions = super.BuildModelInstructions(snapshot);
    if (this.State.ExecutionResult !== null)
      return instructions + "\n\nAll approved Portal object writes and validation already completed. Finish from the retained execution result; do not regenerate forms or replay creation/configuration tools.";
    const input2 = this.State.InitializationInput;
    if (input2 !== null) {
      const resume = this.Requirements.ApprovedSections?.Basic != null ? "\n\nResume with service_portal_initialize without arguments, then complete only pending/requested forms." : "\n\nResume with service_portal_initialize using this fixed input, then complete only pending/requested forms.\n" + nativeServicePortalBasicInput(input2, this.Bindings.JsonDomHashContext, this.Bindings.DefaultJsonNodeSerialization).getRawText();
      const forms = this.State.PortalConfiguration?.PortalUser?.Forms;
      const existing = forms == null ? null : mapNativeListSequence(forms, (form) => ({ formId: nativeListObject(form).LayoutId, title: nativeListObject(form).Title }));
      instructions += resume + "\nExisting forms (reuse these IDs): " + this.Bindings.SerializeEnumerable(existing, existingFormsJsonType, "context") + "\nPending forms: " + serializeNativeJson(this.State.PendingForms, { kind: "dictionary", value: nativePortalUserFormOperationJsonType, collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal" }, "context");
    }
    if (this.Requirements.ApprovedSections?.UserForms != null) {
      const forms = readNativeServicePortalUserFormChanges(this.Requirements.ApprovedSections), completed = this.State.CompletedUserFormKeys;
      const keys = (function* () {
        for (const form of forms) {
          const key2 = nativeListObject(form).Key;
          let contains = false;
          for (const item of nativeListEnumerable(completed))
            if (item === key2) {
              contains = true;
              break;
            }
          if (!contains)
            yield nativeListObject(form).Key;
        }
      })();
      instructions += "\nApproved pending PortalUser form keys, in order: " + this.Bindings.SerializeEnumerable(keys, { kind: "array", element: string13, collection: "System.Collections.Generic.IEnumerable`1" }, "default");
    }
    return instructions;
  }
  EnsureReadyToComplete() {
    if (this.State.PortalConfiguration === null)
      invalid10("portal_user_not_initialized: Initialize the portal before finishing.");
    if (this.State.SavedConfiguration === null || nativeListObject(this.State.PendingWrites).size > 0 || this.State.ExecutionResult === null)
      invalid10("portal_save_incomplete: Verify all object writes before finishing.");
    if (nativeListObject(this.State.PendingForms).size > 0)
      invalid10("portal_user_forms_pending: Complete the pending PortalUser forms before finishing.");
  }
  static CreateRegistration(bindings) {
    const StateConstructor = class extends NativeServicePortalAgentState {
      constructor() {
        super(bindings);
      }
    };
    return NativeAgentContextRegistrationRuntime.Create("ServicePortalAgent", (execution, requirements2, state2) => new _NativeServicePortalAgentContext(execution, requirements2, state2, bindings), StateConstructor, {
      requirementsType: createNativeServicePortalAgentRequirementsType(bindings),
      stateType: createNativeServicePortalAgentStateType(bindings),
      getRuntimeTypeName: (value) => bindings.GetRuntimeTypeName(value),
      stateContextIs: (context) => bindings.IsServicePortalStateContext(context),
      rootRequirementsFactory: () => new NativeServicePortalAgentRequirements(),
      childRequirementsFactory: (creation2) => this.CreateChildRequirements(creation2, bindings),
      artifactSource: NativeAgentArtifactSource.ContextStateDefinition
    });
  }
  static CreateChildRequirements(creation2, bindings) {
    const input2 = deserializeNativeJson(creation2.Task.TaskInput, bindings.JsonTypes.ExecutionInput, "context");
    if (input2 === null)
      invalid10("Missing Service Portal execution input.");
    const raw2 = nativeListObject(input2).Requirements;
    const requirements2 = raw2 === null ? null : materializeRequirements(raw2, bindings);
    const scoped = bindings.ScopedRequirements(creation2.ParentContext.RequirementsObject), inherited = scoped === null ? emptyNativeContextScope : scoped.ContextScope;
    return new NativeServicePortalAgentRequirements({ ...nativeListObject(requirements2), ContextScope: appendNativeContextFrames(appendNativeContextFrames(nativeListObject(inherited), nativeListObject(nativeListObject(requirements2).ContextScope).Frames), creation2.AdditionalContextFrames) });
  }
};

// dist/runtime/native-app-execution-plan.js
var NativeAppExecutionPlanRuntime = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ConfirmationAsync(context, cancellationToken, reference2 = null) {
    if (this.Bindings.Task(context).AgentType !== "AppAgent")
      return this.Bindings.RuntimeState(context).GetPlanConfirmation() ?? await this.Bindings.Recovery.RestoreAsync(context, reference2, cancellationToken);
    if (this.Bindings.ExecutionStore(context) === null)
      return null;
    const chatId = this.Bindings.Task(context).ChatId;
    if (chatId === null)
      return null;
    return this.Bindings.ExecutionStore(context).GetCurrentChatPlanAsync(this.Bindings.Task(context).TenantId, chatId, cancellationToken);
  }
  MatchesScope(context, tree, reference2, confirmation) {
    if (nativeListObject(nativeListObject(tree).Revision).ChatId !== this.Bindings.Task(context).ChatId || nativeListObject(tree.Revision).RevisionId !== nativeListObject(confirmation).DesignRevisionId)
      return false;
    if (this.Bindings.Task(context).AgentType !== "AppAgent")
      return nativeListObject(tree.Revision).EntryAgentType === this.Bindings.Task(context).AgentType && nativeListObject(tree.Revision).RootNodeId === nativeListObject(reference2).NodeId && nativePlanRefEquals(confirmation.RootPlanRef, reference2);
    const requirementsPlanRef = this.Bindings.AppAgentRequirementsPlanRef(context);
    return nativeListObject(tree.Revision).EntryAgentType === "AppChatAgent" && nativePlanRefEquals(requirementsPlanRef, confirmation.RootPlanRef) && anyNativeListSequence(tree.Nodes, (node) => nativeListObject(node).NodeId === reference2.NodeId && nativeListObject(node).ParentNodeId === nativeListObject(tree.Revision).RootNodeId);
  }
  ValidateReady(context, tree, node) {
    if (this.Bindings.Task(context).AgentType !== "AppAgent")
      return;
    if (!isNativeDesignPlanAppChild(tree, node))
      throw new NativeChildRuntimeError("InvalidDataException", "Execution requires an application resource node.");
    for (const id3 of nativeListEnumerable(nativeListObject(node).ExecutionDependsOn))
      if (!this.Bindings.Core.IsNodeComplete(tree, nativeListObject(this.Bindings.Query.Single(tree.Nodes, (candidate3) => nativeListObject(candidate3).NodeId === id3))))
        throw new NativeChildRuntimeError("InvalidDataException", "Complete every declared dependency before executing this resource.");
  }
};

// dist/runtime/native-single-node-design-plan.js
function invalid11(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeSingleNodeDesignPlanRuntime = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  Is(error2, family) {
    return error2 instanceof NativeChildRuntimeError && error2.exceptionType === family || this.Bindings.ExceptionIs(error2, family);
  }
  Reject(code, error2) {
    return NativeToolExecutionResult.Reject(code, this.Bindings.ExceptionMessage(error2));
  }
  async CompleteAsync(context, tree, node, requirements2, draft, cancellationToken, copilotDeployments = null) {
    const supportedPlanners = [
      NativeDesignPlanAgentTypes.DocumentLibrary,
      NativeDesignPlanAgentTypes.Dashboard,
      NativeDesignPlanAgentTypes.FormReport,
      NativeDesignPlanAgentTypes.DataListField,
      NativeDesignPlanAgentTypes.AkAgent,
      NativeDesignPlanAgentTypes.DataReport,
      NativeDesignPlanAgentTypes.Knowledge,
      NativeDesignPlanAgentTypes.CustomService,
      NativeDesignPlanAgentTypes.Connection,
      NativeDesignPlanAgentTypes.ServicePortal
    ];
    if (!supportedPlanners.includes(this.Bindings.Task(context).AgentType))
      return NativeToolExecutionResult.Reject("single_plan_node_required", "This planner requires its own domain completion handler.");
    const domain = NativeBusinessChatDomains.GetPlanDomain(this.Bindings.Task(context).AgentType);
    const update = nativeListObject(draft).AkAgentUpdate;
    if (update !== null) {
      if (domain !== "akagent" || NativeAppExecutionPlan.Target(tree, node) === null)
        return NativeToolExecutionResult.Reject("invalid_agent_update", "akAgentUpdate requires an existing Agent/Copilot target.");
      try {
        update.Validate(await this.Bindings.Execution.BaselineAsync(context, tree, node, this.Bindings.AgentDefinitionClrType, cancellationToken) ?? invalid11("The Agent update baseline is unavailable."));
      } catch (error2) {
        if (this.Is(error2, "InvalidDataException"))
          return this.Reject("invalid_agent_update", error2);
        throw error2;
      }
    }
    const applications = draft.AccessAppResourceSources;
    if (applications !== null) {
      if (domain !== "akagent" || applications.length === 0 || applications.some((item) => item === null) || this.UniqueApplicationCount(applications) !== applications.length)
        return NativeToolExecutionResult.Reject("invalid_access_app_resource_sources", "Use unique application query results only in an AkAgent Access App Resources plan.");
      try {
        for (const application of applications)
          validateCompleteNativeAkAgentApplicationSource(nativeListObject(application));
      } catch (error2) {
        if (this.Is(error2, "InvalidOperationException"))
          return this.Reject("invalid_access_app_resource_sources", error2);
        throw error2;
      }
    }
    const model = draft.AkAgentModel;
    if (model !== null) {
      if (domain !== "akagent")
        return NativeToolExecutionResult.Reject("invalid_agent_model", "Only Agent/Copilot plans may specify akAgentModel.");
      try {
        validateCompleteNativeAkAgentModel(model);
        const temperature = model.Temperature;
        if (temperature !== null) {
          const baseline = await this.Bindings.Execution.BaselineAsync(context, tree, node, this.Bindings.AgentDefinitionClrType, cancellationToken);
          if (temperature !== (baseline === null ? null : nativeListObject(nativeListObject(baseline.Draft).Model).Temperature))
            validateNativeAkAgentTemperatureValue(temperature, draft.AkAgentModelAllowTemperature);
        }
      } catch (error2) {
        if (this.Is(error2, "InvalidDataException"))
          return this.Reject("invalid_agent_model", error2);
        throw error2;
      }
    }
    if (draft.AkAgentModelAllowTemperature !== null && (domain !== "akagent" || draft.AkAgentModel === null))
      return NativeToolExecutionResult.Reject("invalid_agent_model", "AllowTemperature requires the selected Agent model configuration.");
    if (draft.AkAgentType !== null && (domain !== "akagent" || draft.AkAgentType !== 0 && draft.AkAgentType !== 1))
      return NativeToolExecutionResult.Reject("invalid_agent_type", "Only AkAgent plans may specify akAgentType: 0 Agent or 1 Copilot.");
    if (domain === "akagent" && isNativeDesignPlanAppChild(tree, node)) {
      if (draft.AkAgentType !== 0 && draft.AkAgentType !== 1)
        return NativeToolExecutionResult.Reject("invalid_agent_type", "Application Agent plans must fix akAgentType: 0 Agent or 1 Copilot.");
      const baseline = await this.Bindings.Baselines.ResolveAsync(context, tree, node, cancellationToken);
      if (baseline !== null && this.ReadAgentBaseline(baseline)?.Type !== draft.AkAgentType)
        return NativeToolExecutionResult.Reject("invalid_agent_type", "Preserve the existing Agent or Copilot type.");
    }
    if (copilotDeployments !== null) {
      if (domain !== "akagent" || !(draft.AkAgentType === 1 || nativeListObject(tree.Revision).EntryAgentType === "CopilotChatAgent"))
        return NativeToolExecutionResult.Reject("invalid_copilot_deployment", "Only Copilot plans may configure application deployment.");
      try {
        resolveNativeDesignPlanCopilotTargets(null, copilotDeployments);
      } catch (error2) {
        if (this.Is(error2, "InvalidDataException"))
          return this.Reject("invalid_copilot_deployment", error2);
        throw error2;
      }
    }
    const connections = draft.CallApiConnections;
    if (connections !== null && connections.length > 0) {
      if (domain !== "akagent" || connections.some((item) => item === null) || new Set(connections.map((item) => nativeListObject(item).Id)).size !== connections.length)
        return NativeToolExecutionResult.Reject("invalid_call_api_connections", "Use unique connection query details only in an AkAgent plan.");
      try {
        for (const connection3 of connections) {
          validateNativeCallApiConnectionDetails(nativeListObject(connection3));
          const config = connection3.Config;
          if (config !== null)
            validateNativeApiConnectionConfig(config);
        }
      } catch (error2) {
        if (this.Is(error2, "InvalidOperationException"))
          return this.Reject("invalid_call_api_connections", error2);
        throw error2;
      }
    }
    return this.CompleteDomainAsync(context, tree, node, requirements2, draft, domain, () => null, (value) => createNativeDesignPlanContract({
      ResourceRefs: value.ResourceRefs,
      AccessAppResourceSources: value.AccessAppResourceSources,
      CallApiConnections: value.CallApiConnections,
      AkAgentModel: value.AkAgentModel,
      AkAgentModelAllowTemperature: value.AkAgentModelAllowTemperature,
      AkAgentUpdate: value.AkAgentUpdate,
      ConnectionConfiguration: value.ConnectionConfiguration,
      ServicePortalSections: value.ServicePortalSections,
      ServicePortalDomain: value.ServicePortalDomain,
      ServicePortalType: value.ServicePortalType,
      ServicePortalStatus: value.ServicePortalStatus,
      CopilotDeployments: copilotDeployments,
      AkAgentType: value.AkAgentType
    }), cancellationToken);
  }
  /** Original internal overload callbacks are explicit inputs; every surrounding business branch executes here. */
  async CompleteDomainAsync(context, tree, node, requirements2, draft, domain, validateDomain, createContract, cancellationToken) {
    if (nativeListObject(node).Kind !== domain + "-plan" || !isNativeDesignPlanAppChild(tree, node) && (node.ParentNodeId !== null || nativeListObject(tree.Nodes).length !== 1) || draft.Children !== null && draft.Children.length > 0)
      return NativeToolExecutionResult.Reject("single_plan_node_required", "This domain has one complete root and no child planners.");
    requirements2 = resolveNativeAppPlanRequirements(tree, node, requirements2);
    if (this.Bindings.Task(context).AgentType === NativeDesignPlanAgentTypes.ServicePortal) {
      try {
        const sections = draft.ServicePortalSections?.Normalize() ?? null;
        if (sections !== null) {
          const baseline = await this.Bindings.Baselines.ResolveAsync(context, tree, node, cancellationToken);
          if (baseline !== null) {
            const viewIds = /* @__PURE__ */ new Set();
            const viewId = sections.UserViewId;
            if (viewId !== null)
              viewIds.add(viewId);
            const formIds = /* @__PURE__ */ new Set();
            for (const form of readNativeServicePortalUserFormChanges(sections))
              if (form?.FormId != null)
                formIds.add(form.FormId);
            const fieldDeletes = sections.UserFieldDeletes;
            const expanded = await this.Bindings.PortalReader.ExpandAsync(context, tree, node, baseline, viewIds, formIds, fieldDeletes !== null && fieldDeletes.length > 0, cancellationToken);
            tree = expanded.Tree;
            node = expanded.Node;
          }
        }
      } catch (error2) {
        if (this.Is(error2, "InvalidDataException") || this.Is(error2, "JsonException") || this.Is(error2, "NotSupportedException"))
          return this.Reject("service_portal_user_baseline_invalid", error2);
        throw error2;
      }
      const prepared2 = await this.Bindings.PortalCompletion.PrepareAsync(context, tree, node, draft, cancellationToken);
      if (prepared2.Error !== null)
        return prepared2.Error;
      draft = prepared2.Draft;
    }
    const sourceIds = new Set(mapNativeListSequence(nativeListObject(tree.Revision).Sources, (source2) => nativeListObject(source2).Id));
    if (nativeListObject(requirements2).length === 0 || new Set(mapNativeListSequence(requirements2, (requirement) => nativeListObject(requirement).Id)).size !== requirements2.length || anyNativeListSequence(requirements2, (requirement) => !NativeDesignPlanValidator.HasValidRequirementSources(nativeListObject(requirement), sourceIds)))
      return NativeToolExecutionResult.Reject("invalid_requirement_source", "Use unique requirements and valid fixed source IDs. Only assumptions may have empty sourceRefs.");
    if (draft.ResourceRefs === null || nativeDesignPlanBlank(draft.Title) || nativeDesignPlanBlank(draft.Summary) || nativeDesignPlanBlank(draft.Markdown))
      return NativeToolExecutionResult.Reject("invalid_plan_draft", "Complete content and resources are required.");
    if (domain === "app-knowledge" || domain === "app-custom-service" || domain === "app-connection") {
      const kind2 = domain.slice(4), target2 = NativeAppExecutionPlan.Target(tree, node);
      const references = Array.from(filterSequence(draft.ResourceRefs, (reference3) => nativeListObject(reference3).Kind === kind2));
      if (target2 === null ? references.length !== 0 : target2.Kind !== kind2 || references.length !== 1 || !nativeDesignObjectRefEquals(references[0], target2) || nativeListObject(node.Contract).Baseline === null)
        return NativeToolExecutionResult.Reject("resource_target_mismatch", "Resource references must match the fixed creation or update target and its baseline.");
    }
    let connectionSchemas = null;
    if (domain === "app-connection" && nativeListObject(node.Contract).DeleteConnection) {
      if (draft.ConnectionConfiguration !== null || draft.ComponentPermissions !== null || NativeAppExecutionPlan.Target(tree, node) === null || node.Contract.Baseline === null)
        return NativeToolExecutionResult.Reject("connection_deletion_invalid", "Delete only the fixed existing connection; omit Config and permissions.");
    } else if (domain === "app-connection") {
      if (draft.ConnectionConfiguration === null)
        return NativeToolExecutionResult.Reject("connection_configuration_required", "Supply connectionConfiguration and resolve its required settings before completing the plan.");
      try {
        const baseline = await this.Bindings.Execution.BaselineAsync(context, tree, node, this.Bindings.ConnectionDefinitionClrType, cancellationToken);
        const assembled = await this.Bindings.ConnectionBuilder.BuildAsync(context, draft.ConnectionConfiguration, baseline, cancellationToken, this.Bindings.DesignPlanConnectionSelectionSchemas(context), true);
        if (!this.Bindings.ConnectionErrorsIsValid(this.Bindings.AssemblyErrors(assembled)))
          return this.Bindings.ConnectionBuilder.Reject(this.Bindings.AssemblyErrors(assembled));
        connectionSchemas = this.Bindings.AssemblySchemaResources(assembled);
        const supplied = draft.ConnectionConfiguration.Config;
        if (supplied?.valueKind === "Object" && connectionSchemas !== null) {
          const type3 = nativeListObject(this.Bindings.AssemblyDefinition(assembled)).Type;
          const config = nativeListObject(NativeJsonDomNode.parse(supplied.getRawText(), void 0, {}, this.Bindings.JsonHashContext)).asObject();
          const schema = this.Bindings.ConnectionSchema.FromResources(type3, connectionSchemas);
          for (const path2 of this.Bindings.ConnectionVerification.CredentialPaths(schema, type3))
            if (NativeConnectionConfigurationBuilderCore.Get(config, path2) !== null)
              return NativeToolExecutionResult.Reject("connection_credentials_card_required", "Omit credential values. They are collected during execution.");
        }
      } catch (error2) {
        if (this.Is(error2, "ArgumentException") || this.Is(error2, "InvalidDataException") || this.Is(error2, "JsonException"))
          return this.Reject("connection_configuration_invalid", error2);
        throw error2;
      }
    } else if (draft.ConnectionConfiguration !== null)
      return NativeToolExecutionResult.Reject("connection_configuration_invalid", "Connection configuration belongs only to ConnectionPlanAgent.");
    const domainError = validateDomain(draft);
    if (domainError !== null)
      return domainError;
    const permissions = draft.ComponentPermissions;
    if (permissions !== null) {
      try {
        const permissionKind = node.Kind;
        const scope2 = this.Bindings.RequiredApplicationScope(context);
        const changes = NativeResourcePermissionChanges.FromData(permissions, this.Bindings.ComponentPermissionRules);
        changes.Validate(permissionKind, scope2);
        changes.ValidateGroupDependencies(tree, node);
      } catch (error2) {
        if (this.Is(error2, "ArgumentException"))
          return this.Reject("component_permissions_invalid", error2);
        throw error2;
      }
    }
    const originalNode = { ...node };
    const Title = trimBuilderWhitespace(draft.Title), Summary = trimBuilderWhitespace(draft.Summary), Markdown = trimBuilderWhitespace(draft.Markdown);
    const Contract = {
      ...createContract(draft),
      DeleteConnection: nativeListObject(node.Contract).DeleteConnection,
      ConnectionType: node.Contract.ConnectionType,
      ConnectionSchemaResources: connectionSchemas,
      SkipPublish: draft.SkipPublish,
      ComponentPermissions: draft.ComponentPermissions,
      TargetRef: node.Contract.TargetRef,
      Baseline: node.Contract.Baseline,
      ContractVersion: node.Contract.ContractVersion
    };
    const RequirementRefs = Array.from(mapNativeListSequence(requirements2, (requirement) => nativeListObject(requirement).Id)), Status = NativeDesignPlanNodeStatus.Finalized;
    const ProducerRunId = this.Bindings.Task(context).RunId, VersionNo = BigInt.asIntN(64, node.VersionNo + 1n);
    const hashValue = { Sources: nativeListObject(tree.Revision).Sources, requirements: requirements2, SnapshotId: this.Bindings.ResourceSnapshot(context).SnapshotId };
    const InputHash = this.Bindings.Validator.Hash(hashValue, nativeSingleNodeInputHashJsonType());
    node = { ...originalNode, Title, Summary, Markdown, Contract, RequirementRefs, Status, ProducerRunId, VersionNo, InputHash };
    node = { ...node, ContentHash: this.Bindings.Validator.ContentHash(node) };
    const revision2 = { ...nativeListObject(tree.Revision), Requirements: node.ParentNodeId === null ? requirements2 : tree.Revision.Requirements };
    tree = new NativeDesignPlanTree(revision2, Array.from(mapNativeListSequence(tree.Nodes, (candidate3) => nativeListObject(candidate3).NodeId === node.NodeId ? node : candidate3)));
    try {
      if (node.ParentNodeId === null)
        tree = this.Bindings.Validator.Freeze(tree);
      else
        this.Bindings.Validator.Validate(tree, false);
    } catch (error2) {
      if (this.Is(error2, "InvalidDataException"))
        return this.Reject("invalid_complete_design_plan", error2);
      throw error2;
    }
    await this.SaveAsync(context, tree, cancellationToken);
    const reference2 = createNativePlanRef(node.RevisionId, node.NodeId, node.ContentHash);
    await this.Bindings.SetDefinitionAsync(context, new NativeJsonElement(serializeNativeJson(reference2, nativePlanRefJsonType, nativeDesignPlanJsonPolicy), { maxDepth: nativeDesignPlanJsonPolicy.maxDepth }), cancellationToken);
    return NativeToolExecutionResult.CompleteAgent("Complete domain design plan finalized.", reference2);
  }
  async ResolveAsync(context, reference2, domain, cancellationToken) {
    const confirmation = await this.Bindings.AppExecution.ConfirmationAsync(context, cancellationToken, reference2);
    if (reference2 === null || confirmation?.Status !== NativePlanConfirmationStatus.Approved || this.Bindings.Task(context).AgentType !== "AppAgent" && !nativePlanRefEquals(confirmation.RootPlanRef, reference2) || this.Bindings.DesignPlans(context) === null)
      invalid11("Pass the approved rootPlanRef returned by submit_plan.");
    const tree = await this.Bindings.DesignPlans(context).GetAsync(this.Bindings.Task(context).TenantId, reference2.RevisionId, cancellationToken) ?? invalid11("The approved revision is unavailable.");
    const node = this.Bindings.Validator.Resolve(tree, reference2);
    if (!this.Bindings.AppExecution.MatchesScope(context, tree, reference2, confirmation) || node.Kind !== domain + "-plan" || this.Bindings.Task(context).AgentType !== "AppAgent" && (nativeListObject(tree.Nodes).length !== 1 || node.ParentNodeId !== null))
      invalid11("The reference does not belong to this entry and domain.");
    if (confirmation.DesignRevisionId !== nativeListObject(tree.Revision).RevisionId)
      invalid11("The approved confirmation does not match the frozen design tree.");
    this.Bindings.AppExecution.ValidateReady(context, tree, node);
    return { Tree: tree, Node: node };
  }
  /** Actual Source DesignPlanTool.GetStore/SaveAsync body, through the one store. */
  async SaveAsync(context, tree, cancellationToken) {
    const store = this.Bindings.DesignPlans(context);
    if (store === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "The host has not enabled design plan persistence.");
    if (!await store.TrySaveAsync(tree, nativeListObject(tree.Revision).VersionNo, cancellationToken))
      invalid11("The plan changed concurrently. Retry with current state.");
  }
  ReadAgentBaseline(baseline) {
    return this.ReadTyped(baseline.Definition, this.Bindings.AgentDefinitionJsonType);
  }
  ReadTyped(element7, type3) {
    return deserializeNativeJson(element7.getRawText(), type3, nativeDesignPlanJsonPolicy);
  }
  ExecutionInstructions(tree, node) {
    return nativeSingleNodeExecutionInstructions(tree, node, this.Bindings.Validator.Bindings.Models, this.Bindings.AppExecution.Bindings.Core.Dictionary, this.Bindings.InstructionSerialization);
  }
  /** Original ValueTuple<int,string> distinct comparison, retaining null/string ordinal semantics without delimiter encoding. */
  UniqueApplicationCount(values) {
    const seen = /* @__PURE__ */ new Map();
    let count = 0;
    for (const value of values) {
      const appId2 = nativeListObject(value).AppId, listSetId = value.ListSetId;
      let ids = seen.get(appId2);
      if (ids === void 0) {
        ids = /* @__PURE__ */ new Set();
        seen.set(appId2, ids);
      }
      if (!ids.has(listSetId)) {
        ids.add(listSetId);
        count++;
      }
    }
    return count;
  }
};
export { NativeServicePortalAgentState, validateNativeWorkflowNodeDelegationText, readNativeControlStyleCatalog, readNativeApplicationStyleOptions, applicationStyleOptions, readNativeCustomTypographyOptions, mergeNativeColorOptions, bindNativeCustomTypographyOptions, fieldsForLayout, normalizeNativeControlStyleProposal, prepareNativeControlStyleChanges, describeStyleFields, NativeFormControlStylesHandler, NativeFormControlStylesTool, runControlStyles, NativeControlStyleAgentContext, nativeListConfigureOneParameters, NativeListFieldConfigure, createNativeNotificationConditionHandler, nativeNotificationConditionParameters, NativeAddConditionTool, nativeNotificationConditionInputSchema, getNativeExpressionCatalogJson, NativeWorkflowExpressionRequirements, NativeWorkflowExpressionState, createNativeExpressionRequirementsType, nativeExpressionStateType, createNativeExpressionContextType, resolveNativeWorkflowExpressionScope, tryGetNativeWorkflowNodeExpressionOwner, normalizeNativeExpressionInitialDefinition, createNativeWorkflowExpressionChildRequirements, createNativeWorkflowExpressionRootRequirements, NativeWorkflowExpressionAgentContext, createNativeWorkflowExpressionRegistration, createNativeExpressionSamplesHandler, nativeExpressionSamplesParameters, NativeExpressionGetSamplesTool, NativeExpressionSubmitHandler, nativeExpressionSubmitParameters, NativeExpressionSubmitTool, NativeWorkflowExpressionAgentToolSet, findNativeWorkflowNodeInvalidUnicode, delegateNativeWorkflowNodeExpression, resumeNativeWorkflowNodeExpression, applyNativeWorkflowNodeLegacyExpression, NativeWorkflowNodesDelegateExpressionTool, NativeWorkflowNodesApplyExpressionTool, NativeServicePortalAgentRequirements, createNativeServicePortalAgentRequirementsType, createNativeServicePortalAgentStateType, NativeServicePortalAgentContext, NativeAppExecutionPlanRuntime, NativeSingleNodeDesignPlanRuntime };
