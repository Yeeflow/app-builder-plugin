import "./chunk-5XPLCNUS-part17.js";
import { nativeListObject, nativeListEnumerable, anyNativeListSequence, filterSequence, allNativeListSequence, singleNativeListSequence, readNativeListAgentContextFrame, resolveNativeDataListFormField, mapNativeListSequence, nativeDataListFieldDefinitionJsonType, normalizeNativeDataListFieldDefinition, nativeDataListInfoDefinitionJsonType, normalizeNativeDataListInfoDefinition } from "./chunk-5XPLCNUS-part11.js";
import { NativeJsonDomObject, NativeJsonDomArray, NativeJsonDomValue, nativeFormFindById, nativeFormDomView, nativeFormDomNode, nativeJsonDomTypes, NativeJsonDomNode, nativeFormTraverse, NativeFormTreeVisitAction, nativeFormFindLocation } from "./chunk-5XPLCNUS-part7.js";
import { NativeChildRuntimeError, isBuilderWhitespace, ordinalIgnoreCaseKey, NativeJsonDocument, NativeJsonParseError, trimBuilderWhitespace, NativeJsonElement, hasDashboardSourceExtension } from "./chunk-5XPLCNUS-part0.js";
import { resolveNativeFormRoot, findNativeFormRequiredControl, readNativeFormParentId, findNativeFormControlIn, NativeFormJsonPointer, nativeFormControlPlacementJsonType } from "./chunk-5XPLCNUS-part16.js";
import { canonicalFormControlType, deserializeNativeJson, serializeNativeJson, NativeJsonDictionary } from "./chunk-5XPLCNUS-part6.js";
import { nativeContextScopeChainJsonType, nativeAIJsonStorageOptions, nativeFormSectionContinuationType } from "./chunk-5XPLCNUS-part15.js";
import { nativeFormulaDashboardFilterBindingJsonType, nativeFormulaDashboardFrameValue, radioChoiceColors, nativeWorkflowVariablesJsonType, nativeFormulaListFieldContextFrameJsonType, readNativeListFieldTargetField } from "./chunk-5XPLCNUS-part9.js";
import { normalizeNativeDataListFieldDefaultValue, validateNativeDataListFieldDefaultValue, singleNativeDataListField, isProtectedNativeDataListField } from "./chunk-5XPLCNUS-part17.js";


// dist/core/domains/list/native-definition-references.js
function escapeNativeListReferencePath(value3) {
  return value3.replaceAll("~", "~0").replaceAll("/", "~1");
}
function findNativeListDefinitionReference(node3, aliases4, path, regex2) {
  if (nativeListObject(aliases4).size === 0)
    return null;
  if (node3 instanceof NativeJsonDomObject) {
    for (const [key2, value3] of node3) {
      if (["Title", "title", "Name", "name", "Description", "description", "DisplayName", "label", "placeholder"].includes(key2))
        continue;
      const nestedPath = (path ?? "") + "/" + escapeNativeListReferencePath(key2);
      if (aliases4.has(key2))
        return nestedPath;
      const found = findNativeListDefinitionReference(value3, aliases4, nestedPath, regex2);
      if (found !== null)
        return found;
    }
  } else if (node3 instanceof NativeJsonDomArray) {
    for (let index3 = 0; index3 < node3.count; index3++) {
      const found = findNativeListDefinitionReference(node3.getAt(index3), aliases4, (path ?? "") + "/" + index3, regex2);
      if (found !== null)
        return found;
    }
  } else if (node3 instanceof NativeJsonDomValue) {
    const string47 = node3.tryGetValue("System.String");
    if (string47.success && string47.value !== null) {
      const text58 = string47.value;
      if (aliases4.has(text58))
        return path;
      if (text58.length <= 1e6)
        for (const alias2 of nativeListEnumerable(aliases4)) {
          if (regex2.IsMatch(text58, "(?<![A-Za-z0-9_])" + regex2.Escape(alias2) + "(?![A-Za-z0-9_])", 512, regex2.FromMilliseconds(100)))
            return path;
        }
    } else {
      const numeric = node3.tryGetValue("System.Int64");
      if (numeric.success && aliases4.has(numeric.value.toString()))
        return path;
    }
  }
  return null;
}

// dist/core/domains/dashboard-page/native-analytics-form-support.js
function findNativeAnalyticsFormControl(definition2, controlId) {
  const location = nativeFormFindById(nativeFormDomView(nativeListObject(definition2).get("children")), controlId);
  return location === void 0 ? null : nativeListObject(nativeFormDomNode(location.control)).asObject();
}
function readNativeAnalyticsFormExtension(definition2, controlId) {
  const extensions2 = nativeListObject(definition2).get("exts");
  if (!(extensions2 instanceof NativeJsonDomArray))
    return null;
  for (const extension3 of extensions2)
    if (extension3 instanceof NativeJsonDomObject && (extension3.get("i")?.getValue(nativeJsonDomTypes.string) ?? null) === controlId)
      return extension3.deepClone().asObject();
  return null;
}
function attachNativeAnalyticsFormExtension(control, extension3) {
  if (extension3 !== null) {
    const cloned = extension3.deepClone();
    nativeListObject(control).set("exts", cloned);
  }
}
function replaceNativeAnalyticsFormExtension(definition2, controlId, extension3) {
  const current = nativeListObject(definition2).get("exts"), extensions2 = current instanceof NativeJsonDomArray ? current : new NativeJsonDomArray();
  definition2.set("exts", extensions2);
  let firstMatch = -1;
  for (let index3 = extensions2.count - 1; index3 >= 0; index3--) {
    const candidate2 = extensions2.getAt(index3);
    if (!(candidate2 instanceof NativeJsonDomObject) || (candidate2.get("i")?.getValue(nativeJsonDomTypes.string) ?? null) !== controlId)
      continue;
    firstMatch = index3;
    extensions2.removeAt(index3);
  }
  const replacement = nativeListObject(extension3).deepClone().asObject();
  if (firstMatch < 0 || firstMatch > extensions2.count)
    extensions2.add(replacement);
  else
    extensions2.insert(firstMatch, replacement);
}
function replaceNativeAnalyticsFormControl(definition2, controlId, replacement) {
  const location = nativeFormFindById(nativeFormDomView(nativeListObject(definition2).get("children")), controlId);
  if (location?.siblings === void 0 || location.index < 0)
    throw new NativeChildRuntimeError("InvalidOperationException", `Form control '${controlId ?? ""}' was not found.`);
  nativeListObject(nativeFormDomNode(location.siblings)).asArray().setAt(location.index, replacement);
}
function summarizeNativeAnalyticsForm(node3) {
  if (node3 instanceof NativeJsonDomArray)
    return [...node3].map(summarizeNativeAnalyticsForm);
  if (node3 instanceof NativeJsonDomObject && node3.containsKey("type"))
    return {
      id: node3.get("id")?.getValue(nativeJsonDomTypes.string) ?? null,
      type: node3.get("type")?.getValue(nativeJsonDomTypes.string) ?? null,
      label: node3.get("label")?.getValue(nativeJsonDomTypes.string) ?? null,
      binding: node3.get("binding")?.getValue(nativeJsonDomTypes.string) ?? null,
      fieldID: node3.get("fieldID")?.getValue(nativeJsonDomTypes.string) ?? null,
      nv_label: node3.get("nv_label")?.getValue(nativeJsonDomTypes.string) ?? null,
      children: (() => {
        const children3 = node3.get("children");
        return children3 instanceof NativeJsonDomArray ? [...children3].map(summarizeNativeAnalyticsForm) : [];
      })()
    };
  return {};
}

// dist/core/domains/list/native-sample-data.js
var nativeDefaultSampleDataItems = 10;
var nativeMaxSampleDataItems = 50;
function nativeSampleRuleIsTrue(field3, name) {
  return field3.Rules.valueKind === "Object" && field3.Rules.tryGetProperty(name)?.valueKind === "True";
}
function isWritableNativeSampleField(field3) {
  return (!field3.IsSystem || field3.FieldName === "Title") && field3.Type !== "autonumber" && field3.Type !== "calculated-column" && !nativeSampleRuleIsTrue(field3, "readonly");
}
function isNumericNativeSampleField(field3) {
  return ["input_number", "currency", "percent", "rate"].includes(field3.Type ?? "");
}
var NativeDataListSampleDataValidator = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  GetWarnings(definition2) {
    const warning = this.GetFirstWarning(definition2);
    return warning === null ? [] : [warning];
  }
  GetFirstWarning(definition2) {
    const value3 = nativeListObject(definition2);
    if (value3.Items === null || value3.Items.size === 0)
      return null;
    if (value3.Fields === null)
      return "fields must be an array.";
    const fields2 = /* @__PURE__ */ new Map();
    for (const field3 of value3.Fields) {
      if (field3 === null || isBuilderWhitespace(field3.FieldName ?? ""))
        return "Every sample-data field must have a non-empty FieldName.";
      if (fields2.has(field3.FieldName))
        return `Duplicate FieldName '${field3.FieldName ?? ""}'.`;
      fields2.set(field3.FieldName, field3);
    }
    const unique3 = new Map([...fields2.values()].filter((field3) => field3.IsUnique).map((field3) => [field3.FieldName, /* @__PURE__ */ new Set()]));
    for (const [id11, row] of value3.Items) {
      if (id11 <= 0n)
        return "Sample record IDs must be positive.";
      if (row === null || row.size === 0)
        return `items[${id11}] has no field values.`;
      for (const [name, text58] of row) {
        if (text58 === null)
          return `items[${id11}].${name} is null.`;
        const field3 = fields2.get(name);
        if (field3 === void 0)
          return `items[${id11}].${name} must use an exact existing FieldName.`;
        if (!isWritableNativeSampleField(field3))
          return `items[${id11}].${name} is generated or read-only and should be omitted.`;
        const warning = this.GetValueWarning(field3, text58, `items[${id11}].${name}`);
        if (warning !== null)
          return warning;
        if (field3.IsUnique && !isBuilderWhitespace(text58)) {
          const key2 = ordinalIgnoreCaseKey(this.UniqueKey(field3, text58)), seen = nativeListObject(unique3.get(name));
          if (seen.has(key2))
            return `items[${id11}].${name} duplicates a unique field value in this batch.`;
          seen.add(key2);
        }
      }
      for (const field3 of fields2.values())
        if (isWritableNativeSampleField(field3) && nativeSampleRuleIsTrue(field3, "required") && isBuilderWhitespace(row.get(field3.FieldName) ?? ""))
          return `items[${id11}].${field3.FieldName ?? ""} is required.`;
    }
    return null;
  }
  UniqueKey(field3, value3) {
    const number3 = isNumericNativeSampleField(field3) ? this.Primitives.TryParseDecimal(value3, 167, "InvariantCulture") : null;
    return number3 !== null ? this.Primitives.DecimalToString(number3, "G29", "InvariantCulture") : field3.Type === "switch" ? this.Primitives.ToLowerInvariant(value3) : value3;
  }
  GetValueWarning(field3, value3, path) {
    if (!["input", "textarea", "richtext", "radio", "input_number", "currency", "percent", "rate", "switch", "datepicker", "time"].includes(field3.Type ?? ""))
      return `${path}: sample values for '${field3.Type ?? ""}' cannot be verified by Engine and are retained as supplied.`;
    if (isBuilderWhitespace(value3))
      return null;
    if (isNumericNativeSampleField(field3) && this.Primitives.TryParseDecimal(value3, 167, "InvariantCulture") === null)
      return `${path} must be an invariant numeric string without grouping separators.`;
    if (field3.Type === "switch" && value3 !== "true" && value3 !== "false")
      return `${path} must be 'true' or 'false'.`;
    if (field3.Type === "datepicker" && this.Primitives.TryParseDateTimeOffsetExact(value3, ["yyyy-MM-dd", "yyyy-MM-dd HH:mm:ss", "yyyy-MM-dd'T'HH:mm:ssK", "yyyy-MM-dd'T'HH:mm:ss.FFFFFFFK"], "InvariantCulture", 64) === null)
      return `${path} must be an ISO date or date-time string.`;
    if (field3.Type === "time" && this.Primitives.TryParseTimeOnlyExact(value3, ["HH:mm", "HH:mm:ss"], "InvariantCulture", 0) === null)
      return `${path} must be HH:mm or HH:mm:ss.`;
    if (field3.Type === "radio") {
      const choices = field3.Rules.valueKind === "Object" ? field3.Rules.tryGetProperty("choices") : void 0;
      if (choices?.valueKind !== "Array" || ![...choices.enumerateArray()].some((choice) => choice.valueKind === "String" && choice.getString() === value3))
        return `${path} must match one of Rules.choices exactly.`;
    }
    return null;
  }
};

// dist/core/domains/form/native-definition-validator.js
function validateNativeFormControlStructure(controls3, path, requireIds = true) {
  const errors = [], ids = /* @__PURE__ */ new Set();
  function validate2(nodes2, parentPath) {
    for (let index3 = 0; index3 < nodes2.count; index3++) {
      const itemPath = `${parentPath ?? ""}[${index3}]`, control = nodes2.getAt(index3);
      if (!(control instanceof NativeJsonDomObject)) {
        errors.push(`${itemPath} must be an object.`);
        continue;
      }
      const type3 = control.get("type"), typeName2 = type3 instanceof NativeJsonDomValue ? type3.tryGetValue(nativeJsonDomTypes.string) : null;
      if (!typeName2?.success || typeName2.value === null || isBuilderWhitespace(typeName2.value))
        errors.push(`${itemPath} must contain a non-empty type.`);
      if (requireIds) {
        const id11 = control.get("id"), idValue = id11 instanceof NativeJsonDomValue ? id11.tryGetValue(nativeJsonDomTypes.string) : null;
        if (!idValue?.success || idValue.value === null || isBuilderWhitespace(idValue.value))
          errors.push(`${itemPath} must contain a non-empty id.`);
        else if (ids.has(idValue.value))
          errors.push(`Duplicate control id '${idValue.value}'.`);
        else
          ids.add(idValue.value);
      }
      const children3 = control.get("children");
      if (children3 instanceof NativeJsonDomArray)
        validate2(children3, `${itemPath}['children']`);
      else if (children3 !== null)
        errors.push(`${itemPath}['children'] must be an array.`);
    }
  }
  validate2(nativeListObject(controls3), path);
  return errors;
}
function normalizeNativeNewFormDefinition(definition2, isNew) {
  if (isNew)
    removeNativeEmptyFormTemplatePlaceholders(definition2);
}
function removeNativeEmptyFormTemplatePlaceholders(definition2) {
  if (!(nativeListObject(definition2).get("formDef") instanceof NativeJsonDomObject) && !(nativeListObject(definition2).get("formdef") instanceof NativeJsonDomObject) && !(nativeListObject(definition2).get("children") instanceof NativeJsonDomArray))
    return;
  const root2 = resolveNativeFormRoot(definition2), children3 = root2.get("children");
  if (children3 instanceof NativeJsonDomArray)
    normalizeChildren2(children3);
}
function normalizeChildren2(children3) {
  for (let index3 = children3.count - 1; index3 >= 0; index3--) {
    const control = children3.getAt(index3);
    if (!(control instanceof NativeJsonDomObject))
      continue;
    const nested2 = control.get("children");
    if (nested2 instanceof NativeJsonDomArray)
      normalizeChildren2(nested2);
    const label = readLabel(control);
    if (label === "section_title_text" || label === "section_title_description") {
      if (!hasTitleValue(control))
        children3.removeAt(index3);
      continue;
    }
    if (label === "Operations" || label === "section_content_area") {
      const contents = control.get("children");
      if (!(contents instanceof NativeJsonDomArray) || contents.count === 0)
        children3.removeAt(index3);
      continue;
    }
    if (label === "section_title_area") {
      const hasTitle = containsLabelWithValue(control, "section_title_text") || containsLabelWithValue(control, "section_title_description");
      const hasOperations = containsNonEmptyOperations(control);
      if (!hasTitle && !hasOperations)
        children3.removeAt(index3);
    }
  }
}
function containsLabelWithValue(root2, label) {
  const control = findByLabel2(root2, label);
  return control !== null && hasTitleValue(control);
}
function containsNonEmptyOperations(root2) {
  const children3 = findByLabel2(root2, "Operations")?.get("children");
  return children3 instanceof NativeJsonDomArray && children3.count > 0;
}
function findByLabel2(node3, label) {
  if (node3 instanceof NativeJsonDomObject) {
    if (readLabel(node3) === label)
      return node3;
    for (const [, child2] of node3) {
      const found = findByLabel2(child2, label);
      if (found !== null)
        return found;
    }
  } else if (node3 instanceof NativeJsonDomArray)
    for (const child2 of node3) {
      const found = findByLabel2(child2, label);
      if (found !== null)
        return found;
    }
  return null;
}
function readLabel(control) {
  const value3 = control.get("nv_label"), label = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
  return label?.success ? label.value : null;
}
function hasTitleValue(control) {
  const attrs = control.get("attrs"), headc = attrs instanceof NativeJsonDomObject ? attrs.get("headc") : null, title = headc instanceof NativeJsonDomObject ? headc.get("title") : null;
  return hasMeaningfulValue(title instanceof NativeJsonDomObject ? title.get("value") : null) || hasMeaningfulValue(title instanceof NativeJsonDomObject ? title.get("variable") : null);
}
function hasMeaningfulValue(value3) {
  if (value3 === null)
    return false;
  if (value3 instanceof NativeJsonDomValue) {
    const text58 = value3.tryGetValue(nativeJsonDomTypes.string);
    if (text58.success)
      return text58.value !== null && !isBuilderWhitespace(text58.value);
  }
  if (value3 instanceof NativeJsonDomArray) {
    if (value3.count === 0)
      return false;
    for (const child2 of value3)
      if (hasMeaningfulValue(child2))
        return true;
    return false;
  }
  if (value3 instanceof NativeJsonDomObject) {
    if (value3.count === 0)
      return false;
    for (const [, child2] of value3)
      if (hasMeaningfulValue(child2))
        return true;
    return false;
  }
  return true;
}

