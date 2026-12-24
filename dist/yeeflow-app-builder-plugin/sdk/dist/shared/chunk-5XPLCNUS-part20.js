import "./chunk-5XPLCNUS-part19.js";
import { serializeNativeJson, NativeJsonDictionary, deserializeNativeJson } from "./chunk-5XPLCNUS-part6.js";
import { nativeContextScopeChainJsonType } from "./chunk-5XPLCNUS-part15.js";
import { nativeBuilderImageAttachmentJsonType, nativeApplicationScopeJsonType, nativeServicePortalUserFieldChangeJsonType, serializeNativeExpressionReferenceHtml } from "./chunk-5XPLCNUS-part19.js";
import { NativeChildRuntimeError, isBuilderWhitespace, trimBuilderWhitespace, NativeJsonDecimalValue, ProtocolError, NativeRegexOptions, parseNativeSchemaRegex, nativeRegexWord, NativeJsonElement, ordinalIgnoreCaseKey } from "./chunk-5XPLCNUS-part0.js";
import { nativeListObject, anyNativeListSequence, nativeListEnumerable, filterSequence, mapNativeListSequence, readNativeListAgentContextFrame, nativeListAgentFrameFromDefinition, resolveNativeDataListFormField } from "./chunk-5XPLCNUS-part11.js";
import { NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomObject, NativeJsonDomArray, NativeJsonDomNode } from "./chunk-5XPLCNUS-part7.js";
import { resolveNativeDataListLayoutFieldName, bindNativeDataListViewDescriptor, validateNativeDataListFormReferences, createNativeDataListViewDescriptor, normalizeNativeDataListFieldDefaultValue, validateNativeDataListFieldDefaultValue, normalizeNativeDataListFileTypeRestrictions, normalizeNativeDataListFieldLookupAddition, normalizeNativeDataListFieldRoundedTo, normalizeNativeDataListFieldDisplayThousandths, normalizeNativeDataListFieldListVariables, inferNativeListConditionGroup } from "./chunk-5XPLCNUS-part17.js";
import { applyViewQueryChanges } from "./chunk-5XPLCNUS-part8.js";
import { DATA_LIST_FIELD_METADATA, nativeFormulaWorkflowFrameJsonType } from "./chunk-5XPLCNUS-part9.js";
import { isNativeInitialCurrentUserDefault, ensureNativeInitialRadioColorChoices } from "./chunk-5XPLCNUS-part18.js";
import { nativeListRemindRuleInfoJsonType, NativeFormJsonPointer } from "./chunk-5XPLCNUS-part16.js";
import { akAgentListFieldValueType } from "./chunk-5XPLCNUS-part4.js";


// dist/core/domains/app/native-service-portal-context-json.js
var ns5 = "Akmii.AIBuilder.Engine.Context.";
var string32 = { kind: "string" };
var element12 = { kind: "json-element" };
var nullableElement4 = { kind: "json-element", nullable: true };
var array16 = (value3) => ({ kind: "array", element: value3, collection: "System.Collections.Generic.IReadOnlyList`1" });
var dictionary3 = (value3, ordinal10 = false) => ({ kind: "dictionary", value: value3, collection: "System.Collections.Generic.IReadOnlyDictionary`2", ...ordinal10 ? { comparer: "ordinal" } : {} });
var NativePortalUserFormOperation = class {
  Title;
  Bindings;
  IsNew;
  constructor(Title, Bindings = null, IsNew = true) {
    this.Title = Title;
    this.Bindings = Bindings;
    this.IsNew = IsNew;
  }
};
function readNativePortalUserFormOperation(value3) {
  if (value3.valueKind === "String")
    return new NativePortalUserFormOperation(value3.getString());
  const title = value3.getProperty("title").getString();
  const bindings = value3.tryGetProperty("bindings")?.clone() ?? null;
  const isNew = value3.tryGetProperty("isNew");
  return new NativePortalUserFormOperation(title, bindings, isNew === void 0 || isNew.getBoolean());
}
var operationWriteType = { kind: "object", name: ns5 + "PortalUserFormOperation", members: [
  { name: "Title", jsonName: "title", type: string32, ignore: "never" },
  { name: "IsNew", jsonName: "isNew", type: { kind: "boolean" }, ignore: "never" },
  { name: "Bindings", jsonName: "bindings", type: nullableElement4, ignore: "null" }
] };
function writeNativePortalUserFormOperation(value3, options) {
  return serializeNativeJson(value3, operationWriteType, options);
}
var nativePortalUserFormOperationJsonType = {
  kind: "parse-value-converter",
  name: ns5 + "PortalUserFormOperation",
  valueType: "reference",
  handleNull: false,
  writerOperations: { serializeMembers: [], directMembers: ["Title", "IsNew", "Bindings"] },
  converter: {
    Read: (value3) => readNativePortalUserFormOperation(value3),
    Write: (value3, options) => writeNativePortalUserFormOperation(value3, options)
  }
};
var NativeServicePortalResumeDefinition = class {
  ResumeState;
  constructor(ResumeState) {
    this.ResumeState = ResumeState;
  }
};
var NativeServicePortalExecutionInput = class {
  Requirements;
  ApprovedDesign;
  constructor(Requirements, ApprovedDesign) {
    this.Requirements = Requirements;
    this.ApprovedDesign = ApprovedDesign;
  }
};
function createNativeServicePortalAgentJsonTypes(dependencies) {
  const Requirements = { kind: "object", name: ns5 + "ServicePortalAgentRequirements", members: [
    { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: { Frames: [] } },
    { name: "Context", type: dictionary3(element12, true), defaultValue: new NativeJsonDictionary(element12) },
    { name: "ExistingPortal", type: dependencies.PortalDefinition },
    { name: "UploadedImages", type: array16(nativeBuilderImageAttachmentJsonType), defaultValue: [] },
    { name: "ApprovedDomain", type: string32 },
    { name: "ApprovedType", type: { kind: "int32", nullable: true } },
    { name: "ApprovedStatus", type: { kind: "int32", nullable: true } },
    { name: "ApprovedSections", type: dependencies.Sections }
  ] };
  const State = { kind: "object", name: ns5 + "ServicePortalAgentState", members: [
    { name: "PortalConfiguration", jsonName: "portalConfiguration", type: dependencies.PortalDefinition },
    { name: "AppliedChildArtifacts", type: dictionary3(string32, true), defaultValue: new NativeJsonDictionary(string32) },
    { name: "PendingForms", type: dictionary3(nativePortalUserFormOperationJsonType, true), defaultValue: new NativeJsonDictionary(nativePortalUserFormOperationJsonType) },
    { name: "UserFormIds", type: dictionary3(string32), defaultValue: new NativeJsonDictionary(string32) },
    { name: "CompletedUserFormKeys", type: array16(string32), defaultValue: [] },
    { name: "ExecutionScope", type: nativeApplicationScopeJsonType },
    { name: "SavedConfiguration", type: dependencies.PortalDefinition },
    { name: "NativeCreation", type: dependencies.PortalDefinition },
    { name: "NativeCreateStarted", type: { kind: "boolean" } },
    { name: "InitializationInput", type: nullableElement4 },
    { name: "SectionInputs", type: dictionary3(element12), defaultValue: new NativeJsonDictionary(element12) },
    { name: "DeferredSectionInputs", type: dictionary3(element12), defaultValue: new NativeJsonDictionary(element12) },
    { name: "PendingWrites", type: dictionary3(element12), defaultValue: new NativeJsonDictionary(element12) },
    { name: "ScopedResourceWrite", type: { kind: "boolean" }, ignore: "default" },
    { name: "SavedObjects", type: array16(dependencies.SavedObject), defaultValue: [] },
    { name: "ExecutionResult", type: dependencies.ExecutionResult }
  ] };
  return {
    ...dependencies,
    ImageAttachment: nativeBuilderImageAttachmentJsonType,
    Requirements,
    State,
    ResumeDefinition: { kind: "object", name: ns5 + "ServicePortalResumeDefinition", constructorParameters: true, members: [{ name: "ResumeState", type: State }] },
    ExecutionInput: { kind: "object", name: ns5 + "ServicePortalExecutionInput", constructorParameters: true, members: [{ name: "Requirements", type: Requirements }, { name: "ApprovedDesign", type: string32 }] }
  };
}
function readNativeServicePortalAgentRequirements(json6, types3) {
  return deserializeNativeJson(json6, types3.Requirements, "context");
}
function writeNativeServicePortalAgentRequirements(value3, types3) {
  return serializeNativeJson(value3, types3.Requirements, "context");
}
function readNativeServicePortalAgentState(json6, types3) {
  return deserializeNativeJson(json6, types3.State, "context");
}
function writeNativeServicePortalAgentState(value3, types3) {
  return serializeNativeJson(value3, types3.State, "context");
}

