import "./chunk-MILB6EIB-part16.js";
import { NativeChildRuntimeError, isBuilderWhitespace, NativeJsonElement, trimBuilderWhitespace, ordinalIgnoreCaseKey, NativeJsonValueError, parseNativeGuid, NativeJsonDocument, NativeJsonParseError, isNativeGuid } from "./chunk-MILB6EIB-part0.js";
import { tryNativeDataListLayoutInt32, nativeDataListLayoutContract, nativeDesignPlanJsonPolicy, NativeFormJsonPointer, readNativeDataListFormOptionalString, nativeListRemindRuleInfoJsonType } from "./chunk-MILB6EIB-part16.js";
import { nativeListObject, nativeListEnumerable, mapNativeListSequence, normalizeNativeDataListInfoDefinition, normalizeNativeDataListFieldDefinition, deserializeNativeDataListJson, nativeDataListFieldDefinitionJsonType } from "./chunk-MILB6EIB-part11.js";
import { nativeJsonDomTypes, NativeJsonDomValue, NativeJsonDomObject, NativeJsonDomNode, NativeJsonDomArray, elementEquals, serializeNativeFormDefinition, nativeFormDomView } from "./chunk-MILB6EIB-part7.js";
import { serializeNativeJson, deserializeNativeJson, NativeJsonSerializerError, canonicalFormControlType, NativeJsonDictionary, resolveNativeJsonSerializerPolicy } from "./chunk-MILB6EIB-part6.js";
import { nativeFilterOperator, nativeDataListLayoutDefinitionJsonType, applyNativeFilterRawSchema, nativeContextScopeChainJsonType, nativeFormReportDefinitionJsonType, normalizeNativeDataListLayoutDefinition, readCompleteNativeFormReportDefinition } from "./chunk-MILB6EIB-part15.js";
import { FilterSourceError } from "./chunk-MILB6EIB-part4.js";
import { isSupportedListInfoType } from "./chunk-MILB6EIB-part10.js";
import { dataListLookupSourceIssue } from "./chunk-MILB6EIB-part9.js";


// dist/core/domains/list/native-layout-validation.js
var fail7 = (message2) => {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
};
var portalUserListType = 128;
function requireNativeLayoutValue(value3, name) {
  if (isBuilderWhitespace(value3 ?? ""))
    fail7(`${name} is required.`);
}
function validateNativeDataListLayout(layout2, listType, savedView) {
  if (layout2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'layout')", null, "layout");
  requireNativeLayoutValue(layout2.LayoutId, "layouts[].LayoutID");
  if (layout2.LayoutView.valueKind !== "Object")
    fail7("layouts[].LayoutView must be a JSON object.");
  if (listType === portalUserListType) {
    if (layout2.Type !== 0)
      fail7("PortalUser requires a native Type 0 view.");
    return;
  }
  const ext = layout2.Ext1, url = ext?.valueKind === "Object" ? ext.tryGetProperty("Url") : void 0;
  if (url?.valueKind !== "String" || isBuilderWhitespace(url.getString()))
    fail7("layouts[].Ext1.Url is required.");
  const sameFlags = savedView != null && savedView.LayoutId === layout2.LayoutId && savedView.IsDefault === layout2.IsDefault && savedView.IsItemPerm === layout2.IsItemPerm;
  if (layout2.IsDefault && layout2.IsItemPerm && !sameFlags)
    fail7("The default layout must be available to all users: IsDefault=true requires IsItemPerm=false.");
  const read7 = layout2.Read ?? new NativeJsonElement("[]");
  if (read7.valueKind !== "Array")
    fail7("layouts[].Read must be an array.");
  if (!layout2.IsItemPerm && read7.getArrayLength() !== 0 && !(sameFlags && savedView?.Read?.getRawText() === read7.getRawText()))
    fail7("layouts[].Read must be empty when IsItemPerm is false.");
  for (const principal3 of read7.enumerateArray()) {
    if (principal3.valueKind !== "Object")
      fail7("layouts[].Read entries require ID and numeric Type 1 (user), 2 (organization), or 3 (user group).");
    const id11 = principal3.tryGetProperty("ID");
    if (id11?.valueKind !== "String" || isBuilderWhitespace(id11.getString()))
      fail7("layouts[].Read entries require ID and numeric Type 1 (user), 2 (organization), or 3 (user group).");
    const type3 = principal3.tryGetProperty("Type"), value3 = type3?.valueKind === "Number" ? tryNativeDataListLayoutInt32(type3) : null;
    if (value3 === null || value3 < 1 || value3 > 3)
      fail7("layouts[].Read entries require ID and numeric Type 1 (user), 2 (organization), or 3 (user group).");
  }
  if (!nativeDataListLayoutContract.GetSupportedTypes(listType).has(layout2.Type))
    fail7(`Layout Type '${layout2.Type}' is not supported by Data List Type '${listType}'.`);
  const keys = nativeDataListLayoutContract.GetSettingContracts(layout2.Type).keys(), required12 = nativeDataListLayoutContract.GetRequiredViewProperties(layout2.Type);
  for (const property7 of keys)
    if (required12.has(property7)) {
      const value3 = layout2.LayoutView.tryGetProperty(property7);
      if (value3 === void 0 || value3.valueKind === "Null" || value3.valueKind === "Undefined")
        fail7(`layouts[].LayoutView.${property7} is required for Type '${layout2.Type}'.`);
    }
}
function validateAllNativeDataListLayouts(layouts, listType, requireExactlyOneDefault = true, savedViews) {
  if (layouts === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'layouts')", null, "layouts");
  if (layouts.length === 0)
    fail7("A Data List must contain at least one layout.");
  for (const layout2 of layouts)
    validateNativeDataListLayout(layout2, listType, savedViews?.find((saved) => saved?.LayoutId === layout2?.LayoutId));
  if (listType === portalUserListType) {
    if (layouts.length !== 1)
      fail7("PortalUser requires exactly one native view.");
    return;
  }
  const urls = layouts.map((value3) => trimBuilderWhitespace(nativeListObject(nativeListObject(value3).Ext1).getProperty("Url").getString()));
  if (new Set(urls.map(ordinalIgnoreCaseKey)).size !== urls.length)
    fail7("views[].Ext1.Url must be unique across the current Data List views.");
  const defaultCount = layouts.filter((layout2) => nativeListObject(layout2).IsDefault).length;
  if (requireExactlyOneDefault && defaultCount !== 1)
    fail7(`A Data List must have exactly one default layout, but found ${defaultCount}.`);
}
function sameNativeDefaultViews(layouts, savedViews) {
  if (layouts === null || savedViews == null || layouts.length !== savedViews.length)
    return false;
  const flags = (views2) => new Set(views2.map((view3) => JSON.stringify([view3?.LayoutId, view3?.IsDefault])));
  const current = flags(layouts), saved = flags(savedViews);
  return current.size === saved.size && [...current].every((pair) => saved.has(pair));
}
var nativeDataListLayoutDefinitionValidator = { Validate: validateNativeDataListLayout, ValidateAll: validateAllNativeDataListLayouts };

// dist/core/domains/list/native-default-view-fields.js
var nativeLibraryDefaultFieldsSamplePath = "samples/datalist/listinfo/library-list-system-fields.json";
function singleNativeDataListField(fields2, predicate, required12 = false) {
  let result3 = null;
  for (const value3 of nativeListEnumerable(fields2)) {
    const field3 = nativeListObject(value3);
    if (!predicate(field3))
      continue;
    if (result3 !== null)
      throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
    result3 = field3;
  }
  if (result3 === null && required12)
    throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no matching element");
  return result3;
}
var argument8 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
function selectNativeDataListDefaultViewFields(listType, fields2, businessFields, requested = null) {
  if (requested !== null) {
    if (requested.length === 0 || requested.some((value3) => isBuilderWhitespace(value3 ?? "")) || new Set(requested).size !== requested.length)
      argument8("defaultViewFields must contain non-empty, unique InternalName values.");
    return requested.map((name) => singleNativeDataListField(fields2, (field3) => field3.InternalName === name) ?? argument8(`defaultViewFields references unknown InternalName '${name}'.`));
  }
  const candidates2 = [...nativeListEnumerable(businessFields)].filter((value3) => {
    const field3 = nativeListObject(value3);
    return !field3.IsSystem && field3.Type !== "richtext" && field3.Type !== "list";
  });
  const fallback3 = listType === 16 ? ["Title", "Text4", "Bigint2", "ModifiedBy", "Modified"] : ["Title"];
  if (candidates2.length === 0)
    return fallback3.map((name) => singleNativeDataListField(fields2, (field3) => field3.FieldName === name) ?? argument8(`Default view requires field '${name}'.`));
  if (candidates2.length > (listType === 16 ? 8 : 10))
    argument8("Too many default view candidates. Supply the exact ordered columns from the approved plan; do not silently truncate or choose again.");
  return listType === 16 ? [singleNativeDataListField(fields2, (field3) => field3.InternalName === "Title", true), singleNativeDataListField(fields2, (field3) => field3.InternalName === "FileInfo", true), ...candidates2.map(nativeListObject)] : candidates2.map(nativeListObject);
}
function nativeDataListBusinessFields(fields2, libraryFields) {
  return [...nativeListEnumerable(fields2)].filter((value3) => {
    const field3 = nativeListObject(value3);
    return !field3.IsSystem && ![...nativeListEnumerable(libraryFields)].some((value4) => {
      const builtIn2 = nativeListObject(value4);
      return builtIn2.FieldName === field3.FieldName && builtIn2.InternalName === field3.InternalName;
    });
  }).map(nativeListObject);
}
function nativeDataListDefaultMobilePosition(fields2, index3) {
  const field3 = nativeListObject(fields2[index3]);
  if (field3.Type === "icon-upload" && !fields2.slice(0, index3).some((value3) => nativeListObject(value3).Type === "icon-upload"))
    return 1;
  const hasTitle = fields2.some((value3) => nativeListObject(value3).FieldName === "Title");
  if (field3.FieldName === "Title")
    return 2;
  return !hasTitle && field3.Type !== "icon-upload" && !fields2.slice(0, index3).some((value3) => nativeListObject(value3).Type !== "icon-upload") ? 2 : 0;
}
var columnType = { kind: "object", name: "DataListDefaultViewFields.Column", members: [
  ...["DisplayName", "FieldName", "FieldID"].map((name) => ({ name, type: nativeJsonDomTypes.string.jsonType })),
  { name: "Show", type: { kind: "boolean" } },
  { name: "Order", type: { kind: "int32" } },
  { name: "Type", type: { kind: "string" } },
  { name: "Mobile", type: { kind: "int32" } }
] };
function nativeDataListDefaultViewColumns(fields2) {
  const rows5 = [...nativeListEnumerable(fields2)].map((value3, index3) => {
    const field3 = nativeListObject(value3);
    return {
      DisplayName: field3.DisplayName,
      FieldName: field3.FieldName,
      FieldID: field3.FieldId,
      Show: true,
      Order: index3 + 1,
      Type: field3.Type,
      Mobile: nativeDataListDefaultMobilePosition(nativeListObject(fields2), index3)
    };
  });
  return new NativeJsonElement(serializeNativeJson(rows5, { kind: "array", element: columnType }, "default"));
}
function bindNativeDataListViewDescriptor(descriptor2, field3, query) {
  const definition2 = nativeListObject(field3);
  descriptor2.set("FieldName", NativeJsonDomValue.create(definition2.FieldName, nativeJsonDomTypes.string));
  descriptor2.set(query ? "ID" : "FieldID", NativeJsonDomValue.create(definition2.FieldId, nativeJsonDomTypes.string));
  descriptor2.set("Type", NativeJsonDomValue.create(definition2.Type, nativeJsonDomTypes.string));
}
function createNativeDataListViewDescriptor(field3, query, hashContext) {
  const descriptor2 = new NativeJsonDomObject(void 0, void 0, hashContext);
  bindNativeDataListViewDescriptor(descriptor2, field3, query);
  descriptor2.set(query ? "Name" : "DisplayName", NativeJsonDomValue.create(nativeListObject(field3).DisplayName, nativeJsonDomTypes.string));
  return descriptor2;
}

// dist/core/domains/report/native-view-plan-json.js
var string21 = { kind: "string" };
var boolean6 = { kind: "boolean" };
var int328 = { kind: "int32" };
var element6 = { kind: "json-element", nullable: true };
var record41 = (name, members2) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans." + name,
  constructorParameters: true,
  members: members2
});
var list3 = (type3) => ({ kind: "array", element: type3 });
var nativeReportViewSortJsonType = record41("ReportViewSort", [{ name: "FieldKey", type: string21 }, { name: "Descending", type: boolean6 }]);
var nativeReportViewReaderJsonType = record41("ReportViewReader", [
  { name: "Id", type: string21 },
  { name: "Name", type: string21 },
  { name: "Type", type: int328 },
  { name: "CurrentApplicationGroup", type: boolean6 }
]);
var nativeReportViewSettingJsonType = record41("ReportViewSetting", [{ name: "Path", type: string21 }, { name: "Value", type: element6 }, { name: "FieldKey", type: string21 }]);
var nativeReportViewFilterConditionJsonType = record41("ReportViewFilterCondition", [
  { name: "FieldKey", type: string21 },
  { name: "Operator", type: string21 },
  { name: "Value", type: element6 },
  { name: "Expression", type: string21 },
  { name: "Pre", type: string21, defaultValue: "and" }
]);
var nativeReportViewFilterGroupJsonType = record41("ReportViewFilterGroup", [{ name: "Pre", type: string21 }, { name: "Conditions", type: list3(nativeReportViewFilterConditionJsonType) }]);
var nativeReportViewFilterTermJsonType = record41("ReportViewFilterTerm", [{ name: "Condition", type: nativeReportViewFilterConditionJsonType }, { name: "Group", type: nativeReportViewFilterGroupJsonType }]);
var nativeReportViewPlanJsonType = record41("ReportViewPlan", [
  { name: "Type", type: int328 },
  { name: "Title", type: string21 },
  { name: "IsDefault", type: boolean6 },
  { name: "Requirement", type: string21 },
  { name: "LayoutId", type: string21, constructorParameter: false },
  { name: "Fields", type: list3(string21), constructorParameter: false },
  { name: "Sort", type: list3(nativeReportViewSortJsonType), constructorParameter: false },
  { name: "IsItemPerm", type: { kind: "boolean", nullable: true }, constructorParameter: false },
  { name: "Read", type: list3(nativeReportViewReaderJsonType), constructorParameter: false },
  { name: "Filter", type: list3(nativeReportViewFilterTermJsonType), constructorParameter: false },
  { name: "Settings", type: list3(nativeReportViewSettingJsonType), constructorParameter: false }
]);
var nativeReportViewPlansJsonType = list3(nativeReportViewPlanJsonType);
var readCompleteNativeReportViewPlans = (json6, options = nativeDesignPlanJsonPolicy) => deserializeNativeJson(json6, nativeReportViewPlansJsonType, options);
var writeCompleteNativeReportViewPlan = (plan, options = nativeDesignPlanJsonPolicy) => serializeNativeJson(plan, nativeReportViewPlanJsonType, options);

// dist/core/domains/report/native-view-plan-assembly.js
var column = { kind: "object", name: "ReportViewPlanSupport.ForLayoutEditing.Column", members: [
  { name: "DisplayName", type: { kind: "string" } },
  { name: "FieldName", type: { kind: "string" } },
  { name: "FieldID", type: { kind: "string" } },
  { name: "Show", type: { kind: "boolean" } },
  { name: "Order", type: { kind: "int32" } },
  { name: "Type", type: { kind: "string" } }
] };
function normalizeCompleteNativeReportViewTitles(draft2, withRecord) {
  draft2 = nativeListObject(draft2);
  if (withRecord !== void 0)
    return withRecord(draft2, () => {
      const reports = draft2.ReportViews;
      const ReportViews = reports === null ? null : [...mapNativeListSequence(reports, (view3) => view3 === null ? null : withRecord(view3, () => ({ Title: normalizedReportTitle(view3.Title) })))];
      const forms = draft2.FormReportViews;
      const FormReportViews = forms === null ? null : [...mapNativeListSequence(forms, (view3) => view3 === null ? null : withRecord(view3, () => ({ Title: normalizedReportTitle(view3.Title) })))];
      return { ReportViews, FormReportViews };
    });
  return {
    ...draft2,
    ReportViews: draft2.ReportViews?.map((view3) => view3 === null ? null : { ...view3, Title: view3.Title === null ? "" : trimBuilderWhitespace(view3.Title) }) ?? null,
    FormReportViews: draft2.FormReportViews?.map((view3) => view3 === null ? null : { ...view3, Title: view3.Title === null ? "" : trimBuilderWhitespace(view3.Title) }) ?? null
  };
}
var normalizedReportTitle = (value3) => value3 === null ? "" : trimBuilderWhitespace(value3);
function completeNativeReportViewChildRequirement(plan) {
  plan = nativeListObject(plan);
  return (plan.Requirement ?? "") + "\nApproved structured view configuration (field references are report keys/output names; preserve every setting):\n" + writeCompleteNativeReportViewPlan(plan);
}
function completeNativeReportViewsForLayoutEditing(views2, fields2, serialization, hashContext) {
  const result3 = [];
  for (const item3 of nativeListEnumerable(views2)) {
    const view3 = nativeListObject(item3);
    if (view3.Type !== 0 || view3.LayoutView.tryGetProperty("layout") !== void 0) {
      result3.push(view3);
      continue;
    }
    const layout2 = nativeListObject(NativeJsonDomNode.parse(view3.LayoutView.getRawText(), void 0, {}, hashContext)).asObject();
    const selected = nativeListEnumerable(fields2);
    function* columns() {
      let index3 = 0;
      for (const item4 of selected) {
        const field3 = nativeListObject(item4);
        yield {
          DisplayName: field3.DisplayName,
          FieldName: field3.FieldName,
          FieldID: field3.FieldId,
          Show: true,
          Order: ++index3,
          Type: field3.Type
        };
      }
    }
    layout2.set("layout", serialization.SerializeDefaultToNode(columns(), { kind: "array", element: column, collection: "System.Collections.Generic.IEnumerable`1" }));
    result3.push({ ...view3, LayoutView: serialization.SerializeDefaultNodeToElement(layout2) });
  }
  return result3;
}
function applyCompleteNativeReportViewFormMetadata(plan, view3, serialization, hashContext) {
  plan = nativeListObject(plan);
  let detail = null;
  for (const setting3 of plan.Settings ?? [])
    if (nativeListObject(setting3).Path === "LayoutView/Attr_IsViewDetail") {
      if (detail !== null)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
      detail = setting3;
    }
  if (detail === null)
    return view3;
  const enabled = detail.Value;
  if (enabled === null || enabled.valueKind !== "True" && enabled.valueKind !== "False")
    throw new NativeChildRuntimeError("ArgumentException", "Form Report view record-detail setting must be Boolean.");
  const layout2 = nativeListObject(NativeJsonDomNode.parse(nativeListObject(view3).LayoutView.getRawText(), void 0, {}, hashContext)).asObject();
  layout2.set("Attr_IsViewDetail", NativeJsonDomValue.create(enabled.getBoolean(), nativeJsonDomTypes.boolean));
  return { ...view3, LayoutView: serialization.SerializeDefaultNodeToElement(layout2) };
}