// dist/core/domains/form/native-legacy-control.js
var scalar3 = (value3, hashContext) => NativeJsonDomValue.create(value3, typeof value3 === "string" ? nativeJsonDomTypes.string : typeof value3 === "boolean" ? nativeJsonDomTypes.boolean : nativeJsonDomTypes.int32, void 0, hashContext);
function invalidData9(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function prepareNativeLegacyFormControlForEdit(source3, operations) {
  const control = nativeListObject(source3).deepClone().asObject(), type3 = control.get("type")?.getValue(nativeJsonDomTypes.string) ?? "", canonical = canonicalFormControlType(type3);
  if (type3 === canonical)
    return control;
  const attrs = control.get("attrs");
  if (!(attrs instanceof NativeJsonDomObject))
    invalidData9(`Legacy control '${type3}' must contain attrs.`);
  control.set("type", scalar3(canonical, control.hashContext));
  if (type3 === "select")
    attrs.set("displayStyle", scalar3("dropdown", attrs.hashContext));
  else if (type3 === "file") {
    control.set("displayLabel", scalar3(false, control.hashContext));
    attrs.set("file_multiple", scalar3(true, attrs.hashContext));
    attrs.set("file_upload_type", scalar3("uploadAttachment", attrs.hashContext));
  } else if (type3 === "table")
    upgradeTable2(attrs, operations);
  return control;
}
function prepareNativeLegacyFormControlForValidation(source3, operations, configurations, originalSummaries) {
  const control = prepareNativeLegacyFormControlForEdit(source3, operations);
  if (originalSummaries && control.get("type")?.getValue(nativeJsonDomTypes.string) === "list") {
    const id11 = control.get("id")?.getValue(nativeJsonDomTypes.string);
    const summaries = control.get("attrs")?.get("list-fields-summary");
    const original = originalSummaries.get(id11);
    if (original && summaries instanceof NativeJsonDomArray && NativeJsonDomNode.deepEquals(original, summaries)) {
      for (const item3 of summaries) {
        if (item3 instanceof NativeJsonDomObject && item3.get("type")?.getValue(nativeJsonDomTypes.string) === "toArray" && item3.containsKey("display") && item3.get("display") === null)
          item3.set("display", scalar3(false, item3.hashContext));
      }
    }
  }
  if (control.get("type")?.getValue(nativeJsonDomTypes.string) === "kanban") {
    const list8 = control.get("attrs")?.get("data")?.get("list");
    if (list8 instanceof NativeJsonDomObject) {
      const appId = list8.get("AppID"), text58 = appId instanceof NativeJsonDomValue ? appId.tryGetValue(nativeJsonDomTypes.string) : null;
      if (text58?.success) {
        const numeric = operations.TryParseInvariantInt32None(text58.value);
        if (numeric !== null)
          list8.set("AppID", scalar3(numeric, list8.hashContext));
      }
    }
  }
  if (control.get("type")?.getValue(nativeJsonDomTypes.string) === "radio") {
    const attrs = control.get("attrs"), choices = attrs instanceof NativeJsonDomObject ? attrs.get("choices") : null;
    if (choices instanceof NativeJsonDomArray)
      for (let index3 = 0; index3 < choices.count; index3++) {
        const option = choices.getAt(index3), value3 = option instanceof NativeJsonDomObject ? option.get("value") : null, text58 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
        if (text58?.success)
          choices.setAt(index3, scalar3(text58.value, choices.hashContext));
      }
  }
  if (control.get("type")?.getValue(nativeJsonDomTypes.string) === "checkbox" && configurations?.get("value")?.get("valueType")?.getValue(nativeJsonDomTypes.string) === "array") {
    const value3 = control.get("value");
    if (value3 instanceof NativeJsonDomValue) {
      const kind3 = value3.getValueKind();
      if (kind3 === "False")
        control.remove("value");
      else if (kind3 === "String" || kind3 === "Number")
        control.set("value", new NativeJsonDomArray([scalar3(value3.toString(), control.hashContext)], void 0, control.hashContext));
    }
  }
  return control;
}
function truthy2(value3, operations) {
  if (value3 === null)
    return false;
  switch (value3.getValueKind()) {
    case "False":
    case "Null":
      return false;
    case "String":
      return nativeListObject(value3.getValue(nativeJsonDomTypes.string)).length > 0;
    case "Number":
      return operations.ParseInvariantDouble(value3.toJsonString()) !== 0;
    default:
      return true;
  }
}
function fallback2(value3, defaultValue2, operations) {
  return truthy2(value3, operations) ? nativeListObject(value3).deepClone() : defaultValue2;
}
function trackCount2(value3, operations) {
  if (!truthy2(value3, operations))
    return 3;
  const count5 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.int32) : null;
  if (count5?.success && count5.value > 0 && count5.value <= 1e3)
    return count5.value;
  return invalidData9("Legacy table row and column counts must be positive integers up to 1000.");
}
function upgradeTable2(attrs, operations) {
  if (truthy2(attrs.get("ver"), operations))
    return;
  const hash = attrs.hashContext, columns = trackCount2(attrs.get("table-col"), operations), rows5 = trackCount2(attrs.get("table-row"), operations);
  const border2 = nativeListObject(attrs.get("table-borders")?.deepClone() ?? scalar3(63, hash)), noBorder = border2.toString() === "0";
  const width = noBorder ? nativeListObject(scalar3(0, hash)) : fallback2(attrs.get("line-width"), nativeListObject(scalar3(1, hash)), operations);
  const style = noBorder ? "none" : fallback2(attrs.get("line-type"), nativeListObject(scalar3("solid", hash)), operations).toString();
  const borderType = style === "solid" ? "1" : style === "double" ? "2" : style === "dotted" ? "3" : style === "dashed" ? "4" : "0";
  const edgeWidths = new NativeJsonDomObject(void 0, void 0, hash);
  for (const edge of ["top", "right", "bottom", "left"])
    edgeWidths.set(edge, width.deepClone());
  const tableStyle2 = new NativeJsonDomObject(void 0, void 0, hash);
  tableStyle2.set("table-text-align", fallback2(attrs.get("table-text-align"), nativeListObject(scalar3("left", hash)), operations));
  tableStyle2.set("bgcolor", fallback2(attrs.get("background-color"), nativeListObject(scalar3("inherit", hash)), operations));
  tableStyle2.set("border-width", new NativeJsonDomArray([null, edgeWidths], void 0, hash));
  tableStyle2.set("border", scalar3(border2.toString(), hash));
  tableStyle2.set("border-type", scalar3(borderType, hash));
  tableStyle2.set("border-color", fallback2(attrs.get("sketchpicker"), nativeListObject(scalar3("#000000", hash)), operations));
  const widthsValue = attrs.get("table-width"), widths = widthsValue instanceof NativeJsonDomArray ? widthsValue : null, heightsValue = attrs.get("table-min-height"), heights = heightsValue instanceof NativeJsonDomArray ? heightsValue : null;
  const columnTracks = new NativeJsonDomArray(void 0, void 0, hash), rowTracks = new NativeJsonDomArray(void 0, void 0, hash);
  for (let index3 = 0; index3 < columns; index3++) {
    const value3 = widths === null ? scalar3(Math.trunc(100 / columns), hash) : index3 < widths.count ? widths.getAt(index3) : null;
    columnTracks.add(truthy2(value3, operations) ? new NativeJsonDomObject([["value", nativeListObject(value3).deepClone()], ["unit", scalar3("%", hash)]], void 0, hash) : null);
  }
  for (let index3 = 0; index3 < rows5; index3++) {
    const value3 = heights !== null && index3 < heights.count ? heights.getAt(index3) : null;
    rowTracks.add(new NativeJsonDomObject([["value", fallback2(value3, nativeListObject(scalar3(30, hash)), operations)], ["unit", scalar3("px", hash)]], void 0, hash));
  }
  attrs.set("ver", scalar3(1, hash));
  attrs.set("style", tableStyle2);
  attrs.set("table-merges", attrs.get("table-merges")?.deepClone() ?? new NativeJsonDomObject(void 0, void 0, hash));
  attrs.set("columns", new NativeJsonDomObject([["1", new NativeJsonDomObject([["list", columnTracks]], void 0, hash)]], void 0, hash));
  attrs.set("rows", new NativeJsonDomObject([["1", new NativeJsonDomObject([["list", rowTracks]], void 0, hash)]], void 0, hash));
}

// dist/core/domains/form/native-control-schema-references.js
function readNativeControlSchemaMarkers(definition2) {
  const markers = new NativeJsonDomObject(void 0, void 0, definition2?.hashContext);
  for (const name of ["isControlValidation", "isControlEvent", "eventType", "displayRuleType", "isDataFilter", "schemaRef", "isFormulaVars"]) {
    const value3 = nativeListObject(definition2).get(name);
    if (value3 !== null)
      markers.set(name, value3.deepClone());
  }
  return markers;
}
function* getNativeControlSchemaReferences(node3) {
  if (node3 instanceof NativeJsonDomObject) {
    const reference = node3.get("schemaRef");
    if (reference instanceof NativeJsonDomValue)
      yield reference.getValue(nativeJsonDomTypes.string);
    for (const [, value3] of node3)
      yield* getNativeControlSchemaReferences(value3);
  } else if (node3 instanceof NativeJsonDomArray)
    for (const child2 of node3)
      yield* getNativeControlSchemaReferences(child2);
}

// dist/core/domains/dashboard-page/native-context-support.js
var string24 = { kind: "string" };
var nativeDashboardRequirementsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.DashboardAgentRequirements", members: [
  { name: "DashboardIntent", type: { kind: "json-element", nullable: true } },
  { name: "IsNew", type: { kind: "boolean", nullable: true } },
  { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] } }
] };
var nativeDashboardStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.DashboardAgentState", members: [
  { name: "Definition", type: { kind: "json-element", nullable: true } },
  { name: "AppliedChildArtifacts", type: { kind: "dictionary", collection: "System.Collections.Generic.IReadOnlyDictionary`2", value: string24 }, defaultValue: /* @__PURE__ */ new Map() },
  { name: "PublishedFilterBindings", type: { kind: "dictionary", collection: "System.Collections.Generic.IReadOnlyDictionary`2", comparer: "ordinal", value: nativeFormulaDashboardFilterBindingJsonType }, defaultValue: /* @__PURE__ */ new Map() }
] };
var readNativeDashboardRequirements = (json6) => deserializeNativeJson(json6, nativeDashboardRequirementsJsonType, "context");
var writeNativeDashboardRequirements = (value3) => serializeNativeJson(value3, nativeDashboardRequirementsJsonType, "context");
var readNativeDashboardState = (json6) => deserializeNativeJson(json6, nativeDashboardStateJsonType, "context");
var writeNativeDashboardState = (value3) => serializeNativeJson(value3, nativeDashboardStateJsonType, "context");
function tryParseNativeDashboardTaskInput(input2) {
  if (input2 === null || isBuilderWhitespace(input2))
    return null;
  try {
    const document = new NativeJsonDocument(input2);
    try {
      return document.rootElement.clone();
    } finally {
      document.dispose();
    }
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return null;
  }
}
function readNativeDashboardIsNew(input2) {
  const parsed = tryParseNativeDashboardTaskInput(input2), flag2 = parsed?.valueKind === "Object" ? parsed.tryGetProperty("isNew") : void 0;
  return flag2?.valueKind === "True" || flag2?.valueKind === "False" ? flag2.getBoolean() : null;
}
function resolveNativeDashboardFrameObjectKey(definition2) {
  for (const key2 of ["id", "layoutId", "LayoutID"]) {
    const value3 = definition2.valueKind === "Object" ? definition2.tryGetProperty(key2) : void 0;
    if (value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString()))
      return value3.getString();
  }
  return null;
}
function readNativeDashboardIdReferences(definition2, property7) {
  const references2 = definition2?.valueKind === "Object" ? definition2.tryGetProperty(property7) : void 0;
  if (references2?.valueKind !== "Array")
    return [];
  const result3 = [];
  for (const reference of references2.enumerateArray()) {
    const id11 = reference.valueKind === "Object" ? reference.tryGetProperty("id") : void 0;
    if (id11?.valueKind === "String" && !isBuilderWhitespace(id11.getString()))
      result3.push({ Id: reference.getProperty("id").getString() });
  }
  return result3;
}
function requiredString3(source3, property7) {
  const value3 = source3.tryGetProperty(property7);
  if (value3?.valueKind !== "String")
    return null;
  const text58 = trimBuilderWhitespace(value3.getString() ?? "");
  return isBuilderWhitespace(text58) ? null : text58;
}
function readNativeDashboardActions(definition2) {
  const actions2 = definition2?.valueKind === "Object" ? definition2.tryGetProperty("actions") : void 0;
  if (actions2?.valueKind !== "Array")
    return [];
  const result3 = [];
  for (const action2 of actions2.enumerateArray())
    if (action2.valueKind === "Object" && requiredString3(action2, "id") !== null && requiredString3(action2, "name") !== null)
      result3.push({ Id: requiredString3(action2, "id") ?? "", Name: requiredString3(action2, "name") ?? "" });
  return result3;
}
function readNativeDashboardNonEmptyString(node3) {
  if (node3 instanceof NativeJsonDomValue) {
    const text58 = node3.tryGetValue(nativeJsonDomTypes.string);
    if (text58.success && text58.value !== null && !isBuilderWhitespace(text58.value))
      return trimBuilderWhitespace(text58.value);
    const numeric = node3.tryGetValue(nativeJsonDomTypes.int64);
    if (numeric.success)
      return numeric.value.toString();
  }
  return null;
}
function readNativeDashboardFilterVariableId(binding3) {
  return binding3 !== null && !isBuilderWhitespace(binding3) && binding3.startsWith("__filter_") && binding3.length > 9 ? binding3.slice(9) : null;
}
function readNativeDashboardFilterOperator(type3) {
  switch (type3) {
    case "search-filter":
    case "select-filter":
    case "check-filter":
    case "radio-filter":
    case "range-filter":
    case "check-range":
    case "date-filter":
    case "relative-period":
    case "hierarchy-filter":
      return "equals";
    default:
      return null;
  }
}
function readFilterSource(control) {
  const list8 = control.get("attrs")?.get("data")?.get("list")?.asObject() ?? null;
  const AppId = readNativeDashboardNonEmptyString(list8?.get("AppID") ?? null), ListId = readNativeDashboardNonEmptyString(list8?.get("ListID") ?? null), ListSetId = readNativeDashboardNonEmptyString(list8?.get("ListSetID") ?? null);
  return AppId !== null && ListId !== null && ListSetId !== null ? { AppId, ListId, ListSetId } : null;
}
function readFilterFieldName(control) {
  const attrs = control.get("attrs")?.asObject() ?? null;
  const field3 = readNativeDashboardNonEmptyString(attrs?.get("value_f") ?? null) ?? readNativeDashboardNonEmptyString(attrs?.get("field") ?? null) ?? readNativeDashboardNonEmptyString(attrs?.get("fieldName") ?? null);
  if (field3 !== null)
    return field3;
  const conditions = attrs?.get("data")?.get("filter")?.asArray() ?? attrs?.get("filter")?.asArray() ?? null, fields2 = /* @__PURE__ */ new Set();
  if (conditions !== null) {
    for (const condition of conditions)
      if (condition instanceof NativeJsonDomObject) {
        const left = readNativeDashboardNonEmptyString(condition.get("left"));
        if (left !== null)
          fields2.add(left);
      }
  }
  return fields2.size === 1 ? [...fields2][0] : null;
}
function declaredVariables(root2) {
  const result3 = /* @__PURE__ */ new Set(), variables6 = root2.get("filterVars")?.asArray() ?? null;
  if (variables6 !== null) {
    for (const variable5 of variables6)
      if (variable5 instanceof NativeJsonDomObject) {
        const id11 = readNativeDashboardNonEmptyString(variable5.get("id"));
        if (id11 !== null)
          result3.add(id11);
      }
  }
  return result3;
}
function sourceEquals(left, right) {
  return left === right || left !== null && right !== null && left.AppId === right.AppId && left.ListId === right.ListId && left.ListSetId === right.ListSetId;
}
function readNativeDashboardFilterBindings(definition2, hashContext) {
  const root2 = NativeJsonDomNode.parse(definition2.getRawText(), void 0, {}, hashContext)?.asObject();
  if (root2 == null)
    return [];
  const declared = declaredVariables(root2), bindings = [];
  nativeFormTraverse(nativeFormDomView(root2.get("children")), (item3) => {
    const control = nativeListObject(nativeFormDomNode(item3)).asObject(), variable5 = readNativeDashboardFilterVariableId(control.get("binding")?.getValue(nativeJsonDomTypes.string) ?? null), field3 = readFilterFieldName(control), operator2 = readNativeDashboardFilterOperator(control.get("type")?.getValue(nativeJsonDomTypes.string) ?? null);
    if (variable5 !== null && declared.has(variable5) && field3 !== null && operator2 !== null)
      bindings.push({ FilterVariableId: variable5, FieldName: field3, Operator: operator2, Source: readFilterSource(control) });
    return { action: NativeFormTreeVisitAction.Continue };
  });
  const groups = /* @__PURE__ */ new Map();
  for (const binding3 of bindings) {
    const values3 = groups.get(binding3.FilterVariableId) ?? [];
    values3.push(binding3);
    groups.set(binding3.FilterVariableId, values3);
  }
  return [...groups.values()].filter((group4) => group4.every((item3) => item3.FieldName === group4[0].FieldName && item3.Operator === group4[0].Operator && sourceEquals(item3.Source, group4[0].Source))).map((group4) => group4[0]);
}
function mergeNativeDashboardFilterBindings(definition2, published, hashContext) {
  const values3 = published?.values() ?? [], read7 = readNativeDashboardFilterBindings(definition2, hashContext), groups = /* @__PURE__ */ new Map();
  function* concatenated() {
    yield* values3;
    yield* read7;
  }
  for (const item3 of concatenated()) {
    const binding3 = nativeListObject(item3);
    if (!groups.has(binding3.FilterVariableId))
      groups.set(binding3.FilterVariableId, binding3);
  }
  return [...groups.values()];
}
function readNativeDashboardSortingBindings(definition2, hashContext) {
  const root2 = NativeJsonDomNode.parse(definition2.getRawText(), void 0, {}, hashContext)?.asObject();
  if (root2 == null)
    return [];
  const declared = declaredVariables(root2), result3 = [];
  nativeFormTraverse(nativeFormDomView(root2.get("children")), (item3) => {
    const control = nativeListObject(nativeFormDomNode(item3)).asObject();
    if (control.get("type")?.getValue(nativeJsonDomTypes.string) !== "sorting-filters")
      return { action: NativeFormTreeVisitAction.Continue };
    const variable5 = readNativeDashboardFilterVariableId(control.get("binding")?.getValue(nativeJsonDomTypes.string) ?? null), options = [];
    const list8 = control.get("attrs")?.get("sort_list")?.asArray() ?? null;
    if (list8 !== null) {
      for (const option of list8)
        if (option instanceof NativeJsonDomObject) {
          const Value = readNativeDashboardNonEmptyString(option.get("mapkey")) ?? "", FieldName = readNativeDashboardNonEmptyString(option.get("orderby")) ?? "", Order = readNativeDashboardNonEmptyString(option.get("order")) ?? "";
          if (!isBuilderWhitespace(Value) && !isBuilderWhitespace(FieldName) && (Order === "asc" || Order === "desc"))
            options.push({ Value, FieldName, Order });
        }
    }
    if (variable5 !== null && declared.has(variable5) && options.length > 0)
      result3.push({ FilterVariableId: variable5, Source: readFilterSource(control), Options: options });
    return { action: NativeFormTreeVisitAction.Continue };
  });
  const groups = /* @__PURE__ */ new Map();
  for (const item3 of result3) {
    const group4 = groups.get(item3.FilterVariableId) ?? [];
    group4.push(item3);
    groups.set(item3.FilterVariableId, group4);
  }
  return [...groups.values()].filter((group4) => group4.length === 1).map((group4) => group4[0]);
}
function dataContextText(context3, property7) {
  const value3 = context3.tryGetProperty(property7);
  return value3?.valueKind === "String" ? trimBuilderWhitespace(value3.getString() ?? "") : value3?.valueKind === "Number" ? value3.getRawText() : null;
}
function prepareNativeDashboardControlFilterBinding(control, dataContext, operations) {
  if (dataContext.valueKind !== "Object")
    return null;
  const fields2 = dataContext.tryGetProperty("fields");
  if (fields2?.valueKind !== "Array" || fields2.getArrayLength() !== 1)
    return null;
  const field3 = operations.GetArrayItem(fields2, 0);
  if (field3.valueKind !== "Object")
    return null;
  const value3 = field3.tryGetProperty("FieldName") ?? field3.tryGetProperty("fieldName");
  if (value3 === void 0)
    return null;
  const fieldName4 = value3.getString();
  if (fieldName4 === null || isBuilderWhitespace(trimBuilderWhitespace(fieldName4)))
    return null;
  const variable5 = readNativeDashboardFilterVariableId(nativeListObject(control).get("binding")?.getValue(nativeJsonDomTypes.string) ?? null), operator2 = readNativeDashboardFilterOperator(control.get("type")?.getValue(nativeJsonDomTypes.string) ?? null);
  if (variable5 === null || operator2 === null)
    return null;
  const AppId = dataContextText(dataContext, "AppID"), ListId = dataContextText(dataContext, "ListID"), ListSetId = dataContextText(dataContext, "ListSetID");
  return { FilterVariableId: variable5, FieldName: trimBuilderWhitespace(fieldName4), Operator: operator2, Source: AppId !== null && ListId !== null && ListSetId !== null ? { AppId, ListId, ListSetId } : null };
}
function createNativeDashboardFrameData(definition2, published, hashContext) {
  return {
    Variables: definition2 === null ? { TempVars: [], Filter: [] } : { TempVars: readNativeDashboardIdReferences(definition2, "tempVars"), Filter: readNativeDashboardIdReferences(definition2, "filterVars") },
    Actions: definition2 === null ? [] : readNativeDashboardActions(definition2),
    FilterBindings: definition2 === null ? [...published?.values() ?? []] : mergeNativeDashboardFilterBindings(definition2, published, hashContext),
    SortingBindings: definition2 === null ? [] : readNativeDashboardSortingBindings(definition2, hashContext)
  };
}
function writeNativeDashboardInstructionMetadata(Variables, Actions) {
  const frame3 = nativeFormulaDashboardFrameValue({ Variables, Actions, FilterBindings: null, SortingBindings: null });
  const type3 = { kind: "object", name: "DashboardAgentContext.Metadata", members: frame3.type.members.filter((member8) => member8.name === "Variables" || member8.name === "Actions") };
  return serializeNativeJson({ Variables, Actions }, type3, "context");
}

// dist/core/domains/dashboard-page/native-form-validation.js
function validateNativeDashboardVariableReferences(definition2, property7, errors) {
  if (nativeListObject(definition2).get(property7) === null)
    return;
  const variables6 = definition2.get(property7);
  if (!(variables6 instanceof NativeJsonDomArray)) {
    errors.push(`$['${property7}'] must be an array or null.`);
    return;
  }
  const ids = /* @__PURE__ */ new Set();
  for (const node3 of variables6) {
    const id11 = node3 instanceof NativeJsonDomObject ? node3.get("id")?.getValue(nativeJsonDomTypes.string) ?? null : null;
    if (id11 === null || isBuilderWhitespace(id11) || ids.has(id11))
      errors.push(`$['${property7}'] contains a missing or duplicate id.`);
    else
      ids.add(id11);
  }
}