// dist/core/domains/list/native-form-bindings.js
function argument23(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var NativeDataListFormBindings = class {
  static Apply(display2, action2, formId, openType, modalSize, allowCurrent = true) {
    if (action2 !== "add" && action2 !== "edit" && action2 !== "view")
      argument23("Form bindings support add, edit and view only.");
    if (formId !== null && isBuilderWhitespace(formId))
      argument23("Form LayoutID must be non-empty.");
    if (openType !== null && !["current", "modal", "slide", "new"].includes(openType) || !allowCurrent && openType === "current")
      argument23("Invalid form opentype.");
    if (modalSize !== null && (modalSize < -1 || modalSize > 3))
      argument23("Invalid form modalsize.");
    if (formId !== null)
      nativeListObject(display2).set(action2, NativeJsonDomValue.create(formId, nativeJsonDomTypes.string));
    if (openType !== null)
      this.Options(display2, "opentype").set(action2, NativeJsonDomValue.create(openType, nativeJsonDomTypes.string));
    if (modalSize !== null)
      this.Options(display2, "modalsize").set(action2, NativeJsonDomValue.create(modalSize, nativeJsonDomTypes.int32));
  }
  static Options(display2, name) {
    const current = nativeListObject(display2).get(name);
    if (current === null) {
      const options = new NativeJsonDomObject(void 0, void 0, display2.hashContext);
      display2.set(name, options);
      return options;
    }
    return current instanceof NativeJsonDomObject ? current : argument23(`Existing LayoutView.${name} must be an object.`);
  }
  static ValidateRequired(layout2) {
    if (layout2.valueKind !== "Object")
      throw new NativeChildRuntimeError("AIExecutionStateException", "listInfo.LayoutView must be a JSON object.", "AI_EXECUTION_INVALID_STATE");
    for (const name of ["add", "edit", "view"]) {
      const view3 = layout2.tryGetProperty(name);
      if (view3 === void 0 || view3.valueKind !== "String" || isBuilderWhitespace(view3.getString() ?? ""))
        throw new NativeChildRuntimeError("AIExecutionStateException", `listInfo.LayoutView.${name} must be a non-empty string.`, "AI_EXECUTION_INVALID_STATE");
    }
  }
};

// dist/core/domains/app/native-service-portal-user-contract.js
function argument24(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalid27(message2, inner) {
  const error2 = new NativeChildRuntimeError("InvalidDataException", message2);
  if (inner !== void 0)
    error2.cause = inner;
  throw error2;
}
var blank8 = (value3) => value3 === null || isBuilderWhitespace(value3);
function* objects(values3) {
  for (const value3 of values3)
    if (value3 instanceof NativeJsonDomObject)
      yield value3;
}
var stringNode2 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
var NativeServicePortalUserContract = class {
  HashContext;
  Primitives;
  static SamplePath = "samples/app/service-portal/portal-user.json";
  constructor(HashContext, Primitives) {
    this.HashContext = HashContext;
    this.Primitives = Primitives;
  }
  Create(sample2, portalId, appId, ids) {
    const users = nativeListObject(sample2).deepClone().asObject(), list8 = nativeListObject(users.get("List")).asObject();
    list8.set("ListID", stringNode2(portalId));
    list8.set("Title", stringNode2(`__external_portal_user-${this.Primitives.NewGuidN()}__`));
    const ext = new NativeJsonDomObject(void 0, void 0, this.HashContext);
    ext.set("id", NativeJsonDomValue.create(this.Primitives.ParseInt64Invariant(portalId), nativeJsonDomTypes.int64));
    list8.set("ExtPortal", ext);
    const fieldIds = this.Primitives.CreateOrdinalStringDictionary();
    for (const field3 of objects(nativeListObject(users.get("Fields")).asArray())) {
      const oldId = nativeListObject(field3.get("FieldID")).getValue(nativeJsonDomTypes.string);
      const id11 = nativeListObject(oldId).startsWith("-") ? oldId : nativeListObject(ids).NextStringId();
      fieldIds.Add(oldId, id11);
      field3.set("FieldID", stringNode2(id11));
      if (!oldId.startsWith("-")) {
        field3.set("AppID", NativeJsonDomValue.create(appId, nativeJsonDomTypes.int32));
        field3.set("ListID", stringNode2(portalId));
      }
    }
    const view3 = nativeListObject(nativeListObject(users.get("Layouts")).get(0)).asObject();
    view3.set("LayoutID", stringNode2(nativeListObject(ids).NextStringId()));
    for (const column2 of objects(nativeListObject(nativeListObject(view3.get("LayoutView")).get("layout")).asArray())) {
      const key2 = nativeListObject(column2.get("FieldID")).getValue(nativeJsonDomTypes.string);
      column2.set("FieldID", stringNode2(fieldIds.Get(key2)));
    }
    for (const query of objects(nativeListObject(nativeListObject(view3.get("LayoutView")).get("query")).asArray())) {
      const key2 = nativeListObject(query.get("ID")).getValue(nativeJsonDomTypes.string);
      query.set("ID", stringNode2(fieldIds.Get(key2)));
    }
    const formId = nativeListObject(ids).NextStringId();
    list8.set("LayoutView", this.Primitives.SerializeInitialBindings({
      add: formId,
      edit: formId,
      view: formId,
      opentype: { view: "slide" },
      modalsize: { add: 2, edit: 2, view: 2 }
    }));
    return users;
  }
  Apply(users, supplied, creating = true) {
    if (!(supplied instanceof NativeJsonDomObject))
      argument24("PortalUser must be an object.");
    if (anyNativeListSequence(supplied, (pair) => pair[0] !== "LayoutView"))
      argument24("The PortalUser view patch accepts only LayoutView.");
    const fields2 = this.Primitives.ToDictionaryOrdinal(objects(nativeListObject(nativeListObject(users).get("Fields")).asArray()), (field3) => nativeListObject(field3.get("FieldName")).getValue(nativeJsonDomTypes.string));
    const layouts = users.get("Layouts"), first2 = layouts instanceof NativeJsonDomArray && layouts.count > 0 ? layouts.getAt(0) : null;
    const candidate2 = first2?.get("LayoutView"), layoutView = candidate2 instanceof NativeJsonDomObject ? candidate2 : null;
    const previousView = layoutView?.deepClone().asObject() ?? null;
    const suppliedView = supplied.tryGetPropertyValue("LayoutView");
    if (suppliedView.found) {
      const patch = suppliedView.value;
      if (!(patch instanceof NativeJsonDomObject) || anyNativeListSequence(patch, (pair) => pair[0] !== "layout" && pair[0] !== "query"))
        argument24("PortalUser.LayoutView accepts only layout and query changes.");
      for (const [name, value3] of patch) {
        if (!(value3 instanceof NativeJsonDomArray))
          argument24(`PortalUser.LayoutView.${name} must be an array.`);
        if (layoutView === null)
          argument24("PortalUser has no editable view.");
        layoutView.set(name, value3.deepClone());
      }
    }
    let typedFields = null;
    for (const collection of ["layout", "query"]) {
      const changedView = supplied.get("LayoutView"), replaced = changedView instanceof NativeJsonDomObject && changedView.containsKey(collection);
      const descriptors = layoutView?.get(collection);
      if (!(descriptors instanceof NativeJsonDomArray))
        continue;
      let order = 0;
      const mobilePositions = /* @__PURE__ */ new Set();
      for (const item3 of descriptors) {
        order = order + 1 | 0;
        if (!replaced)
          continue;
        if (!(item3 instanceof NativeJsonDomObject))
          argument24(`PortalUser.LayoutView.${collection} must reference existing FieldNames.`);
        const nameValue = item3.get("FieldName");
        if (!(nameValue instanceof NativeJsonDomValue))
          argument24(`PortalUser.LayoutView.${collection} must reference existing FieldNames.`);
        const readName = nameValue.tryGetValue(nativeJsonDomTypes.string);
        if (!readName.success)
          argument24(`PortalUser.LayoutView.${collection} must reference existing FieldNames.`);
        const name = readName.value, lookup2 = fields2.TryGetValue(name);
        if (!lookup2.found)
          argument24(`PortalUser.LayoutView.${collection} must reference existing FieldNames.`);
        const field3 = nativeListObject(lookup2.value), labelKey = collection === "layout" ? "DisplayName" : "Name";
        const old = previousView?.get(collection);
        const original = old instanceof NativeJsonDomArray ? this.Primitives.SingleOrDefault(objects(old), (entry) => (entry.get("FieldName")?.toString() ?? null) === name) : null;
        if (!creating && original !== null) {
          for (const [key2, value3] of original)
            if (!item3.containsKey(key2))
              item3.set(key2, value3?.deepClone() ?? null);
          continue;
        }
        if (item3.get(labelKey) === null)
          item3.set(labelKey, nativeListObject(field3.get("DisplayName")).deepClone());
        if (typedFields === null)
          typedFields = this.Primitives.DeserializeFields(nativeListObject(users.get("Fields")));
        const referencedField = resolveNativeDataListLayoutFieldName(name, typedFields, false);
        bindNativeDataListViewDescriptor(item3, referencedField, collection === "query");
        if (collection === "layout") {
          if (item3.get("Show") === null)
            item3.set("Show", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
          if (item3.get("Order") === null)
            item3.set("Order", NativeJsonDomValue.create(order, nativeJsonDomTypes.int32));
          if (item3.get("Mobile") === null)
            item3.set("Mobile", NativeJsonDomValue.create(0, nativeJsonDomTypes.int32));
          const mobile = item3.get("Mobile");
          if (!(mobile instanceof NativeJsonDomValue))
            argument24("Mobile must be 0 or a unique position 1–5.");
          const parsed = mobile.tryGetValue(nativeJsonDomTypes.int32), position = parsed.value;
          if (!parsed.success || position < 0 || position > 5 || position > 0 && mobilePositions.has(position))
            argument24("Mobile must be 0 or a unique position 1–5.");
          if (position > 0)
            mobilePositions.add(position);
        } else {
          item3.set("Rules", nativeListObject(field3.get("Rules")).deepClone());
          item3.set("InternalName", nativeListObject(field3.get("InternalName")).deepClone());
        }
      }
    }
  }
  BindForm(list8, formId, bindings) {
    if (bindings === null || bindings.valueKind === "Null")
      return list8;
    if (bindings.valueKind !== "Object")
      invalid27("PortalUser form bindings must be an object.");
    const display2 = NativeJsonDomNode.parse(nativeListObject(list8).LayoutView.getRawText(), void 0, {}, this.HashContext)?.asObject() ?? new NativeJsonDomObject(void 0, void 0, this.HashContext);
    try {
      for (const action2 of bindings.enumerateObject()) {
        if (action2.value.valueKind !== "Object")
          argument24("PortalUser form bindings must contain action objects.");
        let openType = null, modalSize = null;
        for (const option of action2.value.enumerateObject()) {
          if (option.name === "opentype" || option.name === "modalsize") {
            const existing = display2.get(option.name), previous = existing instanceof NativeJsonDomObject ? existing.get(action2.name) : null;
            if (previous !== null && NativeJsonDomNode.deepEquals(previous, NativeJsonDomNode.parse(option.value.getRawText(), void 0, {}, this.HashContext)))
              continue;
          }
          if (option.name === "opentype" && option.value.valueKind === "String")
            openType = option.value.getString();
          else if (option.name === "modalsize" && option.value.valueKind === "Number") {
            const parsed = this.Primitives.TryGetInt32(option.value);
            if (!parsed.Success)
              argument24("Unsupported form display option or value.");
            modalSize = parsed.Value;
          } else
            argument24("Unsupported form display option or value.");
        }
        NativeDataListFormBindings.Apply(display2, action2.name, formId, openType, modalSize, false);
      }
    } catch (error2) {
      if (!this.Primitives.ExceptionIs(error2, "ArgumentException"))
        throw error2;
      invalid27(this.Primitives.ExceptionMessage(error2), error2);
    }
    return { ...list8, LayoutView: this.Primitives.SerializeJsonObjectToElement(display2) };
  }
  Validate(users, portalId, requireForms) {
    if (nativeListObject(users).List === null) {
      if (nativeListObject(users.Fields).length !== 0 || nativeListObject(users.Layouts).length !== 0 || nativeListObject(users.Forms).length !== 0)
        invalid27("/PortalUser/List is required for a populated user package.");
      return;
    }
    const list8 = nativeListObject(users.List);
    if (blank8(list8.ListId) || list8.ListId !== portalId || list8.Type !== 128 || list8.Flags !== 2 || list8.Status !== 1 || blank8(list8.Title) || !nativeListObject(list8.Title).startsWith("__external_portal_user-") || !nativeListObject(list8.Title).endsWith("__") || !list8.IsVerRecord || list8.HasComment || !list8.IsItemPerm || list8.IsBreakInherit !== false)
      invalid27("/PortalUser/List must use the portal identity and fixed Type 128 settings.");
    const requiredFields = ["Name_CN", "SPAccount", "Email", "Photo", "LastLoginTime", "ListDataID", "CreatedBy", "ModifiedBy", "Created", "Modified"];
    if (this.Primitives.Count(users.Fields, (field3) => nativeListObject(field3).IsSystem) !== requiredFields.length || requiredFields.some((name) => !anyNativeListSequence(users.Fields, (field3) => nativeListObject(field3).IsSystem && nativeListObject(field3).FieldName === name)) || anyNativeListSequence(users.Fields, (field3) => blank8(nativeListObject(field3).FieldId) || nativeListObject(field3).IsSystem && nativeListObject(field3).IsUnique || blank8(nativeListObject(field3).DisplayName)))
      invalid27("/PortalUser/Fields must preserve the complete sample system-field set.");
    if (anyNativeListSequence(users.Fields, (field3) => nativeListObject(field3).Rules.valueKind !== "Object") || new Set([...nativeListEnumerable(users.Fields)].map((field3) => nativeListObject(field3).FieldId)).size !== nativeListObject(users.Fields).length)
      invalid27("/PortalUser/Fields requires unique FieldIDs and object Rules.");
    const layout2 = nativeListObject(users.Layouts).length === 1 ? users.Layouts[0] : null;
    if (layout2 == null || layout2.Type !== 0 || layout2.IsDefault || layout2.IsItemPerm)
      invalid27("/PortalUser/Layouts requires exactly one Type 0 view with IsDefault=false and IsItemPerm=false.");
    const ext = layout2.Ext1;
    if (blank8(layout2.LayoutId) || ext === null || ext.valueKind !== "Object" || [...ext.enumerateObject()].length !== 2)
      invalid27("/PortalUser/Layouts requires a LayoutID and fixed displayStyle=1, ShowTable=true.");
    const style = ext.tryGetProperty("displayStyle");
    if (style === void 0)
      invalid27("/PortalUser/Layouts requires a LayoutID and fixed displayStyle=1, ShowTable=true.");
    const parsedStyle = this.Primitives.TryGetInt32(style);
    if (!parsedStyle.Success || parsedStyle.Value !== 1)
      invalid27("/PortalUser/Layouts requires a LayoutID and fixed displayStyle=1, ShowTable=true.");
    const showTable = ext.tryGetProperty("ShowTable");
    if (showTable === void 0 || showTable.valueKind !== "True")
      invalid27("/PortalUser/Layouts requires a LayoutID and fixed displayStyle=1, ShowTable=true.");
    const view3 = layout2.LayoutView;
    if (view3.valueKind !== "Object" || anyNativeListSequence(view3.enumerateObject(), (property7) => !["layout", "query", "sort", "filter"].includes(property7.name)))
      invalid27("/PortalUser/Layouts/LayoutView supports layout, query, sort and filter only.");
    for (const name of ["layout", "query", "sort", "filter"]) {
      const values3 = view3.tryGetProperty(name);
      if (values3 === void 0 || values3.valueKind !== "Array")
        invalid27(`/PortalUser/Layouts/LayoutView/${name} must be an array.`);
    }
    const fields2 = this.Primitives.ToDictionaryOrdinal(nativeListEnumerable(users.Fields), (field3) => nativeListObject(field3).FieldName);
    if (view3.getProperty("sort").getArrayLength() !== 0 || view3.getProperty("filter").getArrayLength() !== 0)
      invalid27("PortalUser sort and filter must remain fixed empty arrays.");
    const mobilePositions = /* @__PURE__ */ new Set();
    for (const collection of ["layout", "query"])
      for (const descriptor2 of view3.getProperty(collection).enumerateArray()) {
        if (descriptor2.valueKind !== "Object")
          invalid27("/PortalUser/Layouts contains an unknown field reference.");
        const name = descriptor2.tryGetProperty("FieldName");
        if (name === void 0 || name.valueKind !== "String")
          invalid27("/PortalUser/Layouts contains an unknown field reference.");
        const read7 = fields2.TryGetValue(name.getString());
        if (!read7.found)
          invalid27("/PortalUser/Layouts contains an unknown field reference.");
        const id11 = descriptor2.tryGetProperty(collection === "layout" ? "FieldID" : "ID");
        if (id11 === void 0 || id11.valueKind !== "String" || id11.getString() !== nativeListObject(read7.value).FieldId)
          invalid27("/PortalUser/Layouts contains an unknown field reference.");
        if (collection === "layout") {
          const mobile = descriptor2.tryGetProperty("Mobile");
          if (mobile !== void 0) {
            const parsed = this.Primitives.TryGetInt32(mobile), position = parsed.Value;
            if (!parsed.Success || position < 0 || position > 5 || position > 0 && mobilePositions.has(position))
              invalid27("/PortalUser/Layouts Mobile must be 0 or a unique position 1–5.");
            if (position > 0)
              mobilePositions.add(position);
          }
        }
      }
    try {
      NativeDataListFormBindings.ValidateRequired(list8.LayoutView);
      validateNativeDataListFormReferences(list8, users.Forms);
      if (requireForms && nativeListObject(users.Forms).length === 0)
        invalid27("/PortalUser/Forms must contain the completed default form before saving.");
    } catch (error2) {
      if (!this.Primitives.ExceptionIs(error2, "AIExecutionStateException"))
        throw error2;
      invalid27(this.Primitives.ExceptionMessage(error2), error2);
    }
  }
};

// dist/core/domains/app/native-service-portal-user-view.js
function readNativeServicePortalUserFieldChanges(sections) {
  const fields2 = nativeListObject(sections).UserFields;
  return fields2 === null ? [] : deserializeNativeJson(fields2.getRawText(), { kind: "array", element: nativeServicePortalUserFieldChangeJsonType }, "context") ?? [];
}
function applyNativeServicePortalUserViewPatch(users, layoutView, sections, creating, contract3) {
  const invalid50 = () => {
    throw new NativeChildRuntimeError("InvalidDataException", "The native PortalUser fields and single Type 0 view are required.");
  };
  if (nativeListObject(users).get("List")?.get("Type")?.getValue(nativeJsonDomTypes.int32) !== 128)
    invalid50();
  const fields2 = users.get("Fields");
  if (!(fields2 instanceof NativeJsonDomArray))
    invalid50();
  const layouts = users.get("Layouts");
  if (!(layouts instanceof NativeJsonDomArray) || layouts.count !== 1)
    invalid50();
  if (layouts.getAt(0)?.get("Type")?.getValue(nativeJsonDomTypes.int32) !== 0)
    invalid50();
  const patch = nativeListObject(NativeJsonDomNode.parse(layoutView.getRawText(), void 0, {}, contract3.HashContext)).asObject();
  const additions = new Set(sections === null ? [] : readNativeServicePortalUserFieldChanges(sections).filter((field3) => nativeListObject(field3).FieldName === null).map((field3) => nativeListObject(field3).InternalName));
  const resolveReference = (value3) => {
    if (!value3.startsWith("ref:"))
      return value3;
    const internalName = value3.slice(4);
    const candidates2 = (function* () {
      for (const field4 of fields2)
        if (field4 instanceof NativeJsonDomObject)
          yield field4;
    })();
    const field3 = additions.has(internalName) ? contract3.Primitives.SingleOrDefault(candidates2, (item3) => (item3.get("InternalName")?.getValue(nativeJsonDomTypes.string) ?? null) === internalName) : null;
    return field3?.get("FieldName")?.getValue(nativeJsonDomTypes.string) ?? (() => {
      throw new NativeChildRuntimeError("InvalidDataException", `PortalUser view reference '${value3}' must identify an approved new field.`);
    })();
  };
  const queryChanges = patch.get("queryChanges");
  if (patch.containsKey("queryChanges")) {
    if (patch.containsKey("query"))
      throw new NativeChildRuntimeError("ArgumentException", "Use either queryChanges or query.");
    const current = layouts.getAt(0)?.get("LayoutView");
    if (!(current instanceof NativeJsonDomObject))
      throw new NativeChildRuntimeError("InvalidDataException", "PortalUser has no editable view.");
    const typed3 = nativeListObject(contract3.Primitives.DeserializeFields(fields2)).filter((field3) => field3 !== null);
    const saved = current.get("query");
    if (current.containsKey("query") && !(saved instanceof NativeJsonDomArray))
      throw new NativeChildRuntimeError("ArgumentException", "The existing query must be an array.");
    const create = (field3) => {
      const descriptor2 = createNativeDataListViewDescriptor(field3, true, contract3.HashContext);
      const original = contract3.Primitives.SingleOrDefault(fields2, (item3) => item3 instanceof NativeJsonDomObject && item3.get("FieldName")?.getValue(nativeJsonDomTypes.string) === field3.FieldName);
      descriptor2.set("InternalName", original?.get("InternalName")?.deepClone() ?? null);
      descriptor2.set("Rules", original?.get("Rules")?.deepClone() ?? null);
      return descriptor2;
    };
    const result3 = applyViewQueryChanges(queryChanges === null ? null : JSON.parse(queryChanges.toJsonString()), saved instanceof NativeJsonDomArray ? [...saved] : void 0, 128, typed3, (name) => resolveNativeDataListLayoutFieldName(resolveReference(name), typed3, false), create, (item3) => item3 instanceof NativeJsonDomObject ? item3.get("FieldName")?.getValue(nativeJsonDomTypes.string) : void 0, (item3) => nativeListObject(item3).deepClone(), (message2) => {
      throw new NativeChildRuntimeError("ArgumentException", message2);
    });
    const array19 = new NativeJsonDomArray(void 0, void 0, contract3.HashContext);
    for (const item3 of result3)
      array19.add(item3);
    current.set("query", array19);
    patch.remove("queryChanges");
  }
  for (const [, descriptors] of patch)
    if (descriptors instanceof NativeJsonDomArray) {
      for (const descriptor2 of descriptors)
        if (descriptor2 instanceof NativeJsonDomObject) {
          const value3 = descriptor2.get("FieldName")?.getValue(nativeJsonDomTypes.string);
          if (value3 == null || !value3.startsWith("ref:"))
            continue;
          descriptor2.set("FieldName", NativeJsonDomValue.create(resolveReference(value3), nativeJsonDomTypes.string));
        }
    }
  const changes = new NativeJsonDomObject(void 0, void 0, contract3.HashContext);
  changes.set("LayoutView", patch);
  contract3.Apply(users, changes, creating);
}

// dist/core/domains/app/native-service-portal-section-execution.js
function nativeServicePortalBasicInput(input2, hashContext, defaultSerialization) {
  const parsed = NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, hashContext);
  if (!(parsed instanceof NativeJsonDomObject))
    return input2;
  parsed.remove("PortalUser");
  const portal = parsed.get("Portal");
  if (portal instanceof NativeJsonDomObject) {
    portal.remove("Groups");
    portal.remove("Resource");
  }
  return defaultSerialization.SerializeDefaultNodeToElement(parsed);
}
function nativeServicePortalLegacyInputs(input2, hashContext, primitives) {
  const requests = primitives.CreateOrdinalElementDictionary();
  if (input2 === null || input2.valueKind !== "Object")
    return requests;
  const node3 = NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, hashContext);
  const entries2 = [
    ["groups", node3?.get("Portal")?.get("Groups") ?? null],
    ["resources", node3?.get("Portal")?.get("Resource") ?? null],
    ["user-view", node3?.get("PortalUser")?.get("LayoutView") ?? null]
  ];
  for (const [key2, value3] of entries2)
    if (value3 !== null)
      requests.Set(key2, primitives.SerializeDefaultNodeToElement(value3));
  return requests;
}
function nativeServicePortalAppliedInput(state2, section, hashContext, primitives) {
  const input2 = nativeListObject(nativeListObject(state2).SectionInputs).get(section);
  if (input2 !== void 0)
    return input2;
  if (state2.PortalConfiguration === null)
    return null;
  const legacy = state2.InitializationInput;
  if (legacy === null)
    return null;
  const prior = nativeServicePortalLegacyInputs(legacy, hashContext, primitives).TryGetValue(section);
  return prior.found ? prior.value : null;
}

// dist/core/domains/list/native-field-configure.js
var invalid28 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var invalidOperation5 = (message2) => {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
};
var argument25 = (message2, parameter) => {
  throw new NativeChildRuntimeError("ArgumentException", message2 + (parameter === void 0 ? "" : ` (Parameter '${parameter}')`), null, parameter);
};
function hasNativeConfiguredListFieldMetadata(type3) {
  if (type3 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", null, "key");
  return Object.hasOwn(DATA_LIST_FIELD_METADATA, type3);
}
function metadata4(type3) {
  if (!hasNativeConfiguredListFieldMetadata(type3))
    throw new NativeChildRuntimeError("KeyNotFoundException", `The given key '${type3}' was not present in the dictionary.`);
  const value3 = DATA_LIST_FIELD_METADATA[type3];
  return { FieldType: value3[0], IsFilter: value3[1], Status: value3[2] };
}
function requiredNativeConfiguredListInputString(source3, property7, name) {
  const value3 = source3.tryGetProperty(property7);
  return value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString() ?? "") ? trimBuilderWhitespace(nativeListObject(value3.getString())) : argument25(`${name} is required.`, name);
}
function optionalNativeConfiguredListInputString(source3, property7) {
  const value3 = source3.tryGetProperty(property7);
  return value3?.valueKind === "String" && !isBuilderWhitespace(value3.getString() ?? "") ? trimBuilderWhitespace(nativeListObject(value3.getString())) : null;
}
function requiredNativeConfiguredListFieldString(source3, property7) {
  const value3 = nativeListObject(source3).get(property7)?.getValue(nativeJsonDomTypes.string);
  return value3 !== null && value3 !== void 0 && value3.length > 0 ? value3 : invalid28(`List field must contain non-empty '${property7}'.`);
}
function requiredNativeConfiguredListFieldValue(value3, name) {
  return !isBuilderWhitespace(value3 ?? "") ? trimBuilderWhitespace(nativeListObject(value3)) : argument25(`${name} must be non-empty.`, name);
}
function parseNativeConfiguredListFieldObject(source3, name, hashContext) {
  return NativeJsonDomNode.parse(source3.getRawText(), void 0, {}, hashContext)?.asObject() ?? invalid28(`${name} must be a JSON object.`);
}
function ensureNativeConfiguredListFieldTypeChange(original, requested, field3) {
  if (original === requested)
    return;
  if (original === "input" && nativeListObject(field3).get("Rules")?.get("encrypt")?.getValue(nativeJsonDomTypes.boolean) === true)
    invalidOperation5("An encrypted input field cannot change Type.");
  const allowed2 = original === "input" || original === "radio" ? requested === "input" || requested === "radio" : (original === "input_number" || original === "currency" || original === "percent") && (requested === "input_number" || requested === "currency" || requested === "percent");
  if (!allowed2)
    invalidOperation5(`Data List field Type '${original ?? ""}' cannot change to '${requested ?? ""}'.`);
}
function calculatedNativeConfiguredListFieldMetadata(field3) {
  const type3 = nativeListObject(field3).get("Rules")?.get("calculated_result")?.get("type")?.getValue(nativeJsonDomTypes.string);
  const fieldType2 = type3 === "input" || type3 === "text" ? "Text" : type3 === "number" || type3 === "currency" ? "Decimal" : type3 === "datetime" ? "Datetime" : type3 === "boolean" ? "Bit" : invalidOperation5("calculated-column Rules.calculated_result.type must be input, text, number, currency, datetime, or boolean.");
  return { FieldType: fieldType2, IsFilter: false, Status: 3 };
}
function applyNativeConfiguredListFieldMetadata(field3) {
  const type3 = requiredNativeConfiguredListFieldString(field3, "Type"), value3 = type3 === "calculated-column" ? calculatedNativeConfiguredListFieldMetadata(field3) : metadata4(type3);
  const isFilter = type3 === "radio" && field3.get("Rules")?.get("show_color")?.getValue(nativeJsonDomTypes.boolean) === true ? false : value3.IsFilter;
  field3.set("FieldType", NativeJsonDomValue.create(value3.FieldType, nativeJsonDomTypes.string, void 0, field3.hashContext));
  field3.set("IsFilter", NativeJsonDomValue.create(isFilter, nativeJsonDomTypes.boolean, void 0, field3.hashContext));
  field3.set("IsSystem", NativeJsonDomValue.create(field3.get("IsSystem")?.getValue(nativeJsonDomTypes.boolean) === true, nativeJsonDomTypes.boolean, void 0, field3.hashContext));
  field3.set("Status", NativeJsonDomValue.create(value3.Status, nativeJsonDomTypes.int32, void 0, field3.hashContext));
}
function validateNativeConfiguredListFieldConstraints(existingFields, candidate2, hashContext) {
  const candidateId = requiredNativeConfiguredListFieldString(candidate2, "FieldID"), candidateType = requiredNativeConfiguredListFieldString(candidate2, "Type");
  const others = [...filterSequence(mapNativeListSequence(filterSequence(existingFields, (item3) => item3.valueKind === "Object"), (item3) => parseNativeConfiguredListFieldObject(item3, "existingFields item", hashContext)), (item3) => item3.get("FieldID")?.getValue(nativeJsonDomTypes.string) !== candidateId)];
  if (candidateType === "tag" && anyNativeListSequence(others, (item3) => item3.get("Type")?.getValue(nativeJsonDomTypes.string) === "tag"))
    invalidOperation5("A Data List can contain only one Type 'tag' field.");
  for (const name of ["FieldName", "InternalName", "DisplayName"]) {
    const value3 = requiredNativeConfiguredListFieldString(candidate2, name);
    if (anyNativeListSequence(others, (item3) => item3.get(name)?.getValue(nativeJsonDomTypes.string) === value3))
      invalidOperation5(`${name} '${value3}' must be unique within the Data List.`);
  }
}
var NativeListFieldRuleConfiguration = class {
  Primitives;
  Serialization;
  HashContext;
  constructor(Primitives, Serialization, HashContext) {
    this.Primitives = Primitives;
    this.Serialization = Serialization;
    this.HashContext = HashContext;
  }
  NormalizePercent(value3, name) {
    let numeric;
    const decimal2 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue("System.Decimal") : null;
    if (decimal2?.success)
      numeric = decimal2.value;
    else {
      const textValue = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
      if (!textValue?.success || isBuilderWhitespace(textValue.value ?? ""))
        argument25(`${name} must be a number or a percentage such as '20%'.`, name);
      let trimmed = trimBuilderWhitespace(textValue.value), hasPercentSign = trimmed.endsWith("%");
      if (hasPercentSign)
        trimmed = trimBuilderWhitespace(trimmed.slice(0, -1));
      numeric = this.Primitives.TryParseDecimal(trimmed, 111, "InvariantCulture") ?? argument25(`${name} must be a number or a percentage such as '20%'.`, name);
      if (hasPercentSign || this.Primitives.GreaterThanDecimal(this.Primitives.AbsDecimal(numeric), new NativeJsonDecimalValue(1n)))
        numeric = this.Primitives.DivideDecimal(numeric, new NativeJsonDecimalValue(100n));
    }
    return this.Primitives.GreaterThanDecimal(this.Primitives.AbsDecimal(numeric), new NativeJsonDecimalValue(1n)) ? this.Primitives.DivideDecimal(numeric, new NativeJsonDecimalValue(100n)) : numeric;
  }
  NormalizePercentRule(rules3, property7) {
    const value3 = nativeListObject(rules3).get(property7);
    if (value3 === null)
      return;
    rules3.set(property7, NativeJsonDomValue.create(this.NormalizePercent(value3, "rules." + property7), nativeJsonDomTypes.decimal, void 0, rules3.hashContext));
  }
  NormalizeAutonumberAffix(rules3, name) {
    const value3 = nativeListObject(rules3).get(name), text58 = value3 instanceof NativeJsonDomValue ? value3.tryGetValue(nativeJsonDomTypes.string) : null;
    if (!text58?.success)
      return;
    const result3 = new NativeJsonDomObject(void 0, void 0, rules3.hashContext);
    result3.set("value", NativeJsonDomValue.create(text58.value, nativeJsonDomTypes.string, void 0, rules3.hashContext));
    rules3.set(name, result3);
  }
  NormalizeDefaultValue(type3, value3) {
    value3 = normalizeNativeDataListFieldDefaultValue(type3, value3, this.Primitives);
    validateNativeDataListFieldDefaultValue(type3, value3);
    let text58;
    if (["organization-picker", "identity-picker", "location-picker"].includes(type3) && value3.valueKind === "String" && isNativeInitialCurrentUserDefault(type3, (text58 = value3.getString()) === null ? null : trimBuilderWhitespace(text58)))
      return this.Primitives.SerializeDefaultStringToElement("CurrentUser");
    if (type3 !== "percent")
      return value3;
    const numericValue = NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, this.HashContext) ?? argument25("defaultValue cannot be null.", "value");
    const normalized = this.NormalizePercent(numericValue, "defaultValue");
    return this.Primitives.SerializeDefaultStringToElement(this.Primitives.FormatInvariantDecimal(normalized));
  }
  NormalizeRequestedRules(type3, requestedRules, isCreate, baseline) {
    const normalized = nativeListObject(NativeJsonDomNode.parse(requestedRules.getRawText(), void 0, {}, this.HashContext)).asObject();
    const result3 = type3 === "calculated-column" ? requestedRules.tryGetProperty("calculated_result") : void 0;
    if (result3?.valueKind === "String" && !isBuilderWhitespace(result3.getString() ?? "")) {
      const value3 = new NativeJsonDomObject(void 0, void 0, this.HashContext);
      value3.set("type", NativeJsonDomValue.create(result3.getString(), nativeJsonDomTypes.string, void 0, this.HashContext));
      normalized.set("calculated_result", value3);
    }
    const calculated = type3 === "calculated-column" ? normalized.get("calculated_result") : null;
    if (calculated instanceof NativeJsonDomObject && calculated.get("type")?.getValue(nativeJsonDomTypes.string) === "textarea")
      calculated.set("type", NativeJsonDomValue.create("text", nativeJsonDomTypes.string, void 0, this.HashContext));
    if (type3 === "autonumber") {
      this.NormalizeAutonumberAffix(normalized, "prefix");
      this.NormalizeAutonumberAffix(normalized, "suffix");
    }
    if (type3 === "radio")
      ensureNativeInitialRadioColorChoices(normalized, this.Primitives, baseline);
    if (type3 === "file-upload") {
      if (normalized.get("file_types") !== null)
        normalizeNativeDataListFileTypeRestrictions(normalized, this.Primitives);
      else if (isCreate)
        normalized.set("file_typeslimit", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean, void 0, this.HashContext));
    }
    if (type3 === "lookup")
      normalizeNativeDataListFieldLookupAddition(normalized);
    if (type3 === "percent") {
      this.NormalizePercentRule(normalized, "number_min");
      this.NormalizePercentRule(normalized, "number_max");
    }
    if (type3 === "input_number" || type3 === "currency" || type3 === "percent")
      normalizeNativeDataListFieldRoundedTo(normalized, this.Primitives);
    if (type3 === "input_number" || type3 === "currency")
      normalizeNativeDataListFieldDisplayThousandths(normalized);
    if (isCreate && type3 === "list")
      normalizeNativeDataListFieldListVariables(normalized, this.Primitives);
    return this.Serialization.SerializeDefaultNodeToElement(normalized);
  }
  NormalizeRules(field3, isCreate) {
    const rules3 = nativeListObject(field3).get("Rules")?.asObject() ?? invalid28("Data List field Rules must be a JSON object.");
    field3.set("Rules", rules3);
    const type3 = requiredNativeConfiguredListFieldString(field3, "Type");
    if (type3 === "input_number" || type3 === "currency" || type3 === "percent") {
      normalizeNativeDataListFieldRoundedTo(rules3, this.Primitives);
      if (rules3.get("rounded-to") === null)
        rules3.set("rounded-to", NativeJsonDomValue.create("0", nativeJsonDomTypes.string, void 0, rules3.hashContext));
      if (type3 === "input_number" || type3 === "currency") {
        normalizeNativeDataListFieldDisplayThousandths(rules3);
        if (rules3.get("displayThousandths") === null)
          rules3.set("displayThousandths", NativeJsonDomValue.create("0", nativeJsonDomTypes.string, void 0, rules3.hashContext));
      }
      return;
    }
    if (isCreate && (type3 === "radio" || type3 === "checkbox")) {
      if (rules3.get("displayStyle") === null)
        rules3.set("displayStyle", NativeJsonDomValue.create("dropdown", nativeJsonDomTypes.string, void 0, rules3.hashContext));
      return;
    }
    if (isCreate && type3 === "file-upload") {
      if (rules3.get("file_types") === null)
        rules3.set("file_typeslimit", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean, void 0, rules3.hashContext));
      return;
    }
    if (type3 !== "calculated-column")
      return;
    const result3 = rules3.get("calculated_result");
    if (!(result3 instanceof NativeJsonDomObject))
      return;
    const configured = result3.get("attrs"), attrs = configured instanceof NativeJsonDomObject ? configured : new NativeJsonDomObject(void 0, void 0, rules3.hashContext);
    result3.set("attrs", attrs);
    const resultType2 = result3.get("type")?.getValue(nativeJsonDomTypes.string);
    if (resultType2 === "number" || resultType2 === "currency") {
      normalizeNativeDataListFieldRoundedTo(attrs, this.Primitives);
      if (attrs.get("rounded-to") === null)
        attrs.set("rounded-to", NativeJsonDomValue.create("0", nativeJsonDomTypes.string, void 0, attrs.hashContext));
      normalizeNativeDataListFieldDisplayThousandths(attrs);
      if (attrs.get("displayThousandths") === null)
        attrs.set("displayThousandths", NativeJsonDomValue.create("0", nativeJsonDomTypes.string, void 0, attrs.hashContext));
    }
  }
  MergeRules(target6, changes) {
    for (const [key2, value3] of nativeListObject(changes)) {
      const existing = nativeListObject(target6).get(key2);
      if (existing instanceof NativeJsonDomObject && value3 instanceof NativeJsonDomObject)
        this.MergeRules(existing, value3);
      else
        target6.set(key2, value3?.deepClone() ?? null);
    }
  }
};