// dist/core/domains/report/native-view-plan-settings.js
var paths = /* @__PURE__ */ new Map([
  [999, ["Ext1/TitleField", "Ext1/CoverField"]],
  [100, ["LayoutView/Columns/StartTime", "LayoutView/Columns/EndTime", "LayoutView/Columns/Title", "LayoutView/Columns/Description", "LayoutView/ColorClass"]],
  [102, ["LayoutView/Columns/DateTime", "LayoutView/Columns/Title", "LayoutView/Columns/SubTitle", "LayoutView/Columns/Description", "LayoutView/ColorClass"]],
  [105, ["LayoutView/TaskNameField", "LayoutView/StartDateField", "LayoutView/EndDateField", "LayoutView/GroupByField"]],
  [998, ["LayoutView/TitleField", "LayoutView/ImageField", "LayoutView/SummaryField"]]
]);
var completeNativeReportViewFieldBindingPaths = (type3) => paths.get(type3) ?? [];
function validateCompleteNativeReportViewSetting(view3, setting3, operations, formReport = false) {
  const invalid50 = (reason) => {
    throw new NativeChildRuntimeError("ArgumentException", `View '${view3.Title ?? ""}' Type ${view3.Type} setting '${setting3.Path ?? ""}': ${reason}`);
  };
  setting3 = nativeListObject(setting3);
  const segments2 = nativeListObject(setting3.Path).split("/");
  view3 = nativeListObject(view3);
  const bindingPaths = completeNativeReportViewFieldBindingPaths(view3.Type);
  if (setting3.FieldKey !== null) {
    if (!bindingPaths.includes(setting3.Path))
      invalid50("not a field-binding path for this view Type. Supported paths: " + bindingPaths.join(", "));
    if (setting3.Value !== null && setting3.Value.valueKind !== "Null")
      invalid50("use fieldKey or a literal value, not both.");
    return;
  }
  if (bindingPaths.includes(setting3.Path))
    invalid50("use fieldKey to bind a report field; do not supply a physical field name as a literal.");
  if ([100, 102].includes(view3.Type) && setting3.Path === "LayoutView/Columns")
    invalid50("bind each Columns member with fieldKey using its complete native path.");
  if (segments2.length < 2 || segments2.some((segment) => segment.length === 0))
    invalid50("a complete native LayoutView/ or Ext1/ path is required.");
  const property7 = segments2[1], detail = formReport && setting3.Path === "LayoutView/Attr_IsViewDetail";
  const allowed2 = segments2[0] === "LayoutView" ? nativeDataListLayoutContract.GetViewProperties(view3.Type).has(property7) || detail : segments2[0] === "Ext1" && nativeDataListLayoutContract.GetExt1Properties(view3.Type).has(property7);
  if (!allowed2)
    invalid50("unsupported native property.");
  let valueType2 = null;
  if (segments2.length === 2) {
    valueType2 = segments2[0] === "Ext1" ? "string" : nativeDataListLayoutContract.GetSettingContracts(view3.Type).get(property7)?.Type ?? (["Records", "SummaryLength"].includes(property7) ? "number" : property7 === "OtherFieldSplit" ? "string" : ["Hidden", "Workcalendar", "Attr_IsViewDetail"].includes(property7) ? "boolean" : property7 === "ImageSetting" ? "object" : property7 === "DefaultColor" ? view3.Type === 100 ? "object" : "string" : "array");
  } else if (segments2.length === 3 && segments2[0] === "LayoutView") {
    if (view3.Type === 998 && property7 === "ImageSetting")
      valueType2 = segments2[2] === "Position" ? "string" : ["Ratio", "width"].includes(segments2[2]) ? "number" : null;
    else if (view3.Type === 100 && property7 === "DefaultColor" && ["background", "color"].includes(segments2[2]))
      valueType2 = "string";
  }
  if (valueType2 === null)
    invalid50("the full path is not supported; scalar properties cannot have child paths.");
  const value3 = setting3.Value ?? new NativeJsonElement("null"), kind3 = value3.valueKind;
  const valid = valueType2 === "string" ? kind3 === "String" : valueType2 === "integer" ? kind3 === "Number" && tryNativeDataListLayoutInt32(value3) !== null : valueType2 === "number" ? kind3 === "Number" : valueType2 === "boolean" ? kind3 === "True" || kind3 === "False" : valueType2 === "array" ? kind3 === "Array" : valueType2 === "object" ? kind3 === "Object" : false;
  if (!valid)
    invalid50(`literal value must be ${valueType2}.`);
  if (view3.Type === 998 && property7 === "ImageSetting") {
    if (segments2.length === 2)
      for (const child2 of value3.enumerateObject())
        validateCompleteNativeReportViewSetting(view3, { Path: setting3.Path + "/" + child2.name, Value: child2.value, FieldKey: null }, operations, formReport);
    else if (segments2[2] === "Position" && !["top", "left", "right"].includes(value3.getString()))
      invalid50("image position must be top, left, or right.");
    else if (segments2[2] === "Ratio" || segments2[2] === "width") {
      const number3 = operations.GetDouble(value3);
      if (segments2[2] === "Ratio" && (number3 < 0.1 || number3 > 2) || segments2[2] === "width" && (number3 < 10 || number3 > 100))
        invalid50("image Ratio must be 0.1 through 2 and width must be 10 through 100.");
    }
  }
  if (segments2[0] === "LayoutView" && segments2.length === 2) {
    const native2 = operations.SerializeDefaultToElement(/* @__PURE__ */ new Map([[property7, value3]]), { kind: "dictionary", value: { kind: "json-element" }, collection: "System.Collections.Generic.Dictionary`2", comparer: "ordinal" });
    const error2 = nativeDataListLayoutContract.GetSettingValidationError(view3.Type, native2);
    if (error2 !== null)
      invalid50(error2);
  }
}

// dist/core/domains/form/native-control-presentation.js
function requiredControl(control) {
  if (control === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return control;
}
function commonAttributes(control) {
  control = requiredControl(control);
  const currentAttrs = control.get("attrs");
  const attrs = currentAttrs instanceof NativeJsonDomObject ? currentAttrs : new NativeJsonDomObject(void 0, void 0, control.hashContext);
  control.set("attrs", attrs);
  const currentCommon = attrs.get("common");
  const common = currentCommon instanceof NativeJsonDomObject ? currentCommon : new NativeJsonDomObject(void 0, void 0, attrs.hashContext);
  attrs.set("common", common);
  return { Attrs: attrs, Common: common };
}
function applyNativeFormControlPresentationDefaults(control, placeholder = null, nvLabel = null) {
  const { Attrs: attrs, Common: common } = commonAttributes(control);
  if (common.get("margin") === null)
    common.set("margin", new NativeJsonDomArray([null, new NativeJsonDomObject(["top", "right", "bottom", "left"].map((name) => [name, NativeJsonDomValue.create(0, nativeJsonDomTypes.int32)]), void 0, common.hashContext)]));
  if (placeholder !== null)
    attrs.set("placeholder", NativeJsonDomValue.create(placeholder, nativeJsonDomTypes.string));
  if (nvLabel !== null)
    control.set("nv_label", NativeJsonDomValue.create(nvLabel, nativeJsonDomTypes.string));
}
function setNativeFormControlOneRow(control, preserveDesktopPosition = false) {
  const { Common: common } = commonAttributes(control);
  const currentGrid = common.get("grid");
  const grid = currentGrid instanceof NativeJsonDomObject ? currentGrid : new NativeJsonDomObject(void 0, void 0, common.hashContext);
  common.set("grid", grid);
  const currentPosition = grid.get("position");
  const position = currentPosition instanceof NativeJsonDomArray ? currentPosition : new NativeJsonDomArray();
  while (position.count < 2)
    position.add(null);
  if (!preserveDesktopPosition || position.getAt(1) == null)
    position.setAt(1, new NativeJsonDomObject([
      ["type", NativeJsonDomValue.create("2", nativeJsonDomTypes.string)],
      ["cStart", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32)],
      ["cEnd", NativeJsonDomValue.create(-1, nativeJsonDomTypes.int32)]
    ], void 0, grid.hashContext));
  grid.set("position", position);
}
function setNativeFormControlColumnSpan(control, columnSpan) {
  if (columnSpan <= 0)
    throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values. (Parameter 'columnSpan')", null, "columnSpan");
  const { Common: common } = commonAttributes(control);
  const currentGrid = common.get("grid");
  const grid = currentGrid instanceof NativeJsonDomObject ? currentGrid : new NativeJsonDomObject(void 0, void 0, common.hashContext);
  common.set("grid", grid);
  const existing = grid.get("position");
  const position = existing instanceof NativeJsonDomArray ? existing : new NativeJsonDomArray([null, new NativeJsonDomObject(void 0, void 0, grid.hashContext), null, new NativeJsonDomObject(void 0, void 0, grid.hashContext)]);
  while (position.count < 4)
    position.add(null);
  if (!(existing instanceof NativeJsonDomArray))
    grid.set("position", position);
  const currentPc = position.getAt(1);
  const pc = currentPc instanceof NativeJsonDomObject ? currentPc : new NativeJsonDomObject(void 0, void 0, grid.hashContext);
  if (!(currentPc instanceof NativeJsonDomObject))
    position.setAt(1, pc);
  const currentMobile = position.getAt(3);
  const mobile = currentMobile instanceof NativeJsonDomObject ? currentMobile : new NativeJsonDomObject(void 0, void 0, grid.hashContext);
  if (!(currentMobile instanceof NativeJsonDomObject))
    position.setAt(3, mobile);
  pc.set("cSpan", NativeJsonDomValue.create(columnSpan, nativeJsonDomTypes.int32));
  mobile.set("cSpan", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32));
}

// dist/core/domains/report/native-view-plan-validation.js
var argument9 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
function completeNativeReportViewFilterOperator(name) {
  if (name === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
  try {
    return nativeFilterOperator(name);
  } catch (error2) {
    if (error2 instanceof FilterSourceError && error2.exceptionType === "System.ArgumentException") {
      const native2 = new NativeChildRuntimeError("ArgumentException", error2.sourceMessage);
      native2.cause = error2;
      throw native2;
    }
    throw error2;
  }
}
function* select(values3, projection) {
  for (const value3 of values3)
    yield projection(value3);
}
var distinctCount = (values3) => new Set(values3).size;
function pairCount(values3, pair) {
  const seen = /* @__PURE__ */ new Map();
  let count5 = 0;
  for (const value3 of values3) {
    const [left, right] = pair(value3);
    let rights = seen.get(left);
    if (rights === void 0) {
      rights = /* @__PURE__ */ new Set();
      seen.set(left, rights);
    }
    if (!rights.has(right)) {
      rights.add(right);
      count5++;
    }
  }
  return count5;
}
function* completeNativeReportViewReferences(view3) {
  view3 = nativeListObject(view3);
  yield* view3.Fields ?? [];
  for (const sort of view3.Sort ?? [])
    yield nativeListObject(sort).FieldKey;
  for (const setting3 of view3.Settings ?? [])
    if (nativeListObject(setting3).FieldKey !== null)
      yield nativeListObject(setting3).FieldKey;
  for (const term of view3.Filter ?? []) {
    const value3 = nativeListObject(term), conditions = value3.Condition !== null ? [value3.Condition] : value3.Group?.Conditions ?? [];
    for (const condition of conditions)
      yield nativeListObject(condition).FieldKey;
  }
}
function validateCompleteNativeReportViewPlans(plans5, fields2, operations, formReport = false) {
  if (plans5 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'plans')", null, "plans");
  if (plans5.length > 20 || plans5.some((view3) => view3 === null) || distinctCount(select(plans5, (view3) => nativeListObject(view3).Title)) !== plans5.length)
    argument9("reportViews must contain at most 20 uniquely titled configured views.");
  for (const item3 of plans5) {
    const view3 = nativeListObject(item3);
    if (![0, 100, 102, 105, 998, 999].includes(view3.Type) || view3.Title === null || isBuilderWhitespace(view3.Title) || view3.Requirement === null || isBuilderWhitespace(view3.Requirement))
      argument9("Every configured view needs a supported Type, title and complete requirement.");
    if (view3.Fields !== null && distinctCount(view3.Fields) !== view3.Fields.length || view3.Sort !== null && distinctCount(select(view3.Sort, (sort) => nativeListObject(sort).FieldKey)) !== view3.Sort.length || view3.Read !== null && pairCount(view3.Read, (reader) => [nativeListObject(reader).Id, nativeListObject(reader).Type]) !== view3.Read.length || view3.Settings !== null && distinctCount(select(view3.Settings, (setting3) => nativeListObject(setting3).Path)) !== view3.Settings.length)
      argument9(`View '${view3.Title}' contains duplicate columns, sort fields, readers or setting paths.`);
    if (view3.IsDefault && view3.IsItemPerm === true)
      argument9(`Default view '${view3.Title}' must remain available to all users.`);
    if (view3.IsItemPerm === true && !(view3.Read !== null && view3.Read.length > 0) || view3.Read !== null && view3.Read.length > 0 && view3.IsItemPerm !== true || view3.Read?.some((item4) => {
      const reader = nativeListObject(item4);
      return reader.Type < 1 || reader.Type > 3 || reader.Id === null || isBuilderWhitespace(reader.Id) || reader.Name === null || isBuilderWhitespace(reader.Name) || reader.CurrentApplicationGroup && reader.Type !== 3;
    }) === true)
      argument9(`View '${view3.Title}' has invalid access principals or permission mode.`);
    for (const field3 of completeNativeReportViewReferences(view3))
      if (!nativeListObject(fields2).has(field3))
        argument9(`View '${view3.Title}' references non-output field '${field3 ?? ""}'.`);
    if (view3.Sort !== null && view3.Sort.length > 0 && [100, 102].includes(view3.Type))
      argument9(`View Type ${view3.Type} does not expose an ordered sort setting.`);
    if (view3.Sort !== null && view3.Sort.length > 2)
      argument9(`View '${view3.Title}' supports at most primary and secondary sorting.`);
    if (view3.Fields !== null && ![0, 999].includes(view3.Type))
      argument9("Use type-specific field settings for this view Type, not list/gallery display columns.");
    for (const setting3 of view3.Settings ?? [])
      validateCompleteNativeReportViewSetting(view3, nativeListObject(setting3), operations, formReport);
    for (const item4 of view3.Filter ?? []) {
      const term = nativeListObject(item4), group4 = term.Group;
      if (term.Condition === null === (group4 === null) || group4 !== null && group4.Conditions !== null && group4.Conditions.length === 0 || group4 !== null && !["and", "or"].includes(group4.Pre))
        argument9("Each view-filter term must contain one condition or one non-empty group.");
      for (const item5 of term.Condition !== null ? [term.Condition] : nativeListObject(nativeListObject(group4).Conditions)) {
        const condition = nativeListObject(item5);
        if (!["and", "or"].includes(condition.Pre) || condition.Value !== null && condition.Expression !== null)
          argument9("View filter conditions need and/or joins and at most one operand mode.");
        completeNativeReportViewFilterOperator(condition.Operator);
      }
    }
  }
}
function validateCompleteNativeReportViewTable(markdown, plans5, text58) {
  let headers = null;
  const configured = (raw3) => {
    let value3 = text58.ToLowerInvariant(trimBuilderWhitespace(raw3)).replaceAll("（", "(").replaceAll("）", ")");
    const annotation = value3.indexOf("(");
    if (annotation >= 0 && value3.endsWith(")") && ["标准默认值", "标准默认设置", "standard defaults", "default", "defaults", "sort=[]", "filter=[]", "所有用户", "all users"].includes(trimBuilderWhitespace(value3.slice(annotation + 1, -1))))
      value3 = trimBuilderWhitespace(value3.slice(0, annotation));
    return ![
      "",
      "—",
      "-",
      "none",
      "无",
      "default",
      "默认",
      "standard defaults",
      "标准默认设置",
      "标准默认排序",
      "标准默认筛选",
      "标准默认访问范围",
      "无自定义排序",
      "无视图筛选",
      "no custom sorting",
      "no view filter"
    ].includes(value3);
  };
  for (const line of nativeListObject(markdown).split("\n")) {
    if (!trimBuilderWhitespace(line).startsWith("|")) {
      headers = null;
      continue;
    }
    const cells = trimBuilderWhitespace(line).replace(/^\|+|\|+$/g, "").split("|").map((cell2) => trimBuilderWhitespace(cell2).replaceAll("`", ""));
    if (cells.includes("Title") || cells.includes("标题")) {
      headers = cells;
      continue;
    }
    if (headers === null || !headers.some((header) => header === "Default" || header === "默认") || cells.length !== headers.length || cells.every((cell2) => [...cell2].every((character) => character === "-" || character === ":" || character === " ")))
      continue;
    const cell = (...names3) => {
      const index3 = headers.findIndex((header) => names3.includes(header));
      return index3 >= 0 ? cells[index3] : "";
    };
    const title = cell("Title", "标题"), access = cell("Access", "访问权限", "权限"), restricted = configured(access) && !["all users", "everyone", "全部人员", "所有人员", "所有用户"].includes(text58.ToLowerInvariant(access));
    const sorting = cell("Sorting", "排序"), filtering = cell("Filtering", "筛选", "过滤"), sorted = configured(sorting), filtered = configured(filtering);
    if (!sorted && !filtered && !restricted)
      continue;
    let plan = null;
    for (const item3 of nativeListEnumerable(plans5))
      if (nativeListObject(item3).Title === title) {
        if (plan !== null)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
        plan = nativeListObject(item3);
      }
    if (sorted && (plan === null || plan.Sort === null || plan.Sort.length === 0))
      argument9(`View table '${title}' Sorting cell '${sorting}' requires draft.reportViews[].sort. Use '—' when no custom sorting is requested.`);
    if (filtered && (plan === null || plan.Filter === null || plan.Filter.length === 0))
      argument9(`View table '${title}' Filtering cell '${filtering}' requires draft.reportViews[].filter. Use '—' when no view filter is requested.`);
    if (restricted && (plan?.IsItemPerm !== true || plan.Read === null || plan.Read.length === 0))
      argument9(`View table '${title}' Access cell '${access}' requires draft.reportViews[].isItemPerm/read. Use 'All users' for unrestricted access.`);
  }
}
function validateCompleteNativeReportViewDraft(draft2, fields2, operations, reject9, isUpdate = false, exceptionIs) {
  try {
    draft2 = nativeListObject(draft2);
    validateCompleteNativeReportViewPlans(draft2.ReportViews, new Set(nativeListEnumerable(fields2)), operations, draft2.FormReportName !== null);
    const plans5 = nativeListObject(draft2.ReportViews), defaults2 = () => plans5.filter((view3) => nativeListObject(view3).IsDefault).length;
    if (defaults2() > 1 || !isUpdate && plans5.length > 0 && defaults2() !== 1)
      argument9("A new configured view set requires exactly one default; an update may retain its existing default.");
    validateCompleteNativeReportViewTable(draft2.Markdown, plans5, operations);
    if (plans5.length > 0 && draft2.FormReportName !== null) {
      const left = draft2.FormReportViews ?? [];
      const first2 = select(left, (view3) => [nativeListObject(view3).Type, nativeListObject(view3).Title])[Symbol.iterator](), second = select(plans5, (view3) => [nativeListObject(view3).Type, nativeListObject(view3).Title])[Symbol.iterator]();
      let equal8 = true;
      for (; ; ) {
        const one2 = first2.next();
        if (one2.done) {
          equal8 = second.next().done === true;
          break;
        }
        const two2 = second.next();
        if (two2.done || one2.value[0] !== two2.value[0] || one2.value[1] !== two2.value[1]) {
          equal8 = false;
          break;
        }
      }
      if (!equal8)
        argument9("formReportViews and reportViews must identify the same configured views in plan order.");
    }
    return null;
  } catch (error2) {
    if ((error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) && ["ArgumentException", "ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType) || exceptionIs?.(error2, "ArgumentException"))
      return reject9("report_view_plan_invalid", error2.message);
    throw error2;
  }
}
function configureCompleteNativeReportViewDraftSchema(schema4, enabled, hashContext) {
  const properties3 = nativeListObject(schema4.get("properties")).asObject();
  if (!enabled) {
    properties3.remove("reportViews");
    const required12 = schema4.get("required");
    if (required12 instanceof NativeJsonDomArray) {
      const removed = [...required12].filter((item3) => item3?.getValue("System.String") === "reportViews");
      for (const item3 of removed)
        required12.remove(item3);
    }
    return;
  }
  const objectAt = (root2, path) => {
    let node3 = root2;
    for (const key2 of path)
      node3 = nativeListObject(node3.get(key2)).asObject();
    return node3;
  };
  const literal4 = (target6) => {
    target6.clear();
    target6.set("description", NativeJsonDomValue.create("A fixed scalar, scalar array, or null literal. Use expression for dynamic values.", nativeJsonDomTypes.string));
    const types3 = (values3) => new NativeJsonDomArray(values3.map((value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string)), void 0, hashContext);
    target6.set("type", types3(["string", "number", "boolean", "array", "null"]));
    target6.set("items", new NativeJsonDomObject([["type", types3(["string", "number", "boolean"])]], void 0, hashContext));
  };
  const view3 = objectAt(properties3, ["reportViews", "items", "properties"]);
  literal4(objectAt(view3, ["settings", "items", "properties", "value"]));
  const term = objectAt(view3, ["filter", "items", "properties"]);
  literal4(objectAt(term, ["condition", "properties", "value"]));
  literal4(objectAt(term, ["group", "properties", "conditions", "items", "properties", "value"]));
}

// dist/core/domains/list/native-row-colors.js
function argument10(message2, parameter = null) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter === null ? "" : ` (Parameter '${parameter}')`), null, parameter);
}
var nativeRowColorHasMultiple = (rules3) => rules3.valueKind === "Object" && rules3.tryGetProperty("multiple")?.valueKind === "True";
var nativeRowColorIsEncrypted = (rules3) => rules3.valueKind === "Object" && rules3.tryGetProperty("encrypt")?.valueKind === "True";
function nativeRowColorEffectiveType(field3) {
  if (field3.Type !== "calculated-column")
    return field3.Type;
  const result3 = field3.Rules.valueKind === "Object" ? field3.Rules.tryGetProperty("calculated_result") : void 0;
  const type3 = result3?.valueKind === "Object" ? result3.tryGetProperty("type") : void 0;
  return type3?.valueKind === "String" && !isBuilderWhitespace(type3.getString()) ? type3.getString() : "text";
}
function nativeRowColorAllowedComparisons(field3) {
  if (nativeRowColorIsEncrypted(field3.Rules))
    return /* @__PURE__ */ new Set([0, 5, 6, 7]);
  const type3 = nativeRowColorEffectiveType(field3), multiple = nativeRowColorHasMultiple(field3.Rules);
  switch (type3) {
    case "text":
    case "input":
    case "autonumber":
      return /* @__PURE__ */ new Set([0, 5, 6, 7, 8, 9, 17]);
    case "hyperlink":
      return /* @__PURE__ */ new Set([0, 5, 6, 7, 8]);
    case "select":
    case "radio":
    case "metadata":
      return /* @__PURE__ */ new Set([0, 5, 6, 7, 9, 17]);
    case "checkbox":
      return /* @__PURE__ */ new Set([6, 7, 9, 17]);
    case "number":
    case "input_number":
    case "percent":
    case "currency":
      return /* @__PURE__ */ new Set([0, 5, 3, 2, 4, 1, 6, 7, 9, 17]);
    case "date":
    case "datetime":
    case "datepicker":
    case "time":
      return /* @__PURE__ */ new Set([0, 5, 3, 2, 4, 1, 6, 7, 16]);
    case "boolean":
    case "switch":
      return /* @__PURE__ */ new Set([0]);
    case "mutiple-metadata":
      return /* @__PURE__ */ new Set([10, 18, 6, 7]);
    case "lookup":
      return new Set(multiple ? [10, 18, 6, 7, 9, 17] : [0, 5, 6, 7, 9, 17]);
    case "identity-picker":
      return new Set(multiple ? [10, 18, 12, 6, 7, 9, 17] : [0, 5, 11, 6, 7, 9, 17]);
    case "cost-center-picker":
    case "organization-picker":
      if (multiple)
        return /* @__PURE__ */ new Set([10, 18, 6, 7, 9, 17]);
    case "location-picker":
      return /* @__PURE__ */ new Set([0, 6, 7, 9, 17]);
    case "tag":
      return /* @__PURE__ */ new Set([9, 10]);
    default:
      return /* @__PURE__ */ new Set([0, 5, 3, 2, 4, 1, 6, 7]);
  }
}
function requiredNativeRowColorString(source3, property7, name) {
  const value3 = source3.tryGetProperty(property7);
  return value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString()) ? trimBuilderWhitespace(value3.getString()) : argument10(`${name} is required.`, name);
}
function optionalNativeRowColorId(source3) {
  const value3 = source3.tryGetProperty("id");
  if (value3 === void 0 || value3.valueKind === "Null" || value3.valueKind === "Undefined")
    return null;
  const id11 = value3.valueKind === "String" ? parseNativeGuid(value3.getString()) : null;
  return id11 ?? argument10("rowColors[].id must be a UUID when supplied.");
}
var isNativeRowColorHex = (value3) => value3.length === 7 && value3[0] === "#" && !/[^0-9a-fA-F]/.test(value3.slice(1));
function normalizeNativeRowColorCondition(condition, fields2, hashContext) {
  if (condition.valueKind !== "Object")
    argument10("rowColors[].conditions entries must be objects.");
  const name = requiredNativeRowColorString(condition, "fieldName", "rowColors[].conditions[].fieldName");
  const field3 = singleNativeDataListField(fields2, (item3) => item3.FieldName === name) ?? argument10(`Row-color condition references unknown FieldName '${name}'.`);
  const compareValue = condition.tryGetProperty("compare"), compare = compareValue?.valueKind === "Number" ? tryNativeDataListLayoutInt32(compareValue) : null;
  if (compare === null)
    argument10("rowColors[].conditions[].compare must be an integer.");
  const allowed2 = nativeRowColorAllowedComparisons(field3);
  if (!allowed2.has(compare))
    argument10(`Compare ${compare} is not supported for field '${field3.FieldName ?? ""}' of Type '${field3.Type ?? ""}'. Allowed comparisons: ${[...allowed2].sort((a, b) => a - b).join(", ")}.`);
  const omitsValue = [6, 7, 11, 12].includes(compare), value3 = condition.tryGetProperty("value"), hasValue = value3 !== void 0 && value3.valueKind !== "Null" && value3.valueKind !== "Undefined";
  if (omitsValue && hasValue)
    argument10(`Compare ${compare} for field '${field3.FieldName ?? ""}' must omit value.`);
  if (!omitsValue && !hasValue)
    argument10(`Compare ${compare} for field '${field3.FieldName ?? ""}' requires value.`);
  if (compare === 16 && value3?.valueKind !== "Object")
    argument10(`Compare 16 (Between) for field '${field3.FieldName ?? ""}' requires an object value.`);
  const rule2 = new NativeJsonDomObject(void 0, void 0, hashContext);
  rule2.set("FieldName", NativeJsonDomValue.create(field3.FieldName, nativeJsonDomTypes.string));
  rule2.set("Compare", NativeJsonDomValue.create(compare, nativeJsonDomTypes.int32));
  if (hasValue)
    rule2.set("Value", compare === 16 ? NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext) : NativeJsonDomValue.create(value3.valueKind === "String" ? value3.getString() : value3.getRawText(), nativeJsonDomTypes.string));
  return rule2;
}
function normalizeNativeRowColors(rowColors, fields2, newGuidString, hashContext) {
  const ids = /* @__PURE__ */ new Set(), result3 = new NativeJsonDomArray([], void 0, hashContext);
  for (const item3 of rowColors.enumerateArray()) {
    if (item3.valueKind !== "Object")
      argument10("rowColors entries must be objects.", "rowColors");
    const color2 = requiredNativeRowColorString(item3, "color", "rowColors[].color");
    if (!isNativeRowColorHex(color2))
      argument10("rowColors[].color must use #RRGGBB format.", "rowColors");
    const conditions = item3.tryGetProperty("conditions");
    if (conditions?.valueKind !== "Array" || conditions.getArrayLength() === 0)
      argument10("rowColors[].conditions must be a non-empty array.", "rowColors");
    const id11 = optionalNativeRowColorId(item3) ?? newGuidString(), key2 = ordinalIgnoreCaseKey(id11);
    if (ids.has(key2))
      argument10("rowColors[].id values must be unique UUIDs.", "rowColors");
    ids.add(key2);
    const rules3 = new NativeJsonDomArray([], void 0, hashContext);
    for (const condition of conditions.enumerateArray())
      rules3.add(normalizeNativeRowColorCondition(condition, fields2, hashContext));
    const row = new NativeJsonDomObject(void 0, void 0, hashContext);
    row.set("c", NativeJsonDomValue.create(color2, nativeJsonDomTypes.string));
    row.set("r", rules3);
    row.set("id", NativeJsonDomValue.create(id11, nativeJsonDomTypes.string));
    result3.add(row);
  }
  return result3;
}