// dist/core/domains/dashboard-page/native-analytics-intent-support.js
function firstNonEmptyString(source3, ...names3) {
  for (const name of names3) {
    const value3 = source3.tryGetProperty(name);
    if (value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString()))
      return trimBuilderWhitespace(value3.getString());
  }
  return null;
}
function tryReadTrustedSelection(intent3) {
  let field3 = new NativeJsonElement(), aggregation = null;
  if (intent3.valueKind !== "Object")
    return { field: field3, aggregation, success: false };
  const topLevelField = intent3.tryGetProperty("field") ?? intent3.tryGetProperty("valueField"), hasTopLevelField = topLevelField?.valueKind === "Object";
  const aggregationValue = intent3.tryGetProperty("aggregation");
  if (aggregationValue?.valueKind === "String") {
    field3 = hasTopLevelField ? topLevelField : new NativeJsonElement();
    aggregation = aggregationValue.getString();
  } else if (aggregationValue?.valueKind === "Object") {
    aggregation = firstNonEmptyString(aggregationValue, "function", "aggregation");
    const nestedField = aggregationValue.tryGetProperty("field");
    if (nestedField?.valueKind === "Object")
      field3 = nestedField;
    else if (hasTopLevelField)
      field3 = topLevelField;
  }
  return { field: field3, aggregation, success: field3.valueKind === "Object" && aggregation !== null && !isBuilderWhitespace(aggregation) };
}
function normalizeAggregation(aggregation, text58) {
  switch (text58.ToLowerInvariant(trimBuilderWhitespace(aggregation))) {
    case "count":
      return "count";
    case "countdistinct":
    case "count_distinct":
    case "distinctcount":
    case "distinct-count":
      return "countDistinct";
    case "sum":
    case "total":
      return "sum";
    case "average":
    case "avg":
    case "mean":
      return "avg";
    case "max":
    case "maximum":
      return "max";
    case "min":
    case "minimum":
      return "min";
    default:
      throw new NativeChildRuntimeError("ArgumentException", `Unsupported trusted analytics aggregation '${aggregation}'. (Parameter 'aggregation')`, null, "aggregation");
  }
}
function applyNativeDashboardTrustedFieldMeasure(target6, intent3, text58, preserveExplicitValues = false) {
  if (preserveExplicitValues) {
    const values3 = nativeListObject(target6).get("values");
    if (values3 instanceof NativeJsonDomArray && values3.count > 0)
      return;
  }
  const selection = tryReadTrustedSelection(intent3);
  if (!selection.success)
    return;
  const fieldName4 = firstNonEmptyString(selection.field, "FieldName", "fieldName", "fieldId", "id", "InternalName", "internalName");
  if (fieldName4 === null || selection.aggregation === null)
    return;
  const field3 = new NativeJsonDomObject([
    ["field", NativeJsonDomValue.create(fieldName4, nativeJsonDomTypes.string, void 0, text58.Hash)],
    ["aggregation", NativeJsonDomValue.create(normalizeAggregation(selection.aggregation, text58), nativeJsonDomTypes.string, void 0, text58.Hash)]
  ], void 0, text58.Hash);
  nativeListObject(target6).set("values", new NativeJsonDomArray([field3], void 0, text58.Hash));
}
function applyNativeDashboardTrustedSort(target6, intent3, text58) {
  const sort = intent3.tryGetProperty("sort");
  if (sort === void 0)
    return;
  if (sort.valueKind === "String") {
    const value4 = NativeJsonDomValue.create(sort.getString(), nativeJsonDomTypes.string, void 0, text58.Hash);
    nativeListObject(target6).set("sort", value4);
    return;
  }
  if (sort.valueKind !== "Object")
    return;
  const by = firstNonEmptyString(sort, "by"), direction = firstNonEmptyString(sort, "direction");
  if (by === null || direction === null)
    return;
  let normalizedDirection;
  switch (text58.ToLowerInvariant(direction)) {
    case "asc":
    case "ascending":
      normalizedDirection = "Ascending";
      break;
    case "desc":
    case "descending":
      normalizedDirection = "Descending";
      break;
    default:
      throw new NativeChildRuntimeError("ArgumentException", "Dashboard analytics sort.direction must be asc or desc.");
  }
  let normalizedBy;
  switch (text58.ToLowerInvariant(by)) {
    case "category":
    case "time":
      normalizedBy = "category";
      break;
    case "sub-category":
    case "subcategory":
      normalizedBy = "subCategory";
      break;
    case "value":
      normalizedBy = "value";
      break;
    default:
      throw new NativeChildRuntimeError("ArgumentException", "Dashboard analytics sort.by must be category, time, sub-category, or value.");
  }
  const value3 = NativeJsonDomValue.create(normalizedBy + normalizedDirection, nativeJsonDomTypes.string, void 0, text58.Hash);
  nativeListObject(target6).set("sort", value3);
}

// dist/core/domains/form/native-control-upsert.js
var nativeFormUpsertContinuationStateJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Form.FormUpsertControlTool+ContinuationState",
  constructorParameters: true,
  members: [
    { name: "Update", type: { kind: "boolean" } },
    { name: "Type", type: { kind: "string" } },
    { name: "ControlId", type: { kind: "string" } },
    { name: "ParentId", type: { kind: "string" } },
    { name: "Index", type: { kind: "int32" } },
    { name: "DataContext", type: { kind: "json-element", nullable: true } }
  ]
};
function readNativeFormUpsertContinuationState(value3) {
  return deserializeNativeJson(value3.getRawText(), nativeFormUpsertContinuationStateJsonType, "context") ?? invalidData10("Control upsert continuation state is invalid.");
}
function argument15(message2, parameterName) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameterName === void 0 ? "" : ` (Parameter '${parameterName}')`), null, parameterName ?? null);
}
function invalidOperation3(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function invalidData10(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function normalizeNativeFormUpsertId(value3) {
  return value3 === null || isBuilderWhitespace(value3) ? null : trimBuilderWhitespace(value3);
}
function isNativeEmptyFormControl(control) {
  for (const [name, value3] of control) {
    if (["id", "type", "label", "nv_label", "exts"].includes(name))
      continue;
    if (name === "attrs" && (value3 === null || value3 instanceof NativeJsonDomObject && value3.count === 0))
      continue;
    if (name === "children" && (value3 === null || value3 instanceof NativeJsonDomArray && value3.count === 0))
      continue;
    return false;
  }
  return true;
}
function resolveNativeFormUpsertCreatePlacement(roots2, form4, parentId3, beforeId, afterId) {
  const anchorId = beforeId ?? afterId;
  if (anchorId !== null) {
    const anchor2 = findNativeFormRequiredControl(roots2, form4, anchorId);
    return [readNativeFormParentId(nativeFormDomNode(anchor2.parent ?? null) ?? null, form4), anchor2.index + (beforeId === null ? 1 : 0)];
  }
  if (parentId3 !== null) {
    const parent = parentId3 === readNativeFormParentId(form4, form4) ? form4 : nativeFormDomNode(findNativeFormControlIn(roots2, parentId3)?.control ?? null) ?? invalidOperation3(`Control parent '${parentId3}' was not found.`);
    return [parentId3, parent.get("children")?.asArray().count ?? invalidData10(`Control parent '${parentId3}' has no children array.`)];
  }
  return invalidOperation3("Control placement is missing.");
}
function applyNativeFormUpsertDataContext(intent3, dataContext, hashContext) {
  if (dataContext.valueKind !== "Object")
    argument15("dataContext must be an object.", "dataContext");
  intent3.set("dataContext", NativeJsonDomNode.parse(dataContext.getRawText(), void 0, {}, hashContext));
  const fields2 = dataContext.tryGetProperty("fields");
  if (fields2 !== void 0)
    intent3.set("fields", NativeJsonDomNode.parse(fields2.getRawText(), void 0, {}, hashContext));
  const nested2 = readObject(dataContext, "dataSource", hashContext), flat = readFlatSource(dataContext, hashContext);
  if (nested2 !== null && flat !== null && sourcesConflict(nested2, flat))
    argument15("dataContext.dataSource conflicts with its flat AppID, ListSetID, or ListID values.", "dataContext");
  if (nested2 !== null)
    intent3.set("dataSource", nested2.deepClone());
  else if (flat !== null)
    intent3.set("dataSource", flat);
}
function readObject(owner, propertyName2, hashContext) {
  const value3 = owner.tryGetProperty(propertyName2);
  if (value3 === void 0)
    return null;
  if (value3.valueKind !== "Object")
    argument15(`dataContext.${propertyName2} must be an object.`, "owner");
  return NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext).asObject();
}
function readFlatSource(context3, hashContext) {
  const source3 = new NativeJsonDomObject(void 0, void 0, hashContext);
  for (const name of ["AppID", "ListSetID", "ListID"]) {
    const value3 = context3.tryGetProperty(name);
    if (value3 !== void 0)
      source3.set(name, NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext));
  }
  return source3.count === 0 ? null : source3;
}
function sourcesConflict(nested2, flat) {
  for (const [name, value3] of flat) {
    const nestedValue = nested2.get(name);
    if (nestedValue !== null && !NativeJsonDomNode.deepEquals(nestedValue, value3))
      return true;
  }
  return false;
}
function readNativeFormDeclaredVariableIds(definition2, propertyName2) {
  const ids = /* @__PURE__ */ new Set(), variables6 = definition2.get(propertyName2);
  if (variables6 instanceof NativeJsonDomArray) {
    for (const variable5 of variables6)
      if (variable5 instanceof NativeJsonDomObject) {
        const id11 = variable5.get("id")?.getValue(nativeJsonDomTypes.string);
        if (typeof id11 === "string" && !isBuilderWhitespace(id11))
          ids.add(id11);
      }
  }
  return ids;
}
function normalizeNativeFormControlBindings(node3, filterIds, tempIds) {
  if (node3 instanceof NativeJsonDomObject) {
    const value3 = node3.get("binding"), binding3 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
    if (binding3?.success && typeof binding3.value === "string" && !binding3.value.startsWith("__filter_") && !binding3.value.startsWith("__temp_")) {
      if (filterIds.has(binding3.value))
        node3.set("binding", NativeJsonDomValue.create("__filter_" + binding3.value, nativeJsonDomTypes.string));
      else if (tempIds.has(binding3.value))
        node3.set("binding", NativeJsonDomValue.create("__temp_" + binding3.value, nativeJsonDomTypes.string));
    }
    for (const [, child2] of node3)
      if (child2 !== null)
        normalizeNativeFormControlBindings(child2, filterIds, tempIds);
  } else if (node3 instanceof NativeJsonDomArray) {
    for (const child2 of node3)
      if (child2 !== null)
        normalizeNativeFormControlBindings(child2, filterIds, tempIds);
  }
}
function collectNativeFormControlIds(root2) {
  const ids = /* @__PURE__ */ new Set();
  nativeFormTraverse(nativeFormDomView(root2), (control) => {
    const id11 = nativeFormDomNode(control.get("id"));
    if (id11 instanceof NativeJsonDomValue)
      ids.add(id11.getValue(nativeJsonDomTypes.string));
    return { action: NativeFormTreeVisitAction.Continue };
  });
  return ids;
}

// dist/core/domains/list/native-initialize.js
var argument16 = (message2, parameter) => {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter === void 0 ? "" : ` (Parameter '${parameter}')`), null, parameter);
};
var invalidOperation4 = (message2) => {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
};
var string25 = (value3, hashContext) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, hashContext);
function readOptionalNativeInitialFieldString(source3, property7) {
  const value3 = source3.tryGetProperty(property7);
  return value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString() ?? "") ? trimBuilderWhitespace(nativeListObject(value3.getString())) : null;
}
function readRequiredNativeInitialFieldString(source3, property7) {
  return readOptionalNativeInitialFieldString(source3, property7) ?? argument16(`fields[].${property7} is required.`, "source");
}
function parseNativeInitialListField(value3) {
  if (value3.valueKind !== "Object")
    argument16("Each fields item must be an object.");
  const type3 = readRequiredNativeInitialFieldString(value3, "type");
  if (!["autonumber", "checkbox", "cost-center-picker", "currency", "datepicker", "file-upload", "hyperlink", "icon-upload", "identity-picker", "input", "input_number", "list", "location-picker", "lookup", "metadata", "mutiple-metadata", "organization-picker", "percent", "radio", "rate", "richtext", "signer", "switch", "tag", "textarea", "time", "calculated-column"].includes(type3))
    argument16(`Unsupported Data List field Type '${type3}'.`, "value");
  const rules3 = value3.tryGetProperty("rules");
  if (rules3 !== void 0 && rules3.valueKind !== "Object")
    argument16("fields[].rules must be an object.", "value");
  const FormulaTask = readOptionalNativeInitialFieldString(value3, "formulaTask"), FormulaRulePath = readOptionalNativeInitialFieldString(value3, "formulaRulePath");
  if (type3 === "calculated-column" && isBuilderWhitespace(FormulaTask ?? ""))
    argument16("calculated-column requires formulaTask.", "value");
  if (FormulaTask !== null && type3 !== "calculated-column" && type3 !== "autonumber")
    argument16("formulaTask is supported only for calculated-column and autonumber.", "value");
  if (type3 === "autonumber" && FormulaTask !== null && FormulaRulePath !== "prefix.variable" && FormulaRulePath !== "suffix.variable")
    argument16("autonumber formulaTask requires formulaRulePath prefix.variable or suffix.variable.", "value");
  return { Type: type3, DisplayName: readRequiredNativeInitialFieldString(value3, "displayName"), InternalName: readRequiredNativeInitialFieldString(value3, "internalName"), Configuration: value3.clone(), FormulaTask, FormulaRulePath };
}
function parseNativeInitialListFields(fields2) {
  if (fields2 === null || fields2.valueKind === "Null")
    return [];
  if (fields2.valueKind !== "Array")
    argument16("fields must be an array.", "source");
  return [...fields2.enumerateArray()].map(parseNativeInitialListField);
}
function describeNativeInitialFormulaFields(fields2) {
  return [...nativeListEnumerable(fields2)].map((value3) => {
    const field3 = nativeListObject(value3);
    return `${field3.DisplayName ?? ""} (FieldName=${field3.FieldName ?? ""}, InternalName=${field3.InternalName ?? ""}, Type=${field3.Type ?? ""})`;
  }).join("; ");
}
function cloneNativeInitialFieldDefaultValue(type3, value3, primitives) {
  value3 = normalizeNativeDataListFieldDefaultValue(type3, value3, primitives);
  validateNativeDataListFieldDefaultValue(type3, value3);
  if (["organization-picker", "identity-picker", "location-picker"].includes(type3) && value3.valueKind === "String") {
    const currentUser = value3.getString();
    if (isNativeInitialCurrentUserDefault(type3, currentUser === null ? null : trimBuilderWhitespace(currentUser)))
      return new NativeJsonElement(serializeNativeJson("CurrentUser", { kind: "string" }, "default"));
  }
  return value3.clone();
}
function isNativeInitialCurrentUserDefault(type3, value3) {
  return value3 === "CurrentUser" || value3 === "当前用户" || type3 === "organization-picker" && (value3 === "当前用户部门" || value3 === "当前用户所属部门");
}
function ensureNativeInitialRadioColorChoices(rules3, primitives, baseline) {
  const read7 = (source3) => Object.fromEntries(["options", "choices", "show_color", "color_choices"].filter((key2) => source3.containsKey(key2)).map((key2) => [key2, JSON.parse(source3.get(key2)?.toJsonString() ?? "null")]));
  const colors = radioChoiceColors(read7(rules3), baseline && read7(baseline), () => primitives.NewGuid(), argument16);
  if (colors)
    rules3.set("color_choices", NativeJsonDomNode.parse(JSON.stringify(colors), void 0, {}, rules3.hashContext));
}
function resolveNativeInitialFieldType(type3, rules3) {
  if (["currency", "input_number", "percent"].includes(type3))
    return "Decimal";
  if (type3 === "datepicker" || type3 === "time")
    return "Datetime";
  if (type3 === "switch")
    return "Bit";
  if (type3 === "metadata")
    return "Bigint";
  if (type3 !== "calculated-column")
    return "Text";
  const result3 = rules3.get("calculated_result")?.get("type")?.getValue(nativeJsonDomTypes.string);
  return result3 === "input" || result3 === "text" ? "Text" : result3 === "number" || result3 === "currency" ? "Decimal" : result3 === "datetime" ? "Datetime" : result3 === "boolean" ? "Bit" : argument16("calculated-column rules.calculated_result.type is required.");
}
function resolveNativeInitialFieldIsFilter(type3, rules3) {
  return ["checkbox", "datepicker", "input", "metadata", "mutiple-metadata"].includes(type3) || type3 === "radio" && rules3.get("show_color")?.getValue(nativeJsonDomTypes.boolean) !== true;
}
function validateNativeInitialFieldUniqueness(existing, candidate2) {
  const fields2 = [...nativeListEnumerable(existing)];
  if (candidate2.Type === "tag" && fields2.some((field3) => nativeListObject(field3).Type === "tag"))
    invalidOperation4("A Data List can contain only one Type 'tag' field.");
  for (const key2 of ["FieldName", "InternalName", "DisplayName"])
    if (fields2.some((field3) => nativeListObject(field3)[key2] === candidate2[key2]))
      invalidOperation4(`Initial Data List field '${candidate2[key2] ?? ""}' must be unique.`);
}
function requiredNativeInitialText(value3, name) {
  return !isBuilderWhitespace(value3 ?? "") ? trimBuilderWhitespace(nativeListObject(value3)) : argument16(`${name} is required.`, name);
}
function validateNativeInitialListType(type3) {
  if (type3 !== 1 && type3 !== 16)
    argument16(`Unsupported Data List Type '${type3}'.`, "type");
}
var defaultLayoutType = { kind: "object", name: "ListInitializeTool.DefaultLayoutView", members: [
  ...["add", "edit", "view"].map((name) => ({ name, type: { kind: "string" } })),
  { name: "opentype", type: { kind: "object", name: "ListInitializeTool.OpenType", members: [{ name: "view", type: { kind: "string" } }] } },
  { name: "modalsize", type: { kind: "object", name: "ListInitializeTool.ModalSize", members: ["view", "add", "edit"].map((name) => ({ name, type: { kind: "int32" } })) } }
] };
function createNativeInitialDefaultLayoutView(formLayoutId) {
  return new NativeJsonElement(serializeNativeJson({ add: formLayoutId, edit: formLayoutId, view: formLayoutId, opentype: { view: "slide" }, modalsize: { view: 2, add: 2, edit: 2 } }, defaultLayoutType, "default"));
}
function writeNativeInitialFieldFormula(rules3, targetPath, formula) {
  if (targetPath === "calculated") {
    rules3.set("calculated", formula);
    return;
  }
  const parts2 = nativeListObject(targetPath).split(".").filter((part3) => part3.length !== 0);
  if (parts2.length === 0)
    throw new NativeChildRuntimeError("IndexOutOfRangeException", "Index was outside the bounds of the array.");
  const existing = rules3.get(parts2[0]), parent = existing instanceof NativeJsonDomObject ? existing : new NativeJsonDomObject(void 0, void 0, rules3.hashContext);
  if (parts2.length < 2)
    throw new NativeChildRuntimeError("IndexOutOfRangeException", "Index was outside the bounds of the array.");
  parent.set(parts2[1], formula);
  rules3.set(parts2[0], parent);
}
function createNativeInitialTitleFieldRules(placeholder, required12, hashContext) {
  const rules3 = new NativeJsonDomObject(void 0, void 0, hashContext);
  if (placeholder !== null)
    rules3.set("placeholder", string25(placeholder, hashContext));
  if (required12 !== null)
    rules3.set("required", NativeJsonDomValue.create(required12, nativeJsonDomTypes.boolean, void 0, hashContext));
  return rules3.toJsonString();
}
function createNativeInitialTitleFieldPlaceholder(displayName) {
  const chinese = [...nativeListObject(displayName)].some((character) => {
    const code = character.charCodeAt(0);
    return code >= 13312 && code <= 19903 || code >= 19968 && code <= 40959 || code >= 63744 && code <= 64255;
  });
  return chinese ? `请输入${displayName}` : `Please input ${displayName}`;
}
function createNativeInitialSystemField(type3, displayName, fieldId, fieldName4, fieldType2, fieldIndex, internalName, status, rules3, defaultValue2 = null) {
  return {
    Type: type3,
    DisplayName: displayName,
    FieldId: fieldId,
    FieldName: fieldName4,
    FieldType: fieldType2,
    FieldIndex: fieldIndex,
    InternalName: internalName,
    IsFilter: true,
    IsSystem: true,
    IsUnique: false,
    Status: status,
    Rules: parseNativeInitialJson(rules3),
    DefaultValue: defaultValue2 === null ? null : new NativeJsonElement(serializeNativeJson(defaultValue2, { kind: "string" }, "default")),
    AdditionalProperties: /* @__PURE__ */ new Map()
  };
}
function parseNativeInitialJson(json6) {
  const document = new NativeJsonDocument(json6);
  try {
    return document.rootElement.clone();
  } finally {
    document.dispose();
  }
}
function createNativeInitialStandardSystemFields(titleFieldId, titleFieldDisplayName, titleFieldPlaceholder, titleFieldRequired, hashContext) {
  return [
    createNativeInitialSystemField("input", "Id", "-1", "ListDataID", "Bigint", 0, "ListDataID", 2, '{"displayLabel":true,"readonly":true}'),
    createNativeInitialSystemField("input", titleFieldDisplayName, titleFieldId, "Title", "Text", 1, "Title", 1, createNativeInitialTitleFieldRules(titleFieldPlaceholder, titleFieldRequired, hashContext), ""),
    createNativeInitialSystemField("identity-picker", "Created By", "-2", "CreatedBy", "Bigint", 0, "CreatedBy", 2, '{"displayLabel":true,"readonly":true}'),
    createNativeInitialSystemField("identity-picker", "Modified By", "-3", "ModifiedBy", "Bigint", 0, "ModifiedBy", 2, '{"displayLabel":true,"readonly":true}'),
    createNativeInitialSystemField("datepicker", "Created Time", "-4", "Created", "Datetime", 0, "Created", 2, '{"displayLabel":true,"readonly":true,"showtime":true,"dateformat":"0"}'),
    createNativeInitialSystemField("datepicker", "Modified Time", "-5", "Modified", "Datetime", 0, "Modified", 2, '{"displayLabel":true,"readonly":true,"showtime":true,"dateformat":"0"}')
  ];
}