// dist/core/native-regex-casing-data.js
var nativeRegexCaseEquivalences = { "65": [65, 97], "66": [66, 98], "67": [67, 99], "68": [68, 100], "69": [69, 101], "70": [70, 102], "71": [71, 103], "72": [72, 104], "73": [73, 105], "74": [74, 106], "75": [75, 107, 8490], "76": [76, 108], "77": [77, 109], "78": [78, 110], "79": [79, 111], "80": [80, 112], "81": [81, 113], "82": [82, 114], "83": [83, 115], "84": [84, 116], "85": [85, 117], "86": [86, 118], "87": [87, 119], "88": [88, 120], "89": [89, 121], "90": [90, 122], "97": [65, 97], "98": [66, 98], "99": [67, 99], "100": [68, 100], "101": [69, 101], "102": [70, 102], "103": [71, 103], "104": [72, 104], "105": [73, 105], "106": [74, 106], "107": [75, 107, 8490], "108": [76, 108], "109": [77, 109], "110": [78, 110], "111": [79, 111], "112": [80, 112], "113": [81, 113], "114": [82, 114], "115": [83, 115], "116": [84, 116], "117": [85, 117], "118": [86, 118], "119": [87, 119], "120": [88, 120], "121": [89, 121], "122": [90, 122], "192": [192, 224], "193": [193, 225], "194": [194, 226], "195": [195, 227], "196": [196, 228], "197": [197, 229, 8491], "198": [198, 230], "199": [199, 231], "200": [200, 232], "201": [201, 233], "202": [202, 234], "203": [203, 235], "204": [204, 236], "205": [205, 237], "206": [206, 238], "207": [207, 239], "208": [208, 240], "209": [209, 241], "210": [210, 242], "211": [211, 243], "212": [212, 244], "213": [213, 245], "214": [214, 246], "216": [216, 248], "217": [217, 249], "218": [218, 250], "219": [219, 251], "220": [220, 252], "221": [221, 253], "222": [222, 254], "223": [223, 7838], "224": [192, 224], "225": [193, 225], "226": [194, 226], "227": [195, 227], "228": [196, 228], "229": [197, 229, 8491], "230": [198, 230], "231": [199, 231], "232": [200, 232], "233": [201, 233], "234": [202, 234], "235": [203, 235], "236": [204, 236], "237": [205, 237], "238": [206, 238], "239": [207, 239], "240": [208, 240], "241": [209, 241], "242": [210, 242], "243": [211, 243], "244": [212, 244], "245": [213, 245], "246": [214, 246], "248": [216, 248], "249": [217, 249], "250": [218, 250], "251": [219, 251], "252": [220, 252], "253": [221, 253], "254": [222, 254], "255": [255, 376], "256": [256, 257], "257": [256, 257], "258": [258, 259], "259": [258, 259], "260": [260, 261], "261": [260, 261], "262": [262, 263], "263": [262, 263], "264": [264, 265], "265": [264, 265], "266": [266, 267], "267": [266, 267], "268": [268, 269], "269": [268, 269], "270": [270, 271], "271": [270, 271], "272": [272, 273], "273": [272, 273], "274": [274, 275], "275": [274, 275], "276": [276, 277], "277": [276, 277], "278": [278, 279], "279": [278, 279], "280": [280, 281], "281": [280, 281], "282": [282, 283], "283": [282, 283], "284": [284, 285], "285": [284, 285], "286": [286, 287], "287": [286, 287], "288": [288, 289], "289": [288, 289], "290": [290, 291], "291": [290, 291], "292": [292, 293], "293": [292, 293], "294": [294, 295], "295": [294, 295], "296": [296, 297], "297": [296, 297], "298": [298, 299], "299": [298, 299], "300": [300, 301], "301": [300, 301], "302": [302, 303], "303": [302, 303], "306": [306, 307], "307": [306, 307], "308": [308, 309], "309": [308, 309], "310": [310, 311], "311": [310, 311], "313": [313, 314], "314": [313, 314], "315": [315, 316], "316": [315, 316], "317": [317, 318], "318": [317, 318], "319": [319, 320], "320": [319, 320], "321": [321, 322], "322": [321, 322], "323": [323, 324], "324": [323, 324], "325": [325, 326], "326": [325, 326], "327": [327, 328], "328": [327, 328], "330": [330, 331], "331": [330, 331], "332": [332, 333], "333": [332, 333], "334": [334, 335], "335": [334, 335], "336": [336, 337], "337": [336, 337], "338": [338, 339], "339": [338, 339], "340": [340, 341], "341": [340, 341], "342": [342, 343], "343": [342, 343], "344": [344, 345], "345": [344, 345], "346": [346, 347], "347": [346, 347], "348": [348, 349], "349": [348, 349], "350": [350, 351], "351": [350, 351], "352": [352, 353], "353": [352, 353], "354": [354, 355], "355": [354, 355], "356": [356, 357], "357": [356, 357], "358": [358, 359], "359": [358, 359], "360": [360, 361], "361": [360, 361], "362": [362, 363], "363": [362, 363], "364": [364, 365], "365": [364, 365], "366": [366, 367], "367": [366, 367], "368": [368, 369], "369": [368, 369], "370": [370, 371], "371": [370, 371], "372": [372, 373], "373": [372, 373], "374": [374, 375], "375": [374, 375], "376": [255, 376], "377": [377, 378], "378": [377, 378], "379": [379, 380], "380": [379, 380], "381": [381, 382], "382": [381, 382], "384": [384, 579], "385": [385, 595], "386": [386, 387], "387": [386, 387], "388": [388, 389], "389": [388, 389], "390": [390, 596], "391": [391, 392], "392": [391, 392], "393": [393, 598], "394": [394, 599], "395": [395, 396], "396": [395, 396], "398": [398, 477], "399": [399, 601], "400": [400, 603], "401": [401, 402], "402": [401, 402], "403": [403, 608], "404": [404, 611], "405": [405, 502], "406": [406, 617], "407": [407, 616], "408": [408, 409], "409": [408, 409], "410": [410, 573], "412": [412, 623], "413": [413, 626], "414": [414, 544], "415": [415, 629], "416": [416, 417], "417": [416, 417], "418": [418, 419], "419": [418, 419], "420": [420, 421], "421": [420, 421], "422": [422, 640], "423": [423, 424], "424": [423, 424], "425": [425, 643], "428": [428, 429], "429": [428, 429], "430": [430, 648], "431": [431, 432], "432": [431, 432], "433": [433, 650], "434": [434, 651], "435": [435, 436], "436": [435, 436], "437": [437, 438], "438": [437, 438], "439": [439, 658], "440": [440, 441], "441": [440, 441], "444": [444, 445], "445": [444, 445], "447": [447, 503], "452": [452, 453, 454], "453": [452, 453, 454], "454": [452, 453, 454], "455": [455, 456, 457], "456": [455, 456, 457], "457": [455, 456, 457], "458": [458, 459, 460], "459": [458, 459, 460], "460": [458, 459, 460], "461": [461, 462], "462": [461, 462], "463": [463, 464], "464": [463, 464], "465": [465, 466], "466": [465, 466], "467": [467, 468], "468": [467, 468], "469": [469, 470], "470": [469, 470], "471": [471, 472], "472": [471, 472], "473": [473, 474], "474": [473, 474], "475": [475, 476], "476": [475, 476], "477": [398, 477], "478": [478, 479], "479": [478, 479], "480": [480, 481], "481": [480, 481], "482": [482, 483], "483": [482, 483], "484": [484, 485], "485": [484, 485], "486": [486, 487], "487": [486, 487], "488": [488, 489], "489": [488, 489], "490": [490, 491], "491": [490, 491], "492": [492, 493], "493": [492, 493], "494": [494, 495], "495": [494, 495], "497": [497, 498, 499], "498": [497, 498, 499], "499": [497, 498, 499], "500": [500, 501], "501": [500, 501], "502": [405, 502], "503": [447, 503], "504": [504, 505], "505": [504, 505], "506": [506, 507], "507": [506, 507], "508": [508, 509], "509": [508, 509], "510": [510, 511], "511": [510, 511], "512": [512, 513], "513": [512, 513], "514": [514, 515], "515": [514, 515], "516": [516, 517], "517": [516, 517], "518": [518, 519], "519": [518, 519], "520": [520, 521], "521": [520, 521], "522": [522, 523], "523": [522, 523], "524": [524, 525], "525": [524, 525], "526": [526, 527], "527": [526, 527], "528": [528, 529], "529": [528, 529], "530": [530, 531], "531": [530, 531], "532": [532, 533], "533": [532, 533], "534": [534, 535], "535": [534, 535], "536": [536, 537], "537": [536, 537], "538": [538, 539], "539": [538, 539], "540": [540, 541], "541": [540, 541], "542": [542, 543], "543": [542, 543], "544": [414, 544], "546": [546, 547], "547": [546, 547], "548": [548, 549], "549": [548, 549], "550": [550, 551], "551": [550, 551], "552": [552, 553], "553": [552, 553], "554": [554, 555], "555": [554, 555], "556": [556, 557], "557": [556, 557], "558": [558, 559], "559": [558, 559], "560": [560, 561], "561": [560, 561], "562": [562, 563], "563": [562, 563], "570": [570, 11365], "571": [571, 572], "572": [571, 572], "573": [410, 573], "574": [574, 11366], "575": [575, 11390], "576": [576, 11391], "577": [577, 578], "578": [577, 578], "579": [384, 579], "580": [580, 649], "581": [581, 652], "582": [582, 583], "583": [582, 583], "584": [584, 585], "585": [584, 585], "586": [586, 587], "587": [586, 587], "588": [588, 589], "589": [588, 589], "590": [590, 591], "591": [590, 591], "592": [592, 11375], "593": [593, 11373], "594": [594, 11376], "595": [385, 595], "596": [390, 596], "598": [393, 598], "599": [394, 599], "601": [399, 601], "603": [400, 603], "604": [604, 42923], "608": [403, 608], "609": [609, 42924], "611": [404, 611], "613": [613, 42893], "614": [614, 42922], "616": [407, 616], "617": [406, 617], "618": [618, 42926], "619": [619, 11362], "620": [620, 42925], "623": [412, 623], "625": [625, 11374], "626": [413, 626], "629": [415, 629], "637": [637, 11364], "640": [422, 640], "642": [642, 42949], "643": [425, 643], "647": [647, 42929], "648": [430, 648], "649": [580, 649], "650": [433, 650], "651": [434, 651], "652": [581, 652], "658": [439, 658], "669": [669, 42930], "670": [670, 42928], "880": [880, 881], "881": [880, 881], "882": [882, 883], "883": [882, 883], "886": [886, 887], "887": [886, 887], "891": [891, 1021], "892": [892, 1022], "893": [893, 1023], "895": [895, 1011], "902": [902, 940], "904": [904, 941], "905": [905, 942], "906": [906, 943], "908": [908, 972], "910": [910, 973], "911": [911, 974], "913": [913, 945], "914": [914, 946], "915": [915, 947], "916": [916, 948], "917": [917, 949], "918": [918, 950], "919": [919, 951], "920": [920, 952, 1012], "921": [921, 953], "922": [922, 954], "923": [923, 955], "924": [924, 956], "925": [925, 957], "926": [926, 958], "927": [927, 959], "928": [928, 960], "929": [929, 961], "931": [931, 963], "932": [932, 964], "933": [933, 965], "934": [934, 966], "935": [935, 967], "936": [936, 968], "937": [937, 969, 8486], "938": [938, 970], "939": [939, 971], "940": [902, 940], "941": [904, 941], "942": [905, 942], "943": [906, 943], "945": [913, 945], "946": [914, 946], "947": [915, 947], "948": [916, 948], "949": [917, 949], "950": [918, 950], "951": [919, 951], "952": [920, 952, 1012], "953": [921, 953], "954": [922, 954], "955": [923, 955], "956": [924, 956], "957": [925, 957], "958": [926, 958], "959": [927, 959], "960": [928, 960], "961": [929, 961], "963": [931, 963], "964": [932, 964], "965": [933, 965], "966": [934, 966], "967": [935, 967], "968": [936, 968], "969": [937, 969, 8486], "970": [938, 970], "971": [939, 971], "972": [908, 972], "973": [910, 973], "974": [911, 974], "975": [975, 983], "983": [975, 983], "984": [984, 985], "985": [984, 985], "986": [986, 987], "987": [986, 987], "988": [988, 989], "989": [988, 989], "990": [990, 991], "991": [990, 991], "992": [992, 993], "993": [992, 993], "994": [994, 995], "995": [994, 995], "996": [996, 997], "997": [996, 997], "998": [998, 999], "999": [998, 999], "1000": [1e3, 1001], "1001": [1e3, 1001], "1002": [1002, 1003], "1003": [1002, 1003], "1004": [1004, 1005], "1005": [1004, 1005], "1006": [1006, 1007], "1007": [1006, 1007], "1010": [1010, 1017], "1011": [895, 1011], "1012": [920, 952, 1012], "1015": [1015, 1016], "1016": [1015, 1016], "1017": [1010, 1017], "1018": [1018, 1019], "1019": [1018, 1019], "1021": [891, 1021], "1022": [892, 1022], "1023": [893, 1023], "1024": [1024, 1104], "1025": [1025, 1105], "1026": [1026, 1106], "1027": [1027, 1107], "1028": [1028, 1108], "1029": [1029, 1109], "1030": [1030, 1110], "1031": [1031, 1111], "1032": [1032, 1112], "1033": [1033, 1113], "1034": [1034, 1114], "1035": [1035, 1115], "1036": [1036, 1116], "1037": [1037, 1117], "1038": [1038, 1118], "1039": [1039, 1119], "1040": [1040, 1072], "1041": [1041, 1073], "1042": [1042, 1074], "1043": [1043, 1075], "1044": [1044, 1076], "1045": [1045, 1077], "1046": [1046, 1078], "1047": [1047, 1079], "1048": [1048, 1080], "1049": [1049, 1081], "1050": [1050, 1082], "1051": [1051, 1083], "1052": [1052, 1084], "1053": [1053, 1085], "1054": [1054, 1086], "1055": [1055, 1087], "1056": [1056, 1088], "1057": [1057, 1089], "1058": [1058, 1090], "1059": [1059, 1091], "1060": [1060, 1092], "1061": [1061, 1093], "1062": [1062, 1094], "1063": [1063, 1095], "1064": [1064, 1096], "1065": [1065, 1097], "1066": [1066, 1098], "1067": [1067, 1099], "1068": [1068, 1100], "1069": [1069, 1101], "1070": [1070, 1102], "1071": [1071, 1103], "1072": [1040, 1072], "1073": [1041, 1073], "1074": [1042, 1074], "1075": [1043, 1075], "1076": [1044, 1076], "1077": [1045, 1077], "1078": [1046, 1078], "1079": [1047, 1079], "1080": [1048, 1080], "1081": [1049, 1081], "1082": [1050, 1082], "1083": [1051, 1083], "1084": [1052, 1084], "1085": [1053, 1085], "1086": [1054, 1086], "1087": [1055, 1087], "1088": [1056, 1088], "1089": [1057, 1089], "1090": [1058, 1090], "1091": [1059, 1091], "1092": [1060, 1092], "1093": [1061, 1093], "1094": [1062, 1094], "1095": [1063, 1095], "1096": [1064, 1096], "1097": [1065, 1097], "1098": [1066, 1098], "1099": [1067, 1099], "1100": [1068, 1100], "1101": [1069, 1101], "1102": [1070, 1102], "1103": [1071, 1103], "1104": [1024, 1104], "1105": [1025, 1105], "1106": [1026, 1106], "1107": [1027, 1107], "1108": [1028, 1108], "1109": [1029, 1109], "1110": [1030, 1110], "1111": [1031, 1111], "1112": [1032, 1112], "1113": [1033, 1113], "1114": [1034, 1114], "1115": [1035, 1115], "1116": [1036, 1116], "1117": [1037, 1117], "1118": [1038, 1118], "1119": [1039, 1119], "1120": [1120, 1121], "1121": [1120, 1121], "1122": [1122, 1123], "1123": [1122, 1123], "1124": [1124, 1125], "1125": [1124, 1125], "1126": [1126, 1127], "1127": [1126, 1127], "1128": [1128, 1129], "1129": [1128, 1129], "1130": [1130, 1131], "1131": [1130, 1131], "1132": [1132, 1133], "1133": [1132, 1133], "1134": [1134, 1135], "1135": [1134, 1135], "1136": [1136, 1137], "1137": [1136, 1137], "1138": [1138, 1139], "1139": [1138, 1139], "1140": [1140, 1141], "1141": [1140, 1141], "1142": [1142, 1143], "1143": [1142, 1143], "1144": [1144, 1145], "1145": [1144, 1145], "1146": [1146, 1147], "1147": [1146, 1147], "1148": [1148, 1149], "1149": [1148, 1149], "1150": [1150, 1151], "1151": [1150, 1151], "1152": [1152, 1153], "1153": [1152, 1153], "1162": [1162, 1163], "1163": [1162, 1163], "1164": [1164, 1165], "1165": [1164, 1165], "1166": [1166, 1167], "1167": [1166, 1167], "1168": [1168, 1169], "1169": [1168, 1169], "1170": [1170, 1171], "1171": [1170, 1171], "1172": [1172, 1173], "1173": [1172, 1173], "1174": [1174, 1175], "1175": [1174, 1175], "1176": [1176, 1177], "1177": [1176, 1177], "1178": [1178, 1179], "1179": [1178, 1179], "1180": [1180, 1181], "1181": [1180, 1181], "1182": [1182, 1183], "1183": [1182, 1183], "1184": [1184, 1185], "1185": [1184, 1185], "1186": [1186, 1187], "1187": [1186, 1187], "1188": [1188, 1189], "1189": [1188, 1189], "1190": [1190, 1191], "1191": [1190, 1191], "1192": [1192, 1193], "1193": [1192, 1193], "1194": [1194, 1195], "1195": [1194, 1195], "1196": [1196, 1197], "1197": [1196, 1197], "1198": [1198, 1199], "1199": [1198, 1199], "1200": [1200, 1201], "1201": [1200, 1201], "1202": [1202, 1203], "1203": [1202, 1203], "1204": [1204, 1205], "1205": [1204, 1205], "1206": [1206, 1207], "1207": [1206, 1207], "1208": [1208, 1209], "1209": [1208, 1209], "1210": [1210, 1211], "1211": [1210, 1211], "1212": [1212, 1213], "1213": [1212, 1213], "1214": [1214, 1215], "1215": [1214, 1215], "1216": [1216, 1231], "1217": [1217, 1218], "1218": [1217, 1218], "1219": [1219, 1220], "1220": [1219, 1220], "1221": [1221, 1222], "1222": [1221, 1222], "1223": [1223, 1224], "1224": [1223, 1224], "1225": [1225, 1226], "1226": [1225, 1226], "1227": [1227, 1228], "1228": [1227, 1228], "1229": [1229, 1230], "1230": [1229, 1230], "1231": [1216, 1231], "1232": [1232, 1233], "1233": [1232, 1233], "1234": [1234, 1235], "1235": [1234, 1235], "1236": [1236, 1237], "1237": [1236, 1237], "1238": [1238, 1239], "1239": [1238, 1239], "1240": [1240, 1241], "1241": [1240, 1241], "1242": [1242, 1243], "1243": [1242, 1243], "1244": [1244, 1245], "1245": [1244, 1245], "1246": [1246, 1247], "1247": [1246, 1247], "1248": [1248, 1249], "1249": [1248, 1249], "1250": [1250, 1251], "1251": [1250, 1251], "1252": [1252, 1253], "1253": [1252, 1253], "1254": [1254, 1255], "1255": [1254, 1255], "1256": [1256, 1257], "1257": [1256, 1257], "1258": [1258, 1259], "1259": [1258, 1259], "1260": [1260, 1261], "1261": [1260, 1261], "1262": [1262, 1263], "1263": [1262, 1263], "1264": [1264, 1265], "1265": [1264, 1265], "1266": [1266, 1267], "1267": [1266, 1267], "1268": [1268, 1269], "1269": [1268, 1269], "1270": [1270, 1271], "1271": [1270, 1271], "1272": [1272, 1273], "1273": [1272, 1273], "1274": [1274, 1275], "1275": [1274, 1275], "1276": [1276, 1277], "1277": [1276, 1277], "1278": [1278, 1279], "1279": [1278, 1279], "1280": [1280, 1281], "1281": [1280, 1281], "1282": [1282, 1283], "1283": [1282, 1283], "1284": [1284, 1285], "1285": [1284, 1285], "1286": [1286, 1287], "1287": [1286, 1287], "1288": [1288, 1289], "1289": [1288, 1289], "1290": [1290, 1291], "1291": [1290, 1291], "1292": [1292, 1293], "1293": [1292, 1293], "1294": [1294, 1295], "1295": [1294, 1295], "1296": [1296, 1297], "1297": [1296, 1297], "1298": [1298, 1299], "1299": [1298, 1299], "1300": [1300, 1301], "1301": [1300, 1301], "1302": [1302, 1303], "1303": [1302, 1303], "1304": [1304, 1305], "1305": [1304, 1305], "1306": [1306, 1307], "1307": [1306, 1307], "1308": [1308, 1309], "1309": [1308, 1309], "1310": [1310, 1311], "1311": [1310, 1311], "1312": [1312, 1313], "1313": [1312, 1313], "1314": [1314, 1315], "1315": [1314, 1315], "1316": [1316, 1317], "1317": [1316, 1317], "1318": [1318, 1319], "1319": [1318, 1319], "1320": [1320, 1321], "1321": [1320, 1321], "1322": [1322, 1323], "1323": [1322, 1323], "1324": [1324, 1325], "1325": [1324, 1325], "1326": [1326, 1327], "1327": [1326, 1327], "1329": [1329, 1377], "1330": [1330, 1378], "1331": [1331, 1379], "1332": [1332, 1380], "1333": [1333, 1381], "1334": [1334, 1382], "1335": [1335, 1383], "1336": [1336, 1384], "1337": [1337, 1385], "1338": [1338, 1386], "1339": [1339, 1387], "1340": [1340, 1388], "1341": [1341, 1389], "1342": [1342, 1390], "1343": [1343, 1391], "1344": [1344, 1392], "1345": [1345, 1393], "1346": [1346, 1394], "1347": [1347, 1395], "1348": [1348, 1396], "1349": [1349, 1397], "1350": [1350, 1398], "1351": [1351, 1399], "1352": [1352, 1400], "1353": [1353, 1401], "1354": [1354, 1402], "1355": [1355, 1403], "1356": [1356, 1404], "1357": [1357, 1405], "1358": [1358, 1406], "1359": [1359, 1407], "1360": [1360, 1408], "1361": [1361, 1409], "1362": [1362, 1410], "1363": [1363, 1411], "1364": [1364, 1412], "1365": [1365, 1413], "1366": [1366, 1414], "1377": [1329, 1377], "1378": [1330, 1378], "1379": [1331, 1379], "1380": [1332, 1380], "1381": [1333, 1381], "1382": [1334, 1382], "1383": [1335, 1383], "1384": [1336, 1384], "1385": [1337, 1385], "1386": [1338, 1386], "1387": [1339, 1387], "1388": [1340, 1388], "1389": [1341, 1389], "1390": [1342, 1390], "1391": [1343, 1391], "1392": [1344, 1392], "1393": [1345, 1393], "1394": [1346, 1394], "1395": [1347, 1395], "1396": [1348, 1396], "1397": [1349, 1397], "1398": [1350, 1398], "1399": [1351, 1399], "1400": [1352, 1400], "1401": [1353, 1401], "1402": [1354, 1402], "1403": [1355, 1403], "1404": [1356, 1404], "1405": [1357, 1405], "1406": [1358, 1406], "1407": [1359, 1407], "1408": [1360, 1408], "1409": [1361, 1409], "1410": [1362, 1410], "1411": [1363, 1411], "1412": [1364, 1412], "1413": [1365, 1413], "1414": [1366, 1414], "4256": [4256, 11520], "4257": [4257, 11521], "4258": [4258, 11522], "4259": [4259, 11523], "4260": [4260, 11524], "4261": [4261, 11525], "4262": [4262, 11526], "4263": [4263, 11527], "4264": [4264, 11528], "4265": [4265, 11529], "4266": [4266, 11530], "4267": [4267, 11531], "4268": [4268, 11532], "4269": [4269, 11533], "4270": [4270, 11534], "4271": [4271, 11535], "4272": [4272, 11536], "4273": [4273, 11537], "4274": [4274, 11538], "4275": [4275, 11539], "4276": [4276, 11540], "4277": [4277, 11541], "4278": [4278, 11542], "4279": [4279, 11543], "4280": [4280, 11544], "4281": [4281, 11545], "4282": [4282, 11546], "4283": [4283, 11547], "4284": [4284, 11548], "4285": [4285, 11549], "4286": [4286, 11550], "4287": [4287, 11551], "4288": [4288, 11552], "4289": [4289, 11553], "4290": [4290, 11554], "4291": [4291, 11555], "4292": [4292, 11556], "4293": [4293, 11557], "4295": [4295, 11559], "4301": [4301, 11565], "4304": [4304, 7312], "4305": [4305, 7313], "4306": [4306, 7314], "4307": [4307, 7315], "4308": [4308, 7316], "4309": [4309, 7317], "4310": [4310, 7318], "4311": [4311, 7319], "4312": [4312, 7320], "4313": [4313, 7321], "4314": [4314, 7322], "4315": [4315, 7323], "4316": [4316, 7324], "4317": [4317, 7325], "4318": [4318, 7326], "4319": [4319, 7327], "4320": [4320, 7328], "4321": [4321, 7329], "4322": [4322, 7330], "4323": [4323, 7331], "4324": [4324, 7332], "4325": [4325, 7333], "4326": [4326, 7334], "4327": [4327, 7335], "4328": [4328, 7336], "4329": [4329, 7337], "4330": [4330, 7338], "4331": [4331, 7339], "4332": [4332, 7340], "4333": [4333, 7341], "4334": [4334, 7342], "4335": [4335, 7343], "4336": [4336, 7344], "4337": [4337, 7345], "4338": [4338, 7346], "4339": [4339, 7347], "4340": [4340, 7348], "4341": [4341, 7349], "4342": [4342, 7350], "4343": [4343, 7351], "4344": [4344, 7352], "4345": [4345, 7353], "4346": [4346, 7354], "4349": [4349, 7357], "4350": [4350, 7358], "4351": [4351, 7359], "5024": [5024, 43888], "5025": [5025, 43889], "5026": [5026, 43890], "5027": [5027, 43891], "5028": [5028, 43892], "5029": [5029, 43893], "5030": [5030, 43894], "5031": [5031, 43895], "5032": [5032, 43896], "5033": [5033, 43897], "5034": [5034, 43898], "5035": [5035, 43899], "5036": [5036, 43900], "5037": [5037, 43901], "5038": [5038, 43902], "5039": [5039, 43903], "5040": [5040, 43904], "5041": [5041, 43905], "5042": [5042, 43906], "5043": [5043, 43907], "5044": [5044, 43908], "5045": [5045, 43909], "5046": [5046, 43910], "5047": [5047, 43911], "5048": [5048, 43912], "5049": [5049, 43913], "5050": [5050, 43914], "5051": [5051, 43915], "5052": [5052, 43916], "5053": [5053, 43917], "5054": [5054, 43918], "5055": [5055, 43919], "5056": [5056, 43920], "5057": [5057, 43921], "5058": [5058, 43922], "5059": [5059, 43923], "5060": [5060, 43924], "5061": [5061, 43925], "5062": [5062, 43926], "5063": [5063, 43927], "5064": [5064, 43928], "5065": [5065, 43929], "5066": [5066, 43930], "5067": [5067, 43931], "5068": [5068, 43932], "5069": [5069, 43933], "5070": [5070, 43934], "5071": [5071, 43935], "5072": [5072, 43936], "5073": [5073, 43937], "5074": [5074, 43938], "5075": [5075, 43939], "5076": [5076, 43940], "5077": [5077, 43941], "5078": [5078, 43942], "5079": [5079, 43943], "5080": [5080, 43944], "5081": [5081, 43945], "5082": [5082, 43946], "5083": [5083, 43947], "5084": [5084, 43948], "5085": [5085, 43949], "5086": [5086, 43950], "5087": [5087, 43951], "5088": [5088, 43952], "5089": [5089, 43953], "5090": [5090, 43954], "5091": [5091, 43955], "5092": [5092, 43956], "5093": [5093, 43957], "5094": [5094, 43958], "5095": [5095, 43959], "5096": [5096, 43960], "5097": [5097, 43961], "5098": [5098, 43962], "5099": [5099, 43963], "5100": [5100, 43964], "5101": [5101, 43965], "5102": [5102, 43966], "5103": [5103, 43967], "5104": [5104, 5112], "5105": [5105, 5113], "5106": [5106, 5114], "5107": [5107, 5115], "5108": [5108, 5116], "5109": [5109, 5117], "5112": [5104, 5112], "5113": [5105, 5113], "5114": [5106, 5114], "5115": [5107, 5115], "5116": [5108, 5116], "5117": [5109, 5117], "7312": [4304, 7312], "7313": [4305, 7313], "7314": [4306, 7314], "7315": [4307, 7315], "7316": [4308, 7316], "7317": [4309, 7317], "7318": [4310, 7318], "7319": [4311, 7319], "7320": [4312, 7320], "7321": [4313, 7321], "7322": [4314, 7322], "7323": [4315, 7323], "7324": [4316, 7324], "7325": [4317, 7325], "7326": [4318, 7326], "7327": [4319, 7327], "7328": [4320, 7328], "7329": [4321, 7329], "7330": [4322, 7330], "7331": [4323, 7331], "7332": [4324, 7332], "7333": [4325, 7333], "7334": [4326, 7334], "7335": [4327, 7335], "7336": [4328, 7336], "7337": [4329, 7337], "7338": [4330, 7338], "7339": [4331, 7339], "7340": [4332, 7340], "7341": [4333, 7341], "7342": [4334, 7342], "7343": [4335, 7343], "7344": [4336, 7344], "7345": [4337, 7345], "7346": [4338, 7346], "7347": [4339, 7347], "7348": [4340, 7348], "7349": [4341, 7349], "7350": [4342, 7350], "7351": [4343, 7351], "7352": [4344, 7352], "7353": [4345, 7353], "7354": [4346, 7354], "7357": [4349, 7357], "7358": [4350, 7358], "7359": [4351, 7359], "7545": [7545, 42877], "7549": [7549, 11363], "7566": [7566, 42950], "7680": [7680, 7681], "7681": [7680, 7681], "7682": [7682, 7683], "7683": [7682, 7683], "7684": [7684, 7685], "7685": [7684, 7685], "7686": [7686, 7687], "7687": [7686, 7687], "7688": [7688, 7689], "7689": [7688, 7689], "7690": [7690, 7691], "7691": [7690, 7691], "7692": [7692, 7693], "7693": [7692, 7693], "7694": [7694, 7695], "7695": [7694, 7695], "7696": [7696, 7697], "7697": [7696, 7697], "7698": [7698, 7699], "7699": [7698, 7699], "7700": [7700, 7701], "7701": [7700, 7701], "7702": [7702, 7703], "7703": [7702, 7703], "7704": [7704, 7705], "7705": [7704, 7705], "7706": [7706, 7707], "7707": [7706, 7707], "7708": [7708, 7709], "7709": [7708, 7709], "7710": [7710, 7711], "7711": [7710, 7711], "7712": [7712, 7713], "7713": [7712, 7713], "7714": [7714, 7715], "7715": [7714, 7715], "7716": [7716, 7717], "7717": [7716, 7717], "7718": [7718, 7719], "7719": [7718, 7719], "7720": [7720, 7721], "7721": [7720, 7721], "7722": [7722, 7723], "7723": [7722, 7723], "7724": [7724, 7725], "7725": [7724, 7725], "7726": [7726, 7727], "7727": [7726, 7727], "7728": [7728, 7729], "7729": [7728, 7729], "7730": [7730, 7731], "7731": [7730, 7731], "7732": [7732, 7733], "7733": [7732, 7733], "7734": [7734, 7735], "7735": [7734, 7735], "7736": [7736, 7737], "7737": [7736, 7737], "7738": [7738, 7739], "7739": [7738, 7739], "7740": [7740, 7741], "7741": [7740, 7741], "7742": [7742, 7743], "7743": [7742, 7743], "7744": [7744, 7745], "7745": [7744, 7745], "7746": [7746, 7747], "7747": [7746, 7747], "7748": [7748, 7749], "7749": [7748, 7749], "7750": [7750, 7751], "7751": [7750, 7751], "7752": [7752, 7753], "7753": [7752, 7753], "7754": [7754, 7755], "7755": [7754, 7755], "7756": [7756, 7757], "7757": [7756, 7757], "7758": [7758, 7759], "7759": [7758, 7759], "7760": [7760, 7761], "7761": [7760, 7761], "7762": [7762, 7763], "7763": [7762, 7763], "7764": [7764, 7765], "7765": [7764, 7765], "7766": [7766, 7767], "7767": [7766, 7767], "7768": [7768, 7769], "7769": [7768, 7769], "7770": [7770, 7771], "7771": [7770, 7771], "7772": [7772, 7773], "7773": [7772, 7773], "7774": [7774, 7775], "7775": [7774, 7775], "7776": [7776, 7777], "7777": [7776, 7777], "7778": [7778, 7779], "7779": [7778, 7779], "7780": [7780, 7781], "7781": [7780, 7781], "7782": [7782, 7783], "7783": [7782, 7783], "7784": [7784, 7785], "7785": [7784, 7785], "7786": [7786, 7787], "7787": [7786, 7787], "7788": [7788, 7789], "7789": [7788, 7789], "7790": [7790, 7791], "7791": [7790, 7791], "7792": [7792, 7793], "7793": [7792, 7793], "7794": [7794, 7795], "7795": [7794, 7795], "7796": [7796, 7797], "7797": [7796, 7797], "7798": [7798, 7799], "7799": [7798, 7799], "7800": [7800, 7801], "7801": [7800, 7801], "7802": [7802, 7803], "7803": [7802, 7803], "7804": [7804, 7805], "7805": [7804, 7805], "7806": [7806, 7807], "7807": [7806, 7807], "7808": [7808, 7809], "7809": [7808, 7809], "7810": [7810, 7811], "7811": [7810, 7811], "7812": [7812, 7813], "7813": [7812, 7813], "7814": [7814, 7815], "7815": [7814, 7815], "7816": [7816, 7817], "7817": [7816, 7817], "7818": [7818, 7819], "7819": [7818, 7819], "7820": [7820, 7821], "7821": [7820, 7821], "7822": [7822, 7823], "7823": [7822, 7823], "7824": [7824, 7825], "7825": [7824, 7825], "7826": [7826, 7827], "7827": [7826, 7827], "7828": [7828, 7829], "7829": [7828, 7829], "7838": [223, 7838], "7840": [7840, 7841], "7841": [7840, 7841], "7842": [7842, 7843], "7843": [7842, 7843], "7844": [7844, 7845], "7845": [7844, 7845], "7846": [7846, 7847], "7847": [7846, 7847], "7848": [7848, 7849], "7849": [7848, 7849], "7850": [7850, 7851], "7851": [7850, 7851], "7852": [7852, 7853], "7853": [7852, 7853], "7854": [7854, 7855], "7855": [7854, 7855], "7856": [7856, 7857], "7857": [7856, 7857], "7858": [7858, 7859], "7859": [7858, 7859], "7860": [7860, 7861], "7861": [7860, 7861], "7862": [7862, 7863], "7863": [7862, 7863], "7864": [7864, 7865], "7865": [7864, 7865], "7866": [7866, 7867], "7867": [7866, 7867], "7868": [7868, 7869], "7869": [7868, 7869], "7870": [7870, 7871], "7871": [7870, 7871], "7872": [7872, 7873], "7873": [7872, 7873], "7874": [7874, 7875], "7875": [7874, 7875], "7876": [7876, 7877], "7877": [7876, 7877], "7878": [7878, 7879], "7879": [7878, 7879], "7880": [7880, 7881], "7881": [7880, 7881], "7882": [7882, 7883], "7883": [7882, 7883], "7884": [7884, 7885], "7885": [7884, 7885], "7886": [7886, 7887], "7887": [7886, 7887], "7888": [7888, 7889], "7889": [7888, 7889], "7890": [7890, 7891], "7891": [7890, 7891], "7892": [7892, 7893], "7893": [7892, 7893], "7894": [7894, 7895], "7895": [7894, 7895], "7896": [7896, 7897], "7897": [7896, 7897], "7898": [7898, 7899], "7899": [7898, 7899], "7900": [7900, 7901], "7901": [7900, 7901], "7902": [7902, 7903], "7903": [7902, 7903], "7904": [7904, 7905], "7905": [7904, 7905], "7906": [7906, 7907], "7907": [7906, 7907], "7908": [7908, 7909], "7909": [7908, 7909], "7910": [7910, 7911], "7911": [7910, 7911], "7912": [7912, 7913], "7913": [7912, 7913], "7914": [7914, 7915], "7915": [7914, 7915], "7916": [7916, 7917], "7917": [7916, 7917], "7918": [7918, 7919], "7919": [7918, 7919], "7920": [7920, 7921], "7921": [7920, 7921], "7922": [7922, 7923], "7923": [7922, 7923], "7924": [7924, 7925], "7925": [7924, 7925], "7926": [7926, 7927], "7927": [7926, 7927], "7928": [7928, 7929], "7929": [7928, 7929], "7930": [7930, 7931], "7931": [7930, 7931], "7932": [7932, 7933], "7933": [7932, 7933], "7934": [7934, 7935], "7935": [7934, 7935], "7936": [7936, 7944], "7937": [7937, 7945], "7938": [7938, 7946], "7939": [7939, 7947], "7940": [7940, 7948], "7941": [7941, 7949], "7942": [7942, 7950], "7943": [7943, 7951], "7944": [7936, 7944], "7945": [7937, 7945], "7946": [7938, 7946], "7947": [7939, 7947], "7948": [7940, 7948], "7949": [7941, 7949], "7950": [7942, 7950], "7951": [7943, 7951], "7952": [7952, 7960], "7953": [7953, 7961], "7954": [7954, 7962], "7955": [7955, 7963], "7956": [7956, 7964], "7957": [7957, 7965], "7960": [7952, 7960], "7961": [7953, 7961], "7962": [7954, 7962], "7963": [7955, 7963], "7964": [7956, 7964], "7965": [7957, 7965], "7968": [7968, 7976], "7969": [7969, 7977], "7970": [7970, 7978], "7971": [7971, 7979], "7972": [7972, 7980], "7973": [7973, 7981], "7974": [7974, 7982], "7975": [7975, 7983], "7976": [7968, 7976], "7977": [7969, 7977], "7978": [7970, 7978], "7979": [7971, 7979], "7980": [7972, 7980], "7981": [7973, 7981], "7982": [7974, 7982], "7983": [7975, 7983], "7984": [7984, 7992], "7985": [7985, 7993], "7986": [7986, 7994], "7987": [7987, 7995], "7988": [7988, 7996], "7989": [7989, 7997], "7990": [7990, 7998], "7991": [7991, 7999], "7992": [7984, 7992], "7993": [7985, 7993], "7994": [7986, 7994], "7995": [7987, 7995], "7996": [7988, 7996], "7997": [7989, 7997], "7998": [7990, 7998], "7999": [7991, 7999], "8000": [8e3, 8008], "8001": [8001, 8009], "8002": [8002, 8010], "8003": [8003, 8011], "8004": [8004, 8012], "8005": [8005, 8013], "8008": [8e3, 8008], "8009": [8001, 8009], "8010": [8002, 8010], "8011": [8003, 8011], "8012": [8004, 8012], "8013": [8005, 8013], "8017": [8017, 8025], "8019": [8019, 8027], "8021": [8021, 8029], "8023": [8023, 8031], "8025": [8017, 8025], "8027": [8019, 8027], "8029": [8021, 8029], "8031": [8023, 8031], "8032": [8032, 8040], "8033": [8033, 8041], "8034": [8034, 8042], "8035": [8035, 8043], "8036": [8036, 8044], "8037": [8037, 8045], "8038": [8038, 8046], "8039": [8039, 8047], "8040": [8032, 8040], "8041": [8033, 8041], "8042": [8034, 8042], "8043": [8035, 8043], "8044": [8036, 8044], "8045": [8037, 8045], "8046": [8038, 8046], "8047": [8039, 8047], "8048": [8048, 8122], "8049": [8049, 8123], "8050": [8050, 8136], "8051": [8051, 8137], "8052": [8052, 8138], "8053": [8053, 8139], "8054": [8054, 8154], "8055": [8055, 8155], "8056": [8056, 8184], "8057": [8057, 8185], "8058": [8058, 8170], "8059": [8059, 8171], "8060": [8060, 8186], "8061": [8061, 8187], "8064": [8064, 8072], "8065": [8065, 8073], "8066": [8066, 8074], "8067": [8067, 8075], "8068": [8068, 8076], "8069": [8069, 8077], "8070": [8070, 8078], "8071": [8071, 8079], "8072": [8064, 8072], "8073": [8065, 8073], "8074": [8066, 8074], "8075": [8067, 8075], "8076": [8068, 8076], "8077": [8069, 8077], "8078": [8070, 8078], "8079": [8071, 8079], "8080": [8080, 8088], "8081": [8081, 8089], "8082": [8082, 8090], "8083": [8083, 8091], "8084": [8084, 8092], "8085": [8085, 8093], "8086": [8086, 8094], "8087": [8087, 8095], "8088": [8080, 8088], "8089": [8081, 8089], "8090": [8082, 8090], "8091": [8083, 8091], "8092": [8084, 8092], "8093": [8085, 8093], "8094": [8086, 8094], "8095": [8087, 8095], "8096": [8096, 8104], "8097": [8097, 8105], "8098": [8098, 8106], "8099": [8099, 8107], "8100": [8100, 8108], "8101": [8101, 8109], "8102": [8102, 8110], "8103": [8103, 8111], "8104": [8096, 8104], "8105": [8097, 8105], "8106": [8098, 8106], "8107": [8099, 8107], "8108": [8100, 8108], "8109": [8101, 8109], "8110": [8102, 8110], "8111": [8103, 8111], "8112": [8112, 8120], "8113": [8113, 8121], "8115": [8115, 8124], "8120": [8112, 8120], "8121": [8113, 8121], "8122": [8048, 8122], "8123": [8049, 8123], "8124": [8115, 8124], "8131": [8131, 8140], "8136": [8050, 8136], "8137": [8051, 8137], "8138": [8052, 8138], "8139": [8053, 8139], "8140": [8131, 8140], "8144": [8144, 8152], "8145": [8145, 8153], "8152": [8144, 8152], "8153": [8145, 8153], "8154": [8054, 8154], "8155": [8055, 8155], "8160": [8160, 8168], "8161": [8161, 8169], "8165": [8165, 8172], "8168": [8160, 8168], "8169": [8161, 8169], "8170": [8058, 8170], "8171": [8059, 8171], "8172": [8165, 8172], "8179": [8179, 8188], "8184": [8056, 8184], "8185": [8057, 8185], "8186": [8060, 8186], "8187": [8061, 8187], "8188": [8179, 8188], "8486": [937, 969, 8486], "8490": [75, 107, 8490], "8491": [197, 229, 8491], "8498": [8498, 8526], "8526": [8498, 8526], "8544": [8544, 8560], "8545": [8545, 8561], "8546": [8546, 8562], "8547": [8547, 8563], "8548": [8548, 8564], "8549": [8549, 8565], "8550": [8550, 8566], "8551": [8551, 8567], "8552": [8552, 8568], "8553": [8553, 8569], "8554": [8554, 8570], "8555": [8555, 8571], "8556": [8556, 8572], "8557": [8557, 8573], "8558": [8558, 8574], "8559": [8559, 8575], "8560": [8544, 8560], "8561": [8545, 8561], "8562": [8546, 8562], "8563": [8547, 8563], "8564": [8548, 8564], "8565": [8549, 8565], "8566": [8550, 8566], "8567": [8551, 8567], "8568": [8552, 8568], "8569": [8553, 8569], "8570": [8554, 8570], "8571": [8555, 8571], "8572": [8556, 8572], "8573": [8557, 8573], "8574": [8558, 8574], "8575": [8559, 8575], "8579": [8579, 8580], "8580": [8579, 8580], "9398": [9398, 9424], "9399": [9399, 9425], "9400": [9400, 9426], "9401": [9401, 9427], "9402": [9402, 9428], "9403": [9403, 9429], "9404": [9404, 9430], "9405": [9405, 9431], "9406": [9406, 9432], "9407": [9407, 9433], "9408": [9408, 9434], "9409": [9409, 9435], "9410": [9410, 9436], "9411": [9411, 9437], "9412": [9412, 9438], "9413": [9413, 9439], "9414": [9414, 9440], "9415": [9415, 9441], "9416": [9416, 9442], "9417": [9417, 9443], "9418": [9418, 9444], "9419": [9419, 9445], "9420": [9420, 9446], "9421": [9421, 9447], "9422": [9422, 9448], "9423": [9423, 9449], "9424": [9398, 9424], "9425": [9399, 9425], "9426": [9400, 9426], "9427": [9401, 9427], "9428": [9402, 9428], "9429": [9403, 9429], "9430": [9404, 9430], "9431": [9405, 9431], "9432": [9406, 9432], "9433": [9407, 9433], "9434": [9408, 9434], "9435": [9409, 9435], "9436": [9410, 9436], "9437": [9411, 9437], "9438": [9412, 9438], "9439": [9413, 9439], "9440": [9414, 9440], "9441": [9415, 9441], "9442": [9416, 9442], "9443": [9417, 9443], "9444": [9418, 9444], "9445": [9419, 9445], "9446": [9420, 9446], "9447": [9421, 9447], "9448": [9422, 9448], "9449": [9423, 9449], "11264": [11264, 11312], "11265": [11265, 11313], "11266": [11266, 11314], "11267": [11267, 11315], "11268": [11268, 11316], "11269": [11269, 11317], "11270": [11270, 11318], "11271": [11271, 11319], "11272": [11272, 11320], "11273": [11273, 11321], "11274": [11274, 11322], "11275": [11275, 11323], "11276": [11276, 11324], "11277": [11277, 11325], "11278": [11278, 11326], "11279": [11279, 11327], "11280": [11280, 11328], "11281": [11281, 11329], "11282": [11282, 11330], "11283": [11283, 11331], "11284": [11284, 11332], "11285": [11285, 11333], "11286": [11286, 11334], "11287": [11287, 11335], "11288": [11288, 11336], "11289": [11289, 11337], "11290": [11290, 11338], "11291": [11291, 11339], "11292": [11292, 11340], "11293": [11293, 11341], "11294": [11294, 11342], "11295": [11295, 11343], "11296": [11296, 11344], "11297": [11297, 11345], "11298": [11298, 11346], "11299": [11299, 11347], "11300": [11300, 11348], "11301": [11301, 11349], "11302": [11302, 11350], "11303": [11303, 11351], "11304": [11304, 11352], "11305": [11305, 11353], "11306": [11306, 11354], "11307": [11307, 11355], "11308": [11308, 11356], "11309": [11309, 11357], "11310": [11310, 11358], "11311": [11311, 11359], "11312": [11264, 11312], "11313": [11265, 11313], "11314": [11266, 11314], "11315": [11267, 11315], "11316": [11268, 11316], "11317": [11269, 11317], "11318": [11270, 11318], "11319": [11271, 11319], "11320": [11272, 11320], "11321": [11273, 11321], "11322": [11274, 11322], "11323": [11275, 11323], "11324": [11276, 11324], "11325": [11277, 11325], "11326": [11278, 11326], "11327": [11279, 11327], "11328": [11280, 11328], "11329": [11281, 11329], "11330": [11282, 11330], "11331": [11283, 11331], "11332": [11284, 11332], "11333": [11285, 11333], "11334": [11286, 11334], "11335": [11287, 11335], "11336": [11288, 11336], "11337": [11289, 11337], "11338": [11290, 11338], "11339": [11291, 11339], "11340": [11292, 11340], "11341": [11293, 11341], "11342": [11294, 11342], "11343": [11295, 11343], "11344": [11296, 11344], "11345": [11297, 11345], "11346": [11298, 11346], "11347": [11299, 11347], "11348": [11300, 11348], "11349": [11301, 11349], "11350": [11302, 11350], "11351": [11303, 11351], "11352": [11304, 11352], "11353": [11305, 11353], "11354": [11306, 11354], "11355": [11307, 11355], "11356": [11308, 11356], "11357": [11309, 11357], "11358": [11310, 11358], "11359": [11311, 11359], "11360": [11360, 11361], "11361": [11360, 11361], "11362": [619, 11362], "11363": [7549, 11363], "11364": [637, 11364], "11365": [570, 11365], "11366": [574, 11366], "11367": [11367, 11368], "11368": [11367, 11368], "11369": [11369, 11370], "11370": [11369, 11370], "11371": [11371, 11372], "11372": [11371, 11372], "11373": [593, 11373], "11374": [625, 11374], "11375": [592, 11375], "11376": [594, 11376], "11378": [11378, 11379], "11379": [11378, 11379], "11381": [11381, 11382], "11382": [11381, 11382], "11390": [575, 11390], "11391": [576, 11391], "11392": [11392, 11393], "11393": [11392, 11393], "11394": [11394, 11395], "11395": [11394, 11395], "11396": [11396, 11397], "11397": [11396, 11397], "11398": [11398, 11399], "11399": [11398, 11399], "11400": [11400, 11401], "11401": [11400, 11401], "11402": [11402, 11403], "11403": [11402, 11403], "11404": [11404, 11405], "11405": [11404, 11405], "11406": [11406, 11407], "11407": [11406, 11407], "11408": [11408, 11409], "11409": [11408, 11409], "11410": [11410, 11411], "11411": [11410, 11411], "11412": [11412, 11413], "11413": [11412, 11413], "11414": [11414, 11415], "11415": [11414, 11415], "11416": [11416, 11417], "11417": [11416, 11417], "11418": [11418, 11419], "11419": [11418, 11419], "11420": [11420, 11421], "11421": [11420, 11421], "11422": [11422, 11423], "11423": [11422, 11423], "11424": [11424, 11425], "11425": [11424, 11425], "11426": [11426, 11427], "11427": [11426, 11427], "11428": [11428, 11429], "11429": [11428, 11429], "11430": [11430, 11431], "11431": [11430, 11431], "11432": [11432, 11433], "11433": [11432, 11433], "11434": [11434, 11435], "11435": [11434, 11435], "11436": [11436, 11437], "11437": [11436, 11437], "11438": [11438, 11439], "11439": [11438, 11439], "11440": [11440, 11441], "11441": [11440, 11441], "11442": [11442, 11443], "11443": [11442, 11443], "11444": [11444, 11445], "11445": [11444, 11445], "11446": [11446, 11447], "11447": [11446, 11447], "11448": [11448, 11449], "11449": [11448, 11449], "11450": [11450, 11451], "11451": [11450, 11451], "11452": [11452, 11453], "11453": [11452, 11453], "11454": [11454, 11455], "11455": [11454, 11455], "11456": [11456, 11457], "11457": [11456, 11457], "11458": [11458, 11459], "11459": [11458, 11459], "11460": [11460, 11461], "11461": [11460, 11461], "11462": [11462, 11463], "11463": [11462, 11463], "11464": [11464, 11465], "11465": [11464, 11465], "11466": [11466, 11467], "11467": [11466, 11467], "11468": [11468, 11469], "11469": [11468, 11469], "11470": [11470, 11471], "11471": [11470, 11471], "11472": [11472, 11473], "11473": [11472, 11473], "11474": [11474, 11475], "11475": [11474, 11475], "11476": [11476, 11477], "11477": [11476, 11477], "11478": [11478, 11479], "11479": [11478, 11479], "11480": [11480, 11481], "11481": [11480, 11481], "11482": [11482, 11483], "11483": [11482, 11483], "11484": [11484, 11485], "11485": [11484, 11485], "11486": [11486, 11487], "11487": [11486, 11487], "11488": [11488, 11489], "11489": [11488, 11489], "11490": [11490, 11491], "11491": [11490, 11491], "11499": [11499, 11500], "11500": [11499, 11500], "11501": [11501, 11502], "11502": [11501, 11502], "11506": [11506, 11507], "11507": [11506, 11507], "11520": [4256, 11520], "11521": [4257, 11521], "11522": [4258, 11522], "11523": [4259, 11523], "11524": [4260, 11524], "11525": [4261, 11525], "11526": [4262, 11526], "11527": [4263, 11527], "11528": [4264, 11528], "11529": [4265, 11529], "11530": [4266, 11530], "11531": [4267, 11531], "11532": [4268, 11532], "11533": [4269, 11533], "11534": [4270, 11534], "11535": [4271, 11535], "11536": [4272, 11536], "11537": [4273, 11537], "11538": [4274, 11538], "11539": [4275, 11539], "11540": [4276, 11540], "11541": [4277, 11541], "11542": [4278, 11542], "11543": [4279, 11543], "11544": [4280, 11544], "11545": [4281, 11545], "11546": [4282, 11546], "11547": [4283, 11547], "11548": [4284, 11548], "11549": [4285, 11549], "11550": [4286, 11550], "11551": [4287, 11551], "11552": [4288, 11552], "11553": [4289, 11553], "11554": [4290, 11554], "11555": [4291, 11555], "11556": [4292, 11556], "11557": [4293, 11557], "11559": [4295, 11559], "11565": [4301, 11565], "42560": [42560, 42561], "42561": [42560, 42561], "42562": [42562, 42563], "42563": [42562, 42563], "42564": [42564, 42565], "42565": [42564, 42565], "42566": [42566, 42567], "42567": [42566, 42567], "42568": [42568, 42569], "42569": [42568, 42569], "42570": [42570, 42571], "42571": [42570, 42571], "42572": [42572, 42573], "42573": [42572, 42573], "42574": [42574, 42575], "42575": [42574, 42575], "42576": [42576, 42577], "42577": [42576, 42577], "42578": [42578, 42579], "42579": [42578, 42579], "42580": [42580, 42581], "42581": [42580, 42581], "42582": [42582, 42583], "42583": [42582, 42583], "42584": [42584, 42585], "42585": [42584, 42585], "42586": [42586, 42587], "42587": [42586, 42587], "42588": [42588, 42589], "42589": [42588, 42589], "42590": [42590, 42591], "42591": [42590, 42591], "42592": [42592, 42593], "42593": [42592, 42593], "42594": [42594, 42595], "42595": [42594, 42595], "42596": [42596, 42597], "42597": [42596, 42597], "42598": [42598, 42599], "42599": [42598, 42599], "42600": [42600, 42601], "42601": [42600, 42601], "42602": [42602, 42603], "42603": [42602, 42603], "42604": [42604, 42605], "42605": [42604, 42605], "42624": [42624, 42625], "42625": [42624, 42625], "42626": [42626, 42627], "42627": [42626, 42627], "42628": [42628, 42629], "42629": [42628, 42629], "42630": [42630, 42631], "42631": [42630, 42631], "42632": [42632, 42633], "42633": [42632, 42633], "42634": [42634, 42635], "42635": [42634, 42635], "42636": [42636, 42637], "42637": [42636, 42637], "42638": [42638, 42639], "42639": [42638, 42639], "42640": [42640, 42641], "42641": [42640, 42641], "42642": [42642, 42643], "42643": [42642, 42643], "42644": [42644, 42645], "42645": [42644, 42645], "42646": [42646, 42647], "42647": [42646, 42647], "42648": [42648, 42649], "42649": [42648, 42649], "42650": [42650, 42651], "42651": [42650, 42651], "42786": [42786, 42787], "42787": [42786, 42787], "42788": [42788, 42789], "42789": [42788, 42789], "42790": [42790, 42791], "42791": [42790, 42791], "42792": [42792, 42793], "42793": [42792, 42793], "42794": [42794, 42795], "42795": [42794, 42795], "42796": [42796, 42797], "42797": [42796, 42797], "42798": [42798, 42799], "42799": [42798, 42799], "42802": [42802, 42803], "42803": [42802, 42803], "42804": [42804, 42805], "42805": [42804, 42805], "42806": [42806, 42807], "42807": [42806, 42807], "42808": [42808, 42809], "42809": [42808, 42809], "42810": [42810, 42811], "42811": [42810, 42811], "42812": [42812, 42813], "42813": [42812, 42813], "42814": [42814, 42815], "42815": [42814, 42815], "42816": [42816, 42817], "42817": [42816, 42817], "42818": [42818, 42819], "42819": [42818, 42819], "42820": [42820, 42821], "42821": [42820, 42821], "42822": [42822, 42823], "42823": [42822, 42823], "42824": [42824, 42825], "42825": [42824, 42825], "42826": [42826, 42827], "42827": [42826, 42827], "42828": [42828, 42829], "42829": [42828, 42829], "42830": [42830, 42831], "42831": [42830, 42831], "42832": [42832, 42833], "42833": [42832, 42833], "42834": [42834, 42835], "42835": [42834, 42835], "42836": [42836, 42837], "42837": [42836, 42837], "42838": [42838, 42839], "42839": [42838, 42839], "42840": [42840, 42841], "42841": [42840, 42841], "42842": [42842, 42843], "42843": [42842, 42843], "42844": [42844, 42845], "42845": [42844, 42845], "42846": [42846, 42847], "42847": [42846, 42847], "42848": [42848, 42849], "42849": [42848, 42849], "42850": [42850, 42851], "42851": [42850, 42851], "42852": [42852, 42853], "42853": [42852, 42853], "42854": [42854, 42855], "42855": [42854, 42855], "42856": [42856, 42857], "42857": [42856, 42857], "42858": [42858, 42859], "42859": [42858, 42859], "42860": [42860, 42861], "42861": [42860, 42861], "42862": [42862, 42863], "42863": [42862, 42863], "42873": [42873, 42874], "42874": [42873, 42874], "42875": [42875, 42876], "42876": [42875, 42876], "42877": [7545, 42877], "42878": [42878, 42879], "42879": [42878, 42879], "42880": [42880, 42881], "42881": [42880, 42881], "42882": [42882, 42883], "42883": [42882, 42883], "42884": [42884, 42885], "42885": [42884, 42885], "42886": [42886, 42887], "42887": [42886, 42887], "42891": [42891, 42892], "42892": [42891, 42892], "42893": [613, 42893], "42896": [42896, 42897], "42897": [42896, 42897], "42898": [42898, 42899], "42899": [42898, 42899], "42900": [42900, 42948], "42902": [42902, 42903], "42903": [42902, 42903], "42904": [42904, 42905], "42905": [42904, 42905], "42906": [42906, 42907], "42907": [42906, 42907], "42908": [42908, 42909], "42909": [42908, 42909], "42910": [42910, 42911], "42911": [42910, 42911], "42912": [42912, 42913], "42913": [42912, 42913], "42914": [42914, 42915], "42915": [42914, 42915], "42916": [42916, 42917], "42917": [42916, 42917], "42918": [42918, 42919], "42919": [42918, 42919], "42920": [42920, 42921], "42921": [42920, 42921], "42922": [614, 42922], "42923": [604, 42923], "42924": [609, 42924], "42925": [620, 42925], "42926": [618, 42926], "42928": [670, 42928], "42929": [647, 42929], "42930": [669, 42930], "42931": [42931, 43859], "42932": [42932, 42933], "42933": [42932, 42933], "42934": [42934, 42935], "42935": [42934, 42935], "42936": [42936, 42937], "42937": [42936, 42937], "42938": [42938, 42939], "42939": [42938, 42939], "42940": [42940, 42941], "42941": [42940, 42941], "42942": [42942, 42943], "42943": [42942, 42943], "42944": [42944, 42945], "42945": [42944, 42945], "42946": [42946, 42947], "42947": [42946, 42947], "42948": [42900, 42948], "42949": [642, 42949], "42950": [7566, 42950], "42951": [42951, 42952], "42952": [42951, 42952], "42953": [42953, 42954], "42954": [42953, 42954], "42960": [42960, 42961], "42961": [42960, 42961], "42966": [42966, 42967], "42967": [42966, 42967], "42968": [42968, 42969], "42969": [42968, 42969], "42997": [42997, 42998], "42998": [42997, 42998], "43859": [42931, 43859], "43888": [5024, 43888], "43889": [5025, 43889], "43890": [5026, 43890], "43891": [5027, 43891], "43892": [5028, 43892], "43893": [5029, 43893], "43894": [5030, 43894], "43895": [5031, 43895], "43896": [5032, 43896], "43897": [5033, 43897], "43898": [5034, 43898], "43899": [5035, 43899], "43900": [5036, 43900], "43901": [5037, 43901], "43902": [5038, 43902], "43903": [5039, 43903], "43904": [5040, 43904], "43905": [5041, 43905], "43906": [5042, 43906], "43907": [5043, 43907], "43908": [5044, 43908], "43909": [5045, 43909], "43910": [5046, 43910], "43911": [5047, 43911], "43912": [5048, 43912], "43913": [5049, 43913], "43914": [5050, 43914], "43915": [5051, 43915], "43916": [5052, 43916], "43917": [5053, 43917], "43918": [5054, 43918], "43919": [5055, 43919], "43920": [5056, 43920], "43921": [5057, 43921], "43922": [5058, 43922], "43923": [5059, 43923], "43924": [5060, 43924], "43925": [5061, 43925], "43926": [5062, 43926], "43927": [5063, 43927], "43928": [5064, 43928], "43929": [5065, 43929], "43930": [5066, 43930], "43931": [5067, 43931], "43932": [5068, 43932], "43933": [5069, 43933], "43934": [5070, 43934], "43935": [5071, 43935], "43936": [5072, 43936], "43937": [5073, 43937], "43938": [5074, 43938], "43939": [5075, 43939], "43940": [5076, 43940], "43941": [5077, 43941], "43942": [5078, 43942], "43943": [5079, 43943], "43944": [5080, 43944], "43945": [5081, 43945], "43946": [5082, 43946], "43947": [5083, 43947], "43948": [5084, 43948], "43949": [5085, 43949], "43950": [5086, 43950], "43951": [5087, 43951], "43952": [5088, 43952], "43953": [5089, 43953], "43954": [5090, 43954], "43955": [5091, 43955], "43956": [5092, 43956], "43957": [5093, 43957], "43958": [5094, 43958], "43959": [5095, 43959], "43960": [5096, 43960], "43961": [5097, 43961], "43962": [5098, 43962], "43963": [5099, 43963], "43964": [5100, 43964], "43965": [5101, 43965], "43966": [5102, 43966], "43967": [5103, 43967], "65313": [65313, 65345], "65314": [65314, 65346], "65315": [65315, 65347], "65316": [65316, 65348], "65317": [65317, 65349], "65318": [65318, 65350], "65319": [65319, 65351], "65320": [65320, 65352], "65321": [65321, 65353], "65322": [65322, 65354], "65323": [65323, 65355], "65324": [65324, 65356], "65325": [65325, 65357], "65326": [65326, 65358], "65327": [65327, 65359], "65328": [65328, 65360], "65329": [65329, 65361], "65330": [65330, 65362], "65331": [65331, 65363], "65332": [65332, 65364], "65333": [65333, 65365], "65334": [65334, 65366], "65335": [65335, 65367], "65336": [65336, 65368], "65337": [65337, 65369], "65338": [65338, 65370], "65345": [65313, 65345], "65346": [65314, 65346], "65347": [65315, 65347], "65348": [65316, 65348], "65349": [65317, 65349], "65350": [65318, 65350], "65351": [65319, 65351], "65352": [65320, 65352], "65353": [65321, 65353], "65354": [65322, 65354], "65355": [65323, 65355], "65356": [65324, 65356], "65357": [65325, 65357], "65358": [65326, 65358], "65359": [65327, 65359], "65360": [65328, 65360], "65361": [65329, 65361], "65362": [65330, 65362], "65363": [65331, 65363], "65364": [65332, 65364], "65365": [65333, 65365], "65366": [65334, 65366], "65367": [65335, 65367], "65368": [65336, 65368], "65369": [65337, 65369], "65370": [65338, 65370] };