// dist/core/domains/report/native-view-plan-results.js
var descriptor = { kind: "object", name: "ReportViewPlanSupport.FieldDescriptor", members: [
  { name: "DisplayName", type: { kind: "string" } },
  { name: "FieldName", type: { kind: "string" } },
  { name: "FieldID", type: { kind: "string" } }
] };
var nil10 = () => new NativeJsonElement("null");
function validateCompleteNativeReportViewResults(plans5, views2, fields2, operations, applicationCategory = null) {
  for (const item3 of plans5 ?? []) {
    let found = null;
    for (const view3 of nativeListEnumerable(views2))
      if (nativeListObject(view3).Title === nativeListObject(item3).Title) {
        if (found !== null)
          throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
        found = nativeListObject(view3);
      }
    if (found === null)
      throw new NativeChildRuntimeError("ArgumentException", `Approved view '${nativeListObject(item3).Title ?? ""}' was not configured; standard/default views cannot bypass Layout.`);
    validateCompleteNativeReportViewResult(nativeListObject(item3), found, fields2, operations, applicationCategory);
  }
}
function validateCompleteNativeReportViewResult(plan, view3, fields2, operations, applicationCategory = null) {
  try {
    validateCompleteNativeReportViewResultCore(plan, view3, fields2, operations, applicationCategory);
  } catch (error2) {
    const families = ["KeyNotFoundException", "InvalidOperationException", "FormatException"];
    const known2 = (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) && (families.some((family) => family === error2.exceptionType) || error2.exceptionType === "ObjectDisposedException");
    if (known2 || families.some((family) => operations.ExceptionIs(error2, family))) {
      const failure = new NativeChildRuntimeError("ArgumentException", `View '${nativeListObject(plan).Title ?? ""}' has malformed configuration: ${error2.message}`);
      failure.cause = error2;
      throw failure;
    }
    throw error2;
  }
}
function validateCompleteNativeReportViewResultCore(plan, view3, fields2, operations, applicationCategory) {
  const mismatch = (setting3) => {
    throw new NativeChildRuntimeError("ArgumentException", `View '${plan.Title ?? ""}' does not match approved ${setting3}.`);
  };
  plan = nativeListObject(plan);
  view3 = nativeListObject(view3);
  if (plan.Title !== view3.Title || plan.Type !== view3.Type || plan.IsDefault !== view3.IsDefault || plan.LayoutId !== null && plan.LayoutId !== view3.LayoutId)
    mismatch("identity/Type/default status");
  const resolve3 = (reference) => {
    let matches7 = [...nativeListEnumerable(fields2)].filter((field3) => nativeListObject(field3).InternalName === reference);
    if (matches7.length === 0)
      matches7 = [...nativeListEnumerable(fields2)].filter((field3) => nativeListObject(field3).DisplayName === reference);
    if (matches7.length !== 1)
      throw new NativeChildRuntimeError("ArgumentException", `View '${plan.Title ?? ""}' field '${reference ?? ""}' is missing or ambiguous.`);
    return nativeListObject(matches7[0]);
  };
  if (plan.Fields !== null) {
    const actual = view3.LayoutView.tryGetProperty("layout");
    if (actual === void 0 || actual.valueKind !== "Array")
      mismatch("displayed columns");
    const shown = [...actual.enumerateArray()].map((column2, index4) => ({ column: column2, index: index4 })).filter(({ column: column2 }) => column2.valueKind === "String" || column2.tryGetProperty("Show")?.valueKind !== "False");
    const ordered2 = shown.map((item3) => {
      const order = item3.column.valueKind === "Object" ? item3.column.tryGetProperty("Order") : void 0;
      return { ...item3, order: order === void 0 ? item3.index + 1 : operations.GetInt32(order) };
    }).sort((a, b) => a.order - b.order);
    const actualFields = ordered2.map(({ column: column2 }) => column2.valueKind === "String" ? column2.getString() : column2.getProperty("FieldName").getString());
    let index3 = 0, equal8 = true;
    for (const reference of plan.Fields) {
      const name = resolve3(reference).FieldName;
      if (index3 >= actualFields.length || name !== actualFields[index3++]) {
        equal8 = false;
        break;
      }
    }
    if (!equal8 || index3 !== actualFields.length)
      mismatch("displayed column order");
  }
  if (plan.Sort !== null) {
    const property7 = [998, 105].includes(plan.Type) ? "Sort" : "sort", sort = view3.LayoutView.tryGetProperty(property7), actual = sort?.valueKind === "Array" ? [...sort.enumerateArray()] : [];
    if (actual.length !== plan.Sort.length)
      mismatch("sort count/priority");
    for (let index3 = 0; index3 < plan.Sort.length; index3++)
      if (actual[index3].getProperty("SortName").getString() !== resolve3(nativeListObject(plan.Sort[index3]).FieldKey).FieldName || actual[index3].getProperty("SortByDesc").getBoolean() !== nativeListObject(plan.Sort[index3]).Descending)
        mismatch(`sort[${index3}] field/direction`);
  }
  if (plan.IsItemPerm !== null && view3.IsItemPerm !== plan.IsItemPerm)
    mismatch("access mode");
  if (plan.Read !== null) {
    const actual = view3.Read === null ? [] : [...view3.Read.enumerateArray()];
    if (actual.length !== plan.Read.length)
      mismatch("reader count");
    for (const item3 of plan.Read) {
      const reader = nativeListObject(item3), matches7 = actual.filter((item4) => item4.getProperty("ID").getString() === reader.Id && operations.GetInt32(item4.getProperty("Type")) === reader.Type && item4.getProperty("Name").getString() === reader.Name);
      if (matches7.length !== 1)
        mismatch(`reader '${reader.Id ?? ""}'`);
      const attr = matches7[0].tryGetProperty("Attr"), category3 = attr?.tryGetProperty("Category"), hasCategory = category3 !== void 0;
      if (reader.CurrentApplicationGroup && (!hasCategory || applicationCategory === null || isBuilderWhitespace(applicationCategory) || attr.getProperty("Category").getString() !== applicationCategory) || !reader.CurrentApplicationGroup && hasCategory)
        mismatch(`reader '${reader.Id ?? ""}' scope`);
    }
  }
  for (const item3 of plan.Settings ?? []) {
    let actual = operations.SerializeContextToElement(view3, nativeDataListLayoutDefinitionJsonType);
    const setting3 = nativeListObject(item3);
    for (const segment of nativeListObject(setting3.Path).split("/")) {
      const index3 = actual.valueKind === "Array" ? operations.TryParseInt32(segment) : null;
      if (index3 !== null && index3 >= 0 && index3 < actual.getArrayLength())
        actual = operations.GetArrayItem(actual, index3);
      else {
        const child2 = actual.valueKind === "Object" ? actual.tryGetProperty(segment) : void 0;
        if (child2 === void 0)
          mismatch(setting3.Path);
        actual = child2;
      }
    }
    let expected2;
    if (setting3.FieldKey !== null) {
      const field3 = resolve3(setting3.FieldKey);
      expected2 = ["Ext1/TitleField", "Ext1/CoverField", "Ext1/CategoryField"].includes(setting3.Path) ? operations.SerializeDefaultToElement({ DisplayName: field3.DisplayName, FieldName: field3.FieldName, FieldID: field3.FieldId }, descriptor) : operations.SerializeDefaultToElement(field3.FieldName, { kind: "string" });
    } else
      expected2 = setting3.Value ?? nil10();
    if (!elementEquals(actual, expected2))
      mismatch(setting3.Path);
  }
  if (plan.Filter !== null) {
    const property7 = [0, 999].includes(plan.Type) ? "filter" : "Filter", conditions = view3.LayoutView.tryGetProperty(property7), actual = conditions?.valueKind === "Array" ? [...conditions.enumerateArray()] : [];
    if (actual.length !== plan.Filter.length)
      mismatch("filter condition count");
    const check = (condition, saved) => {
      const field3 = resolve3(nativeListObject(condition).FieldKey), op = completeNativeReportViewFilterOperator(condition.Operator);
      if (saved.getProperty("left").getString() !== field3.FieldName || saved.getProperty("op").getString() !== op || saved.getProperty("pre").getString() !== condition.Pre)
        mismatch("filter field/operator/join");
      if (condition.Expression !== null) {
        const mode = saved.tryGetProperty("showCus");
        if (mode?.valueKind !== "False")
          mismatch("dynamic filter operand");
        const expression = saved.tryGetProperty("right");
        if (expression?.valueKind !== "Array" || expression.getArrayLength() === 0)
          mismatch("dynamic filter operand");
      } else {
        if (["6", "7", "11", "12"].includes(op)) {
          const unused = saved.tryGetProperty("right");
          if (unused !== void 0 && unused.valueKind !== "Null")
            mismatch("operand-free filter");
          return;
        }
        const metadata5 = {
          FieldID: field3.FieldId,
          FieldName: field3.FieldName,
          InternalName: field3.InternalName,
          Type: field3.Type,
          DisplayName: field3.DisplayName,
          IsUnique: false,
          IsSystem: false,
          ReadOnly: false,
          Rules: field3.Rules,
          DefaultValue: null
        };
        let result3;
        try {
          result3 = applyNativeFilterRawSchema(new NativeJsonElement("[]"), { Operation: "create", Conditions: [{
            FieldName: field3.FieldName,
            Operator: condition.Operator,
            Value: condition.Value,
            Pre: condition.Pre,
            FormulaRef: null,
            Conditions: null
          }], Changes: [], Unresolved: [] }, { ...operations.FilterEnvironment, mode: "create", controlType: "collection", formulas: /* @__PURE__ */ new Map(), fields: [metadata5], fixedKeys: operations.AllocateFilterKeys() });
        } catch (error2) {
          if (error2 instanceof FilterSourceError) {
            const failure = new NativeChildRuntimeError(error2.exceptionType.replace(/^System\./, ""), error2.sourceMessage);
            failure.cause = error2;
            throw failure;
          }
          throw error2;
        }
        const expected2 = operations.GetArrayItem(new NativeJsonElement(result3.json), 0), operand2 = expected2.tryGetProperty("right"), actualOperand = saved.tryGetProperty("right");
        if (operand2 !== void 0 !== (actualOperand !== void 0) || operand2 !== void 0 && !elementEquals(operand2, actualOperand) || saved.tryGetProperty("showCus")?.valueKind === "False")
          mismatch("fixed filter operand");
      }
    };
    for (let index3 = 0; index3 < plan.Filter.length; index3++) {
      const term = nativeListObject(plan.Filter[index3]);
      if (term.Condition !== null)
        check(term.Condition, actual[index3]);
      else {
        const group4 = term.Group, saved = actual[index3];
        if (saved.getProperty("pre").getString() !== nativeListObject(group4).Pre)
          mismatch("filter group");
        const children3 = saved.tryGetProperty("conditions");
        if (children3 === void 0 || children3.getArrayLength() !== nativeListObject(nativeListObject(group4).Conditions).length)
          mismatch("filter group");
        const nested2 = saved.getProperty("conditions");
        for (let child2 = 0; child2 < nativeListObject(nativeListObject(group4).Conditions).length; child2++)
          check(nativeListObject(nativeListObject(group4).Conditions[child2]), operations.GetArrayItem(nested2, child2));
      }
    }
  }
}

// dist/core/domains/form-report/native-context-support.js
function createCompleteNativeFormReportState(values3 = {}) {
  return {
    Definition: null,
    IsEditingExisting: false,
    UpdateBaseline: null,
    UpdateBaselineHash: null,
    UpdateOperationsHash: null,
    CustomViewsPending: false,
    AppliedCustomViewIds: [],
    ApprovedViews: null,
    ApprovedViewApplicationCategory: null,
    ...values3
  };
}
var normalizeCompleteNativeFormReportRequirement = (value3) => value3 === null || isBuilderWhitespace(value3) ? null : trimBuilderWhitespace(value3);
function readCompleteNativeFormReportRequirementString(taskInput, ...propertyNames) {
  if (taskInput === null || isBuilderWhitespace(taskInput))
    return null;
  try {
    const document = new NativeJsonDocument(taskInput);
    try {
      if (document.rootElement.valueKind !== "Object")
        return null;
      for (const property7 of propertyNames) {
        const value3 = document.rootElement.tryGetProperty(property7);
        if (value3?.valueKind === "String")
          return normalizeCompleteNativeFormReportRequirement(value3.getString());
      }
    } finally {
      document.dispose();
    }
  } catch (error2) {
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
  }
  return null;
}
function createCompleteNativeFormReportRootRequirements(taskInput, emptyScope) {
  return {
    WorkflowKey: readCompleteNativeFormReportRequirementString(taskInput, "workflowKey", "key", "targetKey"),
    ReportId: readCompleteNativeFormReportRequirementString(taskInput, "reportId", "formReportId"),
    Operation: readCompleteNativeFormReportRequirementString(taskInput, "operation", "action"),
    ContextScope: emptyScope
  };
}
var string22 = { kind: "string" };
var boolean7 = { kind: "boolean" };
var nativeFormReportRequirementsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.FormReportAgentRequirements", constructorParameters: true, members: [
  { name: "WorkflowKey", type: string22 },
  { name: "ReportId", type: string22 },
  { name: "Operation", type: string22 },
  { name: "ContextScope", type: nativeContextScopeChainJsonType, constructorParameter: false, defaultValue: { Frames: [] } }
] };
var nativeFormReportStateJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.FormReportAgentState", members: [
  { name: "Definition", type: nativeFormReportDefinitionJsonType },
  { name: "IsEditingExisting", type: boolean7 },
  { name: "UpdateBaseline", type: nativeFormReportDefinitionJsonType },
  { name: "UpdateBaselineHash", type: string22 },
  { name: "UpdateOperationsHash", type: string22 },
  { name: "CustomViewsPending", type: boolean7 },
  { name: "AppliedCustomViewIds", type: { kind: "array", element: string22 }, defaultValue: [] },
  { name: "ApprovedViews", type: nativeReportViewPlansJsonType },
  { name: "ApprovedViewApplicationCategory", type: string22 }
] };
var readCompleteNativeFormReportRequirements = (json6) => deserializeNativeJson(json6, nativeFormReportRequirementsJsonType, "context");
var writeCompleteNativeFormReportRequirements = (value3) => serializeNativeJson(value3, nativeFormReportRequirementsJsonType, "context");
function readCompleteNativeFormReportState(json6) {
  const state2 = deserializeNativeJson(json6, nativeFormReportStateJsonType, "context");
  if (state2 !== null) {
    for (const definition2 of [state2.Definition, state2.UpdateBaseline])
      if (definition2 !== null) {
        normalizeNativeDataListInfoDefinition(definition2.ListInfo);
        if (definition2.Fields !== null)
          for (const field3 of definition2.Fields)
            normalizeNativeDataListFieldDefinition(field3);
        if (definition2.Views !== null)
          for (const view3 of definition2.Views)
            normalizeNativeDataListLayoutDefinition(view3);
      }
  }
  return state2;
}
var writeCompleteNativeFormReportState = (value3) => serializeNativeJson(value3, nativeFormReportStateJsonType, "context");
function getCompleteNativeFormReportStateDefinition(state2, serializeContextToElement) {
  return state2.Definition === null ? null : serializeContextToElement(state2.Definition, nativeFormReportDefinitionJsonType);
}
function withCompleteNativeFormReportStateDefinition(state2, definition2) {
  const value3 = readCompleteNativeFormReportDefinition(definition2.getRawText());
  if (value3 === null)
    throw new NativeChildRuntimeError("InvalidOperationException", "Form Report definition must be a valid composite definition.");
  return {
    ...state2,
    Definition: value3,
    IsEditingExisting: true,
    CustomViewsPending: false,
    AppliedCustomViewIds: [],
    UpdateBaseline: null,
    UpdateBaselineHash: null,
    UpdateOperationsHash: null
  };
}