// dist/core/domains/form/native-collection-field-display.js
var nativeCollectionDisplayFieldJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.CollectionDisplayField",
  constructorParameters: true,
  members: ["FieldName", "Label", "Type", "Kind"].map((name) => ({ name, type: { kind: "string" } }))
};
var nativeCollectionStatusStyleJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.CollectionStatusStyle",
  constructorParameters: true,
  members: ["Value", "Tone"].map((name) => ({ name, type: { kind: "string" } }))
};
function argument17(message2, parameterName = null) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameterName === null || parameterName.length === 0 ? "" : ` (Parameter '${parameterName}')`), null, parameterName);
}
function nullArgument(parameterName) {
  throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${parameterName}')`, null, parameterName);
}
function resolveNativeDataListFieldStorageType(fieldName4) {
  switch (fieldName4) {
    case "Title":
    case "_Path":
      return "input";
    case "ListDataID":
      return "input_number";
    case "Created":
    case "Modified":
      return "datepicker";
    case "CreatedBy":
    case "ModifiedBy":
      return "identity-picker";
  }
  if (fieldName4 === null)
    nullArgument("input");
  const match2 = /^(Text|Datetime|Decimal|Bigint|Bit)[1-9][0-9]*$/.exec(fieldName4);
  if (match2 === null || match2[0].length !== fieldName4.length)
    return null;
  switch (match2[1]) {
    case "Text":
      return "input";
    case "Datetime":
      return "datepicker";
    case "Decimal":
    case "Bigint":
      return "input_number";
    case "Bit":
      return "switch";
    default:
      return null;
  }
}
var NativeCollectionFieldDisplayComposer = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  scalar(value3) {
    return NativeJsonDomValue.create(value3, typeof value3 === "number" ? nativeJsonDomTypes.int32 : typeof value3 === "boolean" ? nativeJsonDomTypes.boolean : nativeJsonDomTypes.string, void 0, this.Primitives.JsonDomHashContext);
  }
  object(entries2) {
    return new NativeJsonDomObject(entries2, void 0, this.Primitives.JsonDomHashContext);
  }
  array(values3) {
    return new NativeJsonDomArray(values3, void 0, this.Primitives.JsonDomHashContext);
  }
  ReadFields(input2) {
    if (input2.valueKind !== "Array")
      argument17("fields must be an array.", "input");
    const result3 = [];
    for (const item3 of input2.enumerateArray()) {
      if (item3.valueKind !== "Object")
        argument17("Each field must be an object.", "input");
      const fieldName4 = this.RequiredAny(item3, ["FieldName", "fieldName"]), label = this.RequiredAny(item3, ["label", "DisplayName", "displayName", "FieldName", "fieldName"]);
      let type3 = null;
      for (const name of ["type", "Type", "FieldType", "fieldType"]) {
        const value3 = item3.tryGetProperty(name), candidate2 = value3?.valueKind === "String" ? value3.getString() : null;
        const trimmed = candidate2 === null ? null : trimBuilderWhitespace(candidate2);
        if (trimmed !== null && trimmed.length > 0) {
          type3 = trimmed;
          break;
        }
      }
      type3 ??= resolveNativeDataListFieldStorageType(fieldName4);
      if (type3 === null)
        argument17(`Field '${fieldName4}' has no type and its non-standard FieldName does not identify storage type.`);
      result3.push({ FieldName: fieldName4, Label: label, Type: type3, Kind: this.GetKind(type3) });
    }
    const groups = /* @__PURE__ */ new Map();
    for (const field3 of result3)
      groups.set(field3.FieldName, (groups.get(field3.FieldName) ?? 0) + 1);
    if (result3.length === 0 || [...groups.values()].some((count5) => count5 > 1))
      argument17("fields must contain unique FieldNames.", "input");
    return result3;
  }
  TryReadTrustedFields(controlIntent) {
    if (controlIntent.valueKind !== "Object")
      return null;
    const dataContext = controlIntent.tryGetProperty("dataContext");
    if (dataContext?.valueKind === "Object") {
      const fields3 = dataContext.tryGetProperty("fields");
      if (fields3?.valueKind === "Array")
        return this.ReadFields(fields3);
    }
    const fields2 = controlIntent.tryGetProperty("fields");
    return fields2?.valueKind === "Array" ? this.ReadFields(fields2) : null;
  }
  ResolveFields(fieldNames, fields2, argumentName) {
    if (fieldNames === null)
      return [];
    const result3 = [];
    for (const raw3 of fieldNames) {
      const fieldName4 = raw3 === null ? "" : trimBuilderWhitespace(raw3);
      if (fieldName4.length === 0)
        argument17(`${argumentName ?? ""} contains a FieldName that is not present in fields.`, argumentName);
      const found = nativeListObject(fields2).tryGetValue(fieldName4);
      if (!found.found)
        argument17(`${argumentName ?? ""} contains a FieldName that is not present in fields.`, argumentName);
      if (result3.some((existing) => nativeListObject(existing).FieldName === fieldName4))
        argument17(`${argumentName ?? ""} must not contain duplicate FieldNames.`, argumentName);
      result3.push(found.value);
    }
    return result3;
  }
  ReadStatusStyles(input2, fields2) {
    if (input2 === null || input2.valueKind === "Null" || input2.valueKind === "Undefined")
      return new NativeJsonDictionary({ kind: "array", element: nativeCollectionStatusStyleJsonType });
    const element18 = this.NormalizeStatusStyles(input2), result3 = new NativeJsonDictionary({ kind: "array", element: nativeCollectionStatusStyleJsonType });
    for (const item3 of element18.enumerateArray()) {
      if (item3.valueKind !== "Object")
        argument17("Each status style must be an object.", "input");
      const fieldName4 = this.Required(item3, "fieldName"), field3 = nativeListObject(fields2).tryGetValue(fieldName4);
      if (!field3.found || nativeListObject(field3.value).Kind !== "status")
        argument17("statusStyles.fieldName must refer to a status field.", "input");
      const valuesElement = item3.tryGetProperty("values");
      if (valuesElement?.valueKind !== "Array")
        argument17("statusStyles.values must be an array.", "input");
      const values3 = [];
      for (const value3 of valuesElement.enumerateArray()) {
        const text58 = this.Required(value3, "value"), tone = this.Primitives.ToLowerInvariant(this.Required(value3, "tone"));
        if (!["primary", "secondary", "success", "warning", "danger", "neutral"].includes(tone))
          argument17("status style tone must be primary, secondary, success, warning, danger, or neutral.", "input");
        values3.push({ Value: text58, Tone: tone });
      }
      if (!result3.tryAdd(fieldName4, values3))
        argument17(`statusStyles must not repeat field '${fieldName4}'.`, "input");
    }
    return result3;
  }
  NormalizeStatusStyles(input2) {
    const entries2 = this.array();
    if (input2.valueKind === "Object" && input2.tryGetProperty("fieldName") === void 0) {
      for (const field3 of input2.enumerateObject())
        entries2.add(this.object([["fieldName", this.scalar(field3.name)], ["values", this.NormalizeValues(field3.value)]]));
    } else {
      let items;
      switch (input2.valueKind) {
        case "Array":
          items = [...input2.enumerateArray()];
          break;
        case "Object":
          items = [input2];
          break;
        default:
          argument17("statusStyles must be an array of fieldName/values entries.");
      }
      for (const item3 of items) {
        if (item3.valueKind !== "Object")
          argument17("Each status style must be an object.");
        const values3 = item3.tryGetProperty("values"), styles = item3.tryGetProperty("styles");
        if (values3 !== void 0 && styles !== void 0)
          argument17("A status style cannot contain both values and styles.");
        if (values3 === void 0 && styles === void 0)
          argument17("Each status style requires fieldName and values.");
        entries2.add(this.object([["fieldName", this.scalar(this.Required(item3, "fieldName"))], ["values", this.NormalizeValues(values3 ?? styles)]]));
      }
    }
    return this.Primitives.SerializeNodeToElement(entries2, "default");
  }
  NormalizeValues(values3) {
    if (values3.valueKind === "Array")
      return NativeJsonDomNode.parse(values3.getRawText(), void 0, {}, this.Primitives.JsonDomHashContext);
    if (values3.valueKind !== "Object")
      argument17("statusStyles.values must be an array of value/tone entries.");
    const result3 = this.array();
    for (const value3 of values3.enumerateObject())
      result3.add(this.object([["value", this.scalar(value3.name)], ["tone", NativeJsonDomNode.parse(value3.value.getRawText(), void 0, {}, this.Primitives.JsonDomHashContext)]]));
    return result3;
  }
  AppendColumns(columns, fields2, styles, sortableFieldNames = null) {
    for (const field3 of nativeListObject(fields2)) {
      const fieldName4 = nativeListObject(field3).FieldName;
      if (styles === null)
        nullArgument("dictionary");
      const style = styles.tryGetValue(fieldName4).value, sortable = sortableFieldNames?.has(fieldName4) === true;
      const column2 = this.CreateColumn(nativeListObject(field3), style, sortable);
      nativeListObject(columns).add(column2);
    }
  }
  RendererFor(field3) {
    return nativeListObject(field3).Kind === "progress" ? "progress" : "dynamic-field";
  }
  CreateColumn(field3, styles, sortable) {
    const cell = field3.Kind === "progress" ? this.object([
      ["id", this.scalar(this.Primitives.NextGuid())],
      ["type", this.scalar("progress")],
      ["label", this.scalar("Progress bar")],
      ["attrs", this.object([["bar", this.object([
        ["per", this.object([["value", null], ["variable", this.array([this.BuildVariable(field3)])]])],
        ["title", this.object([["value", this.scalar("")], ["variable", null]])],
        ["disp", this.scalar("1")],
        ["it", this.object([["value", this.scalar("")], ["variable", null]])]
      ])]])]
    ]) : this.object([
      ["id", this.scalar(this.Primitives.NextGuid())],
      ["type", this.scalar("dynamic-field")],
      ["label", this.scalar("Dynamic field")],
      ["attrs", this.object([
        ["source", this.scalar("3")],
        ["obj-f", this.scalar(field3.FieldName)],
        ["item_style", this.object([["ty", this.object([["size", this.array([null, this.scalar(12)])], ["wei", this.scalar("0")]])]])],
        ["common", this.object([["positioning", this.object([["widthtype", this.array([null, this.scalar("2")])]])]])]
      ])]
    ]);
    if (field3.Kind === "status" && styles !== null && styles.length > 0)
      this.ConfigureBadgeHeading(cell, field3, styles);
    return this.object([
      ["id", this.scalar(this.Primitives.NextGuid())],
      ["mapkey", this.scalar(this.Primitives.NextGuid())],
      ["type", this.scalar("list-column")],
      ["attrs", this.object([
        ["title", this.object([["value", this.scalar(field3.Label)], ["variable", null]])],
        ["iconType", this.scalar("1")],
        ["sortingEnabled", this.scalar(sortable)],
        ["style", this.object()],
        ["cw", this.array([null, this.scalar(160)])],
        ["cwu", this.array([null, this.scalar("px")])],
        ["sortingField", this.scalar(sortable ? field3.FieldName : null)]
      ])],
      ["children", this.array([cell])]
    ]);
  }
  ConfigureBadgeHeading(node3, field3, styles) {
    node3.set("type", this.scalar("heading"));
    node3.set("label", this.scalar("Text"));
    node3.set("attrs", this.object([
      ["heads", this.object([["ty", this.object([["size", this.array([null, this.scalar(12)])], ["wei", this.scalar("500")]])]])],
      ["headc", this.object([["title", this.object([["value", null], ["variable", this.array([this.BuildVariable(field3)])]])], ["align", this.array([null, this.scalar("center")])]])],
      ["control_display", this.BuildStatusRules(field3, styles, node3.get("id")?.getValue(nativeJsonDomTypes.string) ?? (() => {
        throw new NativeChildRuntimeError("InvalidDataException", "Generated Collection display control requires an id.");
      })())],
      ["common", this.object([
        ["padding", this.array([null, this.object([["top", this.scalar(5)], ["right", this.scalar(10)], ["bottom", this.scalar(5)], ["left", this.scalar(10)]])])],
        ["positioning", this.object([["widthtype", this.array([null, this.scalar("0")])]])]
      ])]
    ]));
  }
  BuildStatusRules(field3, styles, controlId) {
    const result3 = this.array();
    for (const style of styles)
      result3.add(this.object([
        ["id", this.scalar(this.Primitives.NextGuid())],
        ["controlId", this.scalar(controlId)],
        ["formulas", this.array([this.BuildVariable(field3), this.object([["type", this.scalar("op")], ["op", this.scalar("==")]]), this.object([["type", this.scalar("str")], ["value", this.scalar(nativeListObject(style).Value)]])])],
        ["actions", this.object([["id", this.scalar(this.Primitives.NextGuid())], ["type", this.scalar(1)], ["attrs", this.object([
          ["style_regulation_action", this.scalar("style_class")],
          ["style_regulation_action_color", null],
          ["action_style", this.scalar(this.StatusActionStyle(nativeListObject(style).Tone))]
        ])]])]
      ]));
    return result3;
  }
  BuildVariable(field3) {
    return this.object([
      ["exprType", this.scalar("variable_ctx")],
      ["valueType", this.scalar(field3.Type)],
      ["id", this.scalar(field3.FieldName)],
      ["ctx", this.scalar("__ctx_coll")],
      ["type", this.scalar("expr")],
      ["name", this.scalar(`Collection item:${field3.Label ?? ""}`)]
    ]);
  }
  StatusActionStyle(tone) {
    const palette2 = tone === "primary" ? "primary" : tone === "secondary" ? "secondary" : tone === "success" ? "success" : tone === "warning" ? "warning" : tone === "danger" ? "danger" : "neutral";
    return '{"normal":{"bgcolor":"var(--c--' + palette2 + '-light)","color":"var(--c--' + palette2 + '-dark)"}}';
  }
  GetKind(type3) {
    const normalized = this.Primitives.ToLowerInvariant(trimBuilderWhitespace(nativeListObject(type3)));
    if (normalized.includes("percent") || normalized.includes("progress"))
      return "progress";
    if (normalized.includes("date") || normalized.includes("time"))
      return "date";
    if (normalized.includes("radio") || normalized.includes("select") || normalized.includes("status") || normalized.includes("priority"))
      return "status";
    if (normalized.includes("number") || normalized.includes("decimal") || normalized.includes("currency") || normalized.includes("rate") || normalized.includes("amount"))
      return "number";
    return "text";
  }
  Required(value3, property7) {
    const child2 = value3.tryGetProperty(property7);
    if (child2?.valueKind === "String") {
      const text58 = child2.getString();
      if (text58 !== null && !isBuilderWhitespace(text58))
        return trimBuilderWhitespace(nativeListObject(child2.getString()));
    }
    return argument17(`${property7 ?? ""} must be a non-empty string.`);
  }
  RequiredAny(value3, properties3) {
    for (const property7 of properties3) {
      const child2 = value3.tryGetProperty(property7);
      if (child2?.valueKind === "String") {
        const text58 = child2.getString();
        if (text58 !== null && !isBuilderWhitespace(text58))
          return trimBuilderWhitespace(nativeListObject(child2.getString()));
      }
    }
    return argument17(`Field metadata must contain one of: ${properties3.join(", ")}.`);
  }
};