// dist/core/native-regex-casing.js
function nativeRegexCaseBehavior(cultureName) {
  if (cultureName.length === 0)
    return "Invariant";
  return /^(tr|az)(-|$)/.test(cultureName) ? "Turkish" : "NonTurkish";
}
function nativeRegexEquivalences(c, behavior2) {
  if (c === 73 || c === 105 || c === 304 || c === 305) {
    if (behavior2 === "Invariant")
      return c === 73 || c === 105 ? [73, 105] : [];
    if (behavior2 === "NonTurkish")
      return c !== 305 ? [73, 105, 304] : [];
    return c === 73 || c === 305 ? [73, 305] : [105, 304];
  }
  return nativeRegexCaseEquivalences[c] ?? [];
}
function nativeRegexCaseEqual(a, b, behavior2) {
  return a === b || nativeRegexEquivalences(a, behavior2).includes(b);
}

// dist/core/native-regex-timeout.js
var NativeRegexMatchTimeoutError = class extends Error {
  input;
  pattern;
  matchTimeoutMilliseconds;
  exceptionType = "RegexMatchTimeoutException";
  constructor(input2, pattern2, matchTimeoutMilliseconds) {
    super("The Regex engine has timed out while trying to match a pattern to an input string. This can occur for many reasons, including very large inputs or excessive backtracking caused by nested quantifiers, back-references and other factors.");
    this.input = input2;
    this.pattern = pattern2;
    this.matchTimeoutMilliseconds = matchTimeoutMilliseconds;
    this.name = "RegexMatchTimeoutException";
  }
};
function createNativeRegexTimeout(input2, pattern2, timeoutMilliseconds, services) {
  if (timeoutMilliseconds === -1)
    return () => {
    };
  if (!services?.clock)
    throw new ProtocolError("NativeRegexClockUnavailable", "clock.tickCount64");
  const clock = services.clock, timeout = Math.trunc(timeoutMilliseconds + 0.5);
  const deadline = BigInt.asIntN(64, clock.tickCount64() + BigInt(timeout));
  return () => {
    if (clock.tickCount64() >= deadline)
      throw new NativeRegexMatchTimeoutError(input2, pattern2, timeout);
  };
}