// dist/core/domains/list/native-field-references.js
function argument11(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function resolveNativeDataListLayoutFieldName(fieldName4, fields2, allowInternalName = true) {
  const field3 = singleNativeDataListField(fields2, (candidate2) => candidate2.FieldName === fieldName4);
  if (field3 !== null)
    return field3;
  const internal = allowInternalName ? singleNativeDataListField(fields2, (candidate2) => candidate2.InternalName === fieldName4) : null;
  return internal ?? argument11(`Field reference '${fieldName4 ?? ""}' does not match a FieldName or InternalName in the current Data List.`);
}
function resolveNativeDataListLayoutField(value3, fields2, layoutColumn = false) {
  if (value3 instanceof NativeJsonDomValue) {
    const scalar6 = value3.tryGetValue("System.String");
    if (scalar6.success)
      return resolveNativeDataListLayoutFieldName(scalar6.value, fields2);
  }
  if (!(value3 instanceof NativeJsonDomObject))
    argument11("A layout field reference must be a FieldName string or field descriptor object.");
  const fieldName4 = value3.get("FieldName")?.getValue("System.String"), fieldId = value3.get("FieldID")?.getValue("System.String"), displayName = value3.get("DisplayName")?.getValue("System.String");
  const field3 = !isBuilderWhitespace(fieldName4 ?? "") ? singleNativeDataListField(fields2, (item3) => item3.FieldName === fieldName4) : !isBuilderWhitespace(fieldId ?? "") ? singleNativeDataListField(fields2, (item3) => item3.FieldId === fieldId) : !isBuilderWhitespace(displayName ?? "") ? singleNativeDataListField(fields2, (item3) => item3.DisplayName === displayName) : null;
  if (field3 === null)
    argument11("Field descriptor must identify an existing field by FieldName, FieldID, or DisplayName.");
  if (layoutColumn && field3.IsSystem && !isBuilderWhitespace(fieldName4 ?? "") && !isBuilderWhitespace(fieldId ?? "") && field3.FieldName === fieldName4 && field3.FieldId === fieldId)
    return field3;
  if (!isBuilderWhitespace(fieldName4 ?? "") && field3.FieldName !== fieldName4 || !isBuilderWhitespace(fieldId ?? "") && field3.FieldId !== fieldId || !isBuilderWhitespace(displayName ?? "") && field3.DisplayName !== displayName)
    argument11("Field descriptor properties must refer to the same existing field.");
  return field3;
}

// dist/core/domains/list/native-layout-configure.js
function argument12(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalidData6(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var string23 = (node3) => node3?.getValue("System.String") ?? null;
var tryString2 = (node3) => {
  const value3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue("System.String") : null;
  return value3?.success ? value3.value : null;
};
var NativeDataListLayoutConfiguration = class {
  Numbers;
  NewGuidString;
  HashContext;
  constructor(Numbers, NewGuidString, HashContext) {
    this.Numbers = Numbers;
    this.NewGuidString = NewGuidString;
    this.HashContext = HashContext;
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.HashContext);
  }
  Array(items = []) {
    return new NativeJsonDomArray(items, void 0, this.HashContext);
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
  Parse(value3) {
    return NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, this.HashContext);
  }
  Element(value3, options = "default") {
    return new NativeJsonElement(value3?.toJsonString(options) ?? "null", { maxDepth: options === "context" ? 224 : 64 });
  }
  NameFor(type3) {
    return nativeDataListLayoutContract.GetSampleName(type3);
  }
  ToUrlSlug(value3) {
    let result3 = "", lastWasHyphen = true;
    for (let index3 = 0, text58 = trimBuilderWhitespace(value3); index3 < text58.length; index3++) {
      const character = text58[index3];
      if (/^[a-zA-Z0-9]$/.test(character)) {
        result3 += character.toLowerCase();
        lastWasHyphen = false;
      } else if (!lastWasHyphen && result3.length > 0) {
        result3 += "-";
        lastWasHyphen = true;
      }
    }
    if (lastWasHyphen && result3.length > 0)
      result3 = result3.slice(0, -1);
    return result3;
  }
  CreateUniqueUrl(source3, title, type3, layouts, currentLayoutId) {
    let slug2 = this.ToUrlSlug(source3);
    if (slug2.length === 0)
      slug2 = this.ToUrlSlug(title ?? "");
    if (slug2.length === 0)
      slug2 = `view-${this.NameFor(type3)}`;
    const used = /* @__PURE__ */ new Set();
    for (const value3 of nativeListEnumerable(layouts)) {
      const layout2 = nativeListObject(value3);
      if (layout2.LayoutId !== currentLayoutId && layout2.Url !== null)
        used.add(ordinalIgnoreCaseKey(trimBuilderWhitespace(layout2.Url)));
    }
    if (!used.has(ordinalIgnoreCaseKey(slug2)))
      return slug2;
    for (let suffix = 2; ; suffix++) {
      const candidate2 = `${slug2}-${suffix}`;
      if (!used.has(ordinalIgnoreCaseKey(candidate2)))
        return candidate2;
    }
  }
  ValidateExt1Property(type3, property7) {
    if (!nativeDataListLayoutContract.GetExt1Properties(type3).has(property7))
      argument12(`Ext1.${property7} is not valid for layout Type '${type3}'.`);
  }
  SanitizeTypeSpecificProperties(type3, view3, ext1) {
    for (const key2 of [...ext1].map(([key3]) => key3).filter((key3) => !nativeDataListLayoutContract.GetExt1Properties(type3).has(key3)))
      ext1.remove(key2);
    this.RemoveDisplayStyle(view3);
  }
  RemoveDisplayStyle(node3) {
    if (node3 instanceof NativeJsonDomObject) {
      node3.remove("displayStyle");
      for (const child2 of [...node3].map(([, value3]) => value3))
        this.RemoveDisplayStyle(child2);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const child2 of node3)
        this.RemoveDisplayStyle(child2);
  }
  ReadCurrentApplicationGroupMarker(principal3) {
    const marker2 = principal3.tryGetProperty("currentApplicationGroup");
    if (marker2 === void 0 || marker2.valueKind === "False")
      return false;
    if (marker2.valueKind === "True")
      return true;
    return argument12("read.currentApplicationGroup must be a boolean when supplied.");
  }
  HasCurrentApplicationGroup(read7) {
    if (read7?.valueKind !== "Array")
      return false;
    for (const entry of read7.enumerateArray())
      if (entry.valueKind === "Object" && entry.tryGetProperty("currentApplicationGroup")?.valueKind === "True")
        return true;
    return false;
  }
  NormalizePrincipalType(type3) {
    const numeric = type3.valueKind === "Number" ? tryNativeDataListLayoutInt32(type3) : null;
    if (numeric !== null && numeric >= 1 && numeric <= 3)
      return numeric;
    if (type3.valueKind === "String") {
      const text58 = trimBuilderWhitespace(type3.getString() ?? "").toLowerCase();
      if (text58 === "user")
        return 1;
      if (text58 === "organization" || text58 === "organisation")
        return 2;
      if (text58 === "group" || text58 === "usergroup" || text58 === "user-group")
        return 3;
    }
    return argument12("read.Type must be 1 (user), 2 (organization), or 3 (user group).");
  }
  ValidateRead(isItemPerm, read7, currentApplicationCategory, isExplicitRead) {
    const resolved = read7?.clone() ?? new NativeJsonElement("[]");
    if (resolved.valueKind !== "Array")
      argument12("read must be an array of view-permission principals.");
    if (!isItemPerm) {
      if (resolved.getArrayLength() !== 0)
        argument12("read must be empty when isItemPerm is false.");
      return new NativeJsonElement("[]");
    }
    if (resolved.getArrayLength() === 0)
      return new NativeJsonElement("[]");
    const normalized = this.Array();
    for (const person of resolved.enumerateArray()) {
      if (person.valueKind !== "Object")
        argument12("read entries must be objects.");
      const upper = person.tryGetProperty("ID");
      if (upper !== void 0 && person.tryGetProperty("Id") !== void 0)
        argument12("read entries cannot contain both ID and Id.");
      const id11 = upper ?? person.tryGetProperty("Id");
      if (id11?.valueKind !== "String" || isBuilderWhitespace(id11.getString()))
        argument12("read entries must contain a non-empty ID.");
      const type3 = person.tryGetProperty("Type");
      if (type3 === void 0)
        argument12("read entries must contain Type 1 (user), 2 (organization), or 3 (user group).");
      const principalType = this.NormalizePrincipalType(type3), currentApplicationGroup = this.ReadCurrentApplicationGroupMarker(person), principal3 = this.Object();
      principal3.set("ID", this.String(id11.getString()));
      principal3.set("Type", this.Integer(principalType));
      const name = person.tryGetProperty("Name");
      if (name !== void 0)
        principal3.set("Name", this.Parse(name));
      if (currentApplicationGroup) {
        if (principalType !== 3)
          argument12("read.currentApplicationGroup is valid only for a Type 3 user group.");
        if (person.tryGetProperty("Attr") !== void 0)
          argument12("Do not provide read.Attr when currentApplicationGroup is true; Attr.Category is derived from trusted context.");
        if (isBuilderWhitespace(currentApplicationCategory ?? ""))
          argument12("A current-application user group requires trusted AppCategory in Run Context.");
        const attr = this.Object();
        attr.set("Category", this.String(currentApplicationCategory));
        principal3.set("Attr", attr);
      } else {
        const attr = person.tryGetProperty("Attr");
        if (attr !== void 0) {
          if (isExplicitRead)
            argument12("Do not provide read.Attr directly; use currentApplicationGroup:true for a current-application Type 3 user group.");
          if (principalType !== 3)
            argument12("read.Attr is valid only for a Type 3 user group.");
          const category3 = attr.valueKind === "Object" ? attr.tryGetProperty("Category") : void 0;
          if (category3?.valueKind !== "String" || isBuilderWhitespace(category3.getString()))
            argument12("read.Attr.Category must be a non-empty string for a current-application user group.");
          const value3 = this.Object();
          value3.set("Category", this.String(category3.getString()));
          principal3.set("Attr", value3);
        }
      }
      normalized.add(principal3);
    }
    return this.Element(normalized);
  }
  Validate(type3, view3, ext1, validateSettings2) {
    for (const name of nativeDataListLayoutContract.GetRequiredViewProperties(type3))
      if (!view3.containsKey(name) || view3.get(name) === null)
        argument12(`LayoutView.${name} is required for Type ${type3}.`);
    for (const name of nativeDataListLayoutContract.GetRequiredExt1Properties(type3))
      if (!ext1.containsKey(name) || ext1.get(name) === null)
        argument12(`Ext1.${name} is required for Type ${type3}.`);
    if (!validateSettings2)
      return;
    const error2 = nativeDataListLayoutContract.GetSettingValidationError(type3, this.Element(view3));
    if (error2 !== null)
      argument12(error2);
    const layout2 = view3.get("layout");
    if (type3 === 0 && layout2 instanceof NativeJsonDomArray && layout2.count === 0)
      argument12("LayoutView.layout must contain at least one field for Type 0.");
  }
  RequireType(field3, type3, path) {
    if (field3.Type !== type3)
      argument12(`${path} must reference a ${type3} field.`);
  }
  RequireDisplayable(field3, path) {
    if (["richtext", "file-upload", "icon-upload", "signer"].includes(field3.Type ?? ""))
      argument12(`${path} cannot reference a ${field3.Type ?? ""} field.`);
  }
  ValidateFieldContracts(type3, view3, fields2) {
    if (type3 === 100 || type3 === 102)
      this.ValidateColorConfiguration(type3, view3, fields2);
    if (type3 === 100) {
      const columns = nativeListObject(view3.get("Columns")).asObject();
      this.RequireType(resolveNativeDataListLayoutFieldName(string23(nativeListObject(columns.get("StartTime"))), fields2), "datepicker", "Calendar Columns.StartTime");
      this.RequireType(resolveNativeDataListLayoutFieldName(string23(nativeListObject(columns.get("EndTime"))), fields2), "datepicker", "Calendar Columns.EndTime");
      this.RequireDisplayable(resolveNativeDataListLayoutFieldName(string23(nativeListObject(columns.get("Title"))), fields2), "Calendar Columns.Title");
      const description = tryString2(columns.get("Description"));
      if (description !== null)
        this.RequireDisplayable(resolveNativeDataListLayoutFieldName(description, fields2), "Calendar Columns.Description");
    }
    if (type3 === 102) {
      const columns = view3.get("Columns");
      if (!(columns instanceof NativeJsonDomObject))
        argument12("LayoutView.Columns must be an object for Timeline Type 102.");
      for (const property7 of ["DateTime", "Title"])
        if (isBuilderWhitespace(tryString2(columns.get(property7)) ?? ""))
          argument12(`LayoutView.Columns.${property7} is required for Timeline Type 102.`);
      this.RequireType(resolveNativeDataListLayoutFieldName(string23(nativeListObject(columns.get("DateTime"))), fields2), "datepicker", "Timeline Columns.DateTime");
      for (const property7 of ["Title", "SubTitle", "Description"]) {
        const name = tryString2(columns.get(property7));
        if (name !== null)
          this.RequireDisplayable(resolveNativeDataListLayoutFieldName(name, fields2), `Timeline Columns.${property7}`);
      }
    }
    if (type3 === 998) {
      this.RequireType(resolveNativeDataListLayoutFieldName(string23(nativeListObject(view3.get("TitleField"))), fields2), "input", "News TitleField");
      const image = tryString2(view3.get("ImageField"));
      if (image !== null)
        this.RequireType(resolveNativeDataListLayoutFieldName(image, fields2), "icon-upload", "News ImageField");
      const summary = tryString2(view3.get("SummaryField"));
      if (summary !== null)
        this.RequireType(resolveNativeDataListLayoutFieldName(summary, fields2), "input", "News SummaryField");
    }
    if (type3 === 105) {
      this.RequireType(resolveNativeDataListLayoutFieldName(string23(nativeListObject(view3.get("TaskNameField"))), fields2), "input", "Gantt TaskNameField");
      for (const property7 of ["StartDateField", "EndDateField"]) {
        const field3 = resolveNativeDataListLayoutFieldName(string23(nativeListObject(view3.get(property7))), fields2);
        this.RequireType(field3, "datepicker", `Gantt ${property7}`);
        if (field3.IsSystem)
          argument12(`Gantt ${property7} cannot reference a system field.`);
      }
      const group4 = tryString2(view3.get("GroupByField"));
      if (group4 !== null) {
        const field3 = resolveNativeDataListLayoutFieldName(group4, fields2);
        if (field3.Type !== "radio" && field3.Type !== "select")
          argument12("Gantt GroupByField must reference a radio or select field.");
      }
    }
  }
  RequiredColorMappingText(mapping2, property7) {
    const text58 = tryString2(mapping2.get(property7));
    return text58 !== null && !isBuilderWhitespace(text58) ? text58 : argument12(`LayoutView.ColorClassSetting.${property7} must be a non-empty string.`);
  }
  ValidateColorMappingColor(type3, mapping2) {
    if (type3 === 102) {
      this.RequiredColorMappingText(mapping2, "Color");
      return;
    }
    const color2 = mapping2.get("Color");
    if (!(color2 instanceof NativeJsonDomObject) || isBuilderWhitespace(string23(color2.get("background")) ?? "") || isBuilderWhitespace(string23(color2.get("color")) ?? ""))
      argument12("LayoutView.ColorClassSetting.Color must contain non-empty background and color strings for Calendar Type 100.");
  }
  ValidateColorConfiguration(type3, view3, fields2) {
    const colorClass = tryString2(view3.get("ColorClass"));
    if (colorClass !== null && !isBuilderWhitespace(colorClass))
      this.RequireDisplayable(resolveNativeDataListLayoutFieldName(colorClass, fields2), "ColorClass");
    const mappings = view3.get("ColorClassSetting");
    if (!(mappings instanceof NativeJsonDomArray))
      return;
    if (isBuilderWhitespace(tryString2(view3.get("ColorClass")) ?? ""))
      argument12("LayoutView.ColorClass is required when ColorClassSetting is provided.");
    for (const item3 of mappings) {
      if (!(item3 instanceof NativeJsonDomObject))
        argument12("LayoutView.ColorClassSetting entries must be objects.");
      const id11 = this.RequiredColorMappingText(item3, "ID");
      if (this.RequiredColorMappingText(item3, "Name") !== id11 || this.RequiredColorMappingText(item3, "Code") !== id11)
        argument12("LayoutView.ColorClassSetting ID, Name, and Code must be identical.");
      this.ValidateColorMappingColor(type3, item3);
    }
  }
  ValidateCalendarExternalSettings(view3) {
    const sources2 = view3.get("ExternalSetting");
    if (sources2 === null)
      return;
    if (!(sources2 instanceof NativeJsonDomArray))
      argument12("LayoutView.ExternalSetting must be an array for Calendar Type 100.");
    for (const source3 of sources2) {
      if (!(source3 instanceof NativeJsonDomObject))
        argument12("LayoutView.ExternalSetting entries must be objects.");
      const mode = source3.get("View")?.getValue("System.Int32") ?? 1, hasFormula = source3.containsKey("ViewFormulas") && source3.get("ViewFormulas") !== null;
      if (mode === 2 && !hasFormula)
        argument12("Calendar ExternalSetting.View=2 requires ViewFormulas.");
      if (mode !== 2 && hasFormula)
        argument12("Calendar ExternalSetting.ViewFormulas is allowed only when View=2.");
    }
  }
  RejectInlineExternalFilters(type3, settings3) {
    if (type3 !== 100)
      return;
    let externalSettings;
    for (const property7 of settings3.enumerateObject())
      if (ordinalIgnoreCaseKey(property7.name) === "EXTERNALSETTING") {
        externalSettings = property7.value;
        break;
      }
    if (externalSettings?.valueKind !== "Array")
      return;
    for (const setting3 of externalSettings.enumerateArray())
      if (setting3.valueKind === "Object") {
        for (const property7 of setting3.enumerateObject())
          if (ordinalIgnoreCaseKey(property7.name) === "FILTER")
            argument12("Configure LayoutView.ExternalSetting[].Filter with data_filter_configure after the layout has been created or updated; do not supply it in settings.");
      }
  }
  NormalizeCalendarColor(color2) {
    if (color2 === null || color2.get("background") === null)
      return;
    if (color2.get("color") === null)
      color2.set("color", this.String("#ffffff"));
  }
  CalendarColor() {
    const color2 = this.Object();
    color2.set("background", this.String("#1536F6"));
    color2.set("color", this.String("#ffffff"));
    return color2;
  }
  NormalizeCalendarColors(type3, view3) {
    if (type3 !== 100)
      return;
    const color2 = view3.get("DefaultColor");
    this.NormalizeCalendarColor(color2 instanceof NativeJsonDomObject ? color2 : null);
    const sources2 = view3.get("ExternalSetting");
    if (sources2 instanceof NativeJsonDomArray) {
      for (const source3 of sources2)
        if (source3 instanceof NativeJsonDomObject) {
          if (source3.get("View") === null)
            source3.set("View", this.Integer(1));
          if (source3.get("DefaultColor") === null)
            source3.set("DefaultColor", this.CalendarColor());
          const color3 = source3.get("DefaultColor");
          this.NormalizeCalendarColor(color3 instanceof NativeJsonDomObject ? color3 : null);
        }
    }
    const mappings = view3.get("ColorClassSetting");
    if (!(mappings instanceof NativeJsonDomArray))
      return;
    for (const item3 of mappings)
      if (item3 instanceof NativeJsonDomObject) {
        const color3 = item3.get("Color");
        this.NormalizeCalendarColor(color3 instanceof NativeJsonDomObject ? color3 : null);
      }
  }
  ClearSampleFieldReferences(type3, view3, ext1) {
    const properties3 = type3 === 0 || type3 === 999 || type3 === 104 ? ["layout", "sort", "query", "filter"] : type3 === 100 ? ["Columns", "ColorClass", "ColorClassSetting", "ExternalSetting", "query", "Filter"] : type3 === 102 ? ["Columns", "ColorClass", "ColorClassSetting", "query", "Filter"] : type3 === 998 ? ["TitleField", "ImageField", "SummaryField", "OtherField", "Sort", "query", "Filter"] : type3 === 105 ? ["TaskNameField", "StartDateField", "EndDateField", "GroupByField", "Sort", "query", "Filter"] : [];
    for (const property7 of properties3)
      view3.remove(property7);
    for (const property7 of ["Url", "TitleField", "CoverField", "CategoryField"])
      ext1.remove(property7);
  }
  ApplyCreationDefaults(type3, view3, ext1) {
    const set2 = (name, value3) => {
      if (view3.get(name) === null)
        view3.set(name, value3());
    };
    if (type3 === 100) {
      set2("Scope", () => this.Integer(8));
      this.EnsureColumnDefault(view3, "Title");
      set2("DefaultColor", () => this.CalendarColor());
      set2("Hidden", () => this.Boolean(false));
      set2("ExternalSetting", () => this.Array());
    } else if (type3 === 102) {
      set2("Scope", () => this.Integer(1));
      this.EnsureColumnDefault(view3, "Title");
      set2("DefaultColor", () => this.String("#2197f5"));
    } else if (type3 === 104) {
      if (ext1.get("IncludeUncategorized") === null)
        ext1.set("IncludeUncategorized", this.Boolean(true));
    } else if (type3 === 105) {
      set2("Scope", () => this.String("month"));
      for (const name of ["Sort", "Filter", "query"])
        set2(name, () => this.Array());
    } else if (type3 === 998) {
      set2("Columns", () => this.Integer(2));
      set2("Records", () => this.Integer(10));
      set2("ImageSetting", () => {
        const image = this.Object();
        image.set("Position", this.String("top"));
        image.set("Ratio", NativeJsonDomValue.create(0.5, nativeJsonDomTypes.double));
        image.set("width", this.Integer(50));
        return image;
      });
      set2("SummaryLength", () => this.Integer(50));
      set2("OtherFieldSplit", () => this.String("~~"));
      for (const name of ["Sort", "Filter", "query"])
        set2(name, () => this.Array());
    }
  }
  EnsureColumnDefault(view3, name) {
    const existing = view3.get("Columns"), columns = existing instanceof NativeJsonDomObject ? existing : this.Object();
    if (columns.get(name) === null)
      columns.set(name, this.String(name));
    view3.set("Columns", columns);
  }
  NormalizeFieldReferences(type3, view3, ext1, fields2, existingView, normalizeLayout, normalizeQuery, create, settings3) {
    for (const property7 of ["sort", "Sort"]) {
      const sort = view3.get(property7);
      if ((create || settings3.tryGetProperty(property7) !== void 0) && sort instanceof NativeJsonDomArray) {
        for (const rule2 of sort)
          if (rule2 instanceof NativeJsonDomObject)
            this.NormalizeFieldName(rule2, "SortName", fields2);
      }
    }
    const previousLayout = existingView?.tryGetProperty("layout");
    const previousColumns = previousLayout?.valueKind === "Array" ? [...previousLayout.enumerateArray()] : [];
    const layout2 = view3.get("layout");
    if (normalizeLayout && layout2 instanceof NativeJsonDomArray)
      view3.set("layout", this.Array([...layout2].map((item3, index3) => {
        const retained = this.RetainUnresolvedColumn(item3, fields2, previousColumns, index3);
        if (retained !== null)
          return retained;
        const field3 = resolveNativeDataListLayoutField(item3, fields2, true), previousIndex = previousColumns.findIndex((column2) => column2.valueKind === "Object" && column2.tryGetProperty("FieldName") !== void 0 && column2.getProperty("FieldName").getString() === field3.FieldName);
        const previous = previousIndex >= 0 ? this.Parse(previousColumns[previousIndex]) : null;
        if (!(previous instanceof NativeJsonDomObject))
          return this.CreateLayoutField(field3, item3 instanceof NativeJsonDomObject ? item3 : null, index3 + 1);
        if (previousIndex !== index3)
          previous.set("Order", this.Integer(index3 + 1));
        if (item3 instanceof NativeJsonDomObject) {
          for (const [name, value3] of item3)
            if (name !== "Type" && !(name === "DisplayName" && field3.IsSystem))
              previous.set(name, value3?.deepClone() ?? null);
        }
        previous.set("Type", this.String(field3.Type));
        return previous;
      })));
    const query = view3.get("query");
    if (normalizeQuery && query instanceof NativeJsonDomArray)
      view3.set("query", this.Array([...query].map((item3) => this.CreateQueryField(resolveNativeDataListLayoutField(item3, fields2)))));
    this.ValidateSortAndFilters(view3, fields2, create, settings3);
    const properties3 = type3 === 998 ? ["TitleField", "ImageField", "SummaryField"] : type3 === 105 ? ["TaskNameField", "StartDateField", "EndDateField", "GroupByField"] : type3 === 100 || type3 === 102 ? ["ColorClass"] : [];
    for (const property7 of properties3)
      if (create || settings3.tryGetProperty(property7) !== void 0)
        this.NormalizeFieldName(view3, property7, fields2);
    const columns = view3.get("Columns");
    if ((type3 === 100 || type3 === 102) && (create || settings3.tryGetProperty("Columns") !== void 0) && columns instanceof NativeJsonDomObject)
      this.NormalizeFieldNameProperties(columns, type3 === 100 ? ["StartTime", "EndTime", "Title", "Description"] : ["DateTime", "SubTitle", "Title", "Description"], fields2);
    if (create && type3 === 999 && ext1.get("TitleField") === null) {
      if (!fields2?.some((field3) => field3?.FieldName === "Title"))
        argument12("Gallery Ext1.TitleField is required when the current list has no Title field.");
      ext1.set("TitleField", this.String("Title"));
    }
    for (const descriptor2 of ["TitleField", "CoverField", "CategoryField"]) {
      if (create || settings3.tryGetProperty("Ext1")?.tryGetProperty(descriptor2) !== void 0)
        this.NormalizeFieldDescriptor(ext1, descriptor2, fields2);
    }
  }
  ValidateSortAndFilters(view3, fields2, create, settings3) {
    for (const name of ["sort", "Sort"]) {
      const sort = view3.get(name);
      if (!create && settings3.tryGetProperty(name) === void 0 || !(sort instanceof NativeJsonDomArray))
        continue;
      if (sort.count > 2)
        argument12(`LayoutView.${name} supports at most two entries: primary sort first and secondary sort second.`);
      for (const [index3, item3] of [...sort].entries()) {
        const fieldName4 = item3 instanceof NativeJsonDomObject ? tryString2(item3.get("SortName")) : null;
        if (fieldName4 === null || isBuilderWhitespace(fieldName4))
          argument12(`LayoutView.${name} entries require SortName.`);
        resolveNativeDataListLayoutFieldName(fieldName4, fields2);
        const descending = item3.get("SortByDesc");
        if (!(descending instanceof NativeJsonDomValue) || !descending.tryGetValue("System.Boolean").success)
          argument12(`LayoutView.${name}[${index3}].SortByDesc must be a boolean (true or false), not a string.`);
      }
    }
    for (const name of ["filter", "Filter"]) {
      const filter2 = view3.get(name);
      if (!create && settings3.tryGetProperty(name) === void 0 || !(filter2 instanceof NativeJsonDomArray))
        continue;
      for (const item3 of filter2) {
        const fieldName4 = item3 instanceof NativeJsonDomObject ? tryString2(item3.get("left")) : null;
        if (fieldName4 === null)
          argument12(`LayoutView.${name} entries require left.`);
        resolveNativeDataListLayoutFieldName(fieldName4, fields2);
        const condition = item3;
        if (condition.get("op") === null)
          argument12(`LayoutView.${name} entries require op.`);
        condition.set("op", this.String(this.NormalizeFilterOperator(condition.get("op"))));
        if (condition.get("pre") === null)
          condition.set("pre", this.String("and"));
        if (condition.get("key") === null)
          condition.set("key", this.String(this.NewGuidString()));
      }
    }
  }
  NormalizeFilterOperator(value3) {
    const text58 = string23(value3);
    if (text58 === null)
      argument12("LayoutView filter op must be a string.");
    const source3 = trimBuilderWhitespace(text58);
    const aliases4 = { eq: "0", equal: "0", lte: "1", lessorequal: "1", gte: "2", greaterorequal: "2", gt: "3", greaterthan: "3", lt: "4", lessthan: "4", ne: "5", notequal: "5", null: "6", notnull: "7", startswith: "8", in: "9", contains: "10" };
    const key2 = source3.toLowerCase(), normalized = Object.hasOwn(aliases4, key2) ? aliases4[key2] : source3;
    if (!["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(normalized))
      argument12(`LayoutView filter op '${source3}' is not defined by the schema.`);
    return normalized;
  }
  FindFormulaTargets(view3, ext1) {
    return [...this.FindNodeFormulaTargets(view3, "LayoutView", ""), ...this.FindNodeFormulaTargets(ext1, "Ext1", "")];
  }
  *FindNodeFormulaTargets(node3, root2, pointer2) {
    const requirement = node3 instanceof NativeJsonDomValue && pointer2.endsWith("/ViewFormulas") ? tryString2(node3) : null;
    const direct2 = node3 instanceof NativeJsonDomObject && pointer2.endsWith("/ViewFormulas") ? node3.get("formulaDirectSource") : null;
    if (requirement !== null && !isBuilderWhitespace(requirement))
      yield { Root: root2, Pointer: pointer2, Requirement: trimBuilderWhitespace(requirement), DirectSource: null };
    else if (direct2 instanceof NativeJsonDomObject)
      yield { Root: root2, Pointer: pointer2, Requirement: null, DirectSource: this.Element(direct2, "context") };
    else if (node3 instanceof NativeJsonDomObject)
      for (const [name, value3] of node3)
        yield* this.FindNodeFormulaTargets(value3, root2, `${pointer2}/${name}`);
    else if (node3 instanceof NativeJsonDomArray)
      for (let index3 = 0; index3 < node3.count; index3++)
        yield* this.FindNodeFormulaTargets(node3.getAt(index3), root2, `${pointer2}/${index3}`);
  }
  NormalizeFieldName(parent, property7, fields2) {
    if (parent.get(property7) !== null)
      parent.set(property7, this.String(resolveNativeDataListLayoutField(parent.get(property7), fields2).FieldName));
  }
  NormalizeFieldNameProperties(parent, properties3, fields2) {
    for (const property7 of properties3)
      this.NormalizeFieldName(parent, property7, fields2);
  }
  NormalizeFieldDescriptor(parent, property7, fields2) {
    if (parent.get(property7) === null)
      return;
    const field3 = resolveNativeDataListLayoutField(parent.get(property7), fields2), descriptor2 = this.Object();
    descriptor2.set("DisplayName", this.String(field3.DisplayName));
    descriptor2.set("FieldName", this.String(field3.FieldName));
    descriptor2.set("FieldID", this.String(field3.FieldId));
    parent.set(property7, descriptor2);
  }
  CreateLayoutField(field3, supplied, order) {
    const descriptor2 = createNativeDataListViewDescriptor(field3, false, this.HashContext);
    descriptor2.set("Show", supplied?.get("Show")?.deepClone() ?? this.Boolean(true));
    descriptor2.set("Order", supplied?.get("Order")?.deepClone() ?? this.Integer(order));
    descriptor2.set("Mobile", supplied?.get("Mobile")?.deepClone() ?? this.Integer(0));
    descriptor2.set("News", supplied?.get("News")?.deepClone() ?? null);
    descriptor2.set("Rules", this.Parse(field3.Rules) ?? this.Object());
    return this.WithoutNulls(descriptor2);
  }
  CreateQueryField(field3) {
    return createNativeDataListViewDescriptor(field3, true, this.HashContext);
  }
  RetainUnresolvedColumn(value3, fields2, previousColumns, index3) {
    for (const [previousIndex, column2] of previousColumns.entries()) {
      if (column2.valueKind !== "Object")
        continue;
      const name = column2.tryGetProperty("FieldName");
      if (name === void 0)
        continue;
      const scalar6 = tryString2(value3), id11 = column2.tryGetProperty("FieldID");
      const matches7 = value3 instanceof NativeJsonDomValue && scalar6 !== null && scalar6 === name.getString() || value3 instanceof NativeJsonDomObject && (string23(value3.get("FieldName")) === name.getString() || id11 !== void 0 && string23(value3.get("FieldID")) === id11.getString());
      if (!matches7 || [...nativeListEnumerable(fields2)].some((field3) => nativeListObject(field3).FieldName === name.getString()))
        continue;
      const previous = nativeListObject(this.Parse(column2)).asObject();
      if (value3 instanceof NativeJsonDomObject && [...value3].some(([key2, node3]) => !NativeJsonDomNode.deepEquals(previous.get(key2), node3)))
        return null;
      if (previousIndex !== index3)
        previous.set("Order", this.Integer(index3 + 1));
      return previous;
    }
    return null;
  }
  ReplaceFormula(root2, pointer2, formula) {
    const parts2 = nativeListObject(pointer2).split("/").filter((part3) => part3.length !== 0);
    if (parts2.length === 0)
      invalidData6("Layout formula pointer is invalid.");
    let current = root2;
    for (const part3 of parts2.slice(0, -1)) {
      const position = current instanceof NativeJsonDomArray ? this.Numbers.TryParseInt32(part3) : null;
      const next = current instanceof NativeJsonDomObject ? current.get(part3) : current instanceof NativeJsonDomArray && position !== null ? current.getAt(position) : null;
      if (next === null)
        invalidData6("Layout formula target no longer exists.");
      current = next;
    }
    const last4 = parts2[parts2.length - 1];
    if (current instanceof NativeJsonDomObject) {
      current.set(last4, formula);
      if (last4 === "right")
        current.set("showCus", this.Boolean(false));
      return;
    }
    const target6 = current instanceof NativeJsonDomArray ? this.Numbers.TryParseInt32(last4) : null;
    if (current instanceof NativeJsonDomArray && target6 !== null) {
      current.setAt(target6, formula);
      return;
    }
    invalidData6("Layout formula target is invalid.");
  }
  WithoutNulls(value3) {
    for (const key2 of [...value3].filter(([, node3]) => node3 === null).map(([key3]) => key3))
      value3.remove(key2);
    return value3;
  }
};

// dist/core/domains/form-report/native-layout-delegation-json.js
var nativeFormReportLayoutContinuationStateJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.FormReport.FormReportLayoutDelegationTool+ContinuationState",
  constructorParameters: true,
  members: [
    { name: "TargetLayoutId", type: { kind: "string" } },
    { name: "ApprovedTitle", type: { kind: "string" } },
    { name: "ApprovedType", type: { kind: "int32", nullable: true } },
    { name: "RequiredImageFieldName", type: { kind: "string" } }
  ]
};
function readCompleteNativeFormReportLayoutContinuation(json6) {
  return deserializeNativeJson(json6, nativeFormReportLayoutContinuationStateJsonType, "context");
}
var nativeFormReportLayoutIntentJsonType = { kind: "object", name: "FormReportLayoutDelegationTool.Handler.Intent", members: [
  { name: "operation", type: { kind: "string" } },
  { name: "requirement", type: { kind: "string" } },
  { name: "type", type: { kind: "int32", nullable: true } },
  { name: "title", type: { kind: "string" } },
  { name: "layoutId", type: { kind: "string" } },
  { name: "isDefault", type: { kind: "boolean", nullable: true } },
  { name: "isItemPerm", type: { kind: "boolean", nullable: true } },
  { name: "reportFields", type: { kind: "array", collection: "System.Collections.Generic.IEnumerable`1", element: { kind: "object", name: "FormReportLayoutDelegationTool.Handler.Field", members: [
    { name: "sourceKey", type: { kind: "string" } },
    { name: "fieldName", type: { kind: "string" } },
    { name: "fieldType", type: { kind: "string" } }
  ] } } },
  { name: "requiredImageFieldName", type: { kind: "string" } }
] };

// dist/core/domains/list/native-info-validation.js
function invalidState(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
function isNativeUnconfiguredListInfoLayoutView(layout2) {
  return layout2.valueKind === "Undefined" || layout2.valueKind === "String" && layout2.getString() === "" || layout2.valueKind === "Object" && layout2.enumerateObject().next().done === true;
}
function allowsNativeUnconfiguredListInfoLayoutView(value3, baseline) {
  const info = nativeListObject(value3);
  return isNativeUnconfiguredListInfoLayoutView(info.LayoutView) && (info.LayoutView.valueKind !== "Undefined" || baseline !== null && baseline.ListId === info.ListId && baseline.LayoutView.valueKind === "Undefined");
}
function validateNativeListInfoLayoutView(layout2) {
  if (layout2.valueKind !== "Object")
    invalidState("listInfo.LayoutView must be a JSON object.");
  for (const name of ["add", "edit", "view"]) {
    const view3 = layout2.tryGetProperty(name);
    if (view3 === void 0)
      continue;
    if (view3.valueKind !== "String" || isBuilderWhitespace(view3.getString() ?? ""))
      invalidState(`listInfo.LayoutView.${name} must be a non-empty string.`);
  }
}
function requireNativeListInfoText(value3, name) {
  if (isBuilderWhitespace(value3 ?? ""))
    invalidState(`listInfo.${name} is required.`);
}
function validateNativeDataListInfo(value3, baseline = null) {
  if (value3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'value')", null, "value");
  requireNativeListInfoText(value3.ListId, "ListID");
  requireNativeListInfoText(value3.Title, "Title");
  if (![0, 1, 2].includes(value3.Status))
    invalidState("listInfo.Status must be 0, 1, or 2.");
  if (!isSupportedListInfoType(value3.Type))
    invalidState("listInfo.Type is not a supported Data List type.");
  if (!allowsNativeUnconfiguredListInfoLayoutView(value3, baseline))
    validateNativeListInfoLayoutView(value3.LayoutView);
}

// dist/core/domains/list/native-field-rules.js
var builtInFileTypes = /* @__PURE__ */ new Set(["word", "excel", "ppt", "pdf", "img", "video", "audio"]);
var placeholderRequiredOnCreate = /* @__PURE__ */ new Set(["metadata", "mutiple-metadata", "datepicker", "time"]);
var fileExtensionCategories = new Map([
  ["doc", "word"],
  ["docx", "word"],
  ["xls", "excel"],
  ["xlsx", "excel"],
  ["ppt", "ppt"],
  ["pptx", "ppt"],
  ["pdf", "pdf"],
  ["jpg", "img"],
  ["jpeg", "img"],
  ["png", "img"],
  ["gif", "img"],
  ["webp", "img"],
  ["mp4", "video"],
  ["mov", "video"],
  ["avi", "video"],
  ["mkv", "video"],
  ["mp3", "audio"],
  ["wav", "audio"],
  ["aac", "audio"],
  ["flac", "audio"]
].map(([extension3, category3]) => [ordinalIgnoreCaseKey(extension3), category3]));
function argument13(message2, parameter) {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter === void 0 ? "" : ` (Parameter '${parameter}')`), null, parameter);
}
function invalidData7(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function required9(value3) {
  if (value3 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return value3;
}
var stringNode = (value3, hashContext) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, hashContext);
var stringValue5 = (value3) => value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
var nonblank7 = (value3) => value3 !== null && !isBuilderWhitespace(value3);
var trimDots = (value3) => value3.replace(/^\.+/, "");
function validateNativeDataListFieldDefaultValue(type3, value3) {
  if (type3 === "switch" && (value3.valueKind !== "String" || !["true", "false"].includes(value3.getString() ?? "")))
    argument13('switch defaultValue must be the string "true" or "false".', "value");
}
function normalizeNativeDataListFieldDefaultValue(type3, value3, operations) {
  if (type3 !== "switch")
    return value3;
  const requested = value3.valueKind === "String" ? value3.getString() : value3.valueKind === "True" ? "true" : value3.valueKind === "False" ? "false" : null;
  const normalizedRequest = requested === null ? null : operations.ToLowerInvariant(trimBuilderWhitespace(requested));
  const normalized = ["true", "yes", "y", "1", "是", "是的", "对", "开启", "开", "启用"].includes(normalizedRequest ?? "") ? "true" : ["false", "no", "n", "0", "否", "不是", "不", "关闭", "关", "禁用"].includes(normalizedRequest ?? "") ? "false" : null;
  if (normalized === null)
    argument13("switch defaultValue must clearly mean true/yes/是 or false/no/否.", "value");
  return new NativeJsonElement(serializeNativeJson(normalized, { kind: "string" }, "default"));
}
function ensureNativeDataListFieldCreatePlaceholder(type3, displayName, rules3) {
  const needsPlaceholder = placeholderRequiredOnCreate.has(type3 ?? "") || type3 === "radio" && required9(rules3).get("displayStyle")?.getValue(nativeJsonDomTypes.string) === "dropdown";
  if (!needsPlaceholder)
    return;
  const existing = stringValue5(required9(rules3).get("placeholder"));
  if (existing?.success && nonblank7(existing.value))
    return;
  const name = trimBuilderWhitespace(required9(displayName));
  required9(rules3).set("placeholder", stringNode(/[\u3400-\u9fff\uf900-\ufaff]/.test(name) ? `请选择${name}` : `Please select ${name}`, required9(rules3).hashContext));
}
function normalizeNativeDataListFieldDisplayThousandths(rules3) {
  const node3 = required9(rules3).get("displayThousandths"), value3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.int32) : null;
  if (value3?.success)
    required9(rules3).set("displayThousandths", stringNode(String(value3.value), required9(rules3).hashContext));
}
function normalizeNativeDataListFieldRoundedTo(rules3, operations) {
  if (required9(rules3).get("rounded-to") === null)
    return;
  const node3 = required9(rules3).get("rounded-to");
  const error2 = () => argument13("rules.rounded-to must be a string or number from 0 to 10.", "rules.rounded-to");
  const scalar6 = node3 instanceof NativeJsonDomValue ? node3 : error2();
  const text58 = scalar6.tryGetValue(nativeJsonDomTypes.string);
  let precision2;
  if (text58.success)
    precision2 = operations.TryParseInvariantInt32None(text58.value) ?? error2();
  else {
    const value3 = scalar6.tryGetValue(nativeJsonDomTypes.int32);
    if (!value3.success)
      error2();
    precision2 = value3.value;
  }
  if (precision2 < 0 || precision2 > 10)
    error2();
  required9(rules3).set("rounded-to", stringNode(String(precision2), required9(rules3).hashContext));
}
function normalizeNativeDataListFieldLookupAddition(rules3) {
  const assignments = required9(rules3).get("addition");
  if (!(assignments instanceof NativeJsonDomArray))
    return;
  for (const assignment of assignments)
    if (assignment instanceof NativeJsonDomObject && assignment.get("IsShow") === null)
      assignment.set("IsShow", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, assignment.hashContext));
}
function normalizeNativeDataListFieldListVariables(rules3, operations) {
  const variables6 = required9(rules3).get("list-variables");
  if (!(variables6 instanceof NativeJsonDomArray))
    return;
  const normalized = new NativeJsonDomArray(void 0, void 0, required9(rules3).hashContext);
  for (let index3 = 0; index3 < variables6.count; index3++) {
    const variable5 = variables6.getAt(index3);
    if (!(variable5 instanceof NativeJsonDomObject) || [...variable5].some(([name2]) => !["idx", "id", "name", "type", "editable", "value", "displayFieldName"].includes(name2)) || !variable5.containsKey("type") || !variable5.containsKey("editable")) {
      normalized.add(variable5?.deepClone() ?? null);
      continue;
    }
    const fieldIndex = index3 + 1, generated = new NativeJsonDomObject(void 0, void 0, required9(rules3).hashContext);
    generated.set("idx", stringNode(operations.NewGuid(), generated.hashContext));
    generated.set("id", stringNode(`field_${fieldIndex}`, generated.hashContext));
    const name = stringValue5(variable5.get("name"));
    generated.set("name", stringNode(name?.success && nonblank7(name.value) ? trimBuilderWhitespace(name.value) : `field${fieldIndex}`, generated.hashContext));
    generated.set("type", required9(variable5.get("type")).deepClone());
    generated.set("editable", required9(variable5.get("editable")).deepClone());
    if (variable5.get("value") !== null)
      generated.set("value", required9(variable5.get("value")).deepClone());
    if (variable5.get("displayFieldName") !== null)
      generated.set("displayFieldName", required9(variable5.get("displayFieldName")).deepClone());
    normalized.add(generated);
  }
  required9(rules3).set("list-variables", normalized);
}
function normalizeNativeDataListFileTypeRestrictions(rules3, operations) {
  let fileTypes2, requested;
  const configured = required9(rules3).get("file_types");
  if (configured instanceof NativeJsonDomArray) {
    requested = configured;
    fileTypes2 = new NativeJsonDomObject(void 0, void 0, required9(rules3).hashContext);
    required9(rules3).set("file_types", fileTypes2);
  } else if (configured instanceof NativeJsonDomObject && configured.get("value") instanceof NativeJsonDomArray) {
    fileTypes2 = configured;
    requested = configured.get("value");
  } else
    argument13("file-upload Rules.file_types must be an array of extensions or an object with a value array.");
  const values3 = new NativeJsonDomArray(void 0, void 0, required9(rules3).hashContext);
  let customExtensions = [];
  for (const item3 of requested) {
    const text58 = stringValue5(item3);
    if (!text58?.success || !nonblank7(text58.value))
      argument13("file-upload Rules.file_types.value entries must be non-empty strings.");
    const type3 = operations.ToLowerInvariant(trimBuilderWhitespace(text58.value)), category3 = builtInFileTypes.has(type3) ? type3 : fileExtensionCategories.get(ordinalIgnoreCaseKey(type3)) ?? null;
    if (category3 !== null) {
      if (![...values3].some((node3) => node3?.getValue(nativeJsonDomTypes.string) === category3))
        values3.add(stringNode(category3, values3.hashContext));
    } else if (type3 !== "other")
      customExtensions.push(trimDots(type3));
  }
  const custom = stringValue5(fileTypes2.get("cusValue"));
  if (custom?.success && nonblank7(custom.value))
    for (const item3 of custom.value.split(",")) {
      const extension3 = trimBuilderWhitespace(item3);
      if (extension3.length > 0)
        customExtensions.push(operations.ToLowerInvariant(trimDots(extension3)));
    }
  customExtensions = [...new Set(customExtensions)];
  if ([...requested].some((node3) => {
    const value3 = node3?.getValue(nativeJsonDomTypes.string);
    return typeof value3 === "string" && ordinalIgnoreCaseKey(value3) === "OTHER";
  }) && customExtensions.length === 0)
    argument13("file-upload Rules.file_types.value 'other' requires Rules.file_types.cusValue.");
  if (customExtensions.length > 0) {
    values3.add(stringNode("other", values3.hashContext));
    fileTypes2.set("cusValue", stringNode(customExtensions.join(","), fileTypes2.hashContext));
  } else
    fileTypes2.remove("cusValue");
  fileTypes2.set("value", values3);
  required9(rules3).set("file_typeslimit", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean, void 0, required9(rules3).hashContext));
}
var NativeDataListFieldRulesValidationError = class extends NativeChildRuntimeError {
  FieldType;
  InvalidPath;
  AllowedRules;
  SampleRules;
  constructor(FieldType, InvalidPath, message2, AllowedRules, sampleRules) {
    super("ArgumentException", message2);
    this.FieldType = FieldType;
    this.InvalidPath = InvalidPath;
    this.AllowedRules = AllowedRules;
    this.SampleRules = sampleRules?.clone() ?? null;
  }
  ToDetails() {
    return {
      FieldType: this.FieldType,
      InvalidPath: this.InvalidPath,
      AllowedRules: this.AllowedRules,
      SampleRules: this.SampleRules,
      RetryInstruction: "Correct invalidPath using allowedRules and sampleRules, preserving unrecognized properties. Formula-backed values must be delegated to the Formula Agent."
    };
  }
};
function validateNativeNewLookupSource(rules3) {
  const input2 = rules3?.valueKind === "Object" ? JSON.parse(rules3.getRawText()) : void 0;
  const appId = rules3?.valueKind === "Object" ? rules3.tryGetProperty("appid") : void 0;
  const issue4 = dataListLookupSourceIssue(input2, appId?.valueKind === "Number" && /^-?\d+$/.test(appId.getRawText()));
  if (issue4)
    throw new NativeDataListFieldRulesValidationError("lookup", issue4.path, issue4.message, [], null);
}
function createNativeDataListAllowedFieldRules(allowed2) {
  return [...nativeListEnumerable(allowed2)].map(([name, value3]) => createRuleContract(name, value3?.asObject() ?? null));
}
function createRuleContract(name, contract3) {
  const ValueType = contract3?.get("valueType")?.getValue(nativeJsonDomTypes.string) ?? null;
  const Description = contract3?.get("description")?.getValue(nativeJsonDomTypes.string) ?? null;
  const values3 = contract3?.get("enum"), EnumValues = values3 instanceof NativeJsonDomObject ? [...values3].map(([key2]) => key2) : null;
  const properties3 = contract3?.get("properties"), Properties = properties3 instanceof NativeJsonDomObject ? createNativeDataListAllowedFieldRules(properties3) : null;
  return { Name: name, ValueType, Description, EnumValues, Properties };
}
var fieldRuleMembers = [];
var fieldRuleContractType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.DataListFieldRuleContract", constructorParameters: true, members: fieldRuleMembers };
fieldRuleMembers.push({ name: "Name", jsonName: "name", type: { kind: "string" } }, { name: "ValueType", jsonName: "valueType", type: { kind: "string" } }, { name: "Description", jsonName: "description", type: { kind: "string" } }, { name: "EnumValues", jsonName: "enumValues", type: { kind: "array", element: { kind: "string" } } }, { name: "Properties", jsonName: "properties", type: { kind: "array", element: fieldRuleContractType } });
var nativeDataListFieldRuleContractJsonType = fieldRuleContractType;
var nativeDataListFieldRulesValidationDetailsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.DataListFieldRulesValidationDetails", constructorParameters: true, members: [
  { name: "FieldType", jsonName: "fieldType", type: { kind: "string" } },
  { name: "InvalidPath", jsonName: "invalidPath", type: { kind: "string" } },
  { name: "AllowedRules", jsonName: "allowedRules", type: { kind: "array", element: fieldRuleContractType } },
  { name: "SampleRules", jsonName: "sampleRules", type: { kind: "json-element", nullable: true } },
  { name: "RetryInstruction", jsonName: "retryInstruction", type: { kind: "string" } }
] };
var nativeDataListFieldRulesAreEmpty = (rules3) => rules3.valueKind === "Object" && rules3.enumerateObject().next().done === true;
function validateNativeDataListFieldRulesDocument(type3, rules3, content, relativePath, sampleRules = null, allowFormulaValues = false, baselineRules = null, hashContext) {
  const schema4 = NativeJsonDomNode.parse(content, void 0, {}, hashContext)?.asObject() ?? invalidData7(`Schema '${relativePath}' must be a JSON object.`);
  const allowed2 = schema4.get("configurations")?.get("Rules")?.get("properties")?.asObject() ?? invalidData7(`Schema '${relativePath}' does not define Rules properties.`);
  const fail12 = (path, message2, currentAllowed = allowed2) => {
    throw new NativeDataListFieldRulesValidationError(type3, path, message2, createNativeDataListAllowedFieldRules(currentAllowed), sampleRules);
  };
  if (rules3.valueKind !== "Object")
    fail12("Rules", "Data List field Rules must be a JSON object.");
  const requested = required9(NativeJsonDomNode.parse(rules3.getRawText(), void 0, {}, hashContext)).asObject();
  const baseline = baselineRules?.valueKind === "Object" ? required9(NativeJsonDomNode.parse(baselineRules.getRawText(), void 0, {}, hashContext)).asObject() : null;
  const changed3 = (...names3) => baseline === null || names3.some((name) => !NativeJsonDomNode.deepEquals(requested.get(name), baseline.get(name)));
  if (type3 === "radio" && changed3("choices"))
    validateRadioChoices(rules3, fail12);
  if (type3 === "richtext" && changed3("richtext-type", "richtext-choose-toolbar"))
    validateRichTextToolbar(rules3, fail12);
  if (type3 === "rate" && changed3("rate-type", "icon"))
    validateRateShape(rules3, fail12);
  if (type3 === "list" && changed3("list-variables"))
    validateListVariables(rules3, fail12);
  validateRuleObject(requested, allowed2, allowFormulaValues, "Rules", fail12, baseline);
}
function validateRadioChoices(rules3, fail12) {
  const choices = rules3.tryGetProperty("choices");
  if (choices === void 0)
    return;
  if (choices.valueKind !== "Array")
    fail12("Rules.choices", "Rules.choices must be an array of non-empty strings.");
  for (const choice of choices.enumerateArray())
    if (choice.valueKind !== "String" || isBuilderWhitespace(choice.getString() ?? ""))
      fail12("Rules.choices", "Rules.choices entries must be non-empty strings; label/value objects are not supported.");
}
function validateRichTextToolbar(rules3, fail12) {
  const type3 = rules3.tryGetProperty("richtext-type"), custom = type3?.valueKind === "String" && type3.getString() === "custom";
  const toolbar = rules3.tryGetProperty("richtext-choose-toolbar");
  if (toolbar !== void 0 && !custom)
    fail12("Rules.richtext-choose-toolbar", "Rules.richtext-choose-toolbar is allowed only when Rules.richtext-type is 'custom'.");
  if (!custom)
    return;
  if (toolbar === void 0 || toolbar.valueKind !== "Array")
    fail12("Rules.richtext-choose-toolbar", "Rules.richtext-type 'custom' requires Rules.richtext-choose-toolbar as a string array.");
  for (const item3 of toolbar.enumerateArray())
    if (item3.valueKind !== "String" || isBuilderWhitespace(item3.getString() ?? ""))
      fail12("Rules.richtext-choose-toolbar", "Rules.richtext-choose-toolbar entries must be non-empty strings.");
}
function validateRateShape(rules3, fail12) {
  const type3 = rules3.tryGetProperty("rate-type"), custom = type3?.valueKind === "String" && type3.getString() === "custom", icon2 = rules3.tryGetProperty("icon");
  if (icon2 !== void 0 && !custom)
    fail12("Rules.icon", "Rules.icon is allowed only when Rules.rate-type is 'custom'.");
  if (custom && (icon2 === void 0 || icon2.valueKind !== "String" || isBuilderWhitespace(icon2.getString() ?? "")))
    fail12("Rules.icon", "Rules.rate-type 'custom' requires a non-empty FontAwesome class in Rules.icon.");
}
function requiredListVariableString(variable5, property7, path, fail12) {
  const value3 = variable5.tryGetProperty(property7);
  if (value3?.valueKind === "String" && nonblank7(value3.getString()))
    return trimBuilderWhitespace(value3.getString());
  return fail12(`${path}.${property7}`, `${path}.${property7} must be a non-empty string.`);
}
function validateListVariables(rules3, fail12) {
  const variables6 = rules3.tryGetProperty("list-variables");
  if (variables6 === void 0)
    return;
  if (variables6.valueKind !== "Array" || variables6.getArrayLength() === 0)
    fail12("Rules.list-variables", "Rules.list-variables must be a non-empty array.");
  const supportedTypes = ["text", "number", "boolean", "date", "file", "metadata", "user", "costcenter", "groupselect", "location", "lookup", "img", "mutiple-metadata"];
  let index3 = 0;
  for (const variable5 of variables6.enumerateArray()) {
    const path = `Rules.list-variables[${index3++}]`;
    if (variable5.valueKind !== "Object")
      fail12(path, `${path} must be an object.`);
    const idx = requiredListVariableString(variable5, "idx", path, fail12);
    if (!isNativeGuid(idx))
      fail12(`${path}.idx`, `${path}.idx must be a UUID.`);
    requiredListVariableString(variable5, "id", path, fail12);
    requiredListVariableString(variable5, "name", path, fail12);
    const type3 = requiredListVariableString(variable5, "type", path, fail12);
    if (!supportedTypes.includes(type3))
      fail12(`${path}.type`, `${path}.type is not a supported list-variable type.`);
    const editable = variable5.tryGetProperty("editable");
    if (editable === void 0 || !["True", "False"].includes(editable.valueKind))
      fail12(`${path}.editable`, `${path}.editable must be a boolean.`);
    const displayName = variable5.tryGetProperty("displayFieldName");
    if (displayName !== void 0 && (displayName.valueKind !== "String" || isBuilderWhitespace(displayName.getString() ?? "")))
      fail12(`${path}.displayFieldName`, `${path}.displayFieldName must be a non-empty FieldName string.`);
    validateListVariableValue(variable5, type3, path, fail12);
  }
}
function validateListVariableValue(variable5, variableType, path, fail12) {
  const requiresValue = ["metadata", "mutiple-metadata", "lookup"].includes(variableType);
  let value3 = variable5.tryGetProperty("value");
  if (value3 === void 0) {
    if (requiresValue)
      fail12(`${path}.value`, `${path}.value is required when type is '${variableType}'.`);
    return;
  }
  if (value3.valueKind === "String" && variableType === "lookup") {
    try {
      const document = new NativeJsonDocument(value3.getString());
      try {
        value3 = document.rootElement.clone();
      } finally {
        document.dispose();
      }
    } catch (error2) {
      if (!(error2 instanceof NativeJsonParseError))
        throw error2;
      fail12(`${path}.value`, `${path}.value must be a JSON object for lookup fields.`);
    }
  }
  if (value3.valueKind !== "Object")
    fail12(`${path}.value`, `${path}.value must be an object.`);
  if (variableType === "metadata" || variableType === "mutiple-metadata") {
    const source3 = value3.tryGetProperty("source");
    if (source3 === void 0 || source3.valueKind !== "String" || !["0", "app"].includes(source3.getString() ?? ""))
      fail12(`${path}.value`, `${path}.value requires source ('0' or 'app') and non-empty categoryId.`);
    const categoryId = value3.tryGetProperty("categoryId");
    if (categoryId === void 0 || categoryId.valueKind !== "String" || isBuilderWhitespace(categoryId.getString() ?? ""))
      fail12(`${path}.value`, `${path}.value requires source ('0' or 'app') and non-empty categoryId.`);
  } else if (variableType === "lookup") {
    const listId = value3.tryGetProperty("ListID");
    if (listId === void 0 || listId.valueKind !== "String" || isBuilderWhitespace(listId.getString() ?? ""))
      fail12(`${path}.value.ListID`, `${path}.value.ListID must be a non-empty string.`);
  }
}
function validateRuleObject(requested, allowed2, allowFormulaValues, path, fail12, baseline = null) {
  for (const [name, value3] of requested) {
    if (baseline !== null && baseline.containsKey(name) && NativeJsonDomNode.deepEquals(value3, baseline.get(name)))
      continue;
    const contract3 = allowed2.get(name)?.asObject() ?? null;
    if (contract3 === null)
      continue;
    if (contract3.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true && !allowFormulaValues)
      fail12(`${path}.${name}`, `${path}.${name} is formula-backed and must be configured through a Formula Agent.`, allowed2);
    validateRuleValue(value3, contract3, allowed2, allowFormulaValues, `${path}.${name}`, fail12, baseline?.get(name) ?? null);
  }
}
function validateRuleValue(value3, contract3, allowed2, allowFormulaValues, path, fail12, baseline = null) {
  if (value3 === null)
    fail12(path, `${path} cannot be null.`, allowed2);
  const type3 = contract3.get("valueType")?.getValue(nativeJsonDomTypes.string);
  const valid = type3 === "string" ? value3 instanceof NativeJsonDomValue && value3.tryGetValue(nativeJsonDomTypes.string).success : type3 === "boolean" ? value3 instanceof NativeJsonDomValue && value3.tryGetValue(nativeJsonDomTypes.boolean).success : type3 === "number" ? value3 instanceof NativeJsonDomValue && (value3.tryGetValue(nativeJsonDomTypes.int32).success || value3.tryGetValue(nativeJsonDomTypes.int64).success || value3.tryGetValue(nativeJsonDomTypes.decimal).success) : type3 === "array" ? value3 instanceof NativeJsonDomArray : type3 === "object" ? value3 instanceof NativeJsonDomObject : type3 === "enum" ? value3 instanceof NativeJsonDomValue : true;
  if (!valid)
    fail12(path, `${path} must have Schema valueType '${type3 ?? ""}'.`, allowed2);
  if (allowFormulaValues && contract3.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true && value3 instanceof NativeJsonDomArray && value3.count === 0)
    fail12(path, `${path} must contain a non-empty formula token array.`, allowed2);
  const properties3 = contract3.get("properties");
  if (properties3 instanceof NativeJsonDomObject && value3 instanceof NativeJsonDomObject)
    validateRuleObject(value3, properties3, allowFormulaValues, path, fail12, baseline instanceof NativeJsonDomObject ? baseline : null);
  if (type3 === "enum" && contract3.get("enum") instanceof NativeJsonDomObject) {
    const values3 = contract3.get("enum"), candidate2 = value3.toJsonString().replace(/^"+|"+$/g, "");
    if (!values3.containsKey(candidate2))
      fail12(path, `${path} must be one of: ${[...values3].map(([name]) => name).join(", ")}.`, allowed2);
  }
}