// dist/core/domains/dashboard-page/native-collection-scene-support.js
var invalid18 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var str5 = (value3, hash) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, hash);
function requiredNativeCollectionSceneText(value3, property7) {
  if (value3.valueKind === "String" && !isBuilderWhitespace(value3.getString()))
    return trimBuilderWhitespace(value3.getString());
  throw new NativeChildRuntimeError("ArgumentException", `${property7} must be a non-empty string.`);
}
function requiredNativeCollectionSceneElement(value3, property7) {
  const child2 = value3.tryGetProperty(property7);
  if (child2?.valueKind === "String" && !isBuilderWhitespace(child2.getString()))
    return trimBuilderWhitespace(child2.getString());
  throw new NativeChildRuntimeError("ArgumentException", `${property7} must be a non-empty string.`);
}
function requiredNativeCollectionSceneProperty(value3, property7) {
  const raw3 = nativeListObject(value3).get(property7)?.getValue(nativeJsonDomTypes.string), text58 = raw3 === null || raw3 === void 0 ? null : trimBuilderWhitespace(raw3);
  return text58 !== null && text58.length > 0 ? text58 : invalid18(`Collection scene metadata requires '${property7}'.`);
}
function findNativeCollectionSceneDropbar(node3) {
  if (node3 instanceof NativeJsonDomObject) {
    if (node3.get("type")?.getValue(nativeJsonDomTypes.string) === "dropbar")
      return node3;
    const children3 = node3.get("children");
    if (children3 instanceof NativeJsonDomArray)
      for (const child2 of children3) {
        const found = findNativeCollectionSceneDropbar(child2);
        if (found !== null)
          return found;
      }
  } else if (node3 instanceof NativeJsonDomArray)
    for (const child2 of node3) {
      const found = findNativeCollectionSceneDropbar(child2);
      if (found !== null)
        return found;
    }
  return null;
}
function createNativeCollectionSceneOperationColumn(menu, primitives) {
  const h = primitives.Hash;
  return new NativeJsonDomObject([
    ["id", str5(primitives.NewGuidString(), h)],
    ["mapkey", str5(primitives.NewGuidString(), h)],
    ["type", str5("list-column", h)],
    ["attrs", new NativeJsonDomObject([
      ["title", new NativeJsonDomObject([["value", str5("Actions", h)], ["variable", null]], void 0, h)],
      ["iconType", str5("1", h)],
      ["sortingEnabled", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean, void 0, h)],
      ["style", new NativeJsonDomObject(void 0, void 0, h)],
      ["cw", new NativeJsonDomArray([null, NativeJsonDomValue.create(72, nativeJsonDomTypes.int32, void 0, h)], void 0, h)],
      ["cwu", new NativeJsonDomArray([null, str5("px", h)], void 0, h)]
    ], void 0, h)],
    ["children", new NativeJsonDomArray([menu], void 0, h)],
    ["nv_label", str5("collection_default_operation_column", h)]
  ], void 0, h);
}
function placeNativeCollectionSceneRowMenu(columns, firstGeneratedIndex, menu, primitives) {
  const firstColumn = nativeListObject(columns).getAt(firstGeneratedIndex), existingCells = firstColumn instanceof NativeJsonDomObject ? firstColumn.get("children") : null;
  if (!(existingCells instanceof NativeJsonDomArray))
    return invalid18("Collection scene generated first business column is invalid.");
  const h = primitives.Hash, content = new NativeJsonDomArray(void 0, void 0, h);
  for (const cell of [...existingCells])
    content.add(cell);
  existingCells.clear();
  content.add(menu);
  existingCells.add(new NativeJsonDomObject([
    ["id", str5(primitives.NewGuidString(), h)],
    ["type", str5("container", h)],
    ["label", str5("Field and row actions", h)],
    ["attrs", new NativeJsonDomObject([["style", new NativeJsonDomObject([
      ["direction", new NativeJsonDomArray([null, str5("row", h)], void 0, h)],
      ["align_items", new NativeJsonDomArray([null, str5("center", h)], void 0, h)],
      ["justify_content", new NativeJsonDomArray([null, str5("space-between", h)], void 0, h)],
      ["gap", new NativeJsonDomArray([null, str5("--sp--s075", h)], void 0, h)]
    ], void 0, h)]], void 0, h)],
    ["children", content],
    ["nv_label", str5("collection_first_column_operations", h)]
  ], void 0, h));
}
function matchesNativeCollectionSceneTemplateField(node3, fields2) {
  const raw3 = nativeListObject(node3).get("attrs"), attrs = raw3 instanceof NativeJsonDomObject ? raw3 : null, direct2 = attrs?.get("obj-f")?.getValue(nativeJsonDomTypes.string);
  if (typeof direct2 === "string" && fields2.has(direct2))
    return true;
  if (node3.get("type")?.getValue(nativeJsonDomTypes.string) === "progress") {
    const array20 = attrs?.get("bar")?.get("per")?.get("variable")?.asArray(), first3 = array20 === void 0 || array20.count === 0 ? null : array20.getAt(0), id12 = first3?.get("id")?.getValue(nativeJsonDomTypes.string);
    if (typeof id12 === "string" && fields2.has(id12))
      return true;
  }
  const array19 = attrs?.get("headc")?.get("title")?.get("variable")?.asArray(), first2 = array19 === void 0 || array19.count === 0 ? null : array19.getAt(0), id11 = first2?.get("id")?.getValue(nativeJsonDomTypes.string);
  return typeof id11 === "string" && fields2.has(id11);
}
function containsNativeCollectionSceneTemplateField(root2, fields2) {
  if (matchesNativeCollectionSceneTemplateField(root2, fields2))
    return true;
  const children3 = root2.get("children");
  if (children3 instanceof NativeJsonDomArray) {
    for (const child2 of children3)
      if (child2 instanceof NativeJsonDomObject && containsNativeCollectionSceneTemplateField(child2, fields2))
        return true;
  }
  return false;
}
function findNativeCollectionSceneBusinessColumnContainer(root2, templates) {
  const candidates2 = [];
  function walk3(node3) {
    const current = nativeListObject(node3), type3 = current.get("type")?.getValue(nativeJsonDomTypes.string);
    if (type3 === "list-columns") {
      const children3 = current.get("children");
      if (children3 instanceof NativeJsonDomArray) {
        for (const child2 of children3)
          if (child2 instanceof NativeJsonDomObject && child2.get("type")?.getValue(nativeJsonDomTypes.string) === "list-column" && containsNativeCollectionSceneTemplateField(child2, templates)) {
            candidates2.push(current);
            break;
          }
      }
    }
    const nested2 = current.get("children");
    if (nested2 instanceof NativeJsonDomArray) {
      for (const child2 of nested2)
        if (child2 instanceof NativeJsonDomObject)
          walk3(child2);
    }
  }
  walk3(root2);
  return candidates2.length === 1 ? candidates2[0] : invalid18("Collection scene must contain exactly one list-columns container with declared business fields.");
}
function hideNativeCollectionSceneTemplateFields(node3, templates, hash) {
  if (matchesNativeCollectionSceneTemplateField(node3, templates)) {
    const attrsValue = node3.get("attrs"), attrs = attrsValue instanceof NativeJsonDomObject ? attrsValue : new NativeJsonDomObject(void 0, void 0, hash);
    node3.set("attrs", attrs);
    const commonValue = attrs.get("common"), common = commonValue instanceof NativeJsonDomObject ? commonValue : new NativeJsonDomObject(void 0, void 0, hash);
    attrs.set("common", common);
    common.set("hide", new NativeJsonDomArray([null, null, null, NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, hash)], void 0, hash));
  }
  const children3 = node3.get("children");
  if (children3 instanceof NativeJsonDomArray) {
    for (const child2 of children3)
      if (child2 instanceof NativeJsonDomObject)
        hideNativeCollectionSceneTemplateFields(child2, templates, hash);
  }
}
function findNativeCollectionSceneCollection(root2) {
  const found = [];
  function walk3(node3) {
    if (nativeListObject(node3).get("type")?.getValue(nativeJsonDomTypes.string) === "collection")
      found.push(node3);
    const children3 = node3.get("children");
    if (children3 instanceof NativeJsonDomArray) {
      for (const child2 of children3)
        if (child2 instanceof NativeJsonDomObject)
          walk3(child2);
    }
  }
  walk3(root2);
  return found.length === 1 ? found[0] : invalid18("Dashboard layout root must contain exactly one Collection control.");
}
function findNativeCollectionSceneLabel(root2, nvLabel) {
  const found = [];
  function walk3(node3) {
    if ((nativeListObject(node3).get("nv_label")?.getValue(nativeJsonDomTypes.string) ?? null) === nvLabel)
      found.push(node3);
    const children3 = node3.get("children");
    if (children3 instanceof NativeJsonDomArray) {
      for (const child2 of children3)
        if (child2 instanceof NativeJsonDomObject)
          walk3(child2);
    }
  }
  walk3(root2);
  return found.length === 1 ? found[0] : invalid18(`Collection scene must contain exactly one '${nvLabel ?? ""}' node.`);
}
function configureNativeCollectionSceneTitle(root2, nvLabel, title, hash) {
  const heading = findNativeCollectionSceneLabel(root2, nvLabel), a = heading.get("attrs"), attrs = a instanceof NativeJsonDomObject ? a : new NativeJsonDomObject(void 0, void 0, hash);
  heading.set("attrs", attrs);
  const b = attrs.get("headc"), headc = b instanceof NativeJsonDomObject ? b : new NativeJsonDomObject(void 0, void 0, hash);
  attrs.set("headc", headc);
  const c = headc.get("title"), value3 = c instanceof NativeJsonDomObject ? c : new NativeJsonDomObject(void 0, void 0, hash);
  headc.set("title", value3);
  value3.set("value", str5(title, hash));
  value3.set("variable", null);
}