// dist/core/native-regex-characters.js
function mergeNativeRegexRanges(ranges) {
  const sorted = ranges.map(([lo, hi]) => [lo, hi]).sort((a, b) => a[0] - b[0]), merged = [];
  for (const range of sorted) {
    const previous = merged.at(-1);
    if (previous && range[0] <= previous[1] + 1)
      previous[1] = Math.max(previous[1], range[1]);
    else
      merged.push(range);
  }
  return merged;
}

// dist/core/native-regex-reduce.js
var MAX = 2147483647;
var text18 = (node3) => node3.kind === "multi" ? node3.text : node3.kind === "one" && !(node3.options & NativeRegexOptions.IgnoreCase) ? String.fromCharCode(node3.value) : void 0;
var stringNode3 = (value3, options) => value3.length === 0 ? { kind: "empty", options, children: [] } : value3.length === 1 ? { kind: "one", options, children: [], value: value3.charCodeAt(0) } : { kind: "multi", options, children: [], text: value3 };
var classKeys = /* @__PURE__ */ new WeakMap();
var saturatingProduct = (a, b) => Math.floor((MAX - 1) / b) < a ? MAX : a * b;
function scalarEqual(a, b) {
  if (a.kind !== b.kind || a.options !== b.options)
    return false;
  if (a.kind === "one" || a.kind === "notone")
    return a.value === b.value;
  if (a.kind !== "set")
    return false;
  const key2 = (node3) => {
    let value3 = classKeys.get(node3.charClass);
    if (value3 === void 0) {
      value3 = JSON.stringify(node3.charClass);
      classKeys.set(node3.charClass, value3);
    }
    return value3;
  };
  return key2(a) === key2(b);
}
function coalesceConcatenation(children3, options) {
  const loops = [];
  for (let next of children3) {
    const current = loops.at(-1);
    const a = current?.kind === "repeat" ? current.children[0] : current, b = next.kind === "repeat" ? next.children[0] : next;
    if (current && a && b && current.options === next.options && scalarEqual(a, b)) {
      const left = current.kind === "repeat", right = next.kind === "repeat";
      const minA = left ? current.min : 1, maxA = left ? current.max : 1, minB = right ? next.min : 1, maxB = right ? next.max : 1;
      const combine = minA !== MAX && minB !== MAX && minA + minB < MAX && (maxA === MAX || maxB === MAX || maxA + maxB < MAX);
      const compatible2 = left && right ? Boolean(current.lazy) === Boolean(next.lazy) && Boolean(current.atomic) === Boolean(next.atomic) && (!current.atomic || minB === 0) : left ? !current.atomic : right || a.kind === "set" || a.kind === "notone";
      if (combine && compatible2) {
        const loop = left ? current : right ? next : { kind: "repeat", options: current.options, children: [a], lazy: false, repeatKind: a.kind };
        loops[loops.length - 1] = { ...loop, min: minA + minB, max: maxA === MAX || maxB === MAX ? MAX : maxA + maxB };
        continue;
      }
    }
    if (current?.kind === "repeat" && !current.atomic && current.children[0].kind === "one" && !(current.options & NativeRegexOptions.IgnoreCase) && next.kind === "multi" && current.options === next.options) {
      const c = String.fromCharCode(current.children[0].value);
      let count5 = 0;
      while (next.text[count5] === c)
        count5++;
      if (count5 && current.min + count5 < MAX && (current.max === MAX || current.max + count5 < MAX)) {
        loops[loops.length - 1] = { ...current, min: current.min + count5, max: current.max === MAX ? MAX : current.max + count5 };
        next = stringNode3(next.text.slice(count5), next.options);
        if (next.kind === "empty")
          continue;
      }
    }
    loops.push(next);
  }
  const merged = [];
  const pending = loops.slice().reverse();
  while (pending.length) {
    const next = pending.pop();
    if (next.kind === "empty")
      continue;
    if (next.kind === "concat" && (next.options & NativeRegexOptions.RightToLeft) === (options & NativeRegexOptions.RightToLeft)) {
      for (let i = next.children.length - 1; i >= 0; i--)
        pending.push(next.children[i]);
      continue;
    }
    const current = merged.at(-1), left = current && text18(current), right = text18(next);
    if (left !== void 0 && right !== void 0 && ((current.options ^ next.options) & (NativeRegexOptions.IgnoreCase | NativeRegexOptions.RightToLeft)) === 0)
      merged[merged.length - 1] = stringNode3(next.options & NativeRegexOptions.RightToLeft ? right + left : left + right, current.options);
    else
      merged.push(next);
  }
  return merged;
}
function extractCommonPrefix(children3, options) {
  if (options & NativeRegexOptions.RightToLeft)
    return children3;
  const startNode = (node3) => node3.kind === "concat" ? node3.children[0] : node3;
  for (let i = 0; i < children3.length - 1; i++) {
    const first2 = startNode(children3[i]), initial = text18(first2);
    if (initial === void 0)
      return children3;
    let prefix4 = initial, end = i + 1;
    for (; end < children3.length; end++) {
      const node3 = startNode(children3[end]), value3 = text18(node3);
      if (value3 === void 0 || node3.options !== first2.options)
        break;
      let count5 = 0;
      while (count5 < prefix4.length && count5 < value3.length && prefix4[count5] === value3[count5])
        count5++;
      if (!count5)
        break;
      prefix4 = prefix4.slice(0, count5);
    }
    if (end - i < 2)
      continue;
    const branches = children3.slice(i, end).map((branch) => {
      const head = startNode(branch), rest = stringNode3(text18(head).slice(prefix4.length), head.options);
      return branch.kind === "concat" ? reduceNativeRegexNode({ ...branch, children: [rest, ...branch.children.slice(1)] }) : rest;
    });
    const alternate = reduceNativeRegexNode({ kind: "alternate", options: first2.options, children: branches });
    const replacement = reduceNativeRegexNode({ kind: "concat", options: first2.options, children: [stringNode3(prefix4, first2.options), alternate] });
    children3.splice(i, end - i, replacement);
  }
  return children3;
}
function mergeAlternationSets(children3) {
  const merged = [];
  const mergeable = (node3) => node3.kind === "one" && !(node3.options & NativeRegexOptions.IgnoreCase) || node3.kind === "set" && !node3.charClass.negate && !node3.charClass.subtraction;
  const asClass = (node3) => node3.kind === "one" ? { ranges: [[node3.value, node3.value]], negate: false, ignoreCase: false } : node3.charClass;
  for (const node3 of children3) {
    const previous = merged.at(-1);
    if (previous && mergeable(previous) && mergeable(node3) && ((previous.options ^ node3.options) & (NativeRegexOptions.IgnoreCase | NativeRegexOptions.RightToLeft)) === 0) {
      const a = asClass(previous), b = asClass(node3), ranges = mergeNativeRegexRanges([...a.ranges, ...b.ranges]), categories2 = [...a.categories ?? [], ...b.categories ?? []];
      merged[merged.length - 1] = { kind: "set", options: previous.options, children: [], charClass: { ranges, categories: categories2, negate: false, ignoreCase: a.ignoreCase } };
    } else
      merged.push(node3);
  }
  return merged;
}
function reduceNativeRegexNode(root2) {
  const replacements = /* @__PURE__ */ new WeakMap();
  const frames2 = [{ node: root2, done: false }];
  while (frames2.length) {
    const { node: node3, done } = frames2.pop();
    if (!done) {
      frames2.push({ node: node3, done: true });
      for (const child2 of node3.children)
        frames2.push({ node: child2, done: false });
      continue;
    }
    const children3 = node3.children.map((child2) => replacements.get(child2));
    let next = { ...node3, children: children3 };
    const empty = () => ({ kind: "empty", options: node3.options, children: [] });
    const nothing = () => ({ kind: "nothing", options: node3.options, children: [] });
    if (node3.kind === "group")
      next = children3[0];
    else if (node3.kind === "set" && !node3.charClass.negate && !node3.charClass.subtraction && !node3.charClass.ranges.length && !node3.charClass.categories?.length)
      next = nothing();
    else if (node3.kind === "concat") {
      const impossible = children3.find((child2) => child2.kind === "nothing");
      if (impossible)
        next = impossible;
      else {
        const kept = coalesceConcatenation(children3, node3.options);
        next = kept.length === 0 ? empty() : kept.length === 1 ? kept[0] : { ...next, children: kept };
      }
    } else if (node3.kind === "alternate") {
      const flattened = children3.flatMap((child2) => child2.kind === "nothing" ? [] : child2.kind === "alternate" ? child2.children : [child2]);
      const factored = extractCommonPrefix(mergeAlternationSets(flattened), node3.options);
      let emptySeen = false;
      const kept = factored.filter((child2) => {
        if (child2.kind !== "empty")
          return true;
        if (emptySeen)
          return false;
        emptySeen = true;
        return true;
      });
      next = kept.length === 0 ? nothing() : kept.length === 1 ? kept[0] : { ...next, children: kept };
    } else if (node3.kind === "repeat") {
      const scalar6 = node3.repeatKind ? node3.repeatKind !== "general" : ["one", "notone", "set"].includes(node3.children[0].kind);
      const preserveEndingLoop = node3.atomic && !scalar6;
      if (node3.max === 0 && !preserveEndingLoop)
        next = empty();
      else if (node3.min === 1 && node3.max === 1 && !preserveEndingLoop)
        next = children3[0];
      else if (scalar6 && children3[0].kind === "nothing")
        next = nothing();
      else if (node3.quantifierMulti && node3.repeatKind === "one" && children3[0].kind === "one" && !(children3[0].options & NativeRegexOptions.IgnoreCase))
        next = stringNode3(String.fromCharCode(children3[0].value).repeat(node3.min), node3.options);
      else if (!scalar6) {
        let loop = next, min = node3.min, max = node3.max;
        while (loop.children[0]?.kind === "repeat") {
          const child3 = loop.children[0];
          if (child3.lazy !== loop.lazy || child3.atomic && loop.lazy || loop.min === 0 && child3.min > 1 || child3.max < (child3.min * 2 | 0))
            break;
          const childMin = child3.min > 0 ? min = saturatingProduct(min, child3.min) : child3.min;
          const childMax = child3.max > 0 ? max = saturatingProduct(max, child3.max) : child3.max;
          loop = { ...child3, min: childMin, max: childMax };
        }
        const child2 = loop.children[0];
        next = min === 2147483647 ? nothing() : ["one", "notone", "set"].includes(child2.kind) ? { ...loop, repeatKind: child2.kind } : loop;
      }
    } else if (node3.kind === "positive" || node3.kind === "negative") {
      if (children3[0].kind === "empty")
        next = node3.kind === "positive" ? empty() : nothing();
    } else if (node3.kind === "atomic" && ["atomic", "empty", "nothing"].includes(children3[0].kind))
      next = children3[0];
    replacements.set(node3, next);
  }
  return replacements.get(root2);
}