// dist/core/domains/list/native-form-definition-validator.js
function invalidState2(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
function argumentNull(parameter) {
  throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${parameter}')`, null, parameter);
}
function requireFormValue(value3, property7) {
  if (value3 === null || isBuilderWhitespace(value3))
    invalidState2(`${property7} is required.`);
}
function getNativeDataListFormIds(definition2) {
  const ids = new Set([...nativeListEnumerable(nativeListObject(definition2).Forms)].map((form4) => nativeListObject(form4).LayoutId));
  const raw3 = nativeListObject(definition2.AdditionalProperties).get("objectIndex");
  if (raw3 !== void 0) {
    const index3 = deserializeNativeDataListJson(raw3.getRawText(), "DataListObjectIndex", "context") ?? invalidState2("The List object index is invalid.");
    for (const form4 of nativeListEnumerable(index3.Forms))
      ids.add(nativeListObject(form4).LayoutId);
  }
  return ids;
}
function validateAllNativeDataListForms(forms, savedForms) {
  if (forms === null)
    argumentNull("forms");
  const ids = /* @__PURE__ */ new Set();
  for (const form4 of forms) {
    requireFormValue(nativeListObject(form4).LayoutId, "forms[].LayoutID");
    if (ids.has(nativeListObject(form4).LayoutId))
      invalidState2(`Duplicate form LayoutID '${nativeListObject(form4).LayoutId ?? ""}'.`);
    ids.add(nativeListObject(form4).LayoutId);
    if (nativeListObject(form4).Type !== 1)
      invalidState2("forms[].Type must be 1.");
    if (nativeListObject(form4).LayoutView.valueKind !== "Object")
      invalidState2("forms[].LayoutView must be a JSON object.");
    const saved = savedForms?.find((value3) => value3?.LayoutId === nativeListObject(form4).LayoutId);
    if (!saved && (nativeListObject(form4).IsDefault || nativeListObject(form4).IsItemPerm))
      invalidState2(`Form '${nativeListObject(form4).LayoutId}' must have IsDefault and IsItemPerm set to false.`);
    if (saved && (nativeListObject(form4).IsDefault !== saved.IsDefault || nativeListObject(form4).IsItemPerm !== saved.IsItemPerm))
      invalidState2(`Form '${nativeListObject(form4).LayoutId}' must preserve its saved IsDefault and IsItemPerm values.`);
  }
}
function validateNativeDataListFormReferences(listInfo, forms, baseline = null, savedForms) {
  if (listInfo === null)
    argumentNull("listInfo");
  validateAllNativeDataListForms(forms, savedForms);
  validateNativeDataListFormReferencesByIds(listInfo, new Set([...nativeListEnumerable(forms)].map((form4) => nativeListObject(form4).LayoutId)), baseline);
}
function validateNativeDataListFormReferencesByIds(listInfo, ids, baseline = null) {
  if (allowsNativeUnconfiguredListInfoLayoutView(listInfo, baseline))
    return;
  if (nativeListObject(ids).size === 0)
    return;
  for (const action2 of ["add", "edit", "view"]) {
    const binding3 = listInfo.LayoutView.tryGetProperty(action2);
    if (binding3 === void 0)
      continue;
    const formId = binding3.getString();
    if (formId === "default")
      continue;
    if (!ids.has(formId))
      invalidState2(`listInfo.LayoutView.${action2} must reference an existing form LayoutID.`);
  }
}

// dist/core/domains/form/native-control-build.js
function argument14(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalidData8(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation2(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function nullReference4() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function validateNativeFormControlTypeName(type3) {
  if (type3 === null || isBuilderWhitespace(type3) || type3.includes("/") || type3.includes("\\") || type3 === "." || type3 === "..")
    argument14(`'${type3 ?? ""}' is not a valid control type.`);
}
function isNativeFormAnalyticsControlType(type3) {
  return ["pie-chart", "line-chart", "bar-chart", "dashboard-chart", "funnel-chart", "colorblock-chart", "summary", "pivot-table"].includes(type3);
}
function resolveNativeFormControlAgentType(type3) {
  if (isNativeFormAnalyticsControlType(type3))
    invalidOperation2("Workflow Forms do not support analytics/chart controls. Use a Dashboard or List Form instead.");
  return type3 === "list" ? "WorkflowSublistControlAgent" : type3 === "gantt" ? "WorkflowGanttControlAgent" : "FormControlAgent";
}
function nativeFormSchemaTypesContain(types3, type3) {
  for (const node3 of types3)
    if (node3?.getValue(nativeJsonDomTypes.string) === type3)
      return true;
  return false;
}
function optionalElementString(value3, name) {
  const property7 = value3.tryGetProperty(name);
  if (property7?.valueKind !== "String")
    return null;
  const text58 = trimBuilderWhitespace(property7.getString());
  return text58.length > 0 ? text58 : null;
}
function parseNativeFormControlRequest(definition2) {
  const typeElement = definition2.valueKind === "Object" ? definition2.tryGetProperty("type") : void 0;
  if (typeElement?.valueKind !== "String" || isBuilderWhitespace(typeElement.getString()))
    argument14("Each control must specify a non-empty type.");
  let properties3 = null;
  const propertyElements = definition2.tryGetProperty("properties");
  if (propertyElements !== void 0) {
    if (propertyElements.valueKind !== "Array")
      argument14("Control properties must be an array.");
    properties3 = [];
    for (const property7 of propertyElements.enumerateArray()) {
      const path = property7.valueKind === "Object" ? property7.tryGetProperty("path") : void 0;
      if (path?.valueKind !== "String" || isBuilderWhitespace(path.getString()))
        argument14("Each control property must specify a non-empty path and exactly one of value or requirement.");
      const value3 = property7.tryGetProperty("value"), requirement2 = property7.tryGetProperty("requirement"), direct2 = property7.tryGetProperty("formulaDirectSource");
      const hasValue = value3 !== void 0, hasRequirement = requirement2?.valueKind === "String" && !isBuilderWhitespace(requirement2.getString()), hasDirect = direct2?.valueKind === "Object";
      if (Number(hasValue) + Number(hasRequirement) + Number(hasDirect) !== 1)
        argument14("Each control property must specify exactly one of value, a non-empty requirement, or formulaDirectSource.");
      properties3.push({ Path: path.getString(), Value: hasValue ? value3.clone() : null, Requirement: hasRequirement ? trimBuilderWhitespace(requirement2.getString()) : null, FormulaDirectSource: hasDirect ? direct2.clone() : null });
    }
  }
  const requirement = definition2.tryGetProperty("requirement");
  const type3 = canonicalFormControlType(trimBuilderWhitespace(typeElement.getString()));
  validateNativeFormControlTypeName(type3);
  return {
    Type: type3,
    Properties: properties3,
    Requirement: requirement?.valueKind === "String" ? trimBuilderWhitespace(requirement.getString()) : null,
    Placeholder: optionalElementString(definition2, "placeholder"),
    NvLabel: optionalElementString(definition2, "nv_label")
  };
}
var propertyContractType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.FormControlPropertyContract", constructorParameters: true, members: [
  { name: "ValueType", type: { kind: "string" } },
  { name: "Required", type: { kind: "boolean" } },
  { name: "AllowDevice", type: { kind: "boolean" } },
  { name: "IsFormula", type: { kind: "boolean" } },
  { name: "IsCode", type: { kind: "boolean" } },
  { name: "AcceptedValueTypes", type: { kind: "array", element: { kind: "string" } } }
] };
var encode3 = (segment) => segment.replace(/~/g, "~0").replace(/\//g, "~1");
var getBoolean = (property7, name) => property7.get(name)?.getValue(nativeJsonDomTypes.boolean) === true;
function addPropertyContracts(properties3, path, definition2) {
  if (!(definition2 instanceof NativeJsonDomObject))
    return;
  if (definition2.get("valueType") !== null || getBoolean(definition2, "isKeyAttribute") || getBoolean(definition2, "requiredForBuild") || getBoolean(definition2, "isFormula") || getBoolean(definition2, "isCode")) {
    const valueType2 = definition2.get("valueType"), value3 = valueType2 instanceof NativeJsonDomValue ? valueType2.tryGetValue(nativeJsonDomTypes.string) : null;
    const required12 = getBoolean(definition2, "requiredForBuild"), allowDevice = getBoolean(definition2, "allowDevice"), isFormula = getBoolean(definition2, "isFormula"), isCode = getBoolean(definition2, "isCode");
    const accepted = definition2.get("acceptedValueTypes")?.asArray();
    const acceptedValueTypes = accepted === void 0 ? null : [...accepted].map((item3) => item3 === null ? nullReference4() : item3.getValue(nativeJsonDomTypes.string));
    properties3.add(path, { ValueType: value3?.success ? value3.value : null, Required: required12, AllowDevice: allowDevice, IsFormula: isFormula, IsCode: isCode, AcceptedValueTypes: acceptedValueTypes });
  }
  const nested2 = definition2.get("properties");
  if (nested2 instanceof NativeJsonDomObject)
    for (const [name, node3] of nested2)
      addPropertyContracts(properties3, `${path}/${encode3(name)}`, node3);
}
function parseNativeFormControlBuildContract(type3, content, path, hashContext) {
  const schema4 = NativeJsonDomNode.parse(content, void 0, {}, hashContext)?.asObject() ?? invalidData8(`Control Schema '${path}' must contain a JSON object.`);
  const types3 = schema4.get("control_types") ?? nullReference4();
  if (!nativeFormSchemaTypesContain(types3.asArray(), type3))
    invalidData8(`Control Schema '${path}' does not declare control type '${type3}'.`);
  const configurations = schema4.get("configurations")?.asObject() ?? invalidData8(`Control Schema '${path}' must contain a configurations object.`);
  const properties3 = new NativeJsonDictionary(propertyContractType);
  for (const [name, node3] of configurations) {
    if (name === "attrs") {
      const nested2 = node3?.get("properties")?.asObject();
      if (nested2 !== void 0)
        for (const [key2, value3] of nested2)
          addPropertyContracts(properties3, `/attrs/${encode3(key2)}`, value3);
    } else
      addPropertyContracts(properties3, `/${encode3(name)}`, node3);
  }
  return { Type: type3, Properties: properties3 };
}
var isNativeFormAgentProperty = (rule2) => rule2.IsCode || rule2.IsFormula;
function matchesValueType(value3, valueType2) {
  switch (valueType2) {
    case "string":
      return value3.valueKind === "String";
    case "boolean":
      return value3.valueKind === "True" || value3.valueKind === "False";
    case "number":
      return value3.valueKind === "Number";
    case "array":
      return value3.valueKind === "Array";
    default:
      return true;
  }
}
function validateValueType(value3, path, rule2, controlType2) {
  if (rule2.AllowDevice) {
    if (value3.valueKind !== "Array")
      argument14(`Control type '${controlType2}' property '${path}' must be a device-specific array value.`);
    for (const device of value3.enumerateArray())
      if (device.valueKind !== "Null" && !matchesValueType(device, rule2.ValueType))
        argument14(`Control type '${controlType2}' property '${path}' contains a device value that must be a ${rule2.ValueType ?? ""} value.`);
    return;
  }
  if (!matchesValueType(value3, rule2.ValueType) && rule2.AcceptedValueTypes?.some((type3) => matchesValueType(value3, type3)) !== true)
    argument14(`Control type '${controlType2}' property '${path}' must be a ${rule2.ValueType ?? ""} value.`);
}
function applyNativeFormControlOverrides(control, overrides2, contract3, hashContext, requireAllRequiredProperties = true) {
  const provided = /* @__PURE__ */ new Set();
  for (const property7 of overrides2) {
    if (["/id", "/type", "/children"].includes(property7.Path) || property7.Path.startsWith("/children/"))
      argument14("Control identity and children must be changed with the dedicated structural Tools.");
    const rule2 = contract3.Properties.get(property7.Path) ?? { ValueType: null, Required: false, AllowDevice: false, IsFormula: false, IsCode: false, AcceptedValueTypes: null };
    if (isNativeFormAgentProperty(rule2) && property7.Requirement === null && property7.FormulaDirectSource === null)
      argument14(`Control property '${property7.Path}' must use requirement or a supported direct Formula source so its specialist value can be generated.`);
    if (provided.has(property7.Path))
      argument14(`Control type '${contract3.Type}' has duplicate property path '${property7.Path}'.`);
    provided.add(property7.Path);
    if (property7.Requirement === null && property7.FormulaDirectSource === null) {
      const value3 = property7.Value ?? invalidOperation2(`Control property '${property7.Path}' has no fixed value.`);
      validateValueType(value3, property7.Path, rule2, contract3.Type);
      NativeFormJsonPointer.SetElement(control, property7.Path, value3, hashContext);
    }
  }
  if (!requireAllRequiredProperties)
    return;
  const missing2 = [...contract3.Properties].filter(([path, rule2]) => rule2.Required && !provided.has(path)).map(([path]) => path);
  if (missing2.length > 0)
    argument14(`Control type '${contract3.Type}' requires properties: ${missing2.join(", ")}.`);
}
function publishNativeFormControlNode(node3) {
  return new NativeJsonElement(serializeNativeFormDefinition(nativeFormDomView(node3)), { maxDepth: 224 });
}
function buildNativeFormCodeInitialDefinition(control, propertyPath2, culture) {
  const existing = NativeFormJsonPointer.Get(control, propertyPath2, culture), value3 = existing instanceof NativeJsonDomValue ? existing.tryGetValue(nativeJsonDomTypes.string) : null;
  return new NativeJsonElement(serializeNativeJson({ codeType: "component", language: "typescriptreact", code: value3?.success ? value3.value ?? "" : "", documentVersion: 0 }, {
    kind: "object",
    name: "System.Object",
    members: [
      { name: "codeType", type: { kind: "string" } },
      { name: "language", type: { kind: "string" } },
      { name: "code", type: { kind: "string" } },
      { name: "documentVersion", type: { kind: "int32" } }
    ]
  }, "context"), { maxDepth: 224 });
}
function buildNativeFormFormulaInitialDefinition(control, propertyPath2, culture) {
  const existing = NativeFormJsonPointer.Get(control, propertyPath2, culture);
  if (existing === null)
    return null;
  const value3 = publishNativeFormControlNode(existing);
  return value3.valueKind === "Array" && value3.getArrayLength() > 0 ? value3 : null;
}
function parseNativeFormSpecialPropertyArtifact(artifact, placement3, childRunId, hashContext) {
  const path = placement3.PropertyPath ?? "";
  if (placement3.AgentType === "FrontendCustomCodeAgent") {
    if (artifact.ArtifactType !== "frontend-custom-code")
      invalidData8(`Custom Code Agent result for '${path}' has artifact type '${artifact.ArtifactType}'.`);
    const code = NativeJsonDomNode.parse(artifact.Content, void 0, {}, hashContext)?.asObject() ?? invalidData8(`Custom Code Agent artifact for '${path}' must be a JSON object.`);
    const node3 = code.get("code"), value3 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
    const text58 = value3?.success && value3.value !== null && !isBuilderWhitespace(value3.value) ? value3.value : invalidData8(`Custom Code Agent artifact for '${path}' must contain non-empty code.`);
    return NativeJsonDomValue.create(text58, nativeJsonDomTypes.string) ?? invalidData8(`Custom Code Agent result '${childRunId}' is invalid.`);
  }
  if (placement3.AgentType === "WorkflowFormulaAgent") {
    if (artifact.ArtifactType !== "workflow-formula-expression")
      invalidData8(`Formula Agent result for '${path}' has artifact type '${artifact.ArtifactType}'.`);
    const expression = NativeJsonDomNode.parse(artifact.Content, void 0, {}, hashContext)?.asArray() ?? invalidData8(`Formula Agent artifact for '${path}' must be an array.`);
    if (expression.count === 0)
      invalidData8(`Formula Agent artifact for '${path}' must be non-empty.`);
    return expression;
  }
  return invalidData8(`Unsupported property Agent '${placement3.AgentType ?? ""}' for '${path}'.`);
}

// dist/core/domains/form/native-control-replacement.js
function nullReference5() {
  throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function requiredSource2(source3) {
  if (source3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return source3;
}
function applyNativeFormControlRunContextDefaults(control, runContext) {
  if (control === null)
    nullReference5();
  if (control.get("type")?.getValue(nativeJsonDomTypes.string) !== "currency")
    return;
  const attrs = control.get("attrs");
  if (!(attrs instanceof NativeJsonDomObject))
    return;
  const existing = readNativeDataListFormOptionalString(attrs, "currencyCode");
  if (existing !== null && !isBuilderWhitespace(existing))
    return;
  const currency = runContext.get("currency");
  if (currency?.valueKind !== "String" || isBuilderWhitespace(currency.getString()))
    return;
  attrs.set("currencyCode", NativeJsonDomValue.create(trimBuilderWhitespace(currency.getString()), nativeJsonDomTypes.string));
}
function requiredNativeFormControlVariableType(type3) {
  switch (type3) {
    case "input":
    case "textarea":
    case "richtext":
    case "checkbox":
    case "radio":
    case "hyperlink":
    case "tag":
      return "text";
    case "input_number":
    case "currency":
    case "percent":
    case "rate":
      return "number";
    case "switch":
      return "boolean";
    case "datepicker":
    case "daterange":
    case "time":
      return "date";
    case "calculated":
      return "any";
    case "location-picker":
      return "location";
    case "signer":
      return "signature";
    case "file-upload":
      return "file";
    case "icon-upload":
      return "img";
    case "identity-picker":
      return "user";
    case "organization-picker":
      return "groupselect";
    case "cost-center-picker":
      return "costcenter";
    case "metadata":
    case "mutiple-metadata":
    case "list":
      return type3;
    case "lookup":
    case "lookup-list":
      return "lookup";
    case "search-filter":
    case "select-filter":
    case "check-filter":
    case "radio-filter":
    case "range-filter":
    case "check-range":
    case "date-filter":
    case "relative-period":
    case "hierarchy-filter":
    case "sorting-filters":
      return "filter";
    default:
      return null;
  }
}
function validateNativeFormControlWorkflowBinding(variables6, owner, property7, requiredType) {
  if (variables6 === null || requiredType === null)
    return null;
  const binding3 = readNativeDataListFormOptionalString(owner, property7);
  if (binding3 === null || isBuilderWhitespace(binding3))
    return { Code: "control_binding_required", Message: `'${property7}' requires a compatible '${requiredType}' variable.` };
  if (requiredType === "filter") {
    const id11 = binding3.startsWith("__filter_") ? binding3.slice(9) : binding3;
    return requiredSource2(variables6.Filters).some((value3) => value3 === null ? nullReference5() : value3.Id === id11) ? null : { Code: "control_binding_invalid", Message: `Filter variable '${binding3}' is unavailable.` };
  }
  if (binding3.startsWith("__temp_"))
    return requiredSource2(variables6.TemporaryVariables).some((value3) => value3 === null ? nullReference5() : value3.Id === binding3.slice(7)) ? null : { Code: "control_binding_invalid", Message: `Temporary variable '${binding3}' is unavailable.` };
  let variable5 = null;
  for (const value3 of requiredSource2(variables6.Basic)) {
    if (value3 === null)
      nullReference5();
    if (value3.Id === binding3) {
      variable5 = value3;
      break;
    }
  }
  if (variable5 === null)
    return { Code: "control_binding_invalid", Message: `Binding '${binding3}' requires a trusted '${requiredType}' variable.` };
  return requiredType === "any" || variable5.Type === requiredType ? null : { Code: "control_binding_type_mismatch", Message: `Variable '${binding3}' has type '${variable5.Type ?? ""}'; the replacement requires '${requiredType}'. Supply another compatible variable.` };
}
function prepareNativeFormControlReplacement(existing, initial, schema4, variables6, hashContext) {
  const replacement = NativeJsonDomNode.parse(initial.getRawText(), void 0, {}, hashContext) ?? nullReference5();
  const object35 = replacement.asObject(), typeNode = object35.get("type") ?? nullReference5();
  const type3 = typeNode.getValue(nativeJsonDomTypes.string);
  const configurations = schema4.get("configurations"), properties3 = configurations instanceof NativeJsonDomObject ? configurations : new NativeJsonDomObject(void 0, void 0, hashContext);
  object35.remove("binding");
  if (type3 === "daterange")
    (object35.get("attrs") ?? nullReference5()).asObject().remove("binding-date-range");
  const binding3 = properties3.containsKey("binding") ? existing.get("binding") : null;
  if (binding3 instanceof NativeJsonDomValue) {
    object35.set("binding", binding3.deepClone());
    if (validateNativeFormControlWorkflowBinding(variables6, object35, "binding", requiredNativeFormControlVariableType(type3)) !== null)
      object35.remove("binding");
  }
  for (const property7 of ["label", "nv_label", "displayLabel", "readonly"])
    if (property7 === "nv_label" || properties3.containsKey(property7)) {
      const value3 = existing.get(property7);
      if (value3 !== null)
        object35.set(property7, value3.deepClone());
    }
  const parentCol = existing.get("parentCol");
  if (parentCol !== null)
    object35.set("parentCol", parentCol.deepClone());
  const common = existing.get("attrs")?.get("common");
  if (common != null)
    (object35.get("attrs") ?? nullReference5()).set("common", common.deepClone());
  return publishNativeFormControlNode(object35);
}

// dist/core/domains/list/native-definition-validation.js
function isProtectedNativeDataListField(field3, listType) {
  return isNativePlatformBuiltInListField(listType, field3) || ["Title", "ListDataID", "Created", "Modified", "CreatedBy", "ModifiedBy"].includes(field3.FieldName ?? "") || nativeListObject(field3.FieldId).startsWith("-");
}
function invalidState3(message2) {
  throw new NativeChildRuntimeError("AIExecutionStateException", message2, "AI_EXECUTION_INVALID_STATE");
}
function notNull4(value3, name) {
  if (value3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", `Value cannot be null. (Parameter '${name}')`, null, name);
  return value3;
}
function requireNativeListDefinitionText(value3, path) {
  if (isBuilderWhitespace(value3 ?? ""))
    invalidState3(`${path} is required.`);
}
function validateNativeListNotifications(notifications, listFlowMappings, numbers, savedNotifications, hashContext) {
  const values3 = notNull4(notifications, "notifications"), mappings = /* @__PURE__ */ new Map();
  for (const value3 of listFlowMappings ?? []) {
    const mapping2 = nativeListObject(value3);
    if (mappings.has(mapping2.ID))
      throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: ${numbers.FormatCurrentCultureInt64(mapping2.ID)}`);
    mappings.set(mapping2.ID, mapping2);
  }
  const savedById = /* @__PURE__ */ new Map();
  for (const value3 of savedNotifications ?? []) {
    const saved = nativeListObject(value3);
    if (savedById.has(saved.ID))
      throw new NativeChildRuntimeError("ArgumentException", `An item with the same key has already been added. Key: ${numbers.FormatCurrentCultureInt64(saved.ID)}`);
    savedById.set(saved.ID, saved);
  }
  const ids = /* @__PURE__ */ new Set();
  for (const [index3, value3] of values3.entries()) {
    const notification3 = value3 ?? invalidState3(`notifications[${index3}] is required.`), path = `notifications[${index3}]`;
    if (notification3.ID <= 0n || ids.has(notification3.ID))
      invalidState3(`${path}.ID must be unique and positive.`);
    ids.add(notification3.ID);
    const saved = savedById.get(notification3.ID);
    if (saved && !changedNativeListDefinitionValue(notification3, saved, {
      clrType: nativeListRemindRuleInfoJsonType.name,
      jsonType: nativeListRemindRuleInfoJsonType
    }, hashContext))
      continue;
    requireNativeListDefinitionText(notification3.Title, `${path}.Title`);
    const hasCategoryId = notification3.CategoryID !== null && notification3.CategoryID !== 0n, isWorkflowTrigger = notification3.CategoryID !== null && notification3.CategoryID > 1n;
    if (hasCategoryId && !isWorkflowTrigger)
      invalidState3(`${path}.CategoryID must be omitted (or legacy 0) for a normal reminder or greater than 1 for a workflow trigger notification. ID=${numbers.FormatCurrentCultureInt64(notification3.ID)}, Title='${notification3.Title ?? ""}', CategoryID=${notification3.CategoryID === null ? "" : numbers.FormatCurrentCultureInt64(notification3.CategoryID)}.`);
    if (notification3.SendType === 16 && !isWorkflowTrigger)
      invalidState3(`${path}.CategoryID must reference a ListFlowMapping for SendType 16. ID=${numbers.FormatCurrentCultureInt64(notification3.ID)}, Title='${notification3.Title ?? ""}', CategoryID=${notification3.CategoryID === null ? "null" : notification3.CategoryID}.`);
    if (isWorkflowTrigger) {
      if (!mappings.has(notification3.CategoryID))
        invalidState3(`${path}.CategoryID must reference an existing ListFlowMapping ID.`);
      if (notification3.SendType !== 16)
        invalidState3(`${path}.SendType must be 16 for a workflow trigger notification.`);
      if (![1, 3, 4].includes(notification3.Type))
        invalidState3(`${path}.Type must be 1, 3, or 4 for a workflow trigger notification.`);
    } else if (![1, 2, 4, 8].includes(notification3.SendType))
      invalidState3(`${path}.SendType must be 1, 2, 4, or 8.`);
    if (notification3.Type < 1 || notification3.Type > 5)
      invalidState3(`${path}.Type must be from 1 to 5.`);
    if (!isWorkflowTrigger && notification3.From !== "" && notification3.From !== "0") {
      const sender = numbers.TryParseInvariantInt64NumberStylesNone(notification3.From);
      if (sender === null || sender <= 0n)
        invalidState3(`${path}.From must be empty, '0', or a positive mail-setting ID.`);
    }
    if (notification3.Status !== 0 && notification3.Status !== 1)
      invalidState3(`${path}.Status must be 0 or 1.`);
  }
}
function validateNativeListFlowMappings(mappings, workflows) {
  notNull4(mappings, "mappings");
  notNull4(workflows, "workflows");
  const workflowsByKey = /* @__PURE__ */ new Map(), workflowIds = /* @__PURE__ */ new Set();
  for (const value3 of workflows) {
    const workflow4 = nativeListObject(value3);
    requireNativeListDefinitionText(workflow4.Key, "workflows[].Key");
    const key2 = ordinalIgnoreCaseKey(workflow4.Key);
    if (workflowsByKey.has(key2))
      invalidState3(`workflows contains duplicate Key '${workflow4.Key ?? ""}'.`);
    workflowsByKey.set(key2, workflow4);
    if (!isBuilderWhitespace(workflow4.Id ?? "")) {
      if (workflowIds.has(workflow4.Id))
        invalidState3("workflows must contain unique id values.");
      workflowIds.add(workflow4.Id);
    }
  }
  const mappingIds = /* @__PURE__ */ new Set(), mappingKeys = /* @__PURE__ */ new Set();
  for (const [index3, value3] of mappings.entries()) {
    const mapping2 = value3 ?? invalidState3(`listFlowMappings[${index3}] is required.`), path = `listFlowMappings[${index3}]`;
    if (mapping2.ID <= 0n || mappingIds.has(mapping2.ID))
      invalidState3(`${path}.ID must be a unique positive value.`);
    mappingIds.add(mapping2.ID);
    requireNativeListDefinitionText(mapping2.Title, `${path}.Title`);
    requireNativeListDefinitionText(mapping2.DefKey, `${path}.DefKey`);
    const key2 = ordinalIgnoreCaseKey(mapping2.DefKey);
    if (mappingKeys.has(key2))
      invalidState3(`${path}.DefKey must be unique.`);
    mappingKeys.add(key2);
    const workflow4 = workflowsByKey.get(key2);
    if (workflow4 === void 0)
      invalidState3(`${path}.DefKey must reference a workflow Key in workflows.`);
    requireNativeListDefinitionText(workflow4.Name, `workflows[${mapping2.DefKey ?? ""}].Name`);
    if (workflow4.DefinitionJson === null)
      invalidState3(`workflows[${mapping2.DefKey ?? ""}].definitionJson is required.`);
    if (workflow4.WorkflowType !== 1)
      invalidState3(`workflows[${mapping2.DefKey ?? ""}].workflowType must be 1 for a Data List workflow.`);
    try {
      if (mapping2.Setting === null)
        throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'json')", null, "json");
      if (new NativeJsonElement(mapping2.Setting).valueKind !== "Object")
        invalidState3(`${path}.Setting must be a JSON object string.`);
    } catch (error2) {
      if (!(error2 instanceof NativeJsonParseError))
        throw error2;
      invalidState3(`${path}.Setting must be valid JSON: ${error2.message}`);
    }
  }
}
function validateNativeListPublicForms(publicForms, requireConfiguredResource = true) {
  const forms = notNull4(publicForms, "publicForms"), ids = /* @__PURE__ */ new Set(), names3 = /* @__PURE__ */ new Set();
  for (const [index3, value3] of forms.entries()) {
    const form4 = value3 ?? invalidState3(`publicForms[${index3}] is required.`), path = `publicForms[${index3}]`;
    if (form4.ID <= 0n || ids.has(form4.ID))
      invalidState3(`${path}.ID must be a unique positive value.`);
    ids.add(form4.ID);
    requireNativeListDefinitionText(form4.Name, `${path}.Name`);
    const name = ordinalIgnoreCaseKey(form4.Name);
    if (names3.has(name))
      invalidState3(`${path}.Name must be unique.`);
    names3.add(name);
    if (form4.Type !== 0)
      invalidState3(`${path}.Type must be 0 for a Data List Public Form.`);
    if (form4.Status < 0 || form4.Status > 2)
      invalidState3(`${path}.Status must be 0 (unpublished), 1 (Disabled), or 2 (Enabled).`);
    if (form4.Ext.valueKind !== "Object")
      invalidState3(`${path}.Ext must be a JSON object.`);
    if (form4.Resource.valueKind !== "Object")
      invalidState3(`${path}.Resource must be a JSON object.`);
    if (requireConfiguredResource && form4.Resource.tryGetProperty("children")?.valueKind !== "Array")
      invalidState3(`${path}.Resource.children must be an array after the Public Form is generated.`);
  }
}
function validateNativeCompletedListWorkflowAssociations(mappings, workflows, notifications) {
  const byKey = /* @__PURE__ */ new Map();
  for (const value3 of nativeListObject(mappings)) {
    const mapping2 = nativeListObject(value3);
    if (mapping2.DefKey === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
    const key2 = ordinalIgnoreCaseKey(mapping2.DefKey);
    if (byKey.has(key2))
      invalidState3(`Workflow key '${mapping2.DefKey}' must be referenced by only one ListFlowMapping.`);
    byKey.set(key2, mapping2);
  }
  for (const value3 of nativeListObject(workflows)) {
    const workflow4 = nativeListObject(value3);
    if (workflow4.Key === null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
    if (!byKey.has(ordinalIgnoreCaseKey(workflow4.Key)))
      invalidState3(`Workflow '${workflow4.Key}' must be referenced by exactly one ListFlowMapping.`);
  }
  for (const value3 of nativeListObject(mappings)) {
    const mapping2 = nativeListObject(value3);
    const triggers = [...nativeListEnumerable(notifications)].filter((notification3) => nativeListObject(notification3).CategoryID === mapping2.ID);
    if (triggers.some((trigger) => nativeListObject(trigger).Status !== 0 && nativeListObject(trigger).Status !== 1))
      invalidState3(`Workflow-trigger notifications for '${mapping2.DefKey ?? ""}' must have Status 0 or 1.`);
  }
  for (const value3 of nativeListObject(workflows)) {
    const workflow4 = nativeListObject(value3);
    if (isBuilderWhitespace(workflow4.Id ?? ""))
      invalidState3(`Workflow '${workflow4.Key ?? ""}' must have a persisted ID.`);
  }
}
function inferNativeListConditionGroup(op) {
  if (op === "isNull" || op === "isNotNull")
    return "general";
  const value3 = nativeListObject(op);
  if (value3.startsWith("s.") || ["startWith", "endWith", "contains", "notContains"].includes(value3))
    return "string";
  if (value3.startsWith("n."))
    return "number";
  if (value3.startsWith("b."))
    return "boolean";
  if (value3.startsWith("dt."))
    return "datetime";
  return "";
}
var nativeListDefinitionComparisonOptions = Object.freeze({ ...resolveNativeJsonSerializerPolicy("context"), defaultIgnoreCondition: "when-writing-default" });
function changedNativeListDefinitionValue(current, previous, type3, hashContext) {
  const comparisonType = { ...type3, serializerOptions: nativeListDefinitionComparisonOptions };
  return !NativeJsonDomNode.deepEquals(NativeJsonDomNode.serializeToNode(current, comparisonType, hashContext), NativeJsonDomNode.serializeToNode(previous, comparisonType, hashContext));
}
function nativeListFormBinding(layout2, action2) {
  return layout2.valueKind === "Object" ? layout2.tryGetProperty(action2) ?? null : null;
}
function nativeListFormBindingsChanged(current, previous, hashContext) {
  return previous === null || ["add", "edit", "view"].some((action2) => changedNativeListDefinitionValue(nativeListFormBinding(nativeListObject(current).LayoutView, action2), nativeListFormBinding(previous.LayoutView, action2), { ...nativeJsonDomTypes.element, jsonType: { kind: "json-element", nullable: true } }, hashContext));
}
var long2 = { kind: "int64" };
var int3 = { kind: "int32" };
var text16 = { kind: "string" };
var triggerMembers = [{ name: "Id", type: long2 }, { name: "CategoryId", type: { ...long2, nullable: true } }, ...["Type", "SendType", "Status"].map((name) => ({ name, type: int3 }))];
var nativeListTriggerBindingJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.DataListDefinitionValidator+TriggerBinding", constructorParameters: true, members: triggerMembers };
var nativeListReminderMetadataJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataList.DataListDefinitionValidator+ReminderMetadata", constructorParameters: true, members: [
  triggerMembers[0],
  { name: "Title", type: text16 },
  ...triggerMembers.slice(1, 4),
  ...["From", "Subject", "Content"].map((name) => ({ name, type: text16 })),
  triggerMembers[4]
] };
function nativeListNotificationMetadata(notifications) {
  return [...nativeListEnumerable(notifications)].sort((left, right) => left === null ? right === null ? 0 : -1 : right === null ? 1 : left.ID < right.ID ? -1 : left.ID > right.ID ? 1 : 0).map((notification3) => notification3 === null ? null : {
    Id: notification3.ID,
    Title: notification3.Title,
    CategoryId: notification3.CategoryID,
    Type: notification3.Type,
    SendType: notification3.SendType,
    From: notification3.From,
    Subject: notification3.Subject,
    Content: notification3.Content,
    Status: notification3.Status
  });
}
function nativeListTriggerBindings(notifications) {
  return [...nativeListEnumerable(notifications)].filter((value3) => value3 !== null && value3.CategoryID !== null && value3.CategoryID > 1n).map(nativeListObject).sort((left, right) => left.ID < right.ID ? -1 : left.ID > right.ID ? 1 : 0).map((notification3) => ({ Id: notification3.ID, CategoryId: notification3.CategoryID, Type: notification3.Type, SendType: notification3.SendType, Status: notification3.Status }));
}
function isNativePlatformBuiltInListField(listType, field3) {
  return nativeListObject(field3).IsSystem || listType === 16 && ["Title", "ParentID", "Type", "FileSize", "Extension", "UniqueName", "FileInfo", "ListDataID", "CreatedBy", "ModifiedBy", "Created", "Modified"].includes(field3.InternalName ?? "");
}
function requireUniqueNativeListFields(fields2, selector, property7) {
  const groups = /* @__PURE__ */ new Map();
  for (const value3 of nativeListEnumerable(fields2)) {
    const key2 = selector(nativeListObject(value3)), normalized = key2 === null ? null : ordinalIgnoreCaseKey(key2), group4 = groups.get(normalized);
    if (group4 === void 0)
      groups.set(normalized, { key: key2, count: 1 });
    else
      group4.count++;
  }
  const duplicate3 = [...groups.values()].find((group4) => group4.count > 1)?.key ?? null;
  if (duplicate3 !== null)
    invalidState3(`fields[].${property7} must be unique; duplicate value '${duplicate3}' was found.`);
}
function validateNativeListFieldIdentities(fields2, portalUserBaseline, hashContext) {
  const values3 = notNull4(fields2, "fields");
  for (const [index3, value3] of values3.entries()) {
    const field3 = value3 ?? invalidState3(`fields[${index3}] is required.`);
    for (const [property7, text58] of [["Type", field3.Type], ["DisplayName", field3.DisplayName], ["FieldID", field3.FieldId], ["FieldName", field3.FieldName], ["FieldType", field3.FieldType], ["InternalName", field3.InternalName]])
      requireNativeListDefinitionText(text58, `fields[${index3}].${property7}`);
    if (field3.Rules.valueKind !== "Object") {
      const previous = portalUserBaseline === null ? null : singleNativeDataListField(portalUserBaseline, (old) => old.FieldId === field3.FieldId);
      if (previous === null || changedNativeListDefinitionValue(field3, previous, { clrType: "Akmii.AIBuilder.Engine.Context.DataListFieldDefinition", jsonType: nativeDataListFieldDefinitionJsonType }, hashContext))
        invalidState3(`fields[${index3}].Rules must be a JSON object.`);
    }
  }
}
export { normalizeNativeDataListFieldDefaultValue, validateNativeDataListFieldDefaultValue, singleNativeDataListField, isProtectedNativeDataListField, nativeReportViewPlanJsonType, resolveNativeDataListLayoutFieldName, bindNativeDataListViewDescriptor, validateNativeDataListFormReferences, createNativeDataListViewDescriptor, normalizeNativeDataListFileTypeRestrictions, normalizeNativeDataListFieldLookupAddition, normalizeNativeDataListFieldRoundedTo, normalizeNativeDataListFieldDisplayThousandths, normalizeNativeDataListFieldListVariables, inferNativeListConditionGroup, validateAllNativeDataListForms, configureCompleteNativeReportViewDraftSchema, isNativeFormAnalyticsControlType, requireNativeLayoutValue, validateNativeDataListLayout, validateAllNativeDataListLayouts, sameNativeDefaultViews, nativeDataListLayoutDefinitionValidator, nativeLibraryDefaultFieldsSamplePath, selectNativeDataListDefaultViewFields, nativeDataListBusinessFields, nativeDataListDefaultMobilePosition, nativeDataListDefaultViewColumns, nativeReportViewSortJsonType, nativeReportViewReaderJsonType, nativeReportViewSettingJsonType, nativeReportViewFilterConditionJsonType, nativeReportViewFilterGroupJsonType, nativeReportViewFilterTermJsonType, nativeReportViewPlansJsonType, readCompleteNativeReportViewPlans, writeCompleteNativeReportViewPlan, normalizeCompleteNativeReportViewTitles, completeNativeReportViewChildRequirement, completeNativeReportViewsForLayoutEditing, applyCompleteNativeReportViewFormMetadata, completeNativeReportViewFieldBindingPaths, validateCompleteNativeReportViewSetting, applyNativeFormControlPresentationDefaults, setNativeFormControlOneRow, setNativeFormControlColumnSpan, completeNativeReportViewFilterOperator, completeNativeReportViewReferences, validateCompleteNativeReportViewPlans, validateCompleteNativeReportViewTable, validateCompleteNativeReportViewDraft, nativeRowColorHasMultiple, nativeRowColorIsEncrypted, nativeRowColorEffectiveType, nativeRowColorAllowedComparisons, requiredNativeRowColorString, optionalNativeRowColorId, isNativeRowColorHex, normalizeNativeRowColorCondition, normalizeNativeRowColors, validateCompleteNativeReportViewResults, validateCompleteNativeReportViewResult, validateCompleteNativeReportViewResultCore, createCompleteNativeFormReportState, normalizeCompleteNativeFormReportRequirement, readCompleteNativeFormReportRequirementString, createCompleteNativeFormReportRootRequirements, nativeFormReportRequirementsJsonType, nativeFormReportStateJsonType, readCompleteNativeFormReportRequirements, writeCompleteNativeFormReportRequirements, readCompleteNativeFormReportState, writeCompleteNativeFormReportState, getCompleteNativeFormReportStateDefinition, withCompleteNativeFormReportStateDefinition, resolveNativeDataListLayoutField, NativeDataListLayoutConfiguration, nativeFormReportLayoutContinuationStateJsonType, readCompleteNativeFormReportLayoutContinuation, nativeFormReportLayoutIntentJsonType, isNativeUnconfiguredListInfoLayoutView, allowsNativeUnconfiguredListInfoLayoutView, validateNativeListInfoLayoutView, validateNativeDataListInfo, ensureNativeDataListFieldCreatePlaceholder, NativeDataListFieldRulesValidationError, validateNativeNewLookupSource, createNativeDataListAllowedFieldRules, nativeDataListFieldRuleContractJsonType, nativeDataListFieldRulesValidationDetailsJsonType, nativeDataListFieldRulesAreEmpty, validateNativeDataListFieldRulesDocument, getNativeDataListFormIds, validateNativeDataListFormReferencesByIds, validateNativeFormControlTypeName, resolveNativeFormControlAgentType, nativeFormSchemaTypesContain, parseNativeFormControlRequest, parseNativeFormControlBuildContract, isNativeFormAgentProperty, applyNativeFormControlOverrides, publishNativeFormControlNode, buildNativeFormCodeInitialDefinition, buildNativeFormFormulaInitialDefinition, parseNativeFormSpecialPropertyArtifact, applyNativeFormControlRunContextDefaults, requiredNativeFormControlVariableType, validateNativeFormControlWorkflowBinding, prepareNativeFormControlReplacement, requireNativeListDefinitionText, validateNativeListNotifications, validateNativeListFlowMappings, validateNativeListPublicForms, validateNativeCompletedListWorkflowAssociations, nativeListDefinitionComparisonOptions, changedNativeListDefinitionValue, nativeListFormBinding, nativeListFormBindingsChanged, nativeListTriggerBindingJsonType, nativeListReminderMetadataJsonType, nativeListNotificationMetadata, nativeListTriggerBindings, isNativePlatformBuiltInListField, requireUniqueNativeListFields, validateNativeListFieldIdentities };