// dist/core/domains/form/native-collection-scene-support.js
var ordinal5 = (left, right) => left < right ? -1 : left > right ? 1 : 0;
var textNode3 = (value3, owner) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, owner.hashContext);
function invalidData11(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var NativeCollectionSceneToolSupport = class {
  static GetPrimaryCollection(root2, primaryCollectionId) {
    if (nativeListObject(root2).get("type")?.getValue(nativeJsonDomTypes.string) === "collection")
      return nativeListObject(root2);
    const collections = [];
    this.Collect(root2, collections);
    if (primaryCollectionId !== null && !isBuilderWhitespace(primaryCollectionId)) {
      let identified = null;
      for (const item3 of collections)
        if ((item3.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === primaryCollectionId) {
          if (identified !== null)
            throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
          identified = item3;
        }
      if (identified !== null)
        return identified;
      return invalidData11(`Collection scene does not contain primary Collection '${primaryCollectionId}'.`);
    }
    return collections.length === 1 ? collections[0] : invalidData11("Collection scene must contain exactly one primary Collection.");
  }
  static FindDynamicFields(root2) {
    const fields2 = /* @__PURE__ */ new Set();
    this.Visit(root2, (item3) => {
      const value3 = item3.get("attrs")?.get("obj-f")?.getValue(nativeJsonDomTypes.string);
      if (value3 !== null && value3 !== void 0) {
        const field3 = trimBuilderWhitespace(value3);
        if (field3.length > 0)
          fields2.add(field3);
      }
    });
    return [...fields2].sort(ordinal5);
  }
  static FindTemplateVariables(root2) {
    const variables6 = /* @__PURE__ */ new Set();
    this.Visit(root2, (item3) => {
      const id11 = this.ReadString(item3.get("id"));
      if (id11 !== null && id11.length > 0 && id11.startsWith("__"))
        variables6.add(id11);
      const binding3 = this.ReadString(item3.get("binding"));
      if (binding3 !== null && binding3.length > 0 && binding3.startsWith("__"))
        variables6.add(binding3);
    });
    return [...variables6].sort(ordinal5);
  }
  static ReadString(value3) {
    if (!(value3 instanceof NativeJsonDomValue))
      return null;
    const text58 = value3.tryGetValue(nativeJsonDomTypes.string);
    return text58.success && text58.value !== null ? trimBuilderWhitespace(text58.value) : null;
  }
  static ClearSampleActionBindings(root2, primaryCollection, removeActionButtons = false) {
    const attrs = nativeListObject(primaryCollection).get("attrs");
    if (!(attrs instanceof NativeJsonDomObject))
      invalidData11("Primary Collection must contain attrs.");
    attrs.set("actions", new NativeJsonDomArray(void 0, void 0, attrs.hashContext));
    for (const item3 of this.SnapshotNodes(root2)) {
      const childAttrs = item3.get("attrs");
      if (childAttrs instanceof NativeJsonDomObject) {
        childAttrs.remove("control_action");
        childAttrs.remove("action-type");
      }
    }
    if (removeActionButtons)
      this.RemoveActionButtons(root2);
  }
  static RemoveActionButtons(node3) {
    if (node3 instanceof NativeJsonDomObject) {
      const children3 = node3.get("children");
      if (!(children3 instanceof NativeJsonDomArray))
        return;
      for (let index3 = children3.count - 1; index3 >= 0; index3--) {
        const child2 = children3.getAt(index3);
        if (child2 instanceof NativeJsonDomObject && this.ReadString(child2.get("type")) === "action_button") {
          children3.removeAt(index3);
          continue;
        }
        this.RemoveActionButtons(child2);
      }
    } else if (node3 instanceof NativeJsonDomArray)
      for (let index3 = node3.count - 1; index3 >= 0; index3--)
        this.RemoveActionButtons(node3.getAt(index3));
  }
  static ReplaceExactStrings(root2, replacements) {
    const count5 = { Value: 0 };
    this.Replace(root2, replacements, count5);
    return count5.Value;
  }
  static ReplaceDataListBindings(root2, list8) {
    this.Visit(root2, (item3) => {
      const attrs = item3.get("attrs");
      if (!(attrs instanceof NativeJsonDomObject))
        return;
      const data2 = attrs.get("data");
      if (data2 instanceof NativeJsonDomObject && data2.get("list") instanceof NativeJsonDomObject)
        data2.set("list", nativeListObject(list8).deepClone());
    });
  }
  static FindRequiredNode(root2, nvLabel, type3) {
    const matches7 = this.FindNodes(root2, nvLabel, type3);
    return matches7.length === 1 ? matches7[0] : invalidData11(`Collection scene must contain exactly one '${type3 ?? ""}' node with nv_label '${nvLabel ?? ""}', but found ${matches7.length}.`);
  }
  static FindNodes(root2, nvLabel, type3) {
    const matches7 = [];
    this.Visit(root2, (item3) => {
      if ((item3.get("nv_label")?.getValue(nativeJsonDomTypes.string) ?? null) === nvLabel && (item3.get("type")?.getValue(nativeJsonDomTypes.string) ?? null) === type3)
        matches7.push(item3);
    });
    return matches7;
  }
  /** Only the actual Guid.NewGuid().ToString producer is bound; this scene's preserve/rebind algorithm remains here. */
  static RegenerateSceneIds(root2, newGuidString) {
    const replacements = new NativeJsonDictionary({ kind: "string" });
    this.Regenerate(root2, replacements, newGuidString);
    this.Replace(root2, replacements, { Value: 0 }, true);
  }
  static Collect(node3, collections) {
    if (node3 instanceof NativeJsonDomObject) {
      const type3 = node3.get("type"), value3 = type3 instanceof NativeJsonDomValue ? type3.tryGetValue(nativeJsonDomTypes.string) : null;
      if (value3?.success && value3.value === "collection")
        collections.push(node3);
      for (const value4 of node3.values)
        this.Collect(value4, collections);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const item3 of node3)
        this.Collect(item3, collections);
  }
  static Visit(node3, visit3) {
    if (node3 instanceof NativeJsonDomObject) {
      visit3(node3);
      for (const value3 of [...node3.values])
        this.Visit(value3, visit3);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const item3 of node3)
        this.Visit(item3, visit3);
  }
  static SnapshotNodes(root2) {
    const nodes2 = [];
    this.CollectNodes(root2, nodes2);
    return nodes2;
  }
  static CollectNodes(node3, nodes2) {
    if (node3 instanceof NativeJsonDomObject) {
      nodes2.push(node3);
      for (const value3 of [...node3.values])
        this.CollectNodes(value3, nodes2);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const item3 of node3.toArray())
        this.CollectNodes(item3, nodes2);
  }
  static Replace(node3, replacements, count5, preserveControlMetadata = false) {
    if (node3 instanceof NativeJsonDomObject) {
      for (const name of [...node3.keys]) {
        const value3 = node3.get(name);
        if (preserveControlMetadata && ["type", "nv_label", "label", "title"].includes(name) && value3 instanceof NativeJsonDomValue)
          continue;
        const text58 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
        const replacement = text58?.success && text58.value !== null ? nativeListObject(replacements).get(text58.value) : void 0;
        if (replacement !== void 0) {
          node3.set(name, textNode3(replacement, node3));
          count5.Value = count5.Value + 1 | 0;
        } else
          this.Replace(value3, replacements, count5, preserveControlMetadata);
      }
    } else if (node3 instanceof NativeJsonDomArray) {
      for (let index3 = 0; index3 < node3.count; index3++) {
        const value3 = node3.getAt(index3), text58 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
        const replacement = text58?.success && text58.value !== null ? nativeListObject(replacements).get(text58.value) : void 0;
        if (replacement !== void 0) {
          node3.setAt(index3, textNode3(replacement, node3));
          count5.Value = count5.Value + 1 | 0;
        } else
          this.Replace(value3, replacements, count5, preserveControlMetadata);
      }
    }
  }
  static Regenerate(node3, replacements, newGuidString) {
    if (node3 instanceof NativeJsonDomObject) {
      const id11 = this.ReadString(node3.get("id"));
      if (id11 !== null && id11.length > 0 && !node3.containsKey("exprType") && !id11.startsWith("__")) {
        const generated = this.NewGuid(newGuidString);
        replacements.set(id11, generated);
        node3.set("id", textNode3(generated, node3));
      }
      const mapkey = this.ReadString(node3.get("mapkey"));
      if (mapkey !== null && mapkey.length > 0)
        node3.set("mapkey", textNode3(this.NewGuid(newGuidString), node3));
      for (const value3 of [...node3.values])
        this.Regenerate(value3, replacements, newGuidString);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const item3 of node3)
        this.Regenerate(item3, replacements, newGuidString);
  }
  static NewGuid(producer) {
    if (typeof producer !== "function")
      throw new NativeChildRuntimeError("AIBuilderConfigurationException", "The original Guid.NewGuid().ToString() producer is required.", "AI_CONFIGURATION_INVALID");
    return producer();
  }
};

// dist/core/domains/dashboard-page/native-collection-scene-actions.js
var argument18 = (message2, parameterName = null) => {
  throw new NativeChildRuntimeError("ArgumentException", parameterName === null ? message2 : `${message2} (Parameter '${parameterName}')`, null, parameterName);
};
var invalid19 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var duplicate2 = () => {
  throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
};
function toActionValue(value3, hash) {
  switch (value3.valueKind) {
    case "String":
      return new NativeJsonDomObject([["type", NativeJsonDomValue.create("str", nativeJsonDomTypes.string)], ["value", NativeJsonDomValue.create(value3.getString(), nativeJsonDomTypes.string)]], void 0, hash);
    case "Number":
      return new NativeJsonDomObject([["type", NativeJsonDomValue.create("num", nativeJsonDomTypes.string)], ["value", NativeJsonDomValue.create(value3.getRawText(), nativeJsonDomTypes.string)]], void 0, hash);
    case "True":
    case "False":
      return new NativeJsonDomObject([["type", NativeJsonDomValue.create("bool", nativeJsonDomTypes.string)], ["value", NativeJsonDomValue.create(value3.getBoolean(), nativeJsonDomTypes.boolean)]], void 0, hash);
    default:
      return argument18("Action update value must be a scalar string, number, or boolean.");
  }
}
function buildNativeCollectionSceneListDataUpdates(updates, fields2, hash) {
  const result3 = new NativeJsonDomArray(void 0, void 0, hash), used = /* @__PURE__ */ new Set();
  for (const update2 of updates.enumerateArray()) {
    if (update2.valueKind !== "Object")
      argument18("Each Action update must be an object.", "updates");
    const fieldName4 = requiredNativeCollectionSceneElement(update2, "fieldName"), found = nativeListObject(fields2).tryGetValue(fieldName4);
    if (!found.found || used.has(fieldName4))
      argument18("Action updates must use unique fields from the supplied field metadata.", "updates");
    used.add(fieldName4);
    const value3 = update2.tryGetProperty("value");
    if (value3 === void 0 || ["Null", "Undefined", "Object", "Array"].includes(value3.valueKind))
      return argument18("Action update value must be a scalar string, number, or boolean.", "updates");
    result3.add(new NativeJsonDomObject([
      ["Per", NativeJsonDomValue.create("0", nativeJsonDomTypes.string)],
      ["Columns", NativeJsonDomValue.create(nativeListObject(found.value).FieldName, nativeJsonDomTypes.string)],
      ["Data", new NativeJsonDomArray([toActionValue(value3, hash)], void 0, hash)]
    ], void 0, hash));
  }
  return result3;
}
function buildActionLabel(updates, fields2, elements2) {
  if (updates.getArrayLength() === 1) {
    const update2 = elements2.GetArrayItem(updates, 0), fieldName4 = requiredNativeCollectionSceneElement(update2, "fieldName"), found = nativeListObject(fields2).tryGetValue(fieldName4);
    if (found.found) {
      const value3 = update2.tryGetProperty("value");
      if (value3 !== void 0)
        return `Set selected ${nativeListObject(found.value).Label ?? ""} to ${value3.getRawText().replace(/^"+|"+$/g, "")}`;
    }
  }
  return "Update selected items";
}
function configureNativeCollectionSceneActionOverrides(definition2, root2, slots, input2, fields2, hash, elements2) {
  if (input2 === null || input2.valueKind === "Null" || input2.valueKind === "Undefined")
    return [];
  if (input2.valueKind !== "Array")
    argument18("actionOverrides must be an array.", "input");
  const actions2 = nativeListObject(definition2).get("actions")?.asArray() ?? invalid19("Dashboard definition must contain Actions before configuring a Collection Action."), configured = [];
  for (const item3 of input2.enumerateArray()) {
    if (item3.valueKind !== "Object")
      argument18("Each action override must be an object.", "input");
    const keyElement = item3.tryGetProperty("key"), requestedKey = keyElement === void 0 ? null : requiredNativeCollectionSceneText(keyElement, "key");
    let slot = null;
    if (requestedKey !== null) {
      for (const candidate2 of nativeListObject(slots))
        if (nativeListObject(candidate2).Key === requestedKey) {
          if (slot !== null)
            duplicate2();
          slot = candidate2;
        }
      if (slot === null)
        return argument18(`Collection scene does not declare Action slot '${requestedKey}'.`, "input");
    } else {
      if (slots.length !== 1)
        return argument18("This Collection scene has multiple batch-update Actions; provide the declared key.", "input");
      slot = nativeListObject(slots[0]);
    }
    const key2 = slot.Key;
    if (configured.includes(key2))
      argument18("actionOverrides must not repeat an Action slot.", "input");
    const updates = item3.tryGetProperty("updates");
    if (updates === void 0 || updates.valueKind !== "Array" || updates.getArrayLength() === 0)
      return argument18("Each action override requires a non-empty updates array.", "input");
    const button = findNativeCollectionSceneLabel(root2, slot.ButtonNvLabel), id11 = button.get("attrs")?.get("control_action")?.getValue(nativeJsonDomTypes.string);
    const actionId = id11 !== null && id11 !== void 0 && id11.length > 0 ? id11 : invalid19(`Collection Action slot '${key2}' button has no Action binding.`);
    let action2 = null;
    for (const candidate2 of actions2)
      if (candidate2 instanceof NativeJsonDomObject && (candidate2.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === actionId) {
        if (action2 !== null)
          duplicate2();
        action2 = candidate2;
      }
    const selected = action2 ?? invalid19(`Collection Action slot '${key2}' references an Action outside this Dashboard.`), steps = selected.get("steps")?.asArray();
    let editStep = null;
    if (steps !== void 0) {
      for (const step of steps)
        if (step instanceof NativeJsonDomObject && step.get("type")?.getValue(nativeJsonDomTypes.string) === "setdatalist" && step.get("attrs")?.get("type")?.getValue(nativeJsonDomTypes.string) === "edit") {
          if (editStep !== null)
            duplicate2();
          editStep = step;
        }
    }
    const edit = editStep?.get("attrs")?.asObject() ?? invalid19(`Collection Action slot '${key2}' does not match its approved edit Action template.`);
    edit.set("listdatas", buildNativeCollectionSceneListDataUpdates(updates, fields2, hash));
    if (!nativeListObject(slot.Mutable).has("label"))
      invalid19(`Collection Action slot '${key2}' must allow its label to reflect the configured behavior.`);
    const label = item3.tryGetProperty("label"), text58 = label === void 0 ? buildActionLabel(updates, fields2, elements2) : requiredNativeCollectionSceneText(label, "label");
    button.set("label", NativeJsonDomValue.create(text58, nativeJsonDomTypes.string));
    selected.set("name", NativeJsonDomValue.create(text58, nativeJsonDomTypes.string));
    configured.push(key2);
  }
  return configured;
}

// dist/core/domains/list/native-deletion-contracts.js
var NativeDataListDeletionKind;
(function(NativeDataListDeletionKind2) {
  NativeDataListDeletionKind2[NativeDataListDeletionKind2["Field"] = 0] = "Field";
  NativeDataListDeletionKind2[NativeDataListDeletionKind2["View"] = 1] = "View";
  NativeDataListDeletionKind2[NativeDataListDeletionKind2["Form"] = 2] = "Form";
  NativeDataListDeletionKind2[NativeDataListDeletionKind2["Notification"] = 3] = "Notification";
  NativeDataListDeletionKind2[NativeDataListDeletionKind2["Workflow"] = 4] = "Workflow";
  NativeDataListDeletionKind2[NativeDataListDeletionKind2["PublicForm"] = 5] = "PublicForm";
})(NativeDataListDeletionKind || (NativeDataListDeletionKind = {}));
var createNativeDataListFieldReplacement = (OldFieldId, NewInternalName, FormulaRulePaths = []) => ({ OldFieldId, NewInternalName, FormulaRulePaths });
var createNativeDataListDeletionPlan = (ListId, Targets, Changes, ResultHash, values3 = {}) => ({ ListId, Targets, Changes, ResultHash, FieldReplacements: null, AdditionalChanges: [], ...values3 });
function nativeDataListDeletionTargetEquals(left, right) {
  return left === right || left !== null && right !== null && left.Kind === right.Kind && left.Id === right.Id;
}

// dist/core/domains/list/native-deletion-planning.js
var invalid20 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var nativeListInvariantId = (id11) => id11.toString();
function validateNativeListDeletionTargets(baseline, targets) {
  const values3 = nativeListObject(targets);
  if (values3.length === 0 || values3.length > 100 || values3.some((target6) => target6 === null || isBuilderWhitespace(target6.Id ?? "")) || values3.filter((value3, index3) => values3.findIndex((other) => nativeDataListDeletionTargetEquals(value3, other)) === index3).length !== values3.length)
    invalid20("Provide unique, exact direct-child deletion identities.");
  for (const value3 of values3) {
    const target6 = nativeListObject(value3);
    if (![NativeDataListDeletionKind.Field, NativeDataListDeletionKind.View, NativeDataListDeletionKind.Form, NativeDataListDeletionKind.Notification, NativeDataListDeletionKind.Workflow, NativeDataListDeletionKind.PublicForm].includes(target6.Kind))
      invalid20("Deletion kind must be 0 field, 1 view, 2 form, 3 notification, 4 workflow or 5 Public Form; it is not the object's platform Type.");
    const current = nativeListObject(baseline), count5 = target6.Kind === NativeDataListDeletionKind.Field ? [...nativeListEnumerable(current.Fields)].filter((field3) => nativeListObject(field3).FieldId === target6.Id).length : target6.Kind === NativeDataListDeletionKind.View ? [...nativeListEnumerable(current.Layouts)].filter((view3) => nativeListObject(view3).LayoutId === target6.Id).length : target6.Kind === NativeDataListDeletionKind.Form ? [...nativeListEnumerable(current.Forms)].filter((form4) => nativeListObject(form4).LayoutId === target6.Id).length : target6.Kind === NativeDataListDeletionKind.Notification ? [...nativeListEnumerable(current.Notifications)].filter((notification3) => nativeListInvariantId(nativeListObject(notification3).ID) === target6.Id).length : target6.Kind === NativeDataListDeletionKind.Workflow ? [...nativeListEnumerable(current.Workflows)].filter((workflow4) => nativeListObject(workflow4).Id === target6.Id).length : [...nativeListEnumerable(current.PublicForms)].filter((form4) => nativeListInvariantId(nativeListObject(form4).ID) === target6.Id).length;
    if (count5 !== 1)
      invalid20(`Deletion target ${NativeDataListDeletionKind[target6.Kind]} '${target6.Id ?? ""}' does not uniquely identify an existing direct child.`);
    if (target6.Kind === NativeDataListDeletionKind.Field) {
      const field3 = singleNativeDataListField(current.Fields, (field4) => field4.FieldId === target6.Id, true);
      if (field3.IsSystem || isProtectedNativeDataListField(field3, nativeListObject(current.ListInfo).Type))
        invalid20(`System field '${target6.Id ?? ""}' cannot be deleted.`);
    }
  }
}

// dist/core/domains/list/native-identity-guard.js
function requireNativeListIdentity(condition, path) {
  if (!condition)
    throw new NativeChildRuntimeError("InvalidDataException", `Existing Data List identity must remain unchanged: ${path}.`);
}
function readNativeListIdentityStringProperty(value3, name) {
  const property7 = value3.valueKind === "Object" ? value3.tryGetProperty(name) : void 0;
  return property7?.valueKind === "String" ? property7.getString() : null;
}
var nativeListIdentityNodeId = (node3) => readNativeListIdentityStringProperty(node3, "resourceid") ?? "";
function nativeListIdentityConditionKeys(node3) {
  const result3 = /* @__PURE__ */ new Set(), properties3 = node3.valueKind === "Object" ? node3.tryGetProperty("properties") : void 0;
  const conditions = properties3?.valueKind === "Object" ? properties3.tryGetProperty("conditioninfo") : void 0;
  if (conditions?.valueKind !== "Array")
    return result3;
  for (const condition of conditions.enumerateArray()) {
    const key2 = readNativeListIdentityStringProperty(condition, "key");
    if (key2 !== null && key2.length > 0)
      result3.add(key2);
  }
  return result3;
}
function* nativeListIdentityControlIds(node3) {
  const children3 = node3.valueKind === "Object" ? node3.tryGetProperty("children") : void 0;
  if (children3?.valueKind !== "Array")
    return;
  for (const child2 of children3.enumerateArray()) {
    const id11 = readNativeListIdentityStringProperty(child2, "id");
    if (id11 !== null && id11.length > 0)
      yield id11;
    yield* nativeListIdentityControlIds(child2);
  }
}
function preserveNativeListControlIds(baseline, updated, path) {
  const existing = new Set(nativeListIdentityControlIds(baseline)), current = new Set(nativeListIdentityControlIds(updated));
  requireNativeListIdentity([...existing].every((id11) => current.has(id11)), path + ".children[].id");
}
function preserveNativeListIdentities(baseline, updated, key2, sameIdentity, path, numbers) {
  const current = /* @__PURE__ */ new Map();
  for (const value3 of nativeListEnumerable(updated)) {
    const item3 = nativeListObject(value3), id11 = key2(item3);
    if (id11 === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
    if (current.has(id11))
      throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: ${typeof id11 === "bigint" ? numbers.FormatCurrentCultureInt64(id11) : id11}`);
    current.set(id11, item3);
  }
  for (const value3 of nativeListObject(baseline)) {
    const original = nativeListObject(value3), id11 = key2(original);
    if (id11 === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
    requireNativeListIdentity(current.has(id11) && sameIdentity(original, current.get(id11)), path);
  }
}
function validateNativeListIdentity(baseline, updated, numbers, approvedDeletions = null, approvedMappingDeletions = null) {
  if (approvedDeletions !== null && approvedDeletions.length > 0) {
    validateNativeListDeletionTargets(baseline, approvedDeletions);
    const deleted = (kind3, id11) => approvedDeletions.some((target6) => nativeDataListDeletionTargetEquals(target6, { Kind: kind3, Id: id11 }));
    requireNativeListIdentity(!anyNativeListSequence(nativeListObject(updated).Fields, (field3) => deleted(NativeDataListDeletionKind.Field, nativeListObject(field3).FieldId)), "approved field deletion");
    requireNativeListIdentity(!anyNativeListSequence(updated.Layouts, (view3) => deleted(NativeDataListDeletionKind.View, nativeListObject(view3).LayoutId)), "approved view deletion");
    requireNativeListIdentity(!anyNativeListSequence(updated.Forms, (form4) => deleted(NativeDataListDeletionKind.Form, nativeListObject(form4).LayoutId)), "approved form deletion");
    requireNativeListIdentity(!anyNativeListSequence(updated.Notifications, (notification3) => deleted(NativeDataListDeletionKind.Notification, nativeListInvariantId(nativeListObject(notification3).ID))), "approved notification deletion");
    requireNativeListIdentity(!anyNativeListSequence(updated.Workflows, (workflow4) => deleted(NativeDataListDeletionKind.Workflow, nativeListObject(workflow4).Id ?? "")), "approved workflow deletion");
    requireNativeListIdentity(!anyNativeListSequence(updated.PublicForms, (form4) => deleted(NativeDataListDeletionKind.PublicForm, nativeListInvariantId(nativeListObject(form4).ID))), "approved public form deletion");
    for (const value3 of filterSequence(nativeListObject(baseline).Fields, (field3) => deleted(NativeDataListDeletionKind.Field, nativeListObject(field3).FieldId))) {
      const field3 = nativeListObject(value3);
      requireNativeListIdentity(!anyNativeListSequence(updated.Fields, (item3) => nativeListObject(item3).FieldName === field3.FieldName || nativeListObject(item3).InternalName === field3.InternalName), "deleted field FieldName/InternalName");
    }
    for (const value3 of filterSequence(baseline.Workflows, (workflow4) => deleted(NativeDataListDeletionKind.Workflow, nativeListObject(workflow4).Id ?? ""))) {
      const workflow4 = nativeListObject(value3);
      requireNativeListIdentity(!anyNativeListSequence(updated.Workflows, (item3) => nativeListObject(item3).Key === workflow4.Key), "deleted workflow key");
    }
    baseline = {
      ...baseline,
      Fields: [...filterSequence(baseline.Fields, (field3) => !deleted(NativeDataListDeletionKind.Field, nativeListObject(field3).FieldId))],
      Layouts: [...filterSequence(baseline.Layouts, (view3) => !deleted(NativeDataListDeletionKind.View, nativeListObject(view3).LayoutId))],
      Forms: [...filterSequence(baseline.Forms, (form4) => !deleted(NativeDataListDeletionKind.Form, nativeListObject(form4).LayoutId))],
      Notifications: [...filterSequence(baseline.Notifications, (notification3) => !deleted(NativeDataListDeletionKind.Notification, nativeListInvariantId(nativeListObject(notification3).ID)))],
      Workflows: [...filterSequence(baseline.Workflows, (workflow4) => !deleted(NativeDataListDeletionKind.Workflow, nativeListObject(workflow4).Id ?? ""))],
      PublicForms: [...filterSequence(baseline.PublicForms, (form4) => !deleted(NativeDataListDeletionKind.PublicForm, nativeListInvariantId(nativeListObject(form4).ID)))]
    };
  }
  if (approvedMappingDeletions !== null && approvedMappingDeletions.length > 0) {
    requireNativeListIdentity(new Set(approvedMappingDeletions).size === approvedMappingDeletions.length && allNativeListSequence(approvedMappingDeletions, (id11) => [...nativeListEnumerable(nativeListObject(baseline).ListFlowMappings)].filter((mapping2) => nativeListObject(mapping2).ID === id11).length === 1) && allNativeListSequence(nativeListObject(updated).ListFlowMappings, (mapping2) => !approvedMappingDeletions.includes(nativeListObject(mapping2).ID)), "approved workflow mapping deletion");
    baseline = { ...baseline, ListFlowMappings: [...filterSequence(baseline.ListFlowMappings, (mapping2) => !approvedMappingDeletions.includes(nativeListObject(mapping2).ID))] };
  }
  requireNativeListIdentity(nativeListObject(nativeListObject(baseline).ListInfo).ListId === nativeListObject(nativeListObject(updated).ListInfo).ListId, "listInfo.ListID");
  requireNativeListIdentity(nativeListObject(baseline.ListInfo).Type === nativeListObject(updated.ListInfo).Type, "listInfo.Type");
  preserveNativeListIdentities(baseline.Fields, updated.Fields, (field3) => field3.FieldId, (old, current) => old.FieldName === current.FieldName && old.InternalName === current.InternalName, "fields[].FieldID/FieldName/InternalName", numbers);
  preserveNativeListIdentities(baseline.Layouts, updated.Layouts, (view3) => view3.LayoutId, () => true, "views[].LayoutID", numbers);
  preserveNativeListIdentities(baseline.Forms, updated.Forms, (form4) => form4.LayoutId, () => true, "forms[].LayoutID", numbers);
  preserveNativeListIdentities(baseline.Notifications, updated.Notifications, (notification3) => notification3.ID, () => true, "notifications[].ID", numbers);
  preserveNativeListIdentities(baseline.ListFlowMappings, updated.ListFlowMappings, (mapping2) => mapping2.ID, (old, current) => old.DefKey === current.DefKey, "listFlowMappings[].ID/DefKey", numbers);
  preserveNativeListIdentities(baseline.Workflows, updated.Workflows, (workflow4) => workflow4.Key, (old, current) => old.Id === current.Id, "workflows[].key/id", numbers);
  preserveNativeListIdentities(baseline.PublicForms, updated.PublicForms, (form4) => form4.ID, () => true, "publicForms[].ID", numbers);
  for (const value3 of nativeListObject(baseline.Forms)) {
    const form4 = nativeListObject(value3);
    preserveNativeListControlIds(form4.LayoutView, single4(updated.Forms, (item3) => item3.LayoutId === form4.LayoutId).LayoutView, "forms[].LayoutView");
  }
  for (const value3 of nativeListObject(baseline.PublicForms)) {
    const form4 = nativeListObject(value3);
    preserveNativeListControlIds(form4.Resource, single4(updated.PublicForms, (item3) => item3.ID === form4.ID).Resource, "publicForms[].Resource");
  }
  for (const value3 of nativeListObject(baseline.Workflows)) {
    const workflow4 = nativeListObject(value3), current = single4(updated.Workflows, (item3) => item3.Key === workflow4.Key);
    const nodes2 = [...filterSequence(nativeListObject(workflow4.DefinitionJson).Nodes, (node3) => nativeListIdentityNodeId(node3).length > 0)];
    const currentNodes = [...filterSequence(nativeListObject(current.DefinitionJson).Nodes, (node3) => nativeListIdentityNodeId(node3).length > 0)];
    preserveNativeListIdentities(nodes2, currentNodes, nativeListIdentityNodeId, (old, item3) => readNativeListIdentityStringProperty(old, "id") === readNativeListIdentityStringProperty(item3, "id"), "workflows[].definitionJson.childshapes[].resourceid/id", numbers);
    for (const node3 of filterSequence(nativeListObject(workflow4.DefinitionJson).Nodes, (node4) => nativeListIdentityNodeId(node4).length > 0)) {
      const candidate2 = single4(nativeListObject(current.DefinitionJson).Nodes, (item3) => nativeListIdentityNodeId(item3) === nativeListIdentityNodeId(node3)), existingKeys = nativeListIdentityConditionKeys(node3), keys = nativeListIdentityConditionKeys(candidate2);
      requireNativeListIdentity([...existingKeys].every((key2) => keys.has(key2)), "workflows[].definitionJson.childshapes[].properties.conditioninfo[].key");
    }
  }
}
function single4(values3, predicate) {
  return nativeListObject(singleNativeListSequence(values3, (value3) => predicate(nativeListObject(value3))));
}

// dist/core/domains/dashboard-page/native-definition.js
var sourceExtensionJsonType = { kind: "object", name: "System.Object", members: [{ name: "src", type: { kind: "boolean" } }] };
var sourceExtension = new NativeJsonElement(serializeNativeJson({ src: true }, sourceExtensionJsonType, "default"));
function hasNativeDashboardSourceExtension(extension3) {
  if (extension3.valueKind === "Object")
    return extension3.tryGetProperty("src")?.valueKind === "True";
  return extension3.valueKind === "String" && hasDashboardSourceExtension(extension3.getString());
}
var NativeDashboardDefinition = class _NativeDashboardDefinition {
  static DashboardType = 103;
  Title;
  LayoutId;
  LayoutView;
  Ext2;
  constructor(values3 = {}) {
    this.Title = values3.Title === void 0 ? null : values3.Title;
    this.LayoutId = values3.LayoutId === void 0 ? null : values3.LayoutId;
    this.LayoutView = values3.LayoutView === void 0 ? new NativeJsonElement() : values3.LayoutView;
    this.Ext2 = values3.Ext2 ?? sourceExtension;
  }
  get Type() {
    return _NativeDashboardDefinition.DashboardType;
  }
};
var nativeDashboardDefinitionJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.DashboardDefinition", members: [
  { name: "Title", jsonName: "Title", type: { kind: "string" }, required: true },
  { name: "Type", jsonName: "Type", type: { kind: "int32" }, readOnly: true, defaultValue: NativeDashboardDefinition.DashboardType },
  { name: "LayoutId", jsonName: "LayoutID", type: { kind: "string" }, ignore: "null" },
  { name: "LayoutView", jsonName: "LayoutView", type: { kind: "json-element" }, required: true },
  { name: "Ext2", jsonName: "Ext2", type: { kind: "json-element" }, ignore: "default" }
] };
function readNativeDashboardDefinition(json6, options = "context") {
  const data2 = deserializeNativeJson(json6, nativeDashboardDefinitionJsonType, options);
  return data2 === null ? null : new NativeDashboardDefinition(data2);
}
function writeNativeDashboardDefinition(value3, options = "context") {
  return serializeNativeJson(value3, nativeDashboardDefinitionJsonType, options);
}

// dist/core/domains/designer/native-designer-models.js
var NativeDomainDesignerAddress = class {
  Kind;
  Id;
  constructor(Kind, Id) {
    this.Kind = Kind;
    this.Id = Id;
  }
};
var nativeDomainDesignerAddressJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Designer.DomainDesignerAddress",
  constructorParameters: true,
  members: [{ name: "Kind", jsonName: "kind", type: { kind: "string" } }, { name: "Id", jsonName: "id", type: { kind: "string" } }]
};
var NativeDomainDesignerGraphImpact = class {
  TargetNodeId;
  AffectedNodes;
  constructor(TargetNodeId, AffectedNodes) {
    this.TargetNodeId = TargetNodeId;
    this.AffectedNodes = AffectedNodes;
  }
};
var NativeDomainDesignerOperationState = class _NativeDomainDesignerOperationState {
  Target;
  Requirement;
  Version;
  Phase;
  NodeId;
  Baseline;
  Revision;
  Candidate;
  Receipt;
  Summary;
  constructor(Target, Requirement, values3 = {}) {
    this.Target = Target;
    this.Requirement = Requirement;
    this.Version = values3.Version === void 0 ? 1 : values3.Version;
    this.Phase = values3.Phase === void 0 ? "Reading" : values3.Phase;
    this.NodeId = values3.NodeId === void 0 ? null : values3.NodeId;
    this.Baseline = values3.Baseline === void 0 ? null : values3.Baseline;
    this.Revision = values3.Revision === void 0 ? null : values3.Revision;
    this.Candidate = values3.Candidate === void 0 ? null : values3.Candidate;
    this.Receipt = values3.Receipt === void 0 ? null : values3.Receipt;
    this.Summary = values3.Summary === void 0 ? null : values3.Summary;
  }
  With(values3) {
    return new _NativeDomainDesignerOperationState(values3.Target === void 0 ? this.Target : values3.Target, values3.Requirement === void 0 ? this.Requirement : values3.Requirement, { ...this, ...values3 });
  }
};
var nativeDomainDesignerOperationStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Designer.DomainDesignerOperationState", members: [
  { name: "Version", type: { kind: "int32" }, defaultValue: 1 },
  { name: "Phase", type: { kind: "string" }, defaultValue: "Reading" },
  { name: "Target", type: nativeDomainDesignerAddressJsonType, required: true },
  { name: "Requirement", type: { kind: "string" }, required: true },
  { name: "NodeId", type: { kind: "string", nullable: true } },
  { name: "Baseline", type: { kind: "json-element", nullable: true } },
  { name: "Revision", type: { kind: "string", nullable: true } },
  { name: "Candidate", type: { kind: "json-element", nullable: true } },
  { name: "Receipt", type: { kind: "json-element", nullable: true } },
  { name: "Summary", type: { kind: "string", nullable: true } }
] };

// dist/core/domains/designer/native-draft-domain.js
function createNativeDesignerControlValidationSnapshot(baseline, candidate2, primitives) {
  function* Controls(form4) {
    const children3 = nativeListObject(form4).get("children");
    if (!(children3 instanceof NativeJsonDomArray))
      return;
    for (const control of children3)
      if (control instanceof NativeJsonDomObject) {
        yield control;
        yield* Controls(control);
      }
  }
  function NativeDefault(control) {
    const type3 = control.get("type");
    if (!(type3 instanceof NativeJsonDomValue))
      return { matched: false, value: null };
    const typeName2 = type3.tryGetValue(nativeJsonDomTypes.string);
    if (!typeName2.success || typeName2.value !== "switch")
      return { matched: false, value: null };
    const node3 = control.get("value");
    if (!(node3 instanceof NativeJsonDomValue))
      return { matched: false, value: null };
    const value3 = node3.tryGetValue(nativeJsonDomTypes.string);
    return { matched: value3.success && (value3.value === "true" || value3.value === "false"), value: value3.success ? value3.value : null };
  }
  const original = primitives.DeserializeDefinitionObject(baseline, nativeAIJsonStorageOptions), groups = /* @__PURE__ */ new Map();
  for (const control of Controls(original)) {
    if (!NativeDefault(control).matched)
      continue;
    const id11 = control.get("id");
    if (!(id11 instanceof NativeJsonDomValue))
      continue;
    const key2 = id11.tryGetValue(nativeJsonDomTypes.string);
    if (!key2.success || key2.value === null || key2.value === "")
      continue;
    const groupKey = nativeListObject(control.get("id")).getValue(nativeJsonDomTypes.string);
    const group4 = groups.get(groupKey);
    if (group4 === void 0)
      groups.set(groupKey, [control]);
    else
      group4.push(control);
  }
  const nativeDefaults = new NativeJsonDictionary({ kind: "string" });
  for (const [key2, group4] of groups)
    if (group4.length === 1)
      nativeDefaults.add(key2, nativeListObject(group4[0].get("value")).getValue(nativeJsonDomTypes.string));
  const snapshot = primitives.DeserializeDefinitionObject(candidate2, nativeAIJsonStorageOptions);
  for (const control of Controls(snapshot)) {
    const value3 = NativeDefault(control);
    if (!value3.matched)
      continue;
    const id11 = control.get("id");
    if (!(id11 instanceof NativeJsonDomValue))
      continue;
    const key2 = id11.tryGetValue(nativeJsonDomTypes.string);
    if (!key2.success || key2.value === null)
      continue;
    const prior = nativeDefaults.tryGetValue(key2.value);
    if (prior.found && prior.value === value3.value)
      control.set("value", NativeJsonDomValue.create(value3.value === "true", nativeJsonDomTypes.boolean, void 0, control.hashContext));
  }
  return primitives.SerializeDefinitionNodeToElement(nativeListObject(snapshot), nativeAIJsonStorageOptions);
}

// dist/core/domains/form/native-section-support.js
var NativeFormSectionContent = class {
  Title;
  Description;
  Controls;
  constructor(Title, Description, Controls) {
    this.Title = Title;
    this.Description = Description;
    this.Controls = Controls;
  }
  get IsEmpty() {
    return (this.Title === null || this.Title.length === 0) && (this.Description === null || this.Description.length === 0);
  }
};
function argument19(message2, parameter) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter === void 0 ? "" : ` (Parameter '${parameter}')`), null, parameter ?? null);
}
function invalidData12(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function nullReference6() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function source(values3) {
  if (values3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return values3;
}
var NativeFormSectionSupport = class {
  static SectionTemplatePath = "samples/workflow/form/section-template.json";
  static GridTemplatePath = "samples/control/flex_grid";
  static ContentLabel = "content";
  static SectionContentAreaLabel = "section_content_area";
  static SectionTitleTextLabel = "section_title_text";
  static SectionTitleDescriptionLabel = "section_title_description";
  static SectionTitleAreaLabel = "section_title_area";
  static ContentCardWrapperLabels = ["content_card_wrapper", "content_card_60_wrapper", "content_card_40_wrapper"];
  static ParseContents(contents) {
    if (contents.valueKind !== "Array" || contents.getArrayLength() === 0)
      argument19("contents must be a non-empty JSON array.", "contents");
    const result3 = [];
    for (const item3 of contents.enumerateArray()) {
      if (item3.valueKind === "Null") {
        result3.push(null);
        continue;
      }
      if (item3.valueKind !== "Object")
        argument19("Each contents item must be null or an object.", "contents");
      const Title = this.ReadOptionalString(item3, "title"), Description = this.ReadOptionalString(item3, "description"), controls3 = item3.tryGetProperty("controls");
      if (controls3?.valueKind !== "Array")
        argument19("Each contents object must contain a controls array.", "contents");
      result3.push(new NativeFormSectionContent(Title, Description, [...controls3.enumerateArray()].map((control) => control.clone())));
    }
    return result3;
  }
  static ConfigureHeader(column2, content) {
    const titleArea = nativeFormFindLocation(nativeFormDomView(column2), (control) => this.HasStringValue(nativeFormDomNode(control).asObject(), "nv_label", this.SectionTitleAreaLabel));
    if (content === null || content.IsEmpty) {
      const siblings = nativeFormDomNode(titleArea?.siblings ?? null);
      if (siblings instanceof NativeJsonDomArray)
        siblings.removeAt(titleArea.index);
      return;
    }
    const root2 = nativeFormDomNode(titleArea?.control ?? null) ?? null;
    this.SetHeadingTitleValue(this.FindControlByLabel(root2, this.SectionTitleTextLabel), content.Title);
    this.SetHeadingTitleValue(this.FindControlByLabel(root2, this.SectionTitleDescriptionLabel), content.Description);
  }
  static FindContentCardColumns(root2) {
    const columns = [];
    nativeFormTraverse(nativeFormDomView(root2), (control) => {
      const object35 = nativeFormDomNode(control).asObject(), label = object35.get("nv_label");
      if (label instanceof NativeJsonDomValue) {
        const text58 = label.tryGetValue(nativeJsonDomTypes.string);
        if (text58.success && this.ContentCardWrapperLabels.includes(text58.value))
          columns.push(object35);
      }
      return { action: NativeFormTreeVisitAction.Continue };
    });
    return columns;
  }
  static FindRequiredControl(root2, label, description) {
    return this.FindControlByLabel(root2, label) ?? invalidData12(`Section column must contain a ${description}.`);
  }
  static FindContent(definition2) {
    const location = nativeFormFindLocation(nativeFormDomView(definition2.get("formdef")), (control) => {
      const object35 = nativeFormDomNode(control).asObject();
      return this.HasStringValue(object35, "type", "container") && this.HasStringValue(object35, "nv_label", this.ContentLabel);
    });
    return nativeFormDomNode(location?.control ?? null) ?? null;
  }
  static SingleOrDefault(values3, predicate) {
    let found = null;
    for (const value3 of values3)
      if (value3 instanceof NativeJsonDomObject && predicate(value3)) {
        if (found !== null)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
        found = value3;
      }
    return found;
  }
  static FindSectionByKey(sectionChildren, sectionKey) {
    return this.SingleOrDefault(sectionChildren, (section) => this.HasStringValue(section, "nv_label", sectionKey));
  }
  static FindDirectChildByType(parent, type3) {
    const children3 = parent.get("children")?.asArray();
    return children3 === void 0 ? null : this.SingleOrDefault(children3, (child2) => this.HasStringValue(child2, "type", type3));
  }
  static FindControlByLabel(root2, label) {
    return nativeFormDomNode(nativeFormFindLocation(nativeFormDomView(root2), (control) => this.HasStringValue(nativeFormDomNode(control).asObject(), "nv_label", label))?.control ?? null) ?? null;
  }
  static ReadControlNavigationLabel(control) {
    const label = control.tryGetProperty("nv_label");
    return label?.valueKind === "String" && !isBuilderWhitespace(label.getString()) ? trimBuilderWhitespace(label.getString()) : null;
  }
  static ValidateSectionKey(sectionKey) {
    if (sectionKey === null)
      return;
    if (!sectionKey.startsWith("section_") || sectionKey.length === 8 || [...sectionKey].some((char) => !/^[A-Za-z0-9_]$/.test(char)))
      argument19("sectionKey must use the format section_xxx_xxx.", "sectionKey");
  }
  static SetHeadingTitleValue(control, value3) {
    const title = control?.get("attrs")?.get("headc")?.get("title");
    if (title instanceof NativeJsonDomObject)
      title.set("value", NativeJsonDomValue.create(value3, nativeJsonDomTypes.string));
  }
  static ReadControlType(control) {
    const type3 = control.tryGetProperty("type");
    if (type3?.valueKind !== "String" || isBuilderWhitespace(type3.getString()))
      argument19("Each control must specify a non-empty type.", "control");
    return trimBuilderWhitespace(type3.getString());
  }
  static HasFieldReference(control) {
    const field3 = control.tryGetProperty("field");
    return field3?.valueKind === "String" && !isBuilderWhitespace(field3.getString());
  }
  static TryGetListFrame(scope) {
    if (scope === null)
      nullReference6();
    const frames2 = source(scope.Frames);
    let frame3 = null;
    for (const item3 of frames2)
      if ((item3 ?? nullReference6()).Kind === "datalist")
        frame3 = item3;
    return frame3?.Data === null || frame3 === null ? null : readNativeListAgentContextFrame(frame3.Data.getRawText());
  }
  static ResolveListField(definition2, listFrame) {
    const field3 = definition2.tryGetProperty("field");
    if (field3?.valueKind !== "String")
      argument19("A workflow form list field requires a field reference.");
    if (listFrame === null)
      throw new NativeChildRuntimeError("InvalidOperationException", "A workflow form list field requires a datalist Context Frame.");
    return resolveNativeDataListFormField(listFrame.Fields, field3.getString());
  }
  static ApplyListFieldOverrides(control, definition2, hashContext) {
    const properties3 = definition2.tryGetProperty("properties");
    if (properties3 === void 0)
      return;
    if (properties3.valueKind !== "Array")
      argument19("Control properties must be an array.");
    for (const property7 of properties3.enumerateArray()) {
      const path = property7.tryGetProperty("path");
      if (path?.valueKind !== "String")
        argument19("List field properties must specify path and value; delegated requirements are not supported.");
      const value3 = property7.tryGetProperty("value");
      if (value3 === void 0 || property7.tryGetProperty("requirement") !== void 0)
        argument19("List field properties must specify path and value; delegated requirements are not supported.");
      const targetPath = path.getString();
      if (["/id", "/type", "/isListControl", "/identifier", "/InternalName", "/fieldID", "/binding"].includes(targetPath))
        argument19(`List field property '${targetPath}' cannot override field identity metadata.`);
      NativeFormJsonPointer.Set(control, targetPath, NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext));
    }
  }
  static IsFullRowControlType(type3) {
    return ["list", "collection", "comments", "kanban", "table-v2", "textarea", "richtext"].includes(type3);
  }
  static ReadOptionalString(value3, propertyName2) {
    const property7 = value3.tryGetProperty(propertyName2);
    return property7?.valueKind === "String" ? trimBuilderWhitespace(property7.getString() ?? "") : "";
  }
  static ReadRequiredId(value3, description) {
    const id11 = value3.get("id"), text58 = id11 instanceof NativeJsonDomValue ? id11.tryGetValue(nativeJsonDomTypes.string) : null;
    return text58?.success && typeof text58.value === "string" && !isBuilderWhitespace(text58.value) ? text58.value : invalidData12(`${description} must contain a non-empty id.`);
  }
  static HasStringValue(node3, propertyName2, expected2) {
    const property7 = node3.get(propertyName2), value3 = property7 instanceof NativeJsonDomValue ? property7.tryGetValue(nativeJsonDomTypes.string) : null;
    return value3?.success === true && value3.value === expected2;
  }
  static ReadContinuationState(value3) {
    return deserializeNativeJson(value3.getRawText(), nativeFormSectionContinuationType, "context") ?? invalidData12("Section continuation state is invalid.");
  }
  static ReadPlacement(value3) {
    return deserializeNativeJson(value3.getRawText(), nativeFormControlPlacementJsonType, "context") ?? invalidData12("Delegated control placement data is invalid.");
  }
  static ResolveInsertionIndex(children3, placed, placement3) {
    const next = [...source(placed)].filter((item3) => (item3 ?? nullReference6()).ParentControlId === placement3.ParentControlId && item3.DisplayIndex > placement3.DisplayIndex).sort((a, b) => a.DisplayIndex - b.DisplayIndex)[0];
    if (next != null && this.FindDirectChildIndex(children3, next.Id) >= 0)
      return this.FindDirectChildIndex(children3, next.Id);
    const previous = [...source(placed)].filter((item3) => (item3 ?? nullReference6()).ParentControlId === placement3.ParentControlId && item3.DisplayIndex < placement3.DisplayIndex).sort((a, b) => b.DisplayIndex - a.DisplayIndex)[0];
    if (previous != null && this.FindDirectChildIndex(children3, previous.Id) >= 0)
      return this.FindDirectChildIndex(children3, previous.Id) + 1;
    return children3.count;
  }
  static FindDirectChildIndex(children3, id11) {
    const location = nativeFormFindById(nativeFormDomView(children3), id11);
    return location?.parent === void 0 && location !== void 0 ? location.index : -1;
  }
};

// dist/core/domains/list/native-field-replacement.js
var invalid21 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
function validateNativeListFieldReplacementPlan(baseline, targets, additionalChanges, replacements) {
  const values3 = nativeListObject(replacements);
  if (values3.length === 0)
    return;
  if (nativeListObject(additionalChanges).length === 0 || values3.length > nativeListObject(targets).length || values3.some((value3) => value3 === null) || new Set(values3.map((value3) => nativeListObject(value3).OldFieldId)).size !== values3.length || new Set(values3.map((value3) => {
    const name = nativeListObject(value3).NewInternalName;
    return name === null ? null : ordinalIgnoreCaseKey(name);
  })).size !== values3.length)
    invalid21("Field replacements require unique old/new identities and approved additional changes.");
  for (const value3 of values3) {
    const replacement = nativeListObject(value3);
    if (!anyNativeListSequence(targets, (target6) => nativeDataListDeletionTargetEquals(target6, { Kind: NativeDataListDeletionKind.Field, Id: replacement.OldFieldId })) || isBuilderWhitespace(replacement.NewInternalName ?? "") || anyNativeListSequence(nativeListObject(baseline).Fields, (field3) => {
      const name = nativeListObject(field3).InternalName;
      return name === null ? replacement.NewInternalName === null : replacement.NewInternalName !== null && ordinalIgnoreCaseKey(name) === ordinalIgnoreCaseKey(replacement.NewInternalName);
    }) || replacement.FormulaRulePaths === null || new Set(replacement.FormulaRulePaths).size !== replacement.FormulaRulePaths.length || replacement.FormulaRulePaths.some((path) => path !== "calculated" && path !== "prefix.variable" && path !== "suffix.variable"))
      invalid21("A replacement must identify an explicitly deleted field, a new InternalName and supported formula paths.");
  }
}
function isNativeListFieldReplacementReady(baseline, candidate2, plan) {
  for (const value3 of nativeListObject(plan).FieldReplacements ?? []) {
    const mapping2 = nativeListObject(value3), matches7 = [...filterSequence(nativeListObject(candidate2).Fields, (field3) => nativeListObject(field3).InternalName === mapping2.NewInternalName)];
    if (matches7.length === 0)
      return false;
    if (matches7.length !== 1 || anyNativeListSequence(nativeListObject(baseline).Fields, (field3) => nativeListObject(field3).FieldId === nativeListObject(matches7[0]).FieldId))
      invalid21("The replacement must be a uniquely allocated new field.");
    for (const path of nativeListObject(mapping2.FormulaRulePaths)) {
      let expression = nativeListObject(matches7[0]).Rules;
      for (const part3 of nativeListObject(path).split(".")) {
        if (expression.valueKind !== "Object")
          return false;
        const next = expression.tryGetProperty(part3);
        if (next === void 0)
          return false;
        expression = next;
      }
      if (expression.valueKind !== "Array" || expression.getArrayLength() === 0)
        return false;
    }
  }
  return true;
}

// dist/core/domains/designer/native-designer-draft-context.js
var text17 = { kind: "string" };
var int4 = { kind: "int32" };
var edgeNodeType = { kind: "object", name: "System.Object", members: [{ name: "id", type: text17 }, { name: "resourceid", type: text17 }] };
var catalogType = { kind: "object", name: "System.Object", members: [
  { name: "workflow", type: { kind: "object", name: "System.Object", members: [
    ...["id", "key", "name", "description"].map((name) => ({ name, type: text17 })),
    { name: "workflowType", type: int4 }
  ] } },
  { name: "variables", type: nativeWorkflowVariablesJsonType },
  { name: "pages", type: { kind: "array", collection: "System.Collections.Generic.IEnumerable`1", element: { kind: "object", name: "System.Object", members: [
    { name: "id", type: text17 },
    { name: "type", type: int4 },
    { name: "name", type: text17 },
    { name: "title", type: text17 },
    { name: "pagetype", type: int4 }
  ] } } },
  { name: "nodes", type: { kind: "array", collection: "System.Collections.Generic.IEnumerable`1", element: { kind: "object", name: "System.Object", members: [
    { name: "id", type: text17 },
    { name: "resourceid", type: text17 },
    { name: "stencil", type: { kind: "object", name: "System.Object", members: [{ name: "id", type: text17 }] } },
    { name: "properties", type: { kind: "object", name: "System.Object", members: [{ name: "name", type: text17 }] } },
    { name: "source", type: edgeNodeType },
    { name: "target", type: edgeNodeType }
  ] } } }
] };
function createNativeDesignerWorkflowCatalog(frame3, serializer) {
  const workflow4 = { id: nativeListObject(frame3).Id, key: frame3.Key, name: frame3.Name, description: frame3.Description, workflowType: frame3.WorkflowType }, variables6 = frame3.Variables;
  const pages = mapNativeListSequence(frame3.Pages, (page2) => ({ id: nativeListObject(page2).Id, type: page2.Type, name: page2.Name, title: page2.Title, pagetype: page2.PageType }));
  const nodes2 = mapNativeListSequence(frame3.Nodes, (node3) => {
    const id11 = nativeListObject(node3).Id, resourceid = node3.Id, stencil3 = { id: node3.Type }, properties3 = { name: node3.Name }, source3 = node3.SourceNodeId;
    const sourceValue = source3 === null ? null : { id: source3, resourceid: source3 }, target6 = node3.TargetNodeId;
    return { id: id11, resourceid, stencil: stencil3, properties: properties3, source: sourceValue, target: target6 === null ? null : { id: target6, resourceid: target6 } };
  });
  return serializer.SerializeContextValueToElement({ workflow: workflow4, variables: variables6, pages, nodes: nodes2 }, catalogType);
}