// dist/core/native-regex-matcher.js
var push = (task2, next) => ({ task: task2, next });
var nodeTask = (node3, next) => push({ kind: "node", node: node3 }, next);
function classBits(charClass, behavior2) {
  const bits = new Uint8Array(65536);
  for (const [lo, hi] of charClass.ranges)
    bits.fill(1, lo, hi + 1);
  if (charClass.ignoreCase)
    for (const [lo, hi] of charClass.ranges)
      for (let c = lo; c <= hi; c++)
        for (const equivalent2 of nativeRegexEquivalences(c, behavior2))
          bits[equivalent2] = 1;
  for (const category3 of charClass.categories ?? []) {
    if (!category3.negate) {
      for (const [lo, hi] of category3.ranges)
        bits.fill(1, lo, hi + 1);
    } else {
      const excluded = new Uint8Array(65536);
      for (const [lo, hi] of category3.ranges)
        excluded.fill(1, lo, hi + 1);
      for (let c = 0; c < 65536; c++)
        if (!excluded[c])
          bits[c] = 1;
    }
  }
  if (charClass.negate)
    for (let c = 0; c < bits.length; c++)
      bits[c] = bits[c] ? 0 : 1;
  if (charClass.subtraction) {
    const sub = classBits(charClass.subtraction, behavior2);
    for (let c = 0; c < bits.length; c++)
      if (sub[c])
        bits[c] = 0;
  }
  return bits;
}
var NativeRegexMatcher = class {
  services;
  timeoutMilliseconds;
  pattern;
  #tree;
  #behavior;
  #classes = /* @__PURE__ */ new WeakMap();
  constructor(pattern2, services, timeoutMilliseconds = 5e3) {
    this.services = services;
    this.timeoutMilliseconds = timeoutMilliseconds;
    const tree = parseNativeSchemaRegex(pattern2);
    this.#tree = { ...tree, root: reduceNativeRegexNode(tree.root) };
    this.pattern = this.#tree.pattern;
    if (services?.cultureName === void 0)
      throw new ProtocolError("NativeRegexCultureUnavailable", "cultureName");
    this.#behavior = nativeRegexCaseBehavior(services.cultureName);
    const nodes2 = [this.#tree.root];
    while (nodes2.length) {
      const node3 = nodes2.pop();
      for (const child2 of node3.children)
        nodes2.push(child2);
      if (node3.charClass)
        this.#classes.set(node3.charClass, classBits(node3.charClass, this.#behavior));
    }
  }
  test(input2) {
    return this.#execute(input2, true) === true;
  }
  match(input2) {
    return this.#execute(input2, false);
  }
  #execute(input2, exists) {
    const checkTimeout = createNativeRegexTimeout(input2, this.pattern, this.timeoutMilliseconds, this.services);
    const captures = /* @__PURE__ */ new Map(), undo = [], choices = [];
    let tasks, position = 0;
    const addCapture = (slot, capture) => {
      let stack = captures.get(slot);
      if (!stack) {
        stack = [];
        captures.set(slot, stack);
      }
      stack.push(capture);
      undo.push({ slot });
    };
    const removeCapture = (slot) => {
      const capture = captures.get(slot).pop();
      undo.push({ slot, capture });
    };
    const restore2 = (depth) => {
      while (undo.length > depth) {
        const item3 = undo.pop();
        if (item3.capture)
          captures.get(item3.slot).push(item3.capture);
        else
          captures.get(item3.slot).pop();
      }
    };
    const last4 = (slot) => captures.get(slot)?.at(-1);
    const choose = (next) => choices.push({ tasks: next, position, trail: undo.length });
    const backtrack = () => {
      checkTimeout();
      const choice = choices.pop();
      if (!choice)
        return false;
      restore2(choice.trail);
      tasks = choice.tasks;
      position = choice.position;
      return true;
    };
    const result3 = (success) => {
      if (exists)
        return success;
      const capture = (r) => r ? { index: r.index, length: r.length, value: input2.slice(r.index, r.index + r.length) } : { index: 0, length: 0, value: "" };
      const groups = this.#tree.groupNumbers.map((number3, i) => {
        const history = success ? captures.get(number3) ?? [] : [], latest = history.at(-1);
        return { ...capture(latest), number: number3, name: this.#tree.groupNames[i], success: latest !== void 0, captures: history.map(capture) };
      });
      return { ...capture(success ? last4(0) : void 0), success, groups };
    };
    for (let start = 0; start <= input2.length; start++) {
      checkTimeout();
      restore2(0);
      choices.length = 0;
      position = start;
      tasks = nodeTask(this.#tree.root, void 0);
      let viable = true;
      while (viable && tasks) {
        const task2 = tasks.task;
        tasks = tasks.next;
        let matched = true;
        if (task2.kind === "capture") {
          let lo = Math.min(task2.start, position), hi = Math.max(task2.start, position);
          const slot = task2.node.value, uncap = task2.node.uncap;
          if (uncap !== -1) {
            const old = last4(uncap);
            if (!old)
              matched = false;
            else {
              const end = old.index + old.length;
              if (lo >= end) {
                hi = lo;
                lo = end;
              } else if (hi <= old.index)
                lo = old.index;
              else {
                hi = Math.min(hi, end);
                lo = Math.max(lo, old.index);
              }
              removeCapture(uncap);
            }
          }
          if (matched && slot !== -1)
            addCapture(slot, { index: lo, length: hi - lo });
        } else if (task2.kind === "repeat") {
          checkTimeout();
          const { node: node3, count: count5, previous } = task2, min = node3.min, max = node3.max;
          if (count5 < max && !(previous === position && count5 >= min)) {
            const more = nodeTask(node3.children[0], push({ kind: "repeat", node: node3, count: count5 + 1, previous: position }, tasks));
            if (count5 < min)
              tasks = more;
            else if (node3.lazy) {
              choose(more);
            } else {
              choose(tasks);
              tasks = more;
            }
          }
        } else if (task2.kind === "atomic")
          choices.length = task2.backtracks;
        else if (task2.kind === "probeSuccess") {
          choices.length = task2.backtracks;
          position = task2.position;
          if (task2.mode === "negative") {
            restore2(task2.trail);
            matched = false;
          } else if (task2.mode === "conditional" && task2.yes)
            tasks = nodeTask(task2.yes, tasks);
        } else if (task2.kind === "probeFailure") {
          if (task2.mode === "positive")
            matched = false;
          else if (task2.mode === "conditional" && task2.no)
            tasks = nodeTask(task2.no, tasks);
        } else {
          const node3 = task2.node, rtl2 = Boolean(node3.options & NativeRegexOptions.RightToLeft), ecma = Boolean(node3.options & NativeRegexOptions.ECMAScript);
          switch (node3.kind) {
            case "empty":
              break;
            case "nothing":
              matched = false;
              break;
            case "multi": {
              const at6 = rtl2 ? position - node3.text.length : position;
              matched = at6 >= 0 && input2.slice(at6, at6 + node3.text.length) === node3.text;
              if (matched)
                position += rtl2 ? -node3.text.length : node3.text.length;
              break;
            }
            case "one":
            case "notone":
            case "set": {
              const at6 = rtl2 ? position - 1 : position, c = input2.charCodeAt(at6);
              matched = at6 >= 0 && at6 < input2.length && (node3.kind === "set" ? Boolean(this.#classes.get(node3.charClass)[c]) : node3.kind === "notone" ? c !== node3.value : node3.options & NativeRegexOptions.IgnoreCase ? nativeRegexCaseEqual(node3.value, c, this.#behavior) : c === node3.value);
              if (matched)
                position += rtl2 ? -1 : 1;
              break;
            }
            case "concat":
            case "group":
              for (let i = node3.children.length - 1; i >= 0; i--)
                tasks = nodeTask(node3.children[i], tasks);
              break;
            case "alternate":
              for (let i = node3.children.length - 1; i > 0; i--)
                choose(nodeTask(node3.children[i], tasks));
              tasks = nodeTask(node3.children[0], tasks);
              break;
            case "capture":
              tasks = nodeTask(node3.children[0], push({ kind: "capture", node: node3, start: position }, tasks));
              break;
            case "repeat":
              tasks = push({ kind: "repeat", node: node3, count: 0 }, tasks);
              break;
            case "atomic":
              checkTimeout();
              tasks = nodeTask(node3.children[0], push({ kind: "atomic", backtracks: choices.length }, tasks));
              break;
            case "positive":
            case "negative":
            case "expressionConditional": {
              checkTimeout();
              const mode = node3.kind === "expressionConditional" ? "conditional" : node3.kind;
              const depth = choices.length, trail = undo.length, original = position;
              choose(push({ kind: "probeFailure", mode, ...mode === "conditional" ? { no: node3.children[2] } : {} }, tasks));
              tasks = nodeTask(node3.children[0], push({
                kind: "probeSuccess",
                mode,
                position: original,
                trail,
                backtracks: depth,
                ...mode === "conditional" ? { yes: node3.children[1] } : {}
              }, tasks));
              break;
            }
            case "reference": {
              const old = last4(node3.value);
              if (!old) {
                matched = ecma;
                break;
              }
              const at6 = rtl2 ? position - old.length : position;
              matched = at6 >= 0 && at6 + old.length <= input2.length;
              for (let i = old.length - 1; matched && i >= 0; i--) {
                const a = input2.charCodeAt(old.index + i), b = input2.charCodeAt(at6 + i);
                matched = node3.options & NativeRegexOptions.IgnoreCase ? nativeRegexCaseEqual(a, b, this.#behavior) : a === b;
              }
              if (matched)
                position += rtl2 ? -old.length : old.length;
              break;
            }
            case "referenceConditional": {
              const branch = node3.children[last4(node3.value) ? 0 : 1];
              if (branch)
                tasks = nodeTask(branch, tasks);
              break;
            }
            case "beginning":
              matched = position === 0;
              break;
            case "start":
              matched = position === 0;
              break;
            case "bol":
              matched = position === 0 || input2[position - 1] === "\n";
              break;
            case "eol":
              matched = position === input2.length || input2[position] === "\n";
              break;
            case "endZ":
              matched = position === input2.length || position === input2.length - 1 && input2[position] === "\n";
              break;
            case "end":
              matched = position === input2.length;
              break;
            case "boundary":
            case "nonBoundary": {
              const boundary = nativeRegexWord(input2.charCodeAt(position - 1), ecma, true) !== nativeRegexWord(input2.charCodeAt(position), ecma, true);
              matched = node3.kind === "boundary" ? boundary : !boundary;
              break;
            }
          }
        }
        if (!matched)
          viable = backtrack();
      }
      if (viable)
        return result3(true);
    }
    return result3(false);
  }
};

// dist/core/domains/list/native-notification-mutation.js
var conditionPath = /^rules\.conditions\.data\[(?:[0-9]+)\](?:\.conditions\[(?:[0-9]+)\])*\.(left|right)$/;
function normalizeNativeNotificationExpressionPath(path) {
  if (path === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const value3 = trimBuilderWhitespace(path);
  if (value3 === "subject" || value3 === "content" || conditionPath.test(value3))
    return value3;
  throw new NativeChildRuntimeError("ArgumentException", "path must be subject, content, or a rules.conditions.data[N](.conditions[N])*.left/right path. (Parameter 'path')", null, "path");
}
function cloneNativeListReminder(source3) {
  const value3 = deserializeNativeJson(serializeNativeJson(source3, nativeListRemindRuleInfoJsonType, "default"), nativeListRemindRuleInfoJsonType, "default");
  if (value3 !== null)
    value3.AdditionalProperties ??= /* @__PURE__ */ new Map();
  return value3;
}
function invalid29(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function applyNativeNotificationExpression(notification3, path, html, serialization, hashContext, regexServices, originalRegexTimeoutMilliseconds) {
  const updated = cloneNativeListReminder(notification3);
  if (updated === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  if (path === "subject") {
    updated.Subject = html;
    return updated;
  }
  if (path === "content") {
    updated.Content = html;
    return updated;
  }
  const root2 = NativeJsonDomNode.parse(notification3.Rules.getRawText(), void 0, {}, hashContext);
  if (root2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const object35 = root2.asObject();
  if (path === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'input')", null, "input");
  const matcher2 = new NativeRegexMatcher("\\[(\\p{Nd}+)\\]", regexServices, originalRegexTimeoutMilliseconds), indices = [];
  let rows5 = object35.get("Conditions")?.get("Data")?.asArray() ?? invalid29("Reminder Rules.Conditions.Data is missing."), row = null;
  for (let offset = 0; offset <= path.length; ) {
    const match2 = matcher2.match(path.slice(offset));
    if (!match2.success)
      break;
    indices.push(match2.groups.find((group4) => group4.number === 1).value);
    offset += match2.index + match2.length;
  }
  for (const [depth, digits2] of indices.entries()) {
    if (!/^[0-9]+$/.test(digits2))
      throw new NativeChildRuntimeError("FormatException", `The input string '${digits2}' was not in a correct format.`);
    const number3 = BigInt(digits2);
    if (number3 > 2147483647n)
      throw new NativeChildRuntimeError("OverflowException", "Value was either too large or too small for an Int32.");
    row = rows5.get(Number(number3))?.asObject() ?? invalid29("Reminder condition path does not identify a condition row.");
    if (depth < indices.length - 1)
      rows5 = row.get("conditions")?.asArray() ?? invalid29("Reminder condition path does not identify nested conditions.");
  }
  const property7 = conditionPath.exec(path)?.[1] ?? "";
  if (row === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  row.set(property7, NativeJsonDomValue.create(html, nativeJsonDomTypes.string, void 0, hashContext));
  updated.Rules = serialization.SerializeDefaultNodeToElement(object35);
  return updated;
}

// dist/core/domains/list/native-notification-conditions.js
var argument26 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var invalid30 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var optionalString3 = (source3, property7) => {
  const value3 = source3.tryGetProperty(property7);
  return value3?.valueKind === "String" ? trimBuilderWhitespace(value3.getString()) : null;
};
function requiredString4(source3, property7, path) {
  const value3 = optionalString3(source3, property7);
  return value3 !== null && value3.length > 0 ? value3 : argument26(`${path}.${property7} is required.`);
}
function lastFrame2(scope, kind3) {
  const frames2 = nativeListObject(scope).Frames;
  nativeListEnumerable(frames2);
  for (let index3 = frames2.length - 1; index3 >= 0; index3--)
    if (nativeListObject(frames2[index3]).Kind === kind3)
      return frames2[index3];
  return null;
}
var fieldReferenceType = { kind: "object", name: "System.Object", members: ["type", "prop", "label"].map((name) => ({ name, type: { kind: "string" } })) };
function resolveNativeNotificationConditionFieldOperand(field3, scope, primitives) {
  if (anyNativeListSequence(nativeListObject(scope).Frames, (frame4) => nativeListObject(frame4).Kind === "datalist.form"))
    return field3.FieldName;
  const frame3 = lastFrame2(scope, "workflow"), workflow4 = frame3?.Data == null ? null : deserializeNativeJson(frame3.Data.getRawText(), nativeFormulaWorkflowFrameJsonType, "context");
  const workflowForm = anyNativeListSequence(nativeListObject(scope).Frames, (value3) => nativeListObject(value3).Kind === "workflow.form");
  if (workflow4?.WorkflowType === 1 && workflowForm)
    return "____customListFields_" + (field3.InternalName ?? "");
  const reference = new NativeJsonElement(serializeNativeJson({ type: "listitem", prop: field3.InternalName, label: "List field:" + (field3.DisplayName ?? "") }, fieldReferenceType, "default"));
  return serializeNativeExpressionReferenceHtml(reference, primitives);
}
function optionalLiteral(source3, property7, path) {
  const value3 = source3.tryGetProperty(property7);
  if (value3 === void 0)
    return null;
  if (value3.valueKind !== "String" || value3.getString() === "")
    argument26(`${path}.${property7} must be a non-empty static text value.`);
  const literal4 = value3.getString();
  if (ordinalIgnoreCaseKey(literal4).includes(ordinalIgnoreCaseKey("<input")))
    argument26(`${path}.${property7} accepts static text only; delegate expression HTML instead.`);
  return literal4;
}
function resolveOperand(condition, operand2, readDefinition, scope, path, primitives) {
  const fieldProperty = operand2 + "Field";
  if (condition.tryGetProperty(operand2) !== void 0 && condition.tryGetProperty(fieldProperty) !== void 0)
    argument26(`${path}.${operand2} and ${path}.${fieldProperty} cannot both be set.`);
  const reference = condition.tryGetProperty(fieldProperty);
  if (reference !== void 0) {
    if (reference.valueKind !== "String" || isBuilderWhitespace(reference.getString() ?? ""))
      argument26(`${path}.${fieldProperty} must be a non-empty field reference.`);
    const frame3 = lastFrame2(scope, "datalist"), data2 = frame3?.Data == null ? null : readNativeListAgentContextFrame(frame3.Data.getRawText());
    const list8 = data2 ?? nativeListAgentFrameFromDefinition(readDefinition() ?? uninitialized());
    return resolveNativeNotificationConditionFieldOperand(resolveNativeDataListFormField(list8.Fields, reference.getString()), scope, primitives);
  }
  return optionalLiteral(condition, operand2, path);
}
var operators4 = {
  general: ["isNull", "isNotNull"],
  string: ["isNull", "isNotNull", "s.=", "s.!=", "startWith", "endWith", "contains", "notContains"],
  number: ["isNull", "isNotNull", "n.=", "n.!=", "n.>", "n.>=", "n.<", "n.<="],
  boolean: ["isNull", "isNotNull", "b.=", "b.!=", "b.isTrue", "b.isFalse"],
  datetime: ["isNull", "isNotNull", "dt.=", "dt.!=", "dt.>", "dt.>=", "dt.<", "dt.<="]
};
function normalizeNativeNotificationConditionOperator(group4, op) {
  const prefix4 = group4 === "string" ? "s." : group4 === "number" ? "n." : group4 === "boolean" ? "b." : group4 === "datetime" ? "dt." : null;
  if (prefix4 === null)
    return op;
  if (["=", "==", "equal", "equals"].includes(op))
    return prefix4 + "=";
  if (["!=", "<>", "notEqual", "NotEqual", "not_equal", "ne"].includes(op))
    return prefix4 + "!=";
  return (group4 === "number" || group4 === "datetime") && [">", ">=", "<", "<="].includes(op) ? prefix4 + op : op;
}
function uninitialized() {
  throw new NativeChildRuntimeError("AIExecutionStateException", "Data List definition is not initialized.", "AI_EXECUTION_INVALID_STATE");
}
function createNativeNotificationConditionRows(conditions, readDefinition, scope, primitives, path = "conditions") {
  const rows5 = new NativeJsonDomArray([], void 0, primitives.HashContext);
  const text58 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, primitives.HashContext);
  const elements2 = conditions.enumerateArray();
  for (let index3 = 0; index3 < conditions.getArrayLength(); index3++) {
    const condition = elements2.next().value, current = `${path}[${index3}]`;
    if (condition.valueKind !== "Object")
      argument26(`${current} must be an object.`);
    const pre = optionalString3(condition, "pre") ?? "and";
    if (pre !== "and" && pre !== "or")
      argument26(`${current}.pre must be 'and' or 'or'.`);
    const requested = requiredString4(condition, "op", current), left = resolveOperand(condition, "left", readDefinition, scope, current, primitives), right = resolveOperand(condition, "right", readDefinition, scope, current, primitives);
    const configured = optionalString3(condition, "group") ?? optionalString3(condition, "type"), group4 = isBuilderWhitespace(configured ?? "") ? inferNativeListConditionGroup(requested) : configured;
    const op = normalizeNativeNotificationConditionOperator(group4, requested);
    if (!Object.hasOwn(operators4, group4) || !operators4[group4].includes(op))
      argument26(`${current}.op '${op}' is not valid for type '${group4}'.`);
    const input2 = condition.tryGetProperty("conditions");
    let children3 = null;
    if (input2 !== void 0) {
      if (input2.valueKind !== "Array")
        argument26(`${current}.conditions must be an array.`);
      if (input2.getArrayLength() > 0)
        children3 = createNativeNotificationConditionRows(input2, readDefinition, scope, primitives, current + ".conditions");
    }
    const unary = ["isNull", "isNotNull", "b.isTrue", "b.isFalse"].includes(op);
    if (children3 !== null && left !== null)
      argument26(`${current}.left cannot be set when conditions contains child conditions.`);
    if (unary && right !== null)
      argument26(`${current}.right must be omitted for unary operator '${op}'.`);
    const row = new NativeJsonDomObject(void 0, void 0, primitives.HashContext);
    row.add("key", text58(primitives.NewGuid()));
    row.add("pre", text58(pre));
    row.add("left", text58(children3 === null ? left ?? "" : null));
    row.add("op", text58(op));
    row.add("right", text58(unary ? null : right ?? ""));
    if (children3 !== null)
      row.add("conditions", children3);
    rows5.add(row);
  }
  return rows5;
}
function withoutNativeNotificationConditionKeys(rows5) {
  const copy = rows5.deepClone().asArray();
  for (const row of copy)
    if (row instanceof NativeJsonDomObject) {
      row.remove("key");
      const children3 = row.get("conditions");
      if (children3 instanceof NativeJsonDomArray)
        row.set("conditions", withoutNativeNotificationConditionKeys(children3));
    }
  return copy;
}
function cloneNativeReminderWithConditions(notification3, rows5, primitives) {
  const updated = cloneNativeListReminder(notification3), rules3 = NativeJsonDomNode.parse(notification3.Rules.getRawText(), void 0, {}, primitives.HashContext)?.asObject() ?? invalid30("Reminder Rules must be an object.");
  rules3.get("Rules")?.asObject() ?? invalid30("Reminder Rules.Rules must be an object.");
  const existing = rules3.get("Conditions"), conditions = existing instanceof NativeJsonDomObject ? existing.deepClone().asObject() : new NativeJsonDomObject(void 0, void 0, primitives.HashContext);
  conditions.set("Type", NativeJsonDomValue.create(rows5.count === 0 ? 1 : 2, nativeJsonDomTypes.int32, void 0, primitives.HashContext));
  const prior = existing instanceof NativeJsonDomObject ? existing.get("Data") : null;
  conditions.set("Data", rows5.count === 0 ? NativeJsonDomValue.create("", nativeJsonDomTypes.string, void 0, primitives.HashContext) : prior instanceof NativeJsonDomArray && NativeJsonDomNode.deepEquals(withoutNativeNotificationConditionKeys(prior), withoutNativeNotificationConditionKeys(rows5)) ? prior.deepClone() : rows5.deepClone());
  rules3.set("Conditions", conditions);
  nativeListObject(updated).Rules = primitives.SerializeDefaultNodeToElement(rules3);
  return nativeListObject(updated);
}
function updateNativePendingNotificationConditions(pending, notification3) {
  const remaining = pending.filter((id11) => id11 !== notification3.ID);
  const conditions = notification3.Rules.tryGetProperty("Conditions");
  const rows5 = conditions?.valueKind === "Object" ? conditions.tryGetProperty("Data") : void 0;
  function hasIncompleteRows(value3) {
    const empty = (operand2) => operand2?.valueKind !== "String" || isBuilderWhitespace(operand2.getString() ?? "");
    return [...value3.enumerateArray()].some((row) => {
      const children3 = row.tryGetProperty("conditions");
      return (children3?.valueKind === "Array" ? hasIncompleteRows(children3) : empty(row.tryGetProperty("left"))) || !["isNull", "isNotNull", "b.isTrue", "b.isFalse"].includes(row.getProperty("op").getString() ?? "") && empty(row.tryGetProperty("right"));
    });
  }
  if (rows5?.valueKind === "Array" && hasIncompleteRows(rows5))
    remaining.push(notification3.ID);
  return remaining;
}

// dist/core/domains/form/native-lookup-control.js
var NativeLookupControlFieldError = class extends NativeChildRuntimeError {
  path;
  constructor(path, message2) {
    super("ArgumentException", message2);
    this.path = path;
  }
};
var invalid31 = (path, message2) => {
  throw new NativeLookupControlFieldError(path, message2);
};
var nonblank8 = (value3) => value3 !== null && !isBuilderWhitespace(value3);
var string33 = (node3) => {
  const read7 = node3 instanceof NativeJsonDomValue ? node3.tryGetValue(nativeJsonDomTypes.string) : null;
  return read7?.success ? read7.value : null;
};
var text19 = (node3) => string33(node3) ?? node3?.toString() ?? null;
var boolean12 = (element18) => element18?.valueKind === "True" ? true : element18?.valueKind === "False" ? false : null;
function nativeLookupControlAttrs(control) {
  const type3 = string33(control.get("type")), attrs = control.get("attrs");
  return (type3 === "lookup" || type3 === "lookup-list") && attrs instanceof NativeJsonDomObject ? attrs : null;
}
function normalizeNativeLookupListMultiple(control) {
  const attrs = nativeLookupControlAttrs(control), multiple = attrs?.get("multiple");
  if (string33(control.get("type")) !== "lookup-list" || multiple?.getValueKind() !== "False")
    return false;
  attrs.set("multiple", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
  return true;
}
function validateNativeLookupControlFilterSource(attrs, original) {
  const filter2 = attrs.get("listfilter");
  if (filter2 instanceof NativeJsonDomArray && filter2.count > 0 && original !== null && text19(attrs.get("listid")) !== text19(original.get("listid")) && NativeJsonDomNode.deepEquals(filter2, original.get("listfilter")))
    invalid31("listfilter", "Clear the existing Lookup filter before changing the source list, then configure the filter against the new source through data_filter_configure.");
}
function validateNativeLookupControlRebind(control, original, includes) {
  const attrs = nativeLookupControlAttrs(control);
  if (attrs === null || original === null)
    return;
  const previousList = text19(original.get("listid"));
  const mappings = attrs.get("addition");
  if (nonblank8(previousList) && /[^0]/.test(previousList) && previousList !== text19(attrs.get("listid"))) {
    validateNativeLookupControlFilterSource(attrs, original);
    if (!includes("listfield") || !nonblank8(string33(attrs.get("listfield"))))
      invalid31("listfield", "Specify the display field of the new Lookup source list.");
    const requireSetting = (path, value3) => {
      if (value3 !== null && !(value3 instanceof NativeJsonDomArray && value3.count === 0) && (!(value3 instanceof NativeJsonDomValue) || nonblank8(string33(value3))) && !includes(path))
        invalid31(path.replaceAll("/", "."), `Specify or clear the Lookup ${path} setting when changing the source list.`);
    };
    requireSetting("list_tooltip_field", attrs.get("list_tooltip_field"));
    for (const sort of ["sort-first", "sort-second"]) {
      const rule2 = attrs.get(sort);
      if (rule2 instanceof NativeJsonDomObject)
        requireSetting(`${sort}/SortName`, rule2.get("SortName"));
    }
    requireSetting("search-fields", attrs.get("search-fields"));
    requireSetting("addition", mappings);
  }
  const previousRecipient = original.get("addition-list");
  if (string33(control.get("type")) === "lookup-list" && previousRecipient !== null && text19(previousRecipient) !== text19(attrs.get("addition-list")) && mappings instanceof NativeJsonDomArray && [...mappings].some((mapping2) => mapping2 instanceof NativeJsonDomObject && nonblank8(string33(mapping2.get("RelationName")))) && !includes("addition"))
    invalid31("addition", "Specify or clear the copy mappings when changing the receiving Lookup List variable.");
}
async function readLookupSource(lists, listId, signal) {
  signal?.throwIfAborted();
  try {
    const source3 = await lists?.GetDataListMetadataAsync(listId, signal);
    return source3?.ListId === listId ? source3 : null;
  } catch (error2) {
    if (!(error2 instanceof NativeChildRuntimeError && error2.exceptionType === "NotSupportedException"))
      throw error2;
    return null;
  }
}
async function resolveNativeLookupControlSourceFields(lists, attrs, changed3, signal) {
  const sourceChanged = changed3 === null || ["listid", "appid", "listsetid"].some((key2) => changed3.has(key2));
  const includes = (key2) => sourceChanged || changed3?.has(key2) === true;
  const references2 = [];
  function collect2(owner, key2, path = key2) {
    const reference = string33(owner.get(key2));
    if (nonblank8(reference))
      references2.push({ reference, path, set: (name) => owner.set(key2, NativeJsonDomValue.create(name, nativeJsonDomTypes.string)) });
  }
  for (const key2 of ["listfield", "list_tooltip_field"])
    if (includes(key2))
      collect2(attrs, key2);
  for (const key2 of ["sort-first", "sort-second"]) {
    const rule2 = attrs.get(key2);
    if (includes(key2) && rule2 instanceof NativeJsonDomObject)
      collect2(rule2, "SortName", `${key2}.SortName`);
  }
  const search2 = attrs.get("search-fields");
  if (includes("search-fields") && search2 instanceof NativeJsonDomArray) {
    let index3 = 0;
    for (const item3 of search2) {
      const slot = index3++, path = `search-fields[${slot}]`, reference = string33(item3);
      if (!nonblank8(reference))
        invalid31(path, "Each Lookup search field must be a non-empty source field reference.");
      references2.push({ reference, path, set: (name) => search2.set(slot, NativeJsonDomValue.create(name, nativeJsonDomTypes.string)) });
    }
  }
  const listId = text19(attrs.get("listid")), mappings = attrs.get("addition");
  if (includes("addition") && mappings instanceof NativeJsonDomArray && nonblank8(listId)) {
    let index3 = 0;
    for (const mapping2 of mappings) {
      if (mapping2 instanceof NativeJsonDomObject)
        collect2(mapping2, "FieldName", `addition[${index3}].FieldName`);
      index3++;
    }
  }
  if (references2.length === 0)
    return;
  if (!nonblank8(listId))
    invalid31("listid", "Specify the source list before configuring Lookup source fields.");
  const source3 = await readLookupSource(lists, listId, signal) ?? invalid31("listid", `Cannot verify the fields of Lookup source list '${listId}'.`);
  for (const [key2, expected2] of [["appid", String(source3.AppId)], ["listsetid", source3.ListSetId]]) {
    const value3 = text19(attrs.get(key2));
    if (value3 !== null && value3 !== expected2)
      invalid31(key2, `The ${key2} does not match Lookup source list '${source3.ListId}'.`);
  }
  const resolved = references2.map(({ reference, path, set: set2 }) => {
    const names3 = new Set((source3.Fields ?? []).flatMap((field3) => field3 !== null && field3.FieldName !== null && (field3.FieldName === reference || field3.InternalName === reference) ? [field3.FieldName] : []));
    if (names3.size !== 1)
      invalid31(path, `Field '${reference}' is missing or ambiguous in Lookup source list '${source3.ListId}'.`);
    return { set: set2, name: [...names3][0] };
  });
  for (const { set: set2, name } of resolved)
    set2(name);
}
function sourceValueType(field3) {
  const result3 = field3.Type === "calculated-column" && field3.Rules.valueKind === "Object" ? field3.Rules.tryGetProperty("calculated_result") : void 0;
  const type3 = result3?.valueKind === "Object" ? result3.tryGetProperty("type") : void 0;
  const name = type3?.valueKind === "String" ? type3.getString() : field3.Type;
  return name === "datetime" && type3?.valueKind === "String" ? "date" : akAgentListFieldValueType(name);
}
function targetMultiple(field3) {
  return boolean12(field3.ExtensionData?.get("multiple")) ?? boolean12(field3.Value?.valueKind === "Object" ? field3.Value.tryGetProperty("multiple") : void 0) ?? (field3.Type === "mutiple-metadata" ? true : ["text", "number", "date", "boolean", "signature"].includes(field3.Type ?? "") ? false : null);
}
async function validateNativeLookupListBindings(controls3, variables6, lists, signal) {
  const issues = [];
  if (variables6 === null)
    return issues;
  const sources2 = /* @__PURE__ */ new Map();
  const issue4 = (Code, Path, Message) => issues.push({ Code, Path, Message, Fragment: null, SchemaPath: null, SuggestedFix: null });
  for (const control of controls3) {
    signal?.throwIfAborted();
    if (string33(control.get("type")) !== "lookup-list")
      continue;
    const attrs = nativeLookupControlAttrs(control);
    if (attrs === null)
      continue;
    const recipient = text19(attrs.get("addition-list")), mappings = attrs.get("addition");
    const copies = mappings instanceof NativeJsonDomArray ? [...mappings].filter((mapping2) => mapping2 instanceof NativeJsonDomObject && nonblank8(text19(mapping2.get("RelationName")))) : [];
    if (!nonblank8(recipient) && copies.length === 0)
      continue;
    const path = control.getPath() + ".attrs";
    const variable5 = variables6.Basic?.find((item3) => item3 !== null && item3.Id === recipient && item3.Type === "list");
    const refId = variable5?.Value?.valueKind === "String" ? variable5.Value.getString() : null;
    const ref = refId === null ? null : variables6.ListReferences?.find((item3) => item3?.Id === refId);
    if (!ref) {
      issue4("LOOKUP_LIST_TARGET_INVALID", `${path}.addition-list`, "Lookup List addition-list must identify an existing Workflow List variable with a listref.");
      continue;
    }
    const listId = text19(attrs.get("listid"));
    let source3 = null;
    if (lists !== null && copies.length > 0 && listId !== null && listId.length > 0) {
      if (!sources2.has(listId))
        sources2.set(listId, await readLookupSource(lists, listId, signal));
      source3 = sources2.get(listId) ?? null;
      if (source3 === null) {
        issue4("LOOKUP_LIST_SOURCE_INVALID", `${path}.listid`, `Cannot verify the source fields of Lookup List '${listId}'.`);
        continue;
      }
    }
    for (const mapping2 of copies) {
      const mappingPath = mapping2.getPath(), targetId7 = text19(mapping2.get("RelationName"));
      const target6 = ref.Fields?.find((item3) => item3?.Id === targetId7);
      if (!target6) {
        issue4("LOOKUP_LIST_TARGET_FIELD_INVALID", `${mappingPath}.RelationName`, `Field '${targetId7}' does not exist in receiving listref '${ref.Id}'.`);
        continue;
      }
      const flag2 = mapping2.get("RelationFieldIsMultiple")?.getValueKind(), multiple = targetMultiple(target6);
      if ((flag2 === "True" || flag2 === "False") && multiple !== null && flag2 === "True" !== multiple)
        issue4("LOOKUP_LIST_TARGET_MULTIPLICITY_INVALID", `${mappingPath}.RelationFieldIsMultiple`, `RelationFieldIsMultiple must match receiving field '${target6.Id}'.`);
      if (source3 === null)
        continue;
      const sourceName = text19(mapping2.get("FieldName")), field3 = source3.Fields?.find((item3) => item3?.FieldName === sourceName);
      if (!field3)
        issue4("LOOKUP_LIST_SOURCE_FIELD_INVALID", `${mappingPath}.FieldName`, `Field '${sourceName}' does not exist in source list '${source3.ListId}'.`);
      else if (sourceValueType(field3) !== target6.Type)
        issue4("LOOKUP_LIST_TARGET_TYPE_INVALID", `${mappingPath}.RelationName`, `Source field '${sourceName}' of type '${field3.Type}' is incompatible with receiving field '${target6.Id}' of type '${target6.Type}'.`);
    }
  }
  return issues;
}

// dist/core/domains/form/native-control-tool-contract.js
var string34 = { kind: "string" };
var boolean13 = { kind: "boolean" };
var strings8 = { kind: "array", element: string34, collection: "System.Collections.Generic.IReadOnlyList`1" };
var nativeControlPropertyContractJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.ControlPropertyContract",
  constructorParameters: true,
  members: [
    { name: "ValueType", type: string34 },
    { name: "Required", type: boolean13 },
    { name: "AllowDevice", type: boolean13, defaultValue: false },
    { name: "Format", type: string34, defaultValue: null },
    { name: "AcceptedValueTypes", type: strings8, defaultValue: null },
    { name: "IsDataFilter", type: boolean13, defaultValue: false },
    { name: "EnumValues", type: strings8, defaultValue: null },
    { name: "IsCode", type: boolean13, defaultValue: false }
  ]
};
var nativeControlBuildContractJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.ControlBuildContract",
  constructorParameters: true,
  members: [
    { name: "Type", type: string34 },
    { name: "Properties", type: {
      kind: "dictionary",
      value: nativeControlPropertyContractJsonType,
      comparer: "ordinal",
      collection: "System.Collections.Generic.IReadOnlyDictionary`2"
    } }
  ]
};
var property6 = (ValueType, Required = false, AllowDevice = false) => ({ ValueType, Required, AllowDevice, Format: null, AcceptedValueTypes: null, IsDataFilter: false, EnumValues: null, IsCode: false });
var sharedCommonProperties = /* @__PURE__ */ new Map([
  ["/attrs/common/css", property6("string")],
  ["/attrs/common/hide", property6("boolean", false, true)],
  ["/attrs/common/cid", property6("string")],
  ["/attrs/common/class", property6("string")],
  ["/attrs/common/zidx", property6("number", false, true)],
  ["/attrs/common/margin", property6("object", false, true)],
  ["/attrs/common/padding", property6("object", false, true)],
  ["/attrs/common/grid/position", property6("object", false, true)]
]);
function argument27(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
function invalidData13(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
var encode4 = (segment) => nativeListObject(segment).replace(/~/g, "~0").replace(/\//g, "~1");
var literal2 = (value3) => new NativeJsonElement(serializeNativeJson(value3, typeof value3 === "string" ? string34 : boolean13, "default"));
function readEnumValues(values3) {
  if (values3 === null)
    return null;
  if (values3 instanceof NativeJsonDomObject)
    return [...values3].map(([key2]) => key2);
  if (values3 instanceof NativeJsonDomArray)
    return [...values3].map((item3) => item3?.getValue(nativeJsonDomTypes.string) ?? invalidData13("Control property enum items must be strings."));
  return invalidData13("Control property enum must be an object or an array.");
}
function addContract(properties3, path, definition2, includeAllProperties) {
  if (!(definition2 instanceof NativeJsonDomObject))
    return;
  const isKeyAttribute = definition2.get("isKeyAttribute")?.getValue(nativeJsonDomTypes.boolean) === true;
  const isRequired = definition2.get("requiredForBuild")?.getValue(nativeJsonDomTypes.boolean) === true;
  const hasValueType = definition2.get("valueType") !== null;
  if (includeAllProperties && hasValueType || isKeyAttribute || isRequired) {
    const ValueType = definition2.get("valueType")?.getValue(nativeJsonDomTypes.string) ?? null;
    const AllowDevice = definition2.get("allowDevice")?.getValue(nativeJsonDomTypes.boolean) === true;
    const Format = definition2.get("format")?.getValue(nativeJsonDomTypes.string) ?? null;
    const accepted = definition2.get("acceptedValueTypes")?.asArray();
    const AcceptedValueTypes = accepted === void 0 ? null : [...accepted].map((item3) => nativeListObject(item3).getValue(nativeJsonDomTypes.string));
    const IsDataFilter = definition2.get("isDataFilter")?.getValue(nativeJsonDomTypes.boolean) === true;
    const EnumValues = readEnumValues(definition2.get("enum"));
    const IsCode = definition2.get("isCode")?.getValue(nativeJsonDomTypes.boolean) === true;
    properties3.add(path, { ValueType, Required: isRequired, AllowDevice, Format, AcceptedValueTypes, IsDataFilter, EnumValues, IsCode });
  }
  const nested2 = definition2.get("properties");
  if (nested2 instanceof NativeJsonDomObject)
    for (const [name, child2] of nested2)
      addContract(properties3, `${path}/${encode4(name)}`, child2, includeAllProperties);
}
function buildNativeControlToolContract(type3, configurations, includeAllProperties = false) {
  const properties3 = new NativeJsonDictionary(nativeControlPropertyContractJsonType);
  for (const [name, node3] of nativeListObject(configurations)) {
    if (name === "attrs") {
      const attrs = node3?.get("properties")?.asObject();
      if (attrs !== void 0)
        for (const [key2, child2] of attrs)
          addContract(properties3, `/attrs/${encode4(key2)}`, child2, includeAllProperties);
    } else if (!["id", "type", "children"].includes(name))
      addContract(properties3, `/${encode4(name)}`, node3, includeAllProperties);
  }
  if (!properties3.has("/nv_label"))
    properties3.add("/nv_label", property6("string"));
  if (includeAllProperties) {
    for (const [path, rule2] of sharedCommonProperties)
      if (!properties3.has(path))
        properties3.add(path, rule2);
  }
  return { Type: type3, Properties: properties3 };
}
function buildNativeTogglePanelControlToolContract(schema4) {
  const attrs = nativeListObject(schema4).get("configurations")?.get("attrs")?.get("properties")?.asObject() ?? invalidData13("Toggle Schema inline toggle-panel definition must declare attrs.properties.");
  const properties3 = new NativeJsonDictionary(nativeControlPropertyContractJsonType);
  for (const [name, definition2] of attrs) {
    if (!(definition2 instanceof NativeJsonDomObject))
      continue;
    const valueType2 = definition2.get("type")?.getValue(nativeJsonDomTypes.string);
    if (valueType2 == null || isBuilderWhitespace(valueType2))
      continue;
    properties3.add("/attrs/" + name.split(".").map(encode4).join("/"), property6(valueType2));
  }
  return { Type: "toggle-panel", Properties: properties3 };
}
function readText2(node3) {
  if (!(node3 instanceof NativeJsonDomValue))
    return null;
  const value3 = node3.tryGetValue(nativeJsonDomTypes.string);
  return value3.success && typeof value3.value === "string" && !isBuilderWhitespace(value3.value) ? value3.value : null;
}
function applyNativeControlToolPresentationDefaults(control, contract3 = null, explicitPaths = null) {
  const label = readText2(nativeListObject(control).get("label"));
  if (explicitPaths?.has("/nv_label") !== true && readText2(control.get("nv_label")) === null) {
    const binding3 = readText2(control.get("binding"));
    const value3 = binding3 !== null ? binding3.startsWith("field_") ? binding3 : `field_${binding3}` : label ?? `${readText2(control.get("type")) ?? ""}_${readText2(control.get("id")) ?? ""}`;
    control.set("nv_label", NativeJsonDomValue.create(value3, nativeJsonDomTypes.string, void 0, control.hashContext));
  }
  if (contract3 !== null && nativeListObject(contract3.Properties).has("/attrs/placeholder") && explicitPaths?.has("/attrs/placeholder") !== true) {
    const attrs = control.get("attrs");
    if (attrs instanceof NativeJsonDomObject && attrs.get("placeholder") === null && label !== null) {
      let chinese = false;
      for (let index3 = 0; index3 < label.length; index3++)
        if (label.charCodeAt(index3) >= 13312 && label.charCodeAt(index3) <= 40959) {
          chinese = true;
          break;
        }
      const selection = [
        "checkbox",
        "radio",
        "datepicker",
        "daterange",
        "time",
        "identity-picker",
        "organization-picker",
        "cost-center-picker",
        "location-picker",
        "metadata",
        "mutiple-metadata",
        "lookup",
        "lookup-list"
      ].includes(readText2(control.get("type")) ?? "");
      attrs.set("placeholder", NativeJsonDomValue.create(chinese ? `${selection ? "请选择" : "请输入"}${label}` : `${selection ? "Select" : "Enter"} ${label}`, nativeJsonDomTypes.string, void 0, attrs.hashContext));
    }
  }
}
function expectedType(value3, type3, _enumValues = null) {
  switch (type3) {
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
function isExpectedType(value3, rule2) {
  if (nativeListObject(rule2).AllowDevice) {
    if (value3.valueKind !== "Array")
      return false;
    for (const item3 of value3.enumerateArray())
      if (item3.valueKind !== "Null" && !expectedType(item3, rule2.ValueType))
        return false;
    return true;
  }
  if (expectedType(value3, rule2.ValueType))
    return true;
  if (rule2.AcceptedValueTypes !== null) {
    for (const type3 of rule2.AcceptedValueTypes)
      if (expectedType(value3, type3))
        return true;
  }
  return false;
}
function isLabelLayout(value3) {
  if (value3.valueKind !== "Array")
    return false;
  for (const item3 of value3.enumerateArray())
    if (item3.valueKind !== "Null" && (item3.valueKind !== "String" || !["default", "side", "top"].includes(item3.getString())))
      return false;
  return true;
}
function normalizeNumericDefault(value3, path, controlType2, rule2) {
  return path === "/value" && nativeListObject(rule2).ValueType === "string" && value3.valueKind === "Number" && ["input_number", "currency", "percent"].includes(controlType2 ?? "") ? literal2(value3.getRawText()) : value3;
}
function normalizeValue(value3, rule2, operations) {
  if (nativeListObject(rule2).Format === "boolean" && value3.valueKind === "String") {
    const parsed = nativeListObject(operations).TryParseBoolean(value3.getString());
    if (parsed.Success)
      return literal2(parsed.Value);
  }
  if (rule2.Format !== "font-awesome-class" || value3.valueKind !== "String")
    return value3;
  const raw3 = trimBuilderWhitespace(value3.getString() ?? "");
  if (raw3.length === 0)
    return value3;
  for (let index3 = 0; index3 < raw3.length; index3++)
    if (isBuilderWhitespace(raw3[index3]))
      return value3;
  for (let index3 = 0; index3 < raw3.length; index3++)
    if (!nativeListObject(operations).IsLetterOrDigit(raw3[index3]) && raw3[index3] !== "-")
      return value3;
  return literal2("fa-regular " + (raw3.startsWith("fa-") ? raw3 : "fa-" + raw3));
}
function applyNativeControlToolOverrides(control, overrides2, contract3, requireRequiredProperties, applyPresentationDefaults, currentCulture, operations, hashContext) {
  const paths3 = /* @__PURE__ */ new Set(), seenPaths = /* @__PURE__ */ new Set();
  const entries2 = [...overrides2.enumerateArray()];
  const previous = entries2.some((item3) => ["/attrs", "/attrs/listid", "/attrs/addition-list"].includes(item3.getProperty("path").getString() ?? "")) ? nativeLookupControlAttrs(control)?.deepClone().asObject() ?? null : null;
  for (const item3 of entries2) {
    let path = item3.getProperty("path").getString() ?? "";
    if (requireRequiredProperties && contract3.Type === "icon" && path === "/attrs/icon" && item3.getProperty("value").valueKind === "String")
      path = "/attrs/icon/icon";
    if (["/id", "/type", "/children"].includes(path) || path.startsWith("/children/"))
      argument27("Control identity and children must be changed with the dedicated structural Tools.");
    const rules3 = nativeListObject(nativeListObject(contract3).Properties), found = rules3.get(path), rule2 = found === void 0 ? property6("any") : nativeListObject(found);
    if (rule2.IsCode)
      argument27(`Control type '${contract3.Type ?? ""}' property '${path}' must be configured through control_configure_codein.`);
    if (seenPaths.has(path))
      argument27(`Control type '${contract3.Type ?? ""}' has duplicate property path '${path}'.`);
    seenPaths.add(path);
    paths3.add(path);
    const value3 = normalizeNumericDefault(item3.getProperty("value"), path, contract3.Type, rule2);
    for (const [filterPath, filter2] of rules3) {
      if (!nativeListObject(filter2).IsDataFilter)
        continue;
      const direct2 = path === filterPath || path.startsWith(filterPath + "/");
      const includesFilter = filterPath.startsWith(path + "/") && NativeFormJsonPointer.Get(NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, hashContext), filterPath.slice(path.length), currentCulture) !== null;
      if (direct2 || includesFilter)
        argument27("Data Filter properties must be configured through data_filter_configure.");
    }
    if (value3.valueKind === "Null") {
      NativeFormJsonPointer.Remove(control, path);
      paths3.delete(path);
      continue;
    }
    if (path === "/attrs/lablay" && !isLabelLayout(value3))
      argument27(`Control type '${contract3.Type ?? ""}' property '/attrs/lablay' must use only default, side, or top as a device-aware value such as [null, "top"]. Use /displayLabel to show or hide a label.`);
    if (!isExpectedType(value3, rule2)) {
      const expected2 = rule2.ValueType === "enum" && rule2.EnumValues !== null && rule2.EnumValues.length > 0 ? `one of: ${rule2.EnumValues.join(", ")}` : `a ${rule2.ValueType ?? ""} value`;
      argument27(`Control type '${contract3.Type ?? ""}' property '${path}' must be ${expected2}.${rule2.AllowDevice ? " Use a device-aware array such as [null, value] when configuring this property." : ""}`);
    }
    NativeFormJsonPointer.SetElement(control, path, normalizeValue(value3, rule2, operations), hashContext);
  }
  validateNativeLookupControlRebind(control, previous, (propertyPath2) => {
    const fieldPath = `/attrs/${propertyPath2}`;
    return entries2.some((item3) => {
      const overridePath = item3.getProperty("path").getString() ?? "";
      return fieldPath === overridePath || fieldPath.startsWith(overridePath + "/") && NativeFormJsonPointer.Get(NativeJsonDomNode.parse(item3.getProperty("value").getRawText(), void 0, {}, hashContext), fieldPath.slice(overridePath.length), currentCulture) !== null;
    });
  });
  normalizeNativeLookupListMultiple(control);
  if (applyPresentationDefaults)
    applyNativeControlToolPresentationDefaults(control, contract3, seenPaths);
  if (requireRequiredProperties) {
    if (contract3.Type === "icon" && paths3.has("/attrs/icon/icon")) {
      const name = NativeFormJsonPointer.Get(control, "/attrs/icon/icon", currentCulture);
      if (name instanceof NativeJsonDomValue && name.tryGetValue(nativeJsonDomTypes.string).success && !isBuilderWhitespace(name.getValue(nativeJsonDomTypes.string)))
        paths3.add("/attrs/icon");
    }
    const missing2 = [];
    for (const [key2, rule2] of nativeListObject(contract3.Properties)) {
      const current = nativeListObject(rule2);
      if (current.Required && !current.IsCode && !paths3.has(key2))
        missing2.push(key2);
    }
    if (missing2.length > 0)
      argument27(`Control type '${contract3.Type ?? ""}' requires properties: ${missing2.join(", ")}.`);
  }
}
function expandNativeControlToolObjectOverrides(overrides2, contract3) {
  const expanded = [], entryType2 = { kind: "object", name: "System.Object", members: [
    { name: "path", type: string34 },
    { name: "value", type: { kind: "json-element" } }
  ] };
  const expand = (path, value3) => {
    const properties3 = nativeListObject(nativeListObject(contract3).Properties);
    if (!properties3.has(path) && value3.valueKind === "Object") {
      const iterator = value3.enumerateObject();
      let hasItems = false;
      for (const _item of iterator) {
        hasItems = true;
        break;
      }
      let hasSupported = false;
      if (hasItems) {
        for (const key2 of properties3.keys())
          if (key2.startsWith(path + "/")) {
            hasSupported = true;
            break;
          }
      }
      if (hasSupported) {
        for (const child2 of value3.enumerateObject())
          expand(`${path}/${encode4(child2.name)}`, child2.value);
        return;
      }
    }
    expanded.push(new NativeJsonElement(serializeNativeJson({ path, value: value3 }, entryType2, "default")));
  };
  for (const item3 of overrides2.enumerateArray())
    expand(item3.getProperty("path").getString() ?? "", item3.getProperty("value"));
  return new NativeJsonElement(serializeNativeJson(expanded, { kind: "array", element: { kind: "json-element" }, collection: "System.Collections.Generic.List`1" }, "default"));
}
export { NativeRegexMatcher, NativePortalUserFormOperation, readNativePortalUserFormOperation, writeNativePortalUserFormOperation, nativePortalUserFormOperationJsonType, NativeServicePortalResumeDefinition, NativeServicePortalExecutionInput, createNativeServicePortalAgentJsonTypes, readNativeServicePortalAgentRequirements, writeNativeServicePortalAgentRequirements, readNativeServicePortalAgentState, writeNativeServicePortalAgentState, NativeDataListFormBindings, NativeServicePortalUserContract, readNativeServicePortalUserFieldChanges, applyNativeServicePortalUserViewPatch, nativeServicePortalBasicInput, nativeServicePortalLegacyInputs, nativeServicePortalAppliedInput, hasNativeConfiguredListFieldMetadata, requiredNativeConfiguredListInputString, optionalNativeConfiguredListInputString, requiredNativeConfiguredListFieldString, requiredNativeConfiguredListFieldValue, parseNativeConfiguredListFieldObject, ensureNativeConfiguredListFieldTypeChange, calculatedNativeConfiguredListFieldMetadata, applyNativeConfiguredListFieldMetadata, validateNativeConfiguredListFieldConstraints, NativeListFieldRuleConfiguration, normalizeNativeNotificationExpressionPath, cloneNativeListReminder, applyNativeNotificationExpression, resolveNativeNotificationConditionFieldOperand, normalizeNativeNotificationConditionOperator, createNativeNotificationConditionRows, withoutNativeNotificationConditionKeys, cloneNativeReminderWithConditions, updateNativePendingNotificationConditions, NativeLookupControlFieldError, nativeLookupControlAttrs, normalizeNativeLookupListMultiple, validateNativeLookupControlFilterSource, validateNativeLookupControlRebind, resolveNativeLookupControlSourceFields, validateNativeLookupListBindings, nativeControlPropertyContractJsonType, nativeControlBuildContractJsonType, buildNativeControlToolContract, buildNativeTogglePanelControlToolContract, applyNativeControlToolPresentationDefaults, applyNativeControlToolOverrides, expandNativeControlToolObjectOverrides };