// dist/core/domains/chat/native-chat-context-models.js
var NativeChatAgentRequirements = class {
  RetryApprovedPlan;
  Context;
  ChatContext;
  constructor(values3 = {}) {
    this.RetryApprovedPlan = values3.RetryApprovedPlan === void 0 ? false : values3.RetryApprovedPlan;
    this.Context = values3.Context === void 0 ? new NativeJsonDictionary({ kind: "json-element" }) : values3.Context;
    this.ChatContext = values3.ChatContext === void 0 ? new NativeJsonDictionary({ kind: "json-element" }) : values3.ChatContext;
  }
};
var NativeChatAgentState = class {
  get Definition() {
    return null;
  }
  WithDefinition(_definition) {
    throw new NativeChildRuntimeError("InvalidOperationException", "A chat Agent does not own a business definition.");
  }
};
var element7 = { kind: "json-element" };
var contextDictionary = { kind: "dictionary", value: element7, comparer: "ordinal", collection: "System.Collections.Generic.IReadOnlyDictionary`2" };
var nativeChatAgentRequirementsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.ChatAgentRequirements", members: [
  { name: "RetryApprovedPlan", type: { kind: "boolean" }, ignore: "default" },
  { name: "Context", type: contextDictionary, defaultValue: new NativeJsonDictionary(element7) },
  { name: "ChatContext", type: contextDictionary, defaultValue: new NativeJsonDictionary(element7) }
] };
var nativeChatAgentStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.ChatAgentState", members: [
  { name: "Definition", type: { kind: "json-element", nullable: true }, readOnly: true }
] };
var nativeChatAgentRequirementsType = {
  name: "ChatAgentRequirements",
  is: (value3) => value3 instanceof NativeChatAgentRequirements,
  serialize: (value3) => serializeNativeJson(value3, nativeChatAgentRequirementsJsonType, "context"),
  deserialize(json6) {
    const value3 = deserializeNativeJson(json6, nativeChatAgentRequirementsJsonType, "context");
    return value3 === null ? null : new NativeChatAgentRequirements({
      RetryApprovedPlan: value3.RetryApprovedPlan,
      Context: value3.Context,
      ChatContext: value3.ChatContext
    });
  }
};
var nativeChatAgentStateType = {
  name: "ChatAgentState",
  is: (value3) => value3 instanceof NativeChatAgentState,
  serialize: (value3) => serializeNativeJson(value3, nativeChatAgentStateJsonType, "context"),
  deserialize: (json6) => deserializeNativeJson(json6, nativeChatAgentStateJsonType, "context") === null ? null : new NativeChatAgentState()
};

// dist/core/domains/list/native-field-context.js
var nativeListFieldContextFrameJsonType = nativeFormulaListFieldContextFrameJsonType(nativeDataListFieldDefinitionJsonType);
var fieldCodec = {
  jsonType: nativeDataListFieldDefinitionJsonType,
  normalize: (value3) => normalizeNativeDataListFieldDefinition(value3)
};
function tryGetNativeListFieldTargetField(frame3) {
  return readNativeListFieldTargetField(frame3?.Data ?? null, fieldCodec);
}
function readNativeListFieldContextFrame(text58) {
  const value3 = deserializeNativeJson(text58, nativeListFieldContextFrameJsonType, "context");
  if (value3 !== null)
    normalizeNativeDataListFieldDefinition(value3.TargetField);
  return value3;
}
function writeNativeListFieldContextFrame(value3) {
  return serializeNativeJson(value3, nativeListFieldContextFrameJsonType, "context");
}
function nativeListFieldContextFrameValue(value3) {
  return { value: value3, type: nativeListFieldContextFrameJsonType };
}
var nativeDataListFieldBatchContextFrameJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.AIDataListFieldBatchContextFrame",
  members: [
    { name: "ListInfo", jsonName: "listInfo", type: nativeDataListInfoDefinitionJsonType, required: true },
    { name: "Fields", jsonName: "fields", type: { kind: "array", element: nativeDataListFieldDefinitionJsonType }, defaultValue: [] }
  ]
};
function readNativeDataListFieldBatchContextFrame(text58) {
  const value3 = deserializeNativeJson(text58, nativeDataListFieldBatchContextFrameJsonType, "context");
  if (value3 !== null) {
    normalizeNativeDataListInfoDefinition(value3.ListInfo);
    if (value3.Fields !== null)
      for (const field3 of value3.Fields)
        normalizeNativeDataListFieldDefinition(field3);
  }
  return value3;
}
function writeNativeDataListFieldBatchContextFrame(value3) {
  return serializeNativeJson(value3, nativeDataListFieldBatchContextFrameJsonType, "context");
}
function nativeDataListFieldBatchContextFrameValue(value3) {
  return { value: value3, type: nativeDataListFieldBatchContextFrameJsonType };
}
function getRequiredNativeDataListFieldBatchContextFrame(scope) {
  if (scope === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'scope')", null, "scope");
  const frames2 = scope.Frames;
  if (frames2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  let selected = null;
  for (let index3 = frames2.length - 1; index3 >= 0; index3--) {
    const frame3 = frames2[index3];
    if (frame3 === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (frame3.Kind === "datalist") {
      selected = frame3;
      break;
    }
  }
  const value3 = selected?.Data === null || selected === null ? null : readNativeDataListFieldBatchContextFrame(selected.Data.getRawText());
  if (value3 === null)
    throw new NativeChildRuntimeError("AIExecutionStateException", "Data List field batch Context Scope must contain a typed datalist Frame.", "AI_EXECUTION_INVALID_STATE");
  return value3;
}

// dist/core/domains/design-plan/native-models.js
var plans2 = "Akmii.AIBuilder.Engine.DesignPlans.";
var NativeDesignPlanStatus = { Draft: 0n, ReadyForReview: 1n, AwaitingApproval: 2n, Approved: 3n, Superseded: 4n, Cancelled: 5n, Failed: 6n };
var NativeDesignPlanNodeStatus = { Declared: 0n, Generating: 1n, Finalized: 2n, Failed: 3n };
function enumType(name, values3) {
  return {
    kind: "clr-enum",
    name: plans2 + name,
    enumName: name,
    underlying: "int32",
    flags: false,
    fields: Object.entries(values3).map(([name2, value3]) => ({ name: name2, value: value3 })),
    converter: { allowStrings: true, allowNumbers: true, namingPolicy: "none" }
  };
}
var nativeDesignPlanStatusJsonType = enumType("DesignPlanStatus", NativeDesignPlanStatus);
var nativeDesignPlanNodeStatusJsonType = enumType("DesignPlanNodeStatus", NativeDesignPlanNodeStatus);
var nativeDesignObjectRefJsonType = {
  kind: "object",
  name: plans2 + "DesignObjectRef",
  constructorParameters: true,
  members: [{ name: "Kind", type: { kind: "string" } }, { name: "Id", type: { kind: "string" } }]
};
function nativePlanRefGetHashCode(reference, primitives) {
  return primitives.CombineStrings(reference.RevisionId, reference.NodeId);
}
function createNativePlanRef(RevisionId, NodeId, ContentHash = "") {
  return { RevisionId, NodeId, ContentHash };
}
var NativeRequirementSource = class {
  Id;
  Kind;
  Text;
  constructor(Id, Kind, Text) {
    this.Id = Id;
    this.Kind = Kind;
    this.Text = Text;
  }
};
var NativeDesignRequirement = class {
  Id;
  SourceRefs;
  SourceText;
  NormalizedMeaning;
  Status;
  constructor(Id, SourceRefs, SourceText, NormalizedMeaning, Status) {
    this.Id = Id;
    this.SourceRefs = SourceRefs;
    this.SourceText = SourceText;
    this.NormalizedMeaning = NormalizedMeaning;
    this.Status = Status;
  }
};
var NativeWorkflowReportField = class {
  Key;
  Name;
  Type;
  SetBy;
  constructor(Key, Name, Type, SetBy = null) {
    this.Key = Key;
    this.Name = Name;
    this.Type = Type;
    this.SetBy = SetBy;
  }
};
var NativeWorkflowReportSource = class {
  WorkflowKey;
  Fields;
  constructor(WorkflowKey, Fields) {
    this.WorkflowKey = WorkflowKey;
    this.Fields = Fields;
  }
};
var NativeDataReportPlanField = class {
  Key;
  Name;
  constructor(Key, Name) {
    this.Key = Key;
    this.Name = Name;
  }
};
var NativeDataReportPlanJoinKey = class {
  Left;
  Right;
  constructor(Left, Right) {
    this.Left = Left;
    this.Right = Right;
  }
};
var NativeDataReportPlanJoin = class {
  Kind;
  MergeFields;
  Keys;
  constructor(Kind, MergeFields, Keys) {
    this.Kind = Kind;
    this.MergeFields = MergeFields;
    this.Keys = Keys;
  }
};
var NativeDataReportPlanComponent = class {
  Key;
  Name;
  Type;
  Inputs;
  Fields;
  SourceListId;
  Join;
  DistinctKeys;
  GroupKeys;
  constructor(Key, Name, Type, Inputs, Fields, SourceListId = null, Join = null, DistinctKeys = null, GroupKeys = null) {
    this.Key = Key;
    this.Name = Name;
    this.Type = Type;
    this.Inputs = Inputs;
    this.Fields = Fields;
    this.SourceListId = SourceListId;
    this.Join = Join;
    this.DistinctKeys = DistinctKeys;
    this.GroupKeys = GroupKeys;
  }
};
var NativeDataReportPlanFlow = class {
  Components;
  constructor(Components) {
    this.Components = Components;
  }
};
var NativeWorkflowPermissionSave = class {
  Target;
  Configuration;
  Status;
  constructor(Target, Configuration, Status) {
    this.Target = Target;
    this.Configuration = Configuration;
    this.Status = Status;
  }
};
var NativeDataListPermissionSave = class {
  Target;
  Configuration;
  Status;
  constructor(Target, Configuration, Status) {
    this.Target = Target;
    this.Configuration = Configuration;
    this.Status = Status;
  }
};
var NativeResourcePermissionSave = class {
  Target;
  Configuration;
  Status;
  constructor(Target, Configuration, Status) {
    this.Target = Target;
    this.Configuration = Configuration;
    this.Status = Status;
  }
};
var NativeAppPublishKind = { Workflow: 0n, DataReport: 1n, AIAgent: 2n, Copilot: 3n, CustomService: 4n, CopilotDeployment: 5n };
var NativeAppPublishStatus = { Published: 0n, Failed: 1n, Unknown: 2n };
var NativeAppPublishRequest = class {
  ResourceType;
  ResourceId;
  DeploymentCategory;
  constructor(ResourceType, ResourceId, DeploymentCategory = null) {
    this.ResourceType = ResourceType;
    this.ResourceId = ResourceId;
    this.DeploymentCategory = DeploymentCategory;
  }
};
var NativeAppPublishError = class {
  Code;
  Message;
  Retryable;
  constructor(Code, Message, Retryable = false) {
    this.Code = Code;
    this.Message = Message;
    this.Retryable = Retryable;
  }
};
var NativeAppPublishResult = class {
  Status;
  Error;
  constructor(Status, Error2 = null) {
    this.Status = Status;
    this.Error = Error2;
  }
};
var NativeAppPublication = class {
  Request;
  Result;
  DeploymentResult;
  constructor(Request, Result, DeploymentResult = null) {
    this.Request = Request;
    this.Result = Result;
    this.DeploymentResult = DeploymentResult;
  }
};
var NativeDesignPlanNestedWorkflowResult = class {
  PlanRef;
  RunId;
  WorkflowId;
  DefinitionHash;
  constructor(PlanRef, RunId, WorkflowId, DefinitionHash) {
    this.PlanRef = PlanRef;
    this.RunId = RunId;
    this.WorkflowId = WorkflowId;
    this.DefinitionHash = DefinitionHash;
  }
};
var NativeDesignPlanSaveResult = class {
  RunId;
  ObjectRef;
  Summary;
  constructor(RunId, ObjectRef, Summary = null) {
    this.RunId = RunId;
    this.ObjectRef = ObjectRef;
    this.Summary = Summary;
  }
};
var NativeDesignPlanTree = class {
  Revision;
  Nodes;
  constructor(Revision, Nodes) {
    this.Revision = Revision;
    this.Nodes = Nodes;
  }
};
function createNativeDesignPlanContract(values3 = {}) {
  return {
    ServicePortalSections: null,
    ServicePortalDomain: null,
    ServicePortalType: null,
    ServicePortalStatus: null,
    DeleteConnection: false,
    SkipPublish: false,
    ConnectionConfiguration: null,
    ConnectionType: null,
    ConnectionSchemaResources: null,
    AccessAppResourceSources: null,
    Baseline: null,
    TargetRef: null,
    CallApiConnections: null,
    AkAgentType: null,
    AkAgentModel: null,
    AkAgentModelAllowTemperature: null,
    AkAgentUpdate: null,
    CopilotDeployment: null,
    CopilotDeployments: null,
    DataListPermissions: null,
    DataListDeletion: null,
    ContractVersion: "1.0",
    WorkflowMode: null,
    WorkflowKey: null,
    WorkflowReportSource: null,
    WorkflowPermissions: null,
    ComponentPermissions: null,
    FormReportName: null,
    FormReportFieldKeys: null,
    FormReportFieldNames: null,
    FormReportViews: null,
    DataReportName: null,
    DataReportFlow: null,
    ReportViews: null,
    ResourceRefs: [],
    ...values3
  };
}
function createNativeDesignPlanGenerationState(values3 = {}) {
  return { RootRunId: 0n, InputEpoch: 0, ActiveRuns: /* @__PURE__ */ new Map(), RepairCounts: /* @__PURE__ */ new Map(), CardMessageId: null, PublicationReceipt: null, ...values3 };
}
function createNativeDesignPlanExecutionState(values3 = {}) {
  return {
    NestedWorkflowResults: /* @__PURE__ */ new Map(),
    Operations: /* @__PURE__ */ new Map(),
    PreparedAppSettings: /* @__PURE__ */ new Map(),
    Status: "NotStarted",
    ActiveRootRunId: null,
    ReservedObjectIds: /* @__PURE__ */ new Map(),
    SavedObjects: /* @__PURE__ */ new Map(),
    ...values3
  };
}
function createNativeDesignPlanRevision(clock, values3) {
  const Generation = createNativeDesignPlanGenerationState(), Execution = createNativeDesignPlanExecutionState();
  const CreatedAt = clock.UtcNow(), UpdatedAt = clock.UtcNow();
  return {
    Baselines: null,
    Sources: [],
    Requirements: [],
    TargetRef: null,
    Generation,
    Execution,
    Status: NativeDesignPlanStatus.Draft,
    TreeHash: null,
    CardMessageId: null,
    ApprovedByUserId: null,
    ApprovedAt: null,
    BasedOnRevisionId: null,
    VersionNo: 0n,
    CreatedAt,
    UpdatedAt,
    ...values3
  };
}
function createNativeDesignPlanNode(values3) {
  return {
    ParentNodeId: null,
    SortOrder: 0,
    Status: NativeDesignPlanNodeStatus.Declared,
    Title: "",
    Summary: "",
    Markdown: "",
    Contract: createNativeDesignPlanContract(),
    PlanningDependsOn: [],
    ExecutionDependsOn: [],
    RequirementRefs: [],
    InputHash: null,
    ContentHash: null,
    ProducerRunId: null,
    VersionNo: 0n,
    ...values3
  };
}
function createNativeDesignPlanOperationRecord(values3) {
  return {
    ResourceRef: null,
    PreparedDefinition: null,
    RequestHash: null,
    SavedDefinition: null,
    Verification: null,
    Publications: null,
    WorkflowPermissions: null,
    DataListPermissions: null,
    ComponentPermissions: null,
    PermissionsApplied: false,
    ...values3
  };
}
export { nativeDesignObjectRefJsonType, NativeAppPublishKind, NativeAppPublishStatus, createNativeDesignPlanGenerationState, createNativeDesignPlanExecutionState, nativeDesignPlanStatusJsonType, nativeDesignPlanNodeStatusJsonType, createNativeDesignPlanContract, readNativeControlSchemaMarkers, NativeDataListDeletionKind, NativeDesignPlanNodeStatus, NativeDesignPlanStatus, NativeDesignPlanTree, isNativeInitialCurrentUserDefault, ensureNativeInitialRadioColorChoices, NativeAppPublishResult, NativeAppPublishError, NativeAppPublishRequest, createNativePlanRef, NativeCollectionSceneToolSupport, escapeNativeListReferencePath, findNativeListDefinitionReference, findNativeAnalyticsFormControl, readNativeAnalyticsFormExtension, attachNativeAnalyticsFormExtension, replaceNativeAnalyticsFormExtension, replaceNativeAnalyticsFormControl, summarizeNativeAnalyticsForm, nativeDefaultSampleDataItems, nativeMaxSampleDataItems, nativeSampleRuleIsTrue, isWritableNativeSampleField, isNumericNativeSampleField, NativeDataListSampleDataValidator, validateNativeFormControlStructure, normalizeNativeNewFormDefinition, removeNativeEmptyFormTemplatePlaceholders, prepareNativeLegacyFormControlForEdit, prepareNativeLegacyFormControlForValidation, getNativeControlSchemaReferences, nativeDashboardRequirementsJsonType, nativeDashboardStateJsonType, readNativeDashboardRequirements, writeNativeDashboardRequirements, readNativeDashboardState, writeNativeDashboardState, tryParseNativeDashboardTaskInput, readNativeDashboardIsNew, resolveNativeDashboardFrameObjectKey, readNativeDashboardIdReferences, readNativeDashboardActions, readNativeDashboardNonEmptyString, readNativeDashboardFilterVariableId, readNativeDashboardFilterOperator, readNativeDashboardFilterBindings, mergeNativeDashboardFilterBindings, readNativeDashboardSortingBindings, prepareNativeDashboardControlFilterBinding, createNativeDashboardFrameData, writeNativeDashboardInstructionMetadata, validateNativeDashboardVariableReferences, applyNativeDashboardTrustedFieldMeasure, applyNativeDashboardTrustedSort, nativeFormUpsertContinuationStateJsonType, readNativeFormUpsertContinuationState, normalizeNativeFormUpsertId, isNativeEmptyFormControl, resolveNativeFormUpsertCreatePlacement, applyNativeFormUpsertDataContext, readNativeFormDeclaredVariableIds, normalizeNativeFormControlBindings, collectNativeFormControlIds, readOptionalNativeInitialFieldString, readRequiredNativeInitialFieldString, parseNativeInitialListField, parseNativeInitialListFields, describeNativeInitialFormulaFields, cloneNativeInitialFieldDefaultValue, resolveNativeInitialFieldType, resolveNativeInitialFieldIsFilter, validateNativeInitialFieldUniqueness, requiredNativeInitialText, validateNativeInitialListType, createNativeInitialDefaultLayoutView, writeNativeInitialFieldFormula, createNativeInitialTitleFieldRules, createNativeInitialTitleFieldPlaceholder, createNativeInitialSystemField, parseNativeInitialJson, createNativeInitialStandardSystemFields, nativeCollectionDisplayFieldJsonType, nativeCollectionStatusStyleJsonType, resolveNativeDataListFieldStorageType, NativeCollectionFieldDisplayComposer, requiredNativeCollectionSceneText, requiredNativeCollectionSceneElement, requiredNativeCollectionSceneProperty, findNativeCollectionSceneDropbar, createNativeCollectionSceneOperationColumn, placeNativeCollectionSceneRowMenu, matchesNativeCollectionSceneTemplateField, containsNativeCollectionSceneTemplateField, findNativeCollectionSceneBusinessColumnContainer, hideNativeCollectionSceneTemplateFields, findNativeCollectionSceneCollection, findNativeCollectionSceneLabel, configureNativeCollectionSceneTitle, buildNativeCollectionSceneListDataUpdates, configureNativeCollectionSceneActionOverrides, createNativeDataListFieldReplacement, createNativeDataListDeletionPlan, nativeDataListDeletionTargetEquals, nativeListInvariantId, validateNativeListDeletionTargets, requireNativeListIdentity, readNativeListIdentityStringProperty, nativeListIdentityNodeId, nativeListIdentityConditionKeys, nativeListIdentityControlIds, preserveNativeListControlIds, preserveNativeListIdentities, validateNativeListIdentity, hasNativeDashboardSourceExtension, NativeDashboardDefinition, nativeDashboardDefinitionJsonType, readNativeDashboardDefinition, writeNativeDashboardDefinition, NativeDomainDesignerAddress, nativeDomainDesignerAddressJsonType, NativeDomainDesignerGraphImpact, NativeDomainDesignerOperationState, nativeDomainDesignerOperationStateJsonType, createNativeDesignerControlValidationSnapshot, NativeFormSectionContent, NativeFormSectionSupport, validateNativeListFieldReplacementPlan, isNativeListFieldReplacementReady, createNativeDesignerWorkflowCatalog, NativeChatAgentRequirements, NativeChatAgentState, nativeChatAgentRequirementsJsonType, nativeChatAgentStateJsonType, nativeChatAgentRequirementsType, nativeChatAgentStateType, nativeListFieldContextFrameJsonType, tryGetNativeListFieldTargetField, readNativeListFieldContextFrame, writeNativeListFieldContextFrame, nativeListFieldContextFrameValue, nativeDataListFieldBatchContextFrameJsonType, readNativeDataListFieldBatchContextFrame, writeNativeDataListFieldBatchContextFrame, nativeDataListFieldBatchContextFrameValue, getRequiredNativeDataListFieldBatchContextFrame, nativePlanRefGetHashCode, NativeRequirementSource, NativeDesignRequirement, NativeWorkflowReportField, NativeWorkflowReportSource, NativeDataReportPlanField, NativeDataReportPlanJoinKey, NativeDataReportPlanJoin, NativeDataReportPlanComponent, NativeDataReportPlanFlow, NativeWorkflowPermissionSave, NativeDataListPermissionSave, NativeResourcePermissionSave, NativeAppPublication, NativeDesignPlanNestedWorkflowResult, NativeDesignPlanSaveResult, createNativeDesignPlanRevision, createNativeDesignPlanNode, createNativeDesignPlanOperationRecord };
