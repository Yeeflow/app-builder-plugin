import "./chunk-3DYTH6TW-part30.js";
import { NativeJsonDocument, NativeJsonDomValue, nativeJsonDomTypes, NativeJsonDomArray, NativeJsonElement, nativeListObject, isBuilderWhitespace, NativeJsonDomObject, NativeChildRuntimeError, trimBuilderWhitespace, applyNativeControlToolOverrides, NativeCollectionSceneToolSupport, NativeJsonDictionary, nativeCollectionDisplayFieldJsonType, NativeControlOperationKind, NativeJsonDomNode, anyNativeListSequence, nativeListEnumerable, NativeJsonValueError, NativeJsonSerializerError, getNativeSublistFieldDescriptorError, requireNativeSublistObject, throwNativeSublistArgument, readNativeSublistString, throwNativeSublistInvalidData, nativeSublistDeviceValue, readNativeSublistEnum, readRequiredNativeSublistNodeString, readRequiredNativeSublistString, nativeSublistSupportedFieldTypes, resolveNativeSublistFieldControlType, NativeSublistFieldReference, applyNativeControlToolPresentationDefaults, createNativeControlToolDeviceValue, visitNativeControlToolTree, NativeSublistFieldPropertiesSupport, NativeSublistValidationSupport, singleNativeListSequence, NativeSublistLayoutSafety } from "./chunk-3DYTH6TW-part0.js";
import { collectionObject, collectionArgument, collectionText, collectionInvalid, collectionOrdinal, collectionBlank } from "./chunk-3DYTH6TW-part30.js";
import { NativeWorkflowCollectionControlAgentContext } from "./chunk-3DYTH6TW-part19.js";
import { NativeToolExecutionResult, NativeAIBuilderTool, createNativeBuilderToolPlatform } from "./chunk-3DYTH6TW-part11.js";
import { NativeSampleJsonIdRegenerator } from "./chunk-3DYTH6TW-part18.js";
import { NativeWorkflowFormDefinitionValidator } from "./chunk-3DYTH6TW-part16.js";


// dist/runtime/native-collection-configure-children-tool.js
var displayTypes = /* @__PURE__ */ new Set([
  "container",
  "table-v2",
  "table",
  "flex_grid",
  "heading",
  "text-editor",
  "picture",
  "line",
  "gap",
  "action_button",
  "aktabs",
  "ak-tabs-tab",
  "toggle",
  "toggle-panel",
  "icon",
  "icon_list",
  "dropbar",
  "steps-bar",
  "progress",
  "progress-circle",
  "timer",
  "alert",
  "qrcode",
  "barcode",
  "list-qrcode",
  "dynamic-field",
  "video-player",
  "dynamic-image",
  "dynamic-user",
  "dynamic-file",
  "embed",
  "document-embed"
]);
var dataTypes = /* @__PURE__ */ new Set([
  "collection",
  "timeline-h",
  "timeline-v",
  "news",
  "gallery",
  "data-list",
  "gantt",
  "document-library",
  "pie-chart",
  "bar-chart",
  "line-chart",
  "dashboard-chart",
  "funnel-chart",
  "colorblock-chart",
  "summary",
  "pivot-table"
]);
var supportedTypes = /* @__PURE__ */ new Set([...displayTypes, ...dataTypes]);
var fieldTypes = /* @__PURE__ */ new Set([
  "dynamic-field",
  "dynamic-image",
  "dynamic-user",
  "dynamic-file"
]);
var emptyProperties = new NativeJsonDocument("[]").rootElement.clone();
var NativeCollectionConfigureChildrenHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  get hash() {
    return this.Bindings.Support.Bindings.JsonDomHashContext;
  }
  scalar(value) {
    return NativeJsonDomValue.create(value, typeof value === "number" ? nativeJsonDomTypes.int32 : nativeJsonDomTypes.string, void 0, this.hash);
  }
  object(initializer) {
    return collectionObject(this.hash, initializer);
  }
  array(values) {
    return new NativeJsonDomArray(values, void 0, this.hash);
  }
  async ConfigureAsync(placements, cancellationToken) {
    if (placements.valueKind !== "Array" || placements.getArrayLength() === 0)
      collectionArgument("placements must be a non-empty array.", "placements");
    const b = this.Bindings, accessor = b.AgentContext, root = b.Support.GetCurrentDefinition(accessor.Current), collection = this.GetCollection(root, accessor.Current), results = [], current = accessor.Current, collectionContext = current instanceof NativeWorkflowCollectionControlAgentContext ? current : null;
    const trusted = b.Composer.TryReadTrustedFields(collectionContext?.Requirements.ControlIntent ?? new NativeJsonElement()), trustedNames = trusted === null ? null : new Set(trusted.map((field) => nativeListObject(field).FieldName));
    let replace = collectionContext?.State.SelectedSample !== null && collectionContext !== null && !nativeListObject(collectionContext.State).CardTemplateBodyReplaced, replacedBody = false;
    for (const placement of placements.enumerateArray()) {
      if (placement.valueKind !== "Object")
        collectionArgument("Each placement must be an object.", "placements");
      const target2 = this.Required(placement, "target"), titleField = target2 === "card" ? this.Optional(placement, "titleField") : null;
      this.ValidateTrustedFieldName(titleField, trustedNames, "titleField");
      let replaced = false, titleTemplate = null, destination;
      if (target2 === "card") {
        const card = this.GetCardChildren(collection, replace);
        destination = card.children;
        replaced = card.replaced;
        titleTemplate = card.template;
      } else if (target2 === "list-column")
        destination = this.GetListColumnChildren(collection, this.Required(placement, "columnId"));
      else
        collectionArgument("target must be card or list-column.", "placements");
      replacedBody = (Number(replacedBody) | Number(target2 === "card" && replaced)) !== 0;
      if (target2 === "card" && replaced)
        replace = false;
      const requests = placement.tryGetProperty("children");
      if (requests?.valueKind !== "Array" || requests.getArrayLength() === 0)
        collectionArgument("Each placement requires non-empty children.", "placements");
      let built = [];
      for (const request of requests.enumerateArray())
        built.push(await this.BuildChildAsync(request, 1, false, trustedNames, cancellationToken));
      const hasActions = built.filter((child3) => collectionText(child3.get("type")) === "action_button").length >= 2;
      if (target2 === "list-column")
        this.RemoveDuplicateListColumnFieldAdditions(destination, built);
      else
        this.RemoveMatchingFieldComponents(destination, built);
      if (hasActions)
        this.RemoveExistingRowActionUi(destination);
      if (hasActions)
        built = await this.GroupRowActionsAsync(built, cancellationToken);
      if (target2 === "card") {
        this.ApplyCardTitleStyle(built, titleTemplate, titleField);
        built = this.PlaceCardRowActionMenuBesideTitle(built, titleField);
      }
      for (const child3 of built)
        destination.add(child3);
      const columnId = target2 === "list-column" ? this.Required(placement, "columnId") : null;
      const childIds = [];
      for (const child3 of built)
        for (const descendant of this.EnumerateControls(child3)) {
          const id3 = collectionText(descendant.get("id"));
          if (id3 !== null && !isBuilderWhitespace(id3))
            childIds.push(id3);
        }
      results.push({
        Target: target2,
        ColumnId: columnId,
        ChildIds: childIds
      });
    }
    if (collectionContext !== null)
      await accessor.UpdateStateAsync(b.ContextType, (context) => b.WithRecord(context.State, () => ({
        Definition: b.Support.Bindings.SerializeDefaultNodeToElement(root),
        CardTemplateBodyReplaced: nativeListObject(context.State).CardTemplateBodyReplaced || replacedBody
      })), cancellationToken);
    else
      await accessor.SetDefinitionAsync(b.Support.Bindings.SerializeDefaultNodeToElement(root), cancellationToken);
    return new NativeToolExecutionResult({
      configured: true,
      placements: results
    });
  }
  FieldPairs(controls) {
    const result = [];
    for (const control of controls)
      for (const child3 of this.EnumerateControls(control)) {
        const type3 = collectionText(child3.get("type")), field = collectionText(child3.get("attrs")?.get("obj-f"));
        if (type3 !== null && !isBuilderWhitespace(type3) && field !== null && !isBuilderWhitespace(field) && !result.some((pair) => pair[0] === type3 && pair[1] === field))
          result.push([type3, field]);
      }
    return result;
  }
  RemoveAll(values, predicate) {
    let kept = 0;
    for (let index = 0; index < values.length; index++)
      if (!predicate(values[index]))
        values[kept++] = values[index];
    values.length = kept;
  }
  RemoveDuplicateListColumnFieldAdditions(destination, additions) {
    const existing = this.FieldPairs({ *[Symbol.iterator]() {
      for (const node of destination)
        if (node instanceof NativeJsonDomObject)
          yield node;
    } });
    this.RemoveAll(additions, (control) => {
      const type3 = collectionText(control.get("type")), field = collectionText(control.get("attrs")?.get("obj-f"));
      return type3 !== null && field !== null && existing.some((pair) => pair[0] === type3 && pair[1] === field);
    });
  }
  RemoveMatchingFieldComponents(destination, additions) {
    const requested = this.FieldPairs(additions);
    if (requested.length === 0)
      return;
    this.RemoveRequestedFieldComponents(destination, requested);
  }
  RemoveRequestedFieldComponents(children, requested) {
    for (let index = children.count - 1; index >= 0; index--) {
      const child3 = children.getAt(index);
      if (!(child3 instanceof NativeJsonDomObject))
        continue;
      const type3 = collectionText(child3.get("type")), field = collectionText(child3.get("attrs")?.get("obj-f"));
      if (type3 !== null && field !== null && requested.some((pair) => pair[0] === type3 && pair[1] === field)) {
        children.removeAt(index);
        continue;
      }
      const nested = child3.get("children");
      if (nested instanceof NativeJsonDomArray)
        this.RemoveRequestedFieldComponents(nested, requested);
    }
  }
  RemoveExistingRowActionUi(children) {
    for (let index = children.count - 1; index >= 0; index--) {
      const child3 = children.getAt(index);
      if (!(child3 instanceof NativeJsonDomObject))
        continue;
      const type3 = collectionText(child3.get("type")), label3 = collectionText(child3.get("nv_label"));
      if (type3 === "action_button" || label3 === "collection_card_item_operations" || type3 === "dropbar" && this.ContainsActionButton(child3)) {
        children.removeAt(index);
        continue;
      }
      const nested = child3.get("children");
      if (nested instanceof NativeJsonDomArray)
        this.RemoveExistingRowActionUi(nested);
    }
  }
  ContainsActionButton(node) {
    if (node instanceof NativeJsonDomObject) {
      if (collectionText(node.get("type")) === "action_button")
        return true;
      const children = node.get("children");
      if (children instanceof NativeJsonDomArray) {
        for (const child3 of children)
          if (this.ContainsActionButton(child3))
            return true;
      }
    } else if (node instanceof NativeJsonDomArray) {
      for (const child3 of node)
        if (this.ContainsActionButton(child3))
          return true;
    }
    return false;
  }
  async GroupRowActionsAsync(children, cancellationToken) {
    const actions3 = children.filter((child3) => collectionText(child3.get("type")) === "action_button"), menu = await this.Bindings.Support.LoadControlSampleAsync("dropbar", "row-action-menu", cancellationToken);
    NativeSampleJsonIdRegenerator.RegenerateIds(menu);
    const menuChildren = menu.get("children")?.asArray();
    let only = null;
    if (menuChildren !== void 0) {
      if (menuChildren.count === 0)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no elements");
      if (menuChildren.count > 1)
        throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one element");
      only = menuChildren.getAt(0);
    }
    const panel = only?.asObject() ?? collectionInvalid("The row-action-menu sample must contain one menu panel."), buttons = panel.get("children")?.asArray() ?? collectionInvalid("The row-action-menu sample panel must contain action buttons.");
    let seed = null;
    for (const button of buttons)
      if (button instanceof NativeJsonDomObject && collectionText(button.get("type")) === "action_button") {
        seed = button;
        break;
      }
    seed ??= collectionInvalid("The row-action-menu sample must contain an action button style seed.");
    buttons.clear();
    const panelId = nativeListObject(panel.get("id")).getValue(nativeJsonDomTypes.string);
    for (const action of actions3) {
      const button = seed.deepClone().asObject();
      NativeSampleJsonIdRegenerator.RegenerateIds(button);
      button.set("label", action.get("label")?.deepClone() ?? null);
      const sourceAttrs = this.EnsureObject(action, "attrs"), attrs = this.EnsureObject(button, "attrs");
      attrs.set("parent", this.scalar(panelId));
      this.CopyActionBinding(sourceAttrs, attrs, "action-type");
      this.CopyActionBinding(sourceAttrs, attrs, "control_action");
      this.CopyActionBinding(sourceAttrs, attrs, "operation");
      this.CopyActionBinding(sourceAttrs, attrs, "data");
      attrs.set("icon-type", this.scalar("3"));
      attrs.set("icon", this.scalar(this.RowActionIcon(action)));
      buttons.add(button);
    }
    const first2 = children.findIndex((child3) => collectionText(child3.get("type")) === "action_button");
    this.RemoveAll(children, (child3) => collectionText(child3.get("type")) === "action_button");
    if (first2 < 0 || first2 > children.length)
      throw new NativeChildRuntimeError("ArgumentOutOfRangeException", "Index was out of range. Must be non-negative and less than or equal to the size of the collection. (Parameter 'index')", null, "index");
    children.splice(first2, 0, menu);
    return children;
  }
  CopyActionBinding(source2, target2, property) {
    target2.set(property, source2.get(property)?.deepClone() ?? null);
  }
  RowActionIcon(action) {
    const rawOperation = collectionText(action.get("attrs")?.get("operation")), operation4 = rawOperation === null ? "" : this.Bindings.ToLowerInvariant(trimBuilderWhitespace(rawOperation)), rawLabel = collectionText(action.get("label")), label3 = rawLabel === null ? "" : this.Bindings.ToLowerInvariant(trimBuilderWhitespace(rawLabel));
    if (operation4 === "view")
      return "fa-regular fa-eye";
    if (operation4 === "edit" || operation4 === "update")
      return "fa-regular fa-pencil";
    if (operation4 === "del" || operation4 === "delete" || operation4 === "remove")
      return "fa-regular fa-trash";
    if (operation4 === "add" || operation4 === "new" || operation4 === "create")
      return "fa-regular fa-plus";
    if (label3.includes("view") || label3.includes("查看"))
      return "fa-regular fa-eye";
    if (label3.includes("edit") || label3.includes("编辑"))
      return "fa-regular fa-pencil";
    if (label3.includes("delete") || label3.includes("删除"))
      return "fa-regular fa-trash";
    if (label3.includes("add") || label3.includes("new") || label3.includes("新增"))
      return "fa-regular fa-plus";
    return "fa-regular fa-ellipsis";
  }
  PlaceCardRowActionMenuBesideTitle(children, titleField) {
    const menuIndex = children.findIndex((child3) => collectionText(child3.get("type")) === "dropbar"), titleIndex = children.findIndex((child3) => titleField !== null && collectionText(child3.get("attrs")?.get("obj-f")) === titleField);
    if (menuIndex < 0 || titleIndex < 0)
      return children;
    const menu = nativeListObject(children[menuIndex]), title = nativeListObject(children[titleIndex]);
    children.splice(Math.max(menuIndex, titleIndex), 1);
    children.splice(Math.min(menuIndex, titleIndex), 1);
    const rowId = this.Bindings.NextGuid(), operationsId = this.Bindings.NextGuid();
    this.SetParent(title, rowId);
    this.SetParent(menu, operationsId);
    const operations2 = this.object(() => [
      ["id", () => this.scalar(operationsId)],
      ["type", () => this.scalar("container")],
      ["label", () => this.scalar("Row actions")],
      ["attrs", () => this.object(() => [["style", () => this.object(() => [
        ["direction", () => this.LayoutValue("row")],
        ["align_items", () => this.LayoutValue("center")],
        ["justify_content", () => this.array([null, null])],
        ["gap", () => this.LayoutValue("--sp--s150")],
        ["widthtype", () => this.LayoutValue("2")]
      ])], ["common", () => this.object(() => [["zidx", () => this.LayoutValue(2)]])], ["parent", () => this.scalar(rowId)]])],
      ["children", () => this.array([menu])],
      ["nv_label", () => this.scalar("collection_card_item_operations")]
    ]);
    const row = this.object(() => [
      ["id", () => this.scalar(rowId)],
      ["type", () => this.scalar("container")],
      ["label", () => this.scalar("Card title and row actions")],
      ["attrs", () => this.object(() => [["style", () => this.object(() => [
        ["gap", () => this.LayoutValue("--sp--s075")],
        ["align_items", () => this.LayoutValue("center")],
        ["direction", () => this.LayoutValue("row")],
        ["justify_content", () => this.LayoutValue("space-between")]
      ])], ["common", () => this.object(() => [["zidx", () => this.LayoutValue(2)]])]])],
      ["children", () => this.array([title, operations2])],
      ["nv_label", () => this.scalar("collection_card_item_title_and_operations")]
    ]);
    children.splice(Math.min(menuIndex, titleIndex), 0, row);
    return children;
  }
  ApplyCardTitleStyle(children, template, titleField) {
    if (template === null || titleField === null)
      return;
    const title = children.find((child3) => collectionText(child3.get("type")) === "dynamic-field" && collectionText(child3.get("attrs")?.get("obj-f")) === titleField);
    if (title === void 0)
      return;
    const source2 = this.EnsureObject(template, "attrs"), target2 = this.EnsureObject(title, "attrs");
    this.CopyIfMissing(source2, target2, "item_style");
    this.CopyIfMissing(source2, target2, "common");
  }
  CopyIfMissing(source2, destination, name) {
    if (destination.get(name) === null && source2.get(name) !== null)
      destination.set(name, nativeListObject(source2.get(name)).deepClone());
  }
  *EnumerateControls(root) {
    yield root;
    const children = root.get("children");
    if (children instanceof NativeJsonDomArray) {
      for (const child3 of children)
        if (child3 instanceof NativeJsonDomObject)
          yield* this.EnumerateControls(child3);
    }
  }
  async BuildChildAsync(request, depth, restrict, trusted, cancellationToken) {
    if (depth > 20)
      collectionInvalid("A Collection child subtree cannot exceed 20 nested levels.");
    if (request.valueKind !== "Object")
      collectionArgument("Each Collection child must be an object.", "request");
    let type3 = this.Required(request, "type");
    if (!supportedTypes.has(type3))
      collectionArgument(`Collection child type '${type3}' is not supported. Allowed types: ${[...supportedTypes].join(", ")}.`, "request");
    if (restrict && !displayTypes.has(type3))
      collectionArgument(`Collection descendants inside a data-container can only use display controls; '${type3}' is not allowed.`, "request");
    const field = this.Optional(request, "field");
    this.ValidateTrustedFieldName(field, trusted, "field");
    if (field !== null && type3 === "heading")
      type3 = "dynamic-field";
    if (fieldTypes.has(type3) && field === null)
      collectionArgument(`Collection child type '${type3}' requires field.`, "request");
    if (type3 === "container" && field !== null)
      collectionArgument("A container cannot specify field.", "request");
    const properties3 = request.tryGetProperty("properties") ?? emptyProperties;
    if (properties3.valueKind !== "Array")
      collectionArgument("Collection child properties must be an array.", "request");
    const b = this.Bindings, support = b.Support, contract4 = await support.LoadControlToolContractAsync(type3, cancellationToken), child3 = await support.LoadDefaultControlSampleAsync(type3, cancellationToken);
    NativeSampleJsonIdRegenerator.RegenerateIds(child3);
    applyNativeControlToolOverrides(child3, properties3, contract4, true, true, support.Bindings.CurrentCulture, support.Bindings.Normalization, this.hash);
    if (field !== null) {
      const attrs = this.EnsureObject(child3, "attrs");
      attrs.set("source", this.scalar("3"));
      attrs.set("obj-f", this.scalar(field));
    }
    const label3 = request.tryGetProperty("label");
    if (label3 !== void 0)
      child3.set("label", this.scalar(this.NonEmpty(label3, "label")));
    const requests = request.tryGetProperty("children");
    if (requests !== void 0) {
      if (requests.valueKind !== "Array")
        collectionArgument("Collection child children must be an array.", "request");
      const children = child3.get("children")?.asArray() ?? collectionInvalid(`Collection child sample '${type3}' has no children array.`);
      for (const next of requests.enumerateArray())
        children.add(await this.BuildChildAsync(next, depth + 1 | 0, restrict || dataTypes.has(type3), trusted, cancellationToken));
    }
    return child3;
  }
  ValidateTrustedFieldName(field, trusted, name) {
    if (field === null || trusted === null)
      return;
    if (!trusted.has(field))
      collectionArgument(`${name} must be the exact FieldName from the trusted Collection field catalog.`, name);
  }
  GetCollection(root, context) {
    return NativeCollectionSceneToolSupport.GetPrimaryCollection(root, context instanceof NativeWorkflowCollectionControlAgentContext ? nativeListObject(context.State).SelectedSample?.PrimaryCollectionNodeId ?? null : null);
  }
  GetCardChildren(collection, replace) {
    const children = collection.get("children")?.asArray() ?? collectionInvalid("collection must contain a children array.");
    let body = null;
    for (const child3 of children)
      if (child3 instanceof NativeJsonDomObject && collectionText(child3.get("type")) === "container" && child3.get("children") instanceof NativeJsonDomArray) {
        body = child3;
        break;
      }
    if (body === null)
      return {
        children,
        replaced: false,
        template: null
      };
    const nested = nativeListObject(body.get("children")).asArray();
    if (replace) {
      const template = this.FindTemplateTitle(nested)?.deepClone().asObject() ?? null;
      nested.clear();
      return {
        children: nested,
        replaced: true,
        template
      };
    }
    return {
      children: nested,
      replaced: false,
      template: null
    };
  }
  FindTemplateTitle(node) {
    if (node instanceof NativeJsonDomObject) {
      if (collectionText(node.get("type")) === "dynamic-field" && collectionText(node.get("attrs")?.get("obj-f")) === "Title")
        return node;
      const children = node.get("children");
      if (children instanceof NativeJsonDomArray)
        for (const child3 of children) {
          const title = this.FindTemplateTitle(child3);
          if (title !== null)
            return title;
        }
    } else if (node instanceof NativeJsonDomArray)
      for (const child3 of node) {
        const title = this.FindTemplateTitle(child3);
        if (title !== null)
          return title;
      }
    return null;
  }
  LayoutValue(value) {
    return this.array([null, this.scalar(value)]);
  }
  SetParent(node, parentId) {
    this.EnsureObject(node, "attrs").set("parent", this.scalar(parentId));
  }
  GetListColumnChildren(collection, columnId) {
    const children = collection.get("children")?.asArray() ?? collectionInvalid("collection must contain a children array.");
    let list = null;
    for (const child3 of children)
      if (child3 instanceof NativeJsonDomObject && collectionText(child3.get("type")) === "list-columns") {
        list = child3;
        break;
      }
    list ??= collectionArgument("Collection has no list-columns child.", "columnId");
    const columns = list.get("children")?.asArray();
    let column = null;
    if (columns !== void 0) {
      for (const child3 of columns)
        if (child3 instanceof NativeJsonDomObject && collectionText(child3.get("id")) === columnId) {
          column = child3;
          break;
        }
    }
    column ??= collectionArgument(`Collection column '${columnId}' does not exist.`, "columnId");
    return column.get("children")?.asArray() ?? collectionInvalid(`Collection column '${columnId}' must contain a children array.`);
  }
  EnsureObject(parent, name) {
    const value = parent.get(name);
    if (value instanceof NativeJsonDomObject)
      return value;
    const created = this.object();
    parent.set(name, created);
    return created;
  }
  Required(source2, name) {
    return this.NonEmpty(source2.tryGetProperty(name) ?? collectionArgument(`${name} is required.`), name);
  }
  Optional(source2, name) {
    const value = source2.tryGetProperty(name);
    return value === void 0 ? null : this.NonEmpty(value, name);
  }
  NonEmpty(value, name) {
    if (value.valueKind !== "String")
      collectionArgument(`${name} must be a string.`);
    const result = trimBuilderWhitespace(value.getString() ?? "");
    return result.length > 0 ? result : collectionArgument(`${name} cannot be empty.`);
  }
};
var nativeCollectionConfigureChildrenParameters = [{
  Name: "placements",
  ClrType: "System.Text.Json.JsonElement",
  Description: "The Collection card or list-column placements to build.",
  Optional: false
}, {
  Name: "cancellationToken",
  ClrType: "System.Threading.CancellationToken",
  Description: null,
  Optional: true
}];
var NativeCollectionConfigureChildrenTool = class _NativeCollectionConfigureChildrenTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "collection_configure_children";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCollectionConfigureChildrenTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Collection Children";
  }
  get Description() {
    return "Build approved Collection child components for card view or a list column. Direct children support display controls and data-container controls; descendants of a data-container can use only display controls. A field-bound heading is normalized to a dynamic-field so it renders the current Collection item value rather than Sample placeholder text. Form input controls and form bindings are not supported.";
  }
  get InputSchemaJson() {
    return nativeCollectionConfigureChildrenInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeCollectionConfigureChildrenHandler(this.Operations.GetExecutionBindings(context)), nativeCollectionConfigureChildrenParameters);
  }
};
var nativeCollectionConfigureChildrenInputSchema = `{
  "type": "object",
  "additionalProperties": false,
  "required": ["placements"],
  "properties": {
    "placements": {
      "type": "array",
      "minItems": 1,
      "maxItems": 50,
      "items": { "$ref": "#/$defs/placement" }
    }
  },
  "$defs": {
    "placement": {
      "type": "object",
      "additionalProperties": false,
      "required": ["target", "children"],
      "properties": {
        "target": { "type": "string", "enum": ["card", "list-column"] },
        "columnId": { "type": "string", "minLength": 1, "maxLength": 128 },
        "titleField": { "type": "string", "minLength": 1, "maxLength": 128, "description": "For a card placement, the exact trusted Data List FieldName of the direct display field chosen as the card title. The Tool uses it for Sample title typography and the row-action menu." },
        "children": {
          "type": "array",
          "minItems": 1,
          "maxItems": 50,
          "items": { "$ref": "#/$defs/child" }
        }
      }
    },
    "child": {
      "type": "object",
      "additionalProperties": false,
      "required": ["type"],
      "properties": {
        "type": {
          "type": "string",
          "enum": [
            "table-v2", "table", "flex_grid", "container", "heading", "text-editor", "picture", "line",
            "gap", "action_button", "aktabs", "ak-tabs-tab", "toggle", "toggle-panel", "icon", "icon_list",
            "dropbar", "steps-bar", "progress", "progress-circle", "timer", "alert", "qrcode", "barcode",
            "list-qrcode", "dynamic-field", "video-player", "dynamic-image", "dynamic-user", "dynamic-file",
            "embed", "document-embed", "collection", "timeline-h", "timeline-v", "news", "gallery", "data-list",
            "gantt", "document-library", "pie-chart", "bar-chart", "line-chart", "dashboard-chart", "funnel-chart",
            "colorblock-chart", "summary", "pivot-table"
          ]
        },
        "label": { "type": "string", "minLength": 1, "maxLength": 200 },
        "field": {
          "type": "string",
          "minLength": 1,
          "maxLength": 128,
          "description": "Exact trusted Data List FieldName used by every dynamic component type."
        },
        "properties": {
          "type": "array",
          "description": "Optional Schema-marked style or display-property overrides."
        },
        "children": {
          "type": "array",
          "items": { "$ref": "#/$defs/child" }
        }
      }
    }
  }
}`;

// dist/runtime/native-collection-configure-field-display-tool.js
var NativeCollectionConfigureFieldDisplayHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async ConfigureAsync(displayFieldNames, fields = null, sortableFieldNames = null, statusStyles = null, cancellationToken) {
    const b = this.Bindings, accessor = b.AgentContext, context = accessor.GetRequired(b.ContextType), available = b.Composer.TryReadTrustedFields(context.Requirements.ControlIntent) ?? (fields !== null ? b.Composer.ReadFields(fields) : collectionArgument("Collection field display requires trusted dataContext.fields or legacy fields.", "fields"));
    const byFieldName = new NativeJsonDictionary(nativeCollectionDisplayFieldJsonType);
    for (const field of available)
      byFieldName.add(nativeListObject(field).FieldName, field);
    const display = b.Composer.ResolveFields(displayFieldNames, byFieldName, "displayFieldNames");
    if (display.length === 0)
      collectionArgument("displayFieldNames must contain at least one field.", "displayFieldNames");
    const displayed = new Set(display.map((field) => nativeListObject(field).FieldName));
    if (sortableFieldNames !== null && sortableFieldNames.some((field) => field !== null && !displayed.has(field)))
      collectionArgument("sortableFieldNames only enables clickable sorting on displayed columns. Default primary/secondary sorting, including hidden fields, belongs to the parent Control Agent's data properties.", "sortableFieldNames");
    const sortableSource = sortableFieldNames === null ? null : { *[Symbol.iterator]() {
      for (const field of sortableFieldNames)
        if (field !== null)
          yield field;
    } };
    const sortable = b.Composer.ResolveFields(sortableSource, byFieldName, "sortableFieldNames"), styles = b.Composer.ReadStatusStyles(statusStyles, byFieldName), root = b.Support.GetCurrentDefinition(accessor.Current), collection = this.GetCollection(root), columns = nativeListObject(this.EnsureListColumns(collection).get("children")).asArray();
    columns.clear();
    b.Composer.AppendColumns(columns, display, styles, new Set(sortable.map((field) => nativeListObject(field).FieldName)));
    await accessor.UpdateStateAsync(b.ContextType, (current) => b.WithRecord(current.State, () => ({ Definition: b.Support.Bindings.SerializeDefaultNodeToElement(root) })), cancellationToken);
    return new NativeToolExecutionResult({
      configured: true,
      columnCount: display.length,
      columns: { *[Symbol.iterator]() {
        let index = 0;
        for (const field of display) {
          yield {
            columnIndex: index + 1 | 0,
            fieldName: nativeListObject(field).FieldName,
            title: nativeListObject(field).Label,
            renderer: b.Composer.RendererFor(field),
            sortable: sortable.some((candidate3) => nativeListObject(candidate3).FieldName === nativeListObject(field).FieldName)
          };
          index = index + 1 | 0;
        }
      } }
    });
  }
  GetCollection(root) {
    return NativeCollectionSceneToolSupport.GetPrimaryCollection(root, nativeListObject(this.Bindings.AgentContext.GetRequired(this.Bindings.ContextType).State).SelectedSample?.PrimaryCollectionNodeId ?? null);
  }
  EnsureListColumns(collection) {
    const children = collection.get("children")?.asArray() ?? collectionInvalid("collection must contain a children array.");
    for (const child3 of children)
      if (child3 instanceof NativeJsonDomObject && collectionText(child3.get("type")) === "list-columns") {
        if (!(child3.get("children") instanceof NativeJsonDomArray))
          collectionInvalid("list-columns must contain a children array.");
        return child3;
      }
    const hash3 = this.Bindings.Support.Bindings.JsonDomHashContext, scalar4 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string, void 0, hash3), result = collectionObject(hash3, () => [
      ["id", () => scalar4(this.Bindings.NextGuid())],
      ["type", () => scalar4("list-columns")],
      ["attrs", () => collectionObject(hash3)],
      ["children", () => new NativeJsonDomArray(void 0, void 0, hash3)]
    ]);
    children.add(result);
    return result;
  }
};
var nativeCollectionConfigureFieldDisplayParameters = [
  {
    Name: "displayFieldNames",
    ClrType: "System.String[]",
    Description: "Business FieldNames to display, in requested order.",
    Optional: false
  },
  {
    Name: "fields",
    ClrType: "System.Nullable`1[System.Text.Json.JsonElement]",
    Description: "Legacy fallback field metadata. Omit when the current Collection intent provides dataContext.fields or fields.",
    Optional: true,
    DefaultValue: null
  },
  {
    Name: "sortableFieldNames",
    ClrType: "System.String[]",
    Description: "Optional displayed FieldNames whose headers users may click to sort; not default data ordering.",
    Optional: true,
    DefaultValue: null
  },
  {
    Name: "statusStyles",
    ClrType: "System.Nullable`1[System.Text.Json.JsonElement]",
    Description: "Optional status values and approved tones for displayed status fields.",
    Optional: true,
    DefaultValue: null
  },
  {
    Name: "cancellationToken",
    ClrType: "System.Threading.CancellationToken",
    Description: null,
    Optional: true
  }
];
var NativeCollectionConfigureFieldDisplayTool = class _NativeCollectionConfigureFieldDisplayTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "collection_configure_field_display";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCollectionConfigureFieldDisplayTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Collection Field Display";
  }
  get AgentContextType() {
    return this.Operations.GetCollectionContextType();
  }
  get Description() {
    return "Replace a basic Collection's business list columns with one generated column per requested field. It selects field renderers, bindings, column titles, sorting, progress displays, and styled status labels. Do not use this Tool to decide Dashboard scene structural columns such as selection or operation columns.";
  }
  get InputSchemaJson() {
    return nativeCollectionConfigureFieldDisplayInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeCollectionConfigureFieldDisplayHandler(this.Operations.GetExecutionBindings(context)), nativeCollectionConfigureFieldDisplayParameters);
  }
};
var nativeCollectionConfigureFieldDisplayInputSchema = `{
  "type":"object","additionalProperties":false,"required":["displayFieldNames"],
  "properties":{
    "fields":{"type":"array","minItems":1,"description":"Legacy fallback only. When the current Collection intent contains trusted dataContext.fields or fields, those authoritative fields are used instead.","items":{
      "type":"object","required":["FieldName","label","type"],
      "properties":{"FieldName":{"type":"string","minLength":1},"label":{"type":"string","minLength":1},"type":{"type":"string","minLength":1}}
    }},
    "displayFieldNames":{"type":"array","minItems":1,"uniqueItems":true,"items":{"type":"string","minLength":1},"description":"Exact FieldNames to display, in column order."},
    "sortableFieldNames":{"type":"array","uniqueItems":true,"items":{"type":"string","minLength":1},"description":"Displayed columns whose headers users may click to sort. This is a compact subset of displayFieldNames, not default primary/secondary data ordering. Do not use null placeholders."},
    "statusStyles":{"type":"array","description":"One entry per status field. Use values, not styles. Example: [{fieldName: Text1, values: [{value: Open, tone: primary}]}].","items":{
      "type":"object","additionalProperties":false,"required":["fieldName","values"],
      "properties":{
        "fieldName":{"type":"string","minLength":1},
        "values":{"type":"array","items":{
          "type":"object","additionalProperties":false,"required":["value","tone"],
          "properties":{"value":{"type":"string","minLength":1},"tone":{"type":"string","enum":["primary","secondary","success","warning","danger","neutral"]}}
        }}
      }
    }}
  }
}`;

// dist/runtime/native-collection-sample-tools.js
function operation2(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
var NativeCollectionSelectSampleHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async SelectAsync(requirement = null, cancellationToken) {
    const b = this.Bindings, accessor = b.AgentContext;
    if (b.Support.ReadOperation(accessor.Current).Kind !== NativeControlOperationKind.Create)
      return NativeToolExecutionResult.Reject("collection_sample_selection_create_only", "Sample selection is only valid when creating a Collection scene; updates preserve the trusted existing scene.");
    const request = this.ParseRequest(requirement), document = await this.GetRequiredAsync(NativeCollectionSelectSampleTool.SampleIndexPath, cancellationToken), index = NativeJsonDomNode.parse(document.Content, void 0, {}, b.Support.Bindings.JsonDomHashContext)?.asObject() ?? collectionInvalid("Collection Sample index must be a JSON object."), candidates = this.ParseCandidates(index), selected2 = this.Select(candidates, request), fallback = selected2.IsDefault;
    await accessor.UpdateStateAsync(b.ContextType, (current) => b.WithRecord(current.State, () => ({ SelectedSample: b.ConstructRecord("WorkflowCollectionSampleSelection", [
      selected2.Id,
      selected2.File,
      selected2.RootType,
      selected2.PrimaryCollectionNodeId,
      fallback
    ], () => ({
      RequestedCapabilities: [...request.RequiredCapabilities].sort(collectionOrdinal),
      SceneSlots: new Map([...selected2.SceneSlots].map(([key2, value]) => [key2, b.ConstructRecord("WorkflowCollectionSceneSlot", [value.NvLabel, value.Type], () => ({}))]))
    })) })), cancellationToken);
    const sample = await this.GetRequiredAsync(`samples/control/collection/${selected2.File}`, cancellationToken), root = NativeJsonDomNode.parse(sample.Content, void 0, {}, b.Support.Bindings.JsonDomHashContext)?.asObject() ?? collectionInvalid(`Collection Sample '${selected2.File}' must be a JSON object.`);
    return new NativeToolExecutionResult({
      sampleId: selected2.Id,
      sampleFile: selected2.File,
      rootType: selected2.RootType,
      primaryCollectionNodeId: selected2.PrimaryCollectionNodeId,
      fallbackUsed: fallback,
      matchedCapabilities: [...selected2.Capabilities].filter((cap) => request.RequiredCapabilities.has(cap)).sort((a, c) => b.CompareCurrentCultureStrings(a, c)),
      sceneSlots: [...selected2.SceneSlots].map(([role, slot2]) => ({
        role,
        type: slot2.Type
      })),
      templateFields: NativeCollectionSceneToolSupport.FindDynamicFields(root),
      templateVariables: NativeCollectionSceneToolSupport.FindTemplateVariables(root)
    });
  }
  async GetRequiredAsync(path2, cancellationToken) {
    return await this.Bindings.Support.Bindings.ResourceCatalog.GetAsync(path2, ["control"], cancellationToken) ?? operation2(`Required Collection Sample resource '${path2}' was not found.`);
  }
  Select(candidates, request) {
    let fallback = null;
    for (const candidate3 of candidates)
      if (candidate3.IsDefault) {
        if (fallback !== null)
          operation2("Sequence contains more than one matching element");
        fallback = candidate3;
      }
    fallback ??= collectionInvalid("Collection Sample index must declare exactly one default Sample.");
    if ([...request.RequiredCapabilities].every((cap) => cap === "list"))
      return fallback;
    const selected2 = candidates.filter((candidate3) => !candidate3.IsDefault && [...request.RequiredCapabilities].every((cap) => candidate3.Capabilities.has(cap))).sort((a, b) => a.Capabilities.size - b.Capabilities.size || b.Priority - a.Priority || collectionOrdinal(a.Id, b.Id))[0];
    return selected2 ?? fallback;
  }
  ParseRequest(value) {
    const required3 = /* @__PURE__ */ new Set();
    if (value === null || value.valueKind === "Null" || value.valueKind === "Undefined")
      return { RequiredCapabilities: required3 };
    if (value.valueKind !== "Object")
      collectionArgument("Collection sample requirement must be an object.", "value");
    const view = value.tryGetProperty("view");
    if (view?.valueKind === "String") {
      const item = view.getString();
      if (item === "list" || item === "card")
        required3.add(item);
    }
    if (value.tryGetProperty("responsive")?.valueKind === "True")
      required3.add("responsive");
    const selection = value.tryGetProperty("selectionMode");
    if (selection?.valueKind === "String" && selection.getString() === "multiple")
      required3.add("multi-select");
    const features = value.tryGetProperty("features");
    if (features !== void 0) {
      if (features.valueKind !== "Array")
        collectionArgument("features must be an array.", "value");
      for (const item of features.enumerateArray()) {
        if (item.valueKind !== "String" || collectionBlank(item.getString()))
          collectionArgument("Each feature must be a non-empty string.", "value");
        required3.add(trimBuilderWhitespace(nativeListObject(item.getString())));
      }
    }
    return { RequiredCapabilities: required3 };
  }
  ParseCandidates(index) {
    const samples2 = index.get("samples")?.asArray() ?? collectionInvalid("Collection Sample index must contain a samples array."), result = [];
    for (const sample of samples2)
      if (sample instanceof NativeJsonDomObject) {
        const id3 = this.Required(sample, "id"), file = this.Required(sample, "file"), rootType = this.Optional(sample, "rootType") ?? "collection", primary = this.Optional(sample, "primaryCollectionNodeId"), isDefault = sample.get("isDefault")?.getValue(nativeJsonDomTypes.boolean) === true, priority = sample.get("priority")?.getValue(nativeJsonDomTypes.int32) ?? 0, capabilities = /* @__PURE__ */ new Set();
        const array5 = sample.get("capabilities")?.asArray();
        if (array5 !== void 0) {
          for (const value of array5)
            if (value instanceof NativeJsonDomValue)
              capabilities.add(value.getValue(nativeJsonDomTypes.string));
        }
        const slots = this.ParseSceneSlots(sample);
        result.push({
          Id: id3,
          File: file,
          RootType: rootType,
          PrimaryCollectionNodeId: primary,
          IsDefault: isDefault,
          Priority: priority,
          Capabilities: capabilities,
          SceneSlots: slots
        });
      }
    return result;
  }
  ParseSceneSlots(sample) {
    const result = /* @__PURE__ */ new Map(), slots = sample.get("sceneSlots");
    if (!(slots instanceof NativeJsonDomObject))
      return result;
    for (const [role, node] of slots) {
      const slot2 = node?.asObject() ?? collectionInvalid(`Collection Sample scene slot '${role}' must be an object.`), nvLabel = this.Required(slot2, "nvLabel"), type3 = this.Required(slot2, "type");
      result.set(role, {
        NvLabel: nvLabel,
        Type: type3
      });
    }
    return result;
  }
  Required(value, name) {
    return this.Optional(value, name) ?? collectionInvalid(`Collection Sample index entry requires '${name}'.`);
  }
  Optional(value, name) {
    const raw2 = collectionText(value.get(name)), trimmed = raw2 === null ? null : trimBuilderWhitespace(raw2);
    return trimmed !== null && trimmed.length > 0 ? trimmed : null;
  }
};
var NativeCollectionInitializeSelectedSampleHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  async InitializeAsync(cancellationToken) {
    const b = this.Bindings, accessor = b.AgentContext;
    if (b.Support.ReadOperation(accessor.Current).Kind !== NativeControlOperationKind.Create)
      return NativeToolExecutionResult.Reject("collection_sample_initialization_create_only", "Selected Samples are only used for create operations.");
    const selected2 = nativeListObject(accessor.GetRequired(b.ContextType).State).SelectedSample ?? operation2("Call collection_select_sample before collection_initialize_selected_sample."), document = await b.Support.Bindings.ResourceCatalog.GetAsync(`samples/control/collection/${selected2.SampleFile ?? ""}`, ["control"], cancellationToken) ?? operation2(`Selected Collection Sample '${selected2.SampleFile ?? ""}' was not found.`), root = NativeJsonDomNode.parse(document.Content, void 0, {}, b.Support.Bindings.JsonDomHashContext)?.asObject() ?? collectionInvalid("Selected Collection Sample must be a JSON object.");
    if (collectionText(root.get("type")) !== selected2.RootType)
      collectionInvalid("Selected Collection Sample root type no longer matches its Sample index.");
    let primary = NativeCollectionSceneToolSupport.GetPrimaryCollection(root, selected2.PrimaryCollectionNodeId);
    NativeCollectionSceneToolSupport.RegenerateSceneIds(root, () => b.NextGuid());
    primary = NativeCollectionSceneToolSupport.GetPrimaryCollection(root, null);
    const needsActionUi = anyNativeListSequence(selected2.RequestedCapabilities, (cap) => cap === "create" || cap === "row-edit" || cap === "row-delete" || cap === "batch-actions");
    NativeCollectionSceneToolSupport.ClearSampleActionBindings(root, primary, !needsActionUi);
    const available = /* @__PURE__ */ new Map();
    for (const [role, slot2] of nativeListEnumerable(selected2.SceneSlots)) {
      if (NativeCollectionSceneToolSupport.FindNodes(root, nativeListObject(slot2).NvLabel, nativeListObject(slot2).Type).length === 1)
        available.set(role, slot2);
    }
    const slots = [...available].map(([role, slot2]) => {
      const node = NativeCollectionSceneToolSupport.FindRequiredNode(root, nativeListObject(slot2).NvLabel, nativeListObject(slot2).Type);
      return {
        role,
        nodeId: nativeListObject(node.get("id")).getValue(nativeJsonDomTypes.string),
        type: nativeListObject(slot2).Type
      };
    });
    await accessor.UpdateStateAsync(b.ContextType, (current) => b.WithRecord(current.State, () => ({
      Definition: b.Support.Bindings.SerializeDefaultNodeToElement(root),
      SelectedSample: b.WithRecord(nativeListObject(nativeListObject(current.State).SelectedSample), () => ({
        PrimaryCollectionNodeId: nativeListObject(primary.get("id")).getValue(nativeJsonDomTypes.string),
        SceneSlots: available
      }))
    })), cancellationToken);
    return new NativeToolExecutionResult({
      initialized: true,
      rootType: nativeListObject(root.get("type")).getValue(nativeJsonDomTypes.string),
      rootId: nativeListObject(root.get("id")).getValue(nativeJsonDomTypes.string),
      primaryCollectionId: nativeListObject(primary.get("id")).getValue(nativeJsonDomTypes.string),
      sceneSlots: slots
    });
  }
};
var NativeCollectionBindTemplateHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  get hash() {
    return this.Bindings.Support.Bindings.JsonDomHashContext;
  }
  literal(value) {
    return NativeJsonDomValue.create(value, typeof value === "bigint" ? nativeJsonDomTypes.int64 : nativeJsonDomTypes.string, void 0, this.hash);
  }
  async BindAsync(source2, fieldBindings, variableBindings, cancellationToken) {
    const b = this.Bindings, accessor = b.AgentContext, root = b.Support.GetCurrentDefinition(accessor.Current), agent2 = accessor.GetRequired(b.ContextType), collection = NativeCollectionSceneToolSupport.GetPrimaryCollection(root, nativeListObject(agent2.State).SelectedSample?.PrimaryCollectionNodeId ?? null), list = this.ConfigureSource(collection, source2);
    NativeCollectionSceneToolSupport.ReplaceDataListBindings(root, list);
    const fields = NativeCollectionSceneToolSupport.ReplaceExactStrings(root, this.ParseBindings(fieldBindings, "fieldBindings")), variables = NativeCollectionSceneToolSupport.ReplaceExactStrings(root, this.ParseBindings(variableBindings, "variableBindings"));
    if (b.Support.ReadOperation(accessor.Current).Kind === NativeControlOperationKind.Create && nativeListObject(agent2.State).SelectedSample !== null) {
      const selected2 = nativeListObject(agent2.State.SelectedSample), data3 = nativeListObject(nativeListObject(collection.get("attrs")).get("data")).asObject();
      for (const property of ["filter", "sort", "sortingfilter"])
        data3.remove(property);
      if (!anyNativeListSequence(selected2.RequestedCapabilities, (capability2) => capability2 === "search")) {
        data3.remove("fulltext");
        const slot2 = nativeListObject(selected2.SceneSlots).get("search");
        if (slot2 !== void 0)
          for (const search of NativeCollectionSceneToolSupport.FindNodes(root, nativeListObject(slot2).NvLabel, nativeListObject(slot2).Type)) {
            const parent = search.parent;
            if (parent instanceof NativeJsonDomArray)
              parent.remove(search);
          }
      }
    }
    await accessor.UpdateStateAsync(b.ContextType, (current) => b.WithRecord(current.State, () => ({ Definition: b.Support.Bindings.SerializeDefaultNodeToElement(root) })), cancellationToken);
    return new NativeToolExecutionResult({
      bound: true,
      source: { listId: nativeListObject(list.get("ListID")).getValue(nativeJsonDomTypes.string) },
      fieldReplacements: fields,
      variableReplacements: variables,
      unresolvedTemplateVariables: NativeCollectionSceneToolSupport.FindTemplateVariables(root)
    });
  }
  ConfigureSource(collection, source2) {
    const listId = source2.valueKind === "Object" ? source2.tryGetProperty("listId") : void 0;
    if (source2.valueKind !== "Object" || listId?.valueKind !== "String" || collectionBlank(listId.getString()))
      collectionArgument("source.listId is required.", "source");
    const attrs = collection.get("attrs");
    if (!(attrs instanceof NativeJsonDomObject))
      collectionInvalid("Primary Collection must contain attrs.");
    let data3 = attrs.get("data");
    if (!(data3 instanceof NativeJsonDomObject))
      data3 = collectionObject(this.hash);
    attrs.set("data", data3);
    const list = collectionObject(this.hash, () => [["ListID", () => this.literal(trimBuilderWhitespace(nativeListObject(listId.getString())))]]), appId2 = source2.tryGetProperty("appId");
    if (appId2 !== void 0) {
      const value = this.Bindings.TryGetInt64(appId2);
      if (value.success && value.value > 0n)
        list.set("AppID", this.literal(value.value));
    }
    const set5 = source2.tryGetProperty("listSetId");
    if (set5?.valueKind === "String" && !collectionBlank(set5.getString()))
      list.set("ListSetID", this.literal(trimBuilderWhitespace(nativeListObject(set5.getString()))));
    const title = source2.tryGetProperty("title");
    if (title?.valueKind === "String" && !collectionBlank(title.getString()))
      list.set("Title", this.literal(trimBuilderWhitespace(nativeListObject(title.getString()))));
    data3.set("list", list);
    return list;
  }
  ParseBindings(value, name) {
    if (value.valueKind !== "Array")
      collectionArgument(`${name} must be an array.`);
    const result = /* @__PURE__ */ new Map();
    for (const item of value.enumerateArray()) {
      const from = item.valueKind === "Object" ? item.tryGetProperty("from") : void 0, to = from?.valueKind === "String" ? item.tryGetProperty("to") : void 0;
      if (item.valueKind !== "Object" || from?.valueKind !== "String" || to?.valueKind !== "String" || collectionBlank(from.getString()) || collectionBlank(to.getString()))
        collectionArgument(`Each ${name} item requires non-empty from and to.`);
      const key2 = trimBuilderWhitespace(nativeListObject(from.getString())), replacement = trimBuilderWhitespace(nativeListObject(to.getString()));
      if (result.has(key2))
        collectionArgument(`Duplicate ${name} source '${from.getString() ?? ""}'.`);
      result.set(key2, replacement);
    }
    return result;
  }
};
var nativeCollectionSelectSampleParameters = [{
  Name: "requirement",
  ClrType: "System.Nullable`1[System.Text.Json.JsonElement]",
  Description: "Normalized visual and behavioral requirements for the Collection scene.",
  Optional: true,
  DefaultValue: null
}, {
  Name: "cancellationToken",
  ClrType: "System.Threading.CancellationToken",
  Description: null,
  Optional: true
}];
var nativeCollectionInitializeSelectedSampleParameters = [{
  Name: "cancellationToken",
  ClrType: "System.Threading.CancellationToken",
  Description: null,
  Optional: true
}];
var nativeCollectionBindTemplateParameters = ["source", "fieldBindings", "variableBindings"].map((Name) => ({
  Name,
  ClrType: "System.Text.Json.JsonElement",
  Description: null,
  Optional: false
})).concat({
  Name: "cancellationToken",
  ClrType: "System.Threading.CancellationToken",
  Description: null,
  Optional: true
});
var NativeCollectionSelectSampleTool = class _NativeCollectionSelectSampleTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "collection_select_sample";
  static SampleIndexPath = "samples/control/collection/index.json";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCollectionSelectSampleTool.ToolName;
  }
  get EventDisplayName() {
    return "Select Collection Sample";
  }
  get AgentContextType() {
    return this.Operations.GetCollectionContextType();
  }
  get Description() {
    return "Select the best approved Collection Sample for a normalized scene requirement. Use this before initializing a new Collection; if no specialized Sample covers every requested capability, it selects Default Collection.";
  }
  get InputSchemaJson() {
    return nativeCollectionSelectSampleInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["view", "selectionMode"]);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeCollectionSelectSampleHandler(this.Operations.GetExecutionBindings(context)), nativeCollectionSelectSampleParameters);
  }
};
var NativeCollectionInitializeSelectedSampleTool = class _NativeCollectionInitializeSelectedSampleTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "collection_initialize_selected_sample";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCollectionInitializeSelectedSampleTool.ToolName;
  }
  get EventDisplayName() {
    return "Initialize Collection Scene";
  }
  get AgentContextType() {
    return this.Operations.GetCollectionContextType();
  }
  get Description() {
    return "Initialize a new Collection from the Sample selected by collection_select_sample. A scene Sample retains its outer container root; a basic Sample retains its collection root.";
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeCollectionInitializeSelectedSampleHandler(this.Operations.GetExecutionBindings(context)), nativeCollectionInitializeSelectedSampleParameters);
  }
};
var NativeCollectionBindTemplateTool = class _NativeCollectionBindTemplateTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "collection_bind_template";
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCollectionBindTemplateTool.ToolName;
  }
  get EventDisplayName() {
    return "Bind Collection Template";
  }
  get AgentContextType() {
    return this.Operations.GetCollectionContextType();
  }
  get Description() {
    return "Bind a selected Collection Sample to the trusted data source, fields, and existing workflow variables. Use the placeholder names returned by collection_select_sample; do not invent source IDs or variable IDs.";
  }
  get InputSchemaJson() {
    return nativeCollectionBindTemplateInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeCollectionBindTemplateHandler(this.Operations.GetExecutionBindings(context)), nativeCollectionBindTemplateParameters);
  }
};
var nativeCollectionSelectSampleInputSchema = `{
  "type": "object", "additionalProperties": false,
  "required": ["requirement"],
  "properties": {
    "requirement": {
      "type": "object", "additionalProperties": false,
      "properties": {
        "view": { "type": "string", "enum": ["list", "card", "default"] },
        "responsive": { "type": "boolean" },
        "selectionMode": { "type": "string", "enum": ["none", "multiple"] },
        "features": {
          "type": "array", "maxItems": 20, "uniqueItems": true,
          "items": { "type": "string", "enum": ["search", "create", "pagination", "row-edit", "row-delete", "batch-actions", "image", "user", "attachment", "progress", "status"] }
        }
      }
    }
  }
}`;
var nativeCollectionBindTemplateInputSchema = `{
  "type": "object", "additionalProperties": false,
  "required": ["source", "fieldBindings", "variableBindings"],
  "properties": {
    "source": {
      "type": "object", "additionalProperties": false, "required": ["listId"],
      "properties": {
        "appId": { "type": "integer", "minimum": 1 },
        "listId": { "type": "string", "minLength": 1 },
        "listSetId": { "type": "string", "minLength": 1 },
        "title": { "type": "string", "minLength": 1 }
      }
    },
    "fieldBindings": { "type": "array", "maxItems": 50, "items": { "$ref": "#/$defs/binding" } },
    "variableBindings": { "type": "array", "maxItems": 50, "items": { "$ref": "#/$defs/binding" } }
  },
  "$defs": {
    "binding": {
      "type": "object", "additionalProperties": false, "required": ["from", "to"],
      "properties": {
        "from": { "type": "string", "minLength": 1 },
        "to": { "type": "string", "minLength": 1 }
      }
    }
  }
}`;

// dist/runtime/native-collection-scene-tools.js
function operation3(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
var NativeCollectionSceneConfigureHandler = class {
  Bindings;
  constructor(Bindings) {
    this.Bindings = Bindings;
  }
  scalar(value) {
    return NativeJsonDomValue.create(value, typeof value === "number" ? nativeJsonDomTypes.int32 : typeof value === "boolean" ? nativeJsonDomTypes.boolean : nativeJsonDomTypes.string, void 0, this.Bindings.Support.Bindings.JsonDomHashContext);
  }
  async ConfigureAsync(configuration2 = null, cancellationToken) {
    if (configuration2 === null || configuration2.valueKind !== "Object")
      collectionArgument("collection_scene_configure requires a configuration object.", "configuration");
    const b = this.Bindings, accessor = b.AgentContext, root = b.Support.GetCurrentDefinition(accessor.Current), slots = await this.LoadSlotsAsync(cancellationToken), changed = [];
    const title = configuration2.tryGetProperty("title");
    if (title !== void 0) {
      const node = this.ResolveSlot(root, slots, "title"), attrs = this.EnsureObject(node, "attrs"), headc = this.EnsureObject(attrs, "headc"), content = this.EnsureObject(headc, "title");
      content.set("value", this.scalar(this.ReadText(title, "title")));
      content.set("variable", null);
      changed.push("title");
    }
    const search = configuration2.tryGetProperty("search");
    if (search !== void 0) {
      if (search.valueKind !== "Object")
        collectionArgument("search must be an object.", "configuration");
      const node = this.ResolveSlot(root, slots, "search"), label3 = search.tryGetProperty("label");
      if (label3 !== void 0)
        node.set("label", this.scalar(this.ReadText(label3, "search.label")));
      const placeholder = search.tryGetProperty("placeholder");
      if (placeholder !== void 0)
        this.EnsureObject(node, "attrs").set("placeholder", this.scalar(this.ReadText(placeholder, "search.placeholder")));
      changed.push("search");
    }
    const primary = configuration2.tryGetProperty("primaryAction");
    if (primary !== void 0) {
      const label3 = primary.valueKind === "Object" ? primary.tryGetProperty("label") : void 0;
      if (primary.valueKind !== "Object" || label3 === void 0)
        collectionArgument("primaryAction.label is required.", "configuration");
      this.ResolveSlot(root, slots, "primaryAction").set("label", this.scalar(this.ReadText(label3, "primaryAction.label")));
      changed.push("primaryAction");
    }
    const batch = configuration2.tryGetProperty("batchActions");
    if (batch !== void 0) {
      if (batch.valueKind !== "Object")
        collectionArgument("batchActions must be an object.", "configuration");
      const complete = batch.tryGetProperty("completeLabel");
      if (complete !== void 0) {
        this.ResolveSlot(root, slots, "batchCompleteAction").set("label", this.scalar(this.ReadText(complete, "batchActions.completeLabel")));
        changed.push("batchCompleteAction");
      }
      const remove3 = batch.tryGetProperty("deleteLabel");
      if (remove3 !== void 0) {
        this.ResolveSlot(root, slots, "batchDeleteAction").set("label", this.scalar(this.ReadText(remove3, "batchActions.deleteLabel")));
        changed.push("batchDeleteAction");
      }
    }
    const pagination = configuration2.tryGetProperty("pagination");
    if (pagination !== void 0) {
      this.ConfigurePagination(root, pagination);
      changed.push("pagination");
    }
    if (changed.length === 0)
      collectionArgument("collection_scene_configure requires at least one supported scene change.", "configuration");
    await accessor.UpdateStateAsync(b.ContextType, (current) => b.WithRecord(current.State, () => ({ Definition: b.Support.Bindings.SerializeDefaultNodeToElement(root) })), cancellationToken);
    return new NativeToolExecutionResult({
      configured: true,
      changedSlots: [...new Set(changed)],
      availableSlots: this.GetAvailableSlots(root, slots).sort(collectionOrdinal)
    });
  }
  async LoadSlotsAsync(cancellationToken) {
    const b = this.Bindings, document = await b.Support.Bindings.ResourceCatalog.GetAsync(NativeCollectionSceneConfigureTool.SampleIndexPath, ["control"], cancellationToken) ?? operation3("Collection Sample index was not found."), samples2 = NativeJsonDomNode.parse(document.Content, void 0, {}, b.Support.Bindings.JsonDomHashContext)?.get("samples")?.asArray() ?? collectionInvalid("Collection Sample index must contain a samples array."), result = /* @__PURE__ */ new Map();
    for (const sample of samples2)
      if (sample instanceof NativeJsonDomObject) {
        const slots = sample.get("sceneSlots");
        if (!(slots instanceof NativeJsonDomObject))
          continue;
        for (const [role, node] of slots) {
          const slot2 = node?.asObject() ?? collectionInvalid(`Collection scene slot '${role}' must be an object.`), candidate3 = {
            NvLabel: this.ReadRequiredString(slot2, "nvLabel"),
            Type: this.ReadRequiredString(slot2, "type")
          }, existing = result.get(role);
          if (existing !== void 0 && (existing.NvLabel !== candidate3.NvLabel || existing.Type !== candidate3.Type))
            collectionInvalid(`Collection scene slot '${role}' has inconsistent selectors.`);
          result.set(role, candidate3);
        }
      }
    return result;
  }
  ResolveSlot(root, slots, role) {
    const slot2 = slots.get(role) ?? operation3(`Collection Samples do not declare scene slot '${role}'.`);
    return NativeCollectionSceneToolSupport.FindRequiredNode(root, slot2.NvLabel, slot2.Type);
  }
  GetAvailableSlots(root, slots) {
    return [...slots].filter(([, slot2]) => NativeCollectionSceneToolSupport.FindNodes(root, slot2.NvLabel, slot2.Type).length === 1).map(([role]) => role);
  }
  ConfigurePagination(root, pagination) {
    if (pagination.valueKind !== "Object")
      collectionArgument("pagination must be an object.", "pagination");
    const mode = pagination.tryGetProperty("mode"), semantic = mode !== void 0, enabled = pagination.tryGetProperty("enabled");
    if (semantic === (enabled !== void 0) || semantic && pagination.tryGetProperty("pageSize") !== void 0 || !semantic && pagination.tryGetProperty("count") !== void 0)
      collectionArgument("Use pagination.mode/count or legacy enabled/pageSize, never both.", "pagination");
    let paged, size;
    if (semantic) {
      const name = mode.valueKind === "String" ? mode.getString() : null;
      if (name !== "topN" && name !== "paged")
        collectionArgument("pagination.mode must be topN or paged and requires count.", "pagination");
      size = pagination.tryGetProperty("count") ?? collectionArgument("pagination.mode must be topN or paged and requires count.", "pagination");
      paged = name === "paged";
    } else {
      if (enabled?.valueKind !== "True" && enabled?.valueKind !== "False")
        collectionArgument("pagination.enabled must be a boolean.", "pagination");
      paged = enabled.getBoolean();
      size = pagination.tryGetProperty("pageSize") ?? new NativeJsonElement();
    }
    if (size.valueKind !== "Undefined") {
      const count = this.Bindings.TryGetInt32(size);
      if (!count.success || count.value < 1 || count.value > 1e3)
        collectionArgument("pagination.count or pageSize must be an integer from 1 through 1000.", "pagination");
    }
    const collection = NativeCollectionSceneToolSupport.GetPrimaryCollection(root, null), attrs = this.EnsureObject(collection, "attrs"), data3 = this.EnsureObject(attrs, "data");
    data3.set("limit", this.scalar(!paged));
    if (size.valueKind !== "Undefined")
      data3.set("ps", this.scalar(this.Bindings.GetInt32(size)));
  }
  EnsureObject(parent, property) {
    const value = parent.get(property);
    if (value instanceof NativeJsonDomObject)
      return value;
    const created = collectionObject(this.Bindings.Support.Bindings.JsonDomHashContext);
    parent.set(property, created);
    return created;
  }
  ReadText(value, property) {
    if (value.valueKind !== "String" || collectionBlank(value.getString()))
      collectionArgument(`${property} must be a non-empty string.`);
    return trimBuilderWhitespace(value.getString());
  }
  ReadRequiredString(value, property) {
    const raw2 = collectionText(value.get(property)), trimmed = raw2 === null ? null : trimBuilderWhitespace(raw2);
    return trimmed !== null && trimmed.length > 0 ? trimmed : collectionInvalid(`Collection scene slot requires '${property}'.`);
  }
};
var nativeCollectionSceneConfigureParameters = [{
  Name: "configuration",
  ClrType: "System.Nullable`1[System.Text.Json.JsonElement]",
  Description: "Requested changes to declared non-Collection scene slots.",
  Optional: true,
  DefaultValue: null
}, {
  Name: "cancellationToken",
  ClrType: "System.Threading.CancellationToken",
  Description: null,
  Optional: true
}];
var NativeCollectionSceneConfigureTool = class _NativeCollectionSceneConfigureTool extends NativeAIBuilderTool {
  Operations;
  static ToolName = "collection_scene_configure";
  static SampleIndexPath = NativeCollectionSelectSampleTool.SampleIndexPath;
  constructor(platform, Operations) {
    super(platform);
    this.Operations = Operations;
  }
  get Name() {
    return _NativeCollectionSceneConfigureTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Collection Scene";
  }
  get AgentContextType() {
    return this.Operations.GetCollectionContextType();
  }
  get Description() {
    return "Update declared non-Collection slots in a Collection scene: title, search text, primary action text, batch-action text, and legacy pagination or Top N. Pagination is retained for existing calls; new default data ordering, Top N, and page-size requests are applied by the parent Control Agent. It can modify only slots declared by the selected Collection Samples; never provide node IDs, paths, raw control JSON, or Action bindings.";
  }
  get InputSchemaJson() {
    return nativeCollectionSceneConfigureInputSchema;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["title"]);
  }
  CreateHandler(context) {
    return this.Operations.BindHandler(new NativeCollectionSceneConfigureHandler(this.Operations.GetExecutionBindings(context)), nativeCollectionSceneConfigureParameters);
  }
};
var nativeCollectionSceneConfigureInputSchema = `{
  "type": "object", "additionalProperties": false, "required": ["configuration"],
  "properties": {
    "configuration": {
      "type": "object", "additionalProperties": false, "minProperties": 1,
      "properties": {
        "title": { "type": "string", "minLength": 1, "maxLength": 200 },
        "search": {
          "type": "object", "additionalProperties": false, "minProperties": 1,
          "properties": {
            "label": { "type": "string", "minLength": 1, "maxLength": 200 },
            "placeholder": { "type": "string", "minLength": 1, "maxLength": 200 }
          }
        },
        "primaryAction": {
          "type": "object", "additionalProperties": false, "required": ["label"],
          "properties": { "label": { "type": "string", "minLength": 1, "maxLength": 200 } }
        },
        "batchActions": {
          "type": "object", "additionalProperties": false, "minProperties": 1,
          "properties": {
            "completeLabel": { "type": "string", "minLength": 1, "maxLength": 200 },
            "deleteLabel": { "type": "string", "minLength": 1, "maxLength": 200 }
          }
        },
        "pagination": {
          "type": "object", "additionalProperties": false,
          "oneOf": [
            { "required": ["mode", "count"], "not": { "anyOf": [{ "required": ["enabled"] }, { "required": ["pageSize"] }] } },
            { "required": ["enabled"], "not": { "anyOf": [{ "required": ["mode"] }, { "required": ["count"] }] } }
          ],
          "properties": {
            "mode": { "type": "string", "enum": ["topN", "paged"], "description": "topN fixes the total number returned; paged sets records per page." },
            "count": { "type": "integer", "minimum": 1, "maximum": 1000 },
            "enabled": { "type": "boolean" },
            "pageSize": { "type": "integer", "minimum": 1, "maximum": 1000 }
          }
        }
      }
    }
  }
}`;

// dist/runtime/native-sublist-tool-bindings.js
function getNativeSublistDefinition(context, support) {
  const sublist = support.GetCurrentDefinition(context);
  if (sublist.get("type")?.getValue(nativeJsonDomTypes.string) !== "list")
    throw new NativeChildRuntimeError("InvalidOperationException", "Sublist Tool requires the current root control to be type 'list'.");
  return sublist;
}
function createNativeSublistCapturedSupport(_catalog, bindings) {
  return bindings.Support;
}
function isNativeSublistException(error2, family, primitives) {
  if ((error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) && (error2.exceptionType === family || family === "ArgumentException" && (error2.exceptionType === "ArgumentNullException" || error2.exceptionType === "ArgumentOutOfRangeException")))
    return true;
  return primitives.ExceptionIs(error2, family);
}

// dist/runtime/native-sublist-configure-tool.js
var str5 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var text19 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeSublistConfigureHandler = class {
  ResourceCatalog;
  AgentContext;
  Bindings;
  support;
  constructor(ResourceCatalog, AgentContext, Bindings) {
    this.ResourceCatalog = ResourceCatalog;
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
    this.support = createNativeSublistCapturedSupport(ResourceCatalog, Bindings);
  }
  async ConfigureAsync(configuration2 = null, cancellationToken) {
    if (configuration2 === null || configuration2.valueKind !== "Object")
      return NativeToolExecutionResult.Reject("sublist_configuration_required", "sublist_configure requires { configuration: { binding, fields, ... } }.");
    const value = configuration2, descriptors = value.tryGetProperty("fields");
    if (descriptors !== void 0) {
      const error2 = getNativeSublistFieldDescriptorError(descriptors, (number) => this.Bindings.Primitives.FormatCurrentCultureInt32(number));
      if (error2 !== null)
        return NativeToolExecutionResult.Reject("sublist_field_descriptor_invalid", error2);
    }
    const sublist = getNativeSublistDefinition(this.AgentContext.Current, this.support), attrs = requireNativeSublistObject(sublist, "attrs"), operation4 = this.support.ReadOperation(this.AgentContext.Current);
    if (operation4.Kind === NativeControlOperationKind.Create && (value.tryGetProperty("binding") === void 0 || value.tryGetProperty("fields") === void 0))
      throwNativeSublistArgument("Creating a Sublist requires binding and fields.", "configuration");
    const label3 = value.tryGetProperty("label");
    if (label3 !== void 0)
      sublist.set("label", str5(readNativeSublistString(label3, "label")));
    const binding2 = value.tryGetProperty("binding");
    if (binding2 !== void 0)
      sublist.set("binding", str5(readNativeSublistString(binding2, "binding")));
    const listBinding = text19(sublist.get("binding")) ?? throwNativeSublistInvalidData("Sublist binding is required before fields can be configured.");
    const displayLabel = value.tryGetProperty("displayLabel");
    if (displayLabel !== void 0)
      sublist.set("displayLabel", nativeSublistDeviceValue(displayLabel.getBoolean()));
    const readonly = value.tryGetProperty("readonly");
    if (readonly !== void 0)
      sublist.set("readonly", NativeJsonDomValue.create(readonly.getBoolean(), nativeJsonDomTypes.boolean));
    const pattern = value.tryGetProperty("listPattern");
    if (pattern !== void 0)
      attrs.set("list-pattern", str5(readNativeSublistEnum(pattern, "listPattern", ["standard", "dynamic"])));
    const effectivePattern = text19(attrs.get("list-pattern")), preference = value.tryGetProperty("displayPreference");
    if (preference !== void 0) {
      const display = readNativeSublistEnum(preference, "displayPreference", ["-1", "default", "list", "card", "dynamic"]);
      if (effectivePattern === "dynamic" && (display === "-1" || display === "dynamic"))
        throwNativeSublistArgument("Dynamic Sublist supports displayPreference default, list, or card.");
      attrs.set("list-display-preference", str5(display));
    }
    const switchLayout = value.tryGetProperty("switchLayout");
    if (switchLayout !== void 0)
      attrs.set("switchlayout", NativeJsonDomValue.create(switchLayout.getBoolean(), nativeJsonDomTypes.boolean));
    const allowAdd = value.tryGetProperty("allowAdd");
    if (allowAdd !== void 0)
      attrs.set("list_row_disable_add", NativeJsonDomValue.create(!allowAdd.getBoolean(), nativeJsonDomTypes.boolean));
    const addText = value.tryGetProperty("addButtonText");
    if (addText !== void 0) {
      const buttonText = new NativeJsonDomObject(void 0, void 0, this.Bindings.HashContext);
      buttonText.set("value", str5(readNativeSublistString(addText, "addButtonText")));
      buttonText.set("variable", null);
      attrs.set("list_add_btn_text", buttonText);
    }
    const allowRemove = value.tryGetProperty("allowRemove");
    if (allowRemove !== void 0)
      attrs.set("list_row_disable_remove", NativeJsonDomValue.create(!allowRemove.getBoolean(), nativeJsonDomTypes.boolean));
    let fields = [];
    const requested = value.tryGetProperty("fields");
    if (requested !== void 0)
      fields = await this.ConfigureFieldsAsync(sublist, attrs, listBinding, requested, cancellationToken);
    for (const descriptor of attrs.get("list-fields")?.asArray() ?? [])
      if (descriptor instanceof NativeJsonDomObject) {
        const fieldId = readRequiredNativeSublistNodeString(descriptor, "id"), editorAttrs = requireNativeSublistObject(nativeListObject(descriptor.get("control")).asObject(), "attrs");
        editorAttrs.set("list_field", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
        editorAttrs.set("list_field_binding", str5(listBinding));
        editorAttrs.set("list_control_id", str5(readRequiredNativeSublistNodeString(sublist, "id")));
        this.Bindings.FieldConfiguration.ApplyToCopies(sublist, fieldId, (copy5) => requireNativeSublistObject(copy5, "attrs").set("list_field_binding", str5(listBinding)));
      }
    await this.AgentContext.SetDefinitionAsync(this.Bindings.SerializeDefaultNodeToElement(sublist), cancellationToken);
    return new NativeToolExecutionResult({ configured: true, binding: listBinding, listPattern: text19(attrs.get("list-pattern")) ?? "standard", fields });
  }
  async ConfigureFieldsAsync(sublist, attrs, listBinding, requested, ct) {
    if (requested.valueKind !== "Array" || requested.getArrayLength() === 0)
      throwNativeSublistArgument("fields must be a non-empty array.", "requested");
    const sublistId = readRequiredNativeSublistNodeString(sublist, "id"), previous = attrs.get("list-fields")?.asArray(), existing = this.Bindings.Primitives.CreateOrdinalDictionary();
    if (previous !== void 0) {
      for (const item of previous)
        if (item instanceof NativeJsonDomObject)
          existing.Add(readRequiredNativeSublistNodeString(item, "id"), item);
    }
    const fieldIds = /* @__PURE__ */ new Set(), previousClones = [];
    for (const item of existing.Values)
      previousClones.push(item.deepClone());
    const listFields = new NativeJsonDomArray(previousClones), listVariables = new NativeJsonDomArray(), result = [];
    for (const field of requested.enumerateArray()) {
      if (field.valueKind !== "Object")
        throwNativeSublistArgument("Each field must be an object.");
      const id3 = readRequiredNativeSublistString(field, "id");
      if (fieldIds.has(id3))
        throwNativeSublistArgument(`Sublist field '${id3}' was supplied more than once.`);
      fieldIds.add(id3);
      const name = readRequiredNativeSublistString(field, "name"), type3 = readNativeSublistEnum(field.getProperty("type"), "field.type", nativeSublistSupportedFieldTypes), editableValue = field.tryGetProperty("editable");
      let editable = editableValue === void 0 || editableValue.getBoolean();
      const existingField = existing.TryGetValue(id3).value, candidate3 = existingField?.get("control"), existingControl = candidate3 instanceof NativeJsonDomObject ? candidate3 : null;
      const controlType = field.tryGetProperty("controlType") === void 0 && text19(existingField?.get("type")) === type3 ? text19(existingControl?.get("type")) ?? resolveNativeSublistFieldControlType(type3, field) : resolveNativeSublistFieldControlType(type3, field);
      const control = text19(existingField?.get("type")) === type3 && text19(existingControl?.get("type")) === controlType ? nativeListObject(existingControl).deepClone().asObject() : await this.CreateFieldControlAsync(nativeListObject(controlType), id3, name, listBinding, sublistId, ct);
      const existingId = existingControl?.get("id");
      if (existingId != null)
        control.set("id", existingId.deepClone());
      control.set("label", str5(name));
      const controlAttrs = requireNativeSublistObject(control, "attrs");
      controlAttrs.set("list_field", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
      controlAttrs.set("list_field_binding", str5(listBinding));
      controlAttrs.set("list_control_id", str5(sublistId));
      const oldEditable = field.tryGetProperty("editable") === void 0 ? existingField?.get("editable") : null;
      if (oldEditable instanceof NativeJsonDomValue)
        editable = oldEditable.getValue(nativeJsonDomTypes.boolean);
      const metadata2 = existingField?.deepClone().asObject() ?? new NativeJsonDomObject(void 0, void 0, this.Bindings.HashContext);
      metadata2.remove("control");
      if (metadata2.get("idx") === null)
        metadata2.set("idx", str5(this.Bindings.Primitives.NextGuid()));
      metadata2.set("id", str5(id3));
      metadata2.set("name", str5(name));
      metadata2.set("type", str5(type3));
      metadata2.set("editable", NativeJsonDomValue.create(editable, nativeJsonDomTypes.boolean));
      const listField = metadata2.deepClone().asObject();
      listField.set("control", control);
      let existingIndex = -1;
      let index = 0;
      for (const item of listFields) {
        if (text19(item?.get("id")) === id3) {
          existingIndex = index;
          break;
        }
        index = index + 1 | 0;
      }
      if (existingIndex < 0)
        listFields.add(listField);
      else
        listFields.setAt(existingIndex, listField);
      this.Bindings.FieldConfiguration.SyncEditor(sublist, id3, control, existingControl);
      result.push(new NativeSublistFieldReference(id3, name, type3, nativeListObject(control.get("id")).getValue(nativeJsonDomTypes.string), nativeListObject(control.get("type")).getValue(nativeJsonDomTypes.string)));
    }
    for (const item of listFields)
      if (item instanceof NativeJsonDomObject) {
        const metadata2 = item.deepClone().asObject();
        metadata2.remove("control");
        listVariables.add(metadata2);
      }
    attrs.set("list-fields", listFields);
    attrs.set("list-variables", listVariables);
    return result;
  }
  async CreateFieldControlAsync(controlType, fieldId, name, listBinding, sublistId, ct) {
    const control = await this.support.LoadDefaultControlSampleAsync(controlType, ct);
    NativeSampleJsonIdRegenerator.RegenerateIds(control);
    control.set("label", str5(name));
    control.set("binding", str5(fieldId));
    const attrs = requireNativeSublistObject(control, "attrs");
    attrs.set("list_field", NativeJsonDomValue.create(true, nativeJsonDomTypes.boolean));
    attrs.set("list_field_binding", str5(listBinding));
    attrs.set("list_control_id", str5(sublistId));
    applyNativeControlToolPresentationDefaults(control);
    return control;
  }
};
var nativeSublistConfigureInputSchemaJson = '{\n  "type":"object", "additionalProperties":false, "required":["configuration"],\n  "properties": {\n    "configuration": {\n      "type":"object", "additionalProperties":false, "minProperties":1,\n      "properties": {\n        "label":{"type":"string","minLength":1,"maxLength":200},\n        "binding":{"type":"string","minLength":1,"maxLength":128},\n        "displayLabel":{"type":"boolean"},\n        "readonly":{"type":"boolean"},\n        "listPattern":{"type":"string","enum":["standard","dynamic"]},\n        "displayPreference":{"type":"string","enum":["-1","default","list","card","dynamic"]},\n        "switchLayout":{"type":"boolean"},\n        "allowAdd":{"type":"boolean"},\n        "addButtonText":{"type":"string","minLength":1,"maxLength":200},\n        "allowRemove":{"type":"boolean"},\n        "fields":{"type":"array","minItems":1,"maxItems":50,"items":{"$ref":"#/properties/configuration/$defs/field"}}\n      },\n      "allOf":[{\n        "if":{"properties":{"listPattern":{"const":"dynamic"}},"required":["listPattern"]},\n        "then":{"properties":{"displayPreference":{"enum":["default","list","card"]}}}\n      }],\n      "$defs": {\n        "field": {\n          "type":"object", "additionalProperties":false,\n          "required":["id","name","type"],\n          "properties": {\n            "id":{"type":"string","minLength":1,"maxLength":128},\n            "name":{"type":"string","minLength":1,"maxLength":200},\n            "type":{"type":"string","enum":["text","number","boolean","date","metadata","mutiple-metadata","user","costcenter","groupselect","location","file","lookup","img","signature","vacation"]},\n            "controlType":{"type":"string","enum":["input","textarea","richtext","radio","checkbox","hyperlink","rate","calculated","input_number","percent","currency","switch","datepicker","time","metadata","mutiple-metadata","identity-picker","cost-center-picker","organization-picker","location-picker","file-upload","lookup","icon-upload","signer","vacation"]},\n            "editable":{"type":"boolean","description":"Field metadata. Preserve independently; do not use for editor readonly or visibility. Set /readonly through sublist_set_field_properties for read-only/editable input requests."}\n          }\n        }\n      }\n    }\n  }\n}';
var nativeSublistConfigureParameters = [{ "Name": "configuration", "ClrType": "System.Nullable`1[System.Text.Json.JsonElement]", "Description": "Sublist settings and exact field metadata.", "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeSublistConfigureTool = class _NativeSublistConfigureTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "sublist_configure";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeSublistConfigureTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Sublist";
  }
  get Description() {
    return "Configure one Sublist's list-variable binding, fields, standard editing options, and view preference. It deterministically builds list-variables, list-fields, and their embedded editor controls from approved Samples.";
  }
  get InputSchemaJson() {
    return nativeSublistConfigureInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["configuration.label"]);
  }
  get AgentContextType() {
    return this.bindings.SublistContextType;
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeSublistConfigureHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.ConfigureAsync(...args);
    return this.bindings.BindHandler(execute2, nativeSublistConfigureParameters);
  }
};

// dist/runtime/native-sublist-table-child-builder.js
var displayTypes2 = ["container", "flex_grid", "dropbar", "heading", "text-editor", "picture", "line", "gap", "action_button", "icon", "icon_list", "alert", "qrcode", "barcode", "list-qrcode", "video-player", "embed", "document-embed"];
var containerTypes = /* @__PURE__ */ new Set(["container", "flex_grid", "dropbar"]);
var emptyProperties2 = new NativeJsonElement("[]");
var str6 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var NativeSublistTableChildBuilder = class {
  ResourceCatalog;
  Bindings;
  support;
  constructor(ResourceCatalog, Bindings) {
    this.ResourceCatalog = ResourceCatalog;
    this.Bindings = Bindings;
    this.support = createNativeSublistCapturedSupport(ResourceCatalog, Bindings);
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Bindings.HashContext);
  }
  async BuildContentAsync(requests, fields, parentId, ct) {
    if (requests.valueKind !== "Array" || requests.getArrayLength() === 0)
      throwNativeSublistArgument("Composition children must be a non-empty array.");
    const layout = this.RequiresAutomaticLayout(requests) ? await this.CreateAutomaticLayoutAsync(parentId, ct) : null;
    const childParentId = layout?.get("id")?.getValue(nativeJsonDomTypes.string) ?? parentId, content = new NativeJsonDomArray();
    for (const request of requests.enumerateArray())
      content.add(await this.BuildChildAsync(request, fields, childParentId, 1, ct));
    if (layout === null)
      return content;
    layout.set("children", content);
    return new NativeJsonDomArray([layout]);
  }
  async CreateAutomaticLayoutAsync(parentId, ct) {
    const layout = await this.support.LoadDefaultControlSampleAsync("flex_grid", ct);
    NativeSampleJsonIdRegenerator.RegenerateIds(layout);
    layout.set("displayLabel", nativeSublistDeviceValue(false));
    const attrs = requireNativeSublistObject(layout, "attrs");
    attrs.set("parent", str6(parentId));
    attrs.set("direction", createNativeControlToolDeviceValue(nativeListObject(str6("column"))));
    attrs.set("columns", this.CreateSingleColumnTracks());
    return layout;
  }
  CreateSingleColumnTracks() {
    const tracks = this.Object();
    for (const device of ["1", "2", "3"])
      tracks.set(device, this.CreateTrackSet());
    return tracks;
  }
  CreateTrackSet() {
    const tracks = this.Object(), list = new NativeJsonDomArray(), item = this.Object();
    item.set("value", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32));
    item.set("unit", str6("fr"));
    list.add(item);
    tracks.set("list", list);
    const last = this.Object();
    last.set("value", NativeJsonDomValue.create(1, nativeJsonDomTypes.int32));
    last.set("unit", str6("fr"));
    tracks.set("last", last);
    return tracks;
  }
  RequiresAutomaticLayout(children) {
    if (children.getArrayLength() < 2)
      return false;
    for (const child3 of children.enumerateArray()) {
      if (child3.valueKind !== "Object")
        continue;
      const kind2 = child3.tryGetProperty("kind");
      if (kind2 === void 0 || kind2.getString() !== "control")
        continue;
      const type3 = child3.tryGetProperty("type");
      if (type3 === void 0)
        continue;
      if (containerTypes.has(type3.getString() ?? ""))
        return false;
    }
    return true;
  }
  async BuildChildAsync(request, fieldControls, parentId, depth, ct) {
    if (depth > 8)
      throwNativeSublistInvalidData("A Sublist table-column child subtree cannot exceed 8 levels.");
    if (request.valueKind !== "Object")
      throwNativeSublistArgument("Each table-column child must be an object.", "request");
    const kind2 = readNativeSublistEnum(request.getProperty("kind"), "kind", ["field", "control"]);
    let child3;
    if (kind2 === "field") {
      if (request.tryGetProperty("type") !== void 0)
        throwNativeSublistArgument("A field child cannot specify type.", "request");
      const field = readRequiredNativeSublistString(request, "field"), template = nativeListObject(fieldControls).TryGetValue(field);
      if (!template.found)
        throwNativeSublistArgument(`Sublist field '${field}' does not exist or has no editor control.`, "request");
      child3 = nativeListObject(template.value).deepClone().asObject();
      child3.set("displayLabel", nativeSublistDeviceValue(false));
    } else {
      if (request.tryGetProperty("field") !== void 0)
        throwNativeSublistArgument("A control child cannot specify field.", "request");
      const type3 = readNativeSublistEnum(request.getProperty("type"), "type", displayTypes2);
      let properties3 = request.tryGetProperty("properties") ?? emptyProperties2;
      properties3 = this.Bindings.ChildBuildPolicy.PrepareOverrides(type3, request, properties3);
      const contract4 = await this.support.LoadControlToolContractAsync(type3, ct);
      child3 = await this.support.LoadDefaultControlSampleAsync(type3, ct);
      NativeSampleJsonIdRegenerator.RegenerateIds(child3);
      this.Bindings.ChildBuildPolicy.ValidateRequiredProperties(type3, child3, properties3, contract4);
      applyNativeControlToolOverrides(child3, properties3, contract4, false, true, this.support.Bindings.CurrentCulture, this.support.Bindings.Normalization, this.Bindings.HashContext);
      if (type3 === "action_button") {
        const attrs = requireNativeSublistObject(child3, "attrs");
        attrs.set("action-type", null);
        attrs.set("control_action", null);
      }
    }
    const label3 = request.tryGetProperty("label");
    if (label3 !== void 0)
      child3.set("label", str6(readNativeSublistString(label3, "label")));
    requireNativeSublistObject(child3, "attrs").set("parent", str6(parentId));
    const nested = request.tryGetProperty("children");
    if (nested !== void 0) {
      if (kind2 !== "control" || !containerTypes.has(child3.get("type")?.getValue(nativeJsonDomTypes.string) ?? ""))
        throwNativeSublistArgument("Only container, flex_grid, and dropbar control children can contain nested table-column children.", "request");
      if (nested.valueKind !== "Array" || nested.getArrayLength() === 0)
        throwNativeSublistArgument("Nested table-column children must be a non-empty array.", "request");
      const candidate3 = child3.get("children"), children = candidate3 instanceof NativeJsonDomArray ? candidate3 : new NativeJsonDomArray();
      child3.set("children", children);
      const childId = readRequiredNativeSublistNodeString(child3, "id");
      for (const nestedRequest of nested.enumerateArray())
        children.add(await this.BuildChildAsync(nestedRequest, fieldControls, childId, depth + 1 | 0, ct));
    }
    return child3;
  }
};

// dist/runtime/native-sublist-configure-layout-tool.js
var str7 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var text20 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeSublistConfigureLayoutHandler = class {
  ResourceCatalog;
  AgentContext;
  Bindings;
  support;
  constructor(ResourceCatalog, AgentContext, Bindings) {
    this.ResourceCatalog = ResourceCatalog;
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
    this.support = createNativeSublistCapturedSupport(ResourceCatalog, Bindings);
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Bindings.HashContext);
  }
  async ConfigureAsync(configuration2 = null, ct) {
    try {
      return await this.ConfigureCoreAsync(configuration2, ct);
    } catch (error2) {
      if (!isNativeSublistException(error2, "ArgumentException", this.Bindings.Primitives))
        throw error2;
      return NativeToolExecutionResult.Reject("sublist_layout_configuration_invalid", error2.message);
    }
  }
  async ConfigureCoreAsync(configuration2, ct) {
    if (configuration2 === null || configuration2.valueKind !== "Object")
      return NativeToolExecutionResult.Reject("sublist_layout_configuration_required", "sublist_configure_layout requires a configuration object.");
    const value = configuration2, b = this.Bindings, sublist = getNativeSublistDefinition(this.AgentContext.Current, this.support), attrs = requireNativeSublistObject(sublist, "attrs");
    attrs.set("list-pattern", str7("dynamic"));
    const display = value.tryGetProperty("displayPreference");
    let preference;
    if (display !== void 0)
      preference = readNativeSublistEnum(display, "displayPreference", ["default", "list", "card"]);
    else {
      const existing = text20(attrs.get("list-display-preference"));
      preference = existing !== null && ["default", "list", "card"].includes(existing) ? existing : "card";
    }
    attrs.set("list-display-preference", str7(preference));
    const variables = attrs.get("list-variables")?.asArray() ?? throwNativeSublistInvalidData("Configure Sublist fields before configuring a dynamic layout.");
    const fields = /* @__PURE__ */ new Set();
    for (const item of variables)
      if (item instanceof NativeJsonDomObject) {
        const id3 = text20(item.get("id"));
        if (!isBuilderWhitespace(id3 ?? ""))
          fields.add(nativeListObject(id3));
      }
    const listFields = attrs.get("list-fields")?.asArray() ?? throwNativeSublistInvalidData("Configure Sublist field editors before configuring a dynamic layout."), fieldControls = b.Primitives.CreateOrdinalDictionary();
    for (const item of listFields)
      if (item instanceof NativeJsonDomObject) {
        const id3 = text20(item.get("id"));
        if (id3 !== null && id3.length > 0 && item.get("control") instanceof NativeJsonDomObject)
          fieldControls.Add(nativeListObject(item.get("id")).getValue(nativeJsonDomTypes.string), nativeListObject(item.get("control")).asObject());
      }
    const candidate3 = sublist.get("children"), children = candidate3 instanceof NativeJsonDomArray ? candidate3 : new NativeJsonDomArray();
    sublist.set("children", children);
    const ensureNode = (type3) => {
      const existing = b.Primitives.SingleOrDefault(this.Objects(children), (node2) => text20(node2.get("type")) === type3);
      if (existing !== null)
        return existing;
      const node = this.Node(type3);
      requireNativeSublistObject(node, "attrs").set("list_control_id", str7(readRequiredNativeSublistNodeString(sublist, "id")));
      children.add(node);
      return node;
    };
    const cardFields = value.tryGetProperty("cardFields");
    if (cardFields !== void 0) {
      const body = ensureNode("list-body"), destination = nativeListObject(body.get("children")).asArray(), requestedFields = /* @__PURE__ */ new Set();
      for (const cardField of cardFields.enumerateArray()) {
        const field = readRequiredNativeSublistString(cardField, "field");
        if (!fields.has(field) || requestedFields.has(field))
          throwNativeSublistArgument(`Sublist card field '${field}' is unknown or duplicated.`);
        requestedFields.add(field);
        const existing = b.Primitives.FirstOrDefault(this.EnumerateLayoutObjects(body), (node) => node.get("attrs")?.get("list_field")?.getValue(nativeJsonDomTypes.boolean) === true && text20(node.get("binding")) === field);
        if (existing !== null) {
          const updatedLabel = cardField.tryGetProperty("label");
          if (updatedLabel !== void 0)
            existing.set("label", str7(readNativeSublistString(updatedLabel, "label")));
          continue;
        }
        const explicitLabel = cardField.tryGetProperty("label"), label3 = explicitLabel !== void 0 ? readNativeSublistString(explicitLabel, "label") : nativeListObject(fieldControls.GetItem(field).get("label")).getValue(nativeJsonDomTypes.string);
        destination.add(this.CreateFieldLayoutControl(fieldControls, field, label3, nativeListObject(body.get("id")).getValue(nativeJsonDomTypes.string), true));
      }
    }
    const buttons = [], actionButtons = value.tryGetProperty("actionButtons");
    if (actionButtons !== void 0) {
      const newRequests = [], updatedIds = /* @__PURE__ */ new Set();
      for (const request of actionButtons.enumerateArray()) {
        const label3 = readRequiredNativeSublistString(request, "label"), placement = readNativeSublistEnum(request.getProperty("placement"), "placement", ["item", "footer"]), kindValue = request.tryGetProperty("kind");
        const kind2 = kindValue !== void 0 ? readNativeSublistEnum(kindValue, "kind", ["add", "import", "copy", "move", "delete", "update", "custom"]) : null, orderValue = request.tryGetProperty("order"), order = orderValue !== void 0 ? b.Primitives.GetInt32(orderValue) : null;
        if (order !== null && order < 0)
          throwNativeSublistArgument("Action order must be non-negative.");
        const parent = ensureNode(placement === "item" ? "list-body" : "list-footer"), idValue = request.tryGetProperty("id");
        if (idValue !== void 0) {
          const id3 = readNativeSublistString(idValue, "id");
          if (updatedIds.has(id3))
            throwNativeSublistArgument(`Button '${id3}' was supplied more than once.`);
          updatedIds.add(id3);
          const button = b.Primitives.SingleOrDefault(this.EnumerateActionButtons(parent), (node) => text20(node.get("id")) === id3) ?? throwNativeSublistArgument(`Button '${id3}' was not found in placement '${placement}'.`);
          if (order !== null)
            throwNativeSublistArgument("order applies to new buttons only; use an explicit card composition to reorder existing row buttons.");
          button.set("label", str7(label3));
          if (kind2 !== null) {
            requireNativeSublistObject(button, "attrs").set("icon-type", str7("3"));
            nativeListObject(button.get("attrs")).set("icon", str7(this.ActionIcon(kind2)));
          }
          buttons.push({ id: id3, label: label3, placement });
          continue;
        }
        let duplicate = false;
        for (const node of this.EnumerateActionButtons(parent))
          if (text20(node.get("label")) === label3) {
            duplicate = true;
            break;
          }
        if (duplicate || newRequests.some((item) => item.Placement === placement && item.Label === label3))
          throwNativeSublistArgument(`A button named '${label3}' already exists in '${placement}'. Supply its actual id to update it.`);
        newRequests.push({ Label: label3, Placement: placement, Kind: kind2, Order: order });
      }
      for (const group of b.Primitives.GroupByOrdinal(newRequests, (request) => request.Placement)) {
        const parent = ensureNode(group.Key === "item" ? "list-body" : "list-footer"), parentId = nativeListObject(parent.get("id")).getValue(nativeJsonDomTypes.string), destination = nativeListObject(parent.get("children")).asArray(), ordered = [...this.OrderActions(group.Values)];
        if (group.Key === "footer" && ordered.length > 1) {
          const menu = await this.CreateFooterActionMenuAsync(parentId, ordered, ct);
          destination.add(menu);
          for (const button of this.EnumerateActionButtons(menu))
            buttons.push({ id: nativeListObject(button.get("id")).getValue(nativeJsonDomTypes.string), label: nativeListObject(button.get("label")).getValue(nativeJsonDomTypes.string), placement: group.Key });
        } else
          for (const request of ordered) {
            const button = await this.CreateLayoutActionButtonAsync(request.Label, request.Kind, parentId, group.Key === "footer", ct);
            destination.add(button);
            buttons.push({ id: nativeListObject(button.get("id")).getValue(nativeJsonDomTypes.string), label: request.Label, placement: request.Placement });
          }
      }
    }
    const footerRequests = value.tryGetProperty("footerChildren");
    if (footerRequests !== void 0) {
      const footer2 = ensureNode("list-footer"), content = await new NativeSublistTableChildBuilder(this.ResourceCatalog, b).BuildContentAsync(footerRequests, b.Primitives.CreateOrdinalDictionary(), nativeListObject(footer2.get("id")).getValue(nativeJsonDomTypes.string), ct);
      for (const child3 of [...content]) {
        content.remove(child3);
        nativeListObject(footer2.get("children")).asArray().add(child3);
      }
    }
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(sublist), ct);
    const layouts = [];
    for (const node of this.Objects(children))
      layouts.push({ id: nativeListObject(node.get("id")).getValue(nativeJsonDomTypes.string), type: nativeListObject(node.get("type")).getValue(nativeJsonDomTypes.string) });
    const footer = b.Primitives.SingleOrDefault(this.Objects(children), (node) => text20(node.get("type")) === "list-footer"), footerNodes = footer?.get("children")?.asArray();
    let footerChildren = null;
    if (footerNodes !== void 0) {
      const projection = [];
      for (const node of this.Objects(footerNodes))
        projection.push({ id: nativeListObject(node.get("id")).getValue(nativeJsonDomTypes.string), type: nativeListObject(node.get("type")).getValue(nativeJsonDomTypes.string) });
      footerChildren = projection;
    }
    return new NativeToolExecutionResult({ configured: true, displayPreference: preference, buttons, layouts, footerChildren });
  }
  *Objects(nodes) {
    for (const node of nativeListObject(nodes))
      if (node instanceof NativeJsonDomObject)
        yield node;
  }
  *EnumerateLayoutObjects(node) {
    yield node;
    for (const child3 of nativeListObject(node).get("children")?.asArray() ?? [])
      if (child3 instanceof NativeJsonDomObject)
        yield* this.EnumerateLayoutObjects(child3);
  }
  async CreateLayoutActionButtonAsync(label3, kind2, parentId, footer, ct) {
    const button = footer ? await this.support.LoadControlSampleAsync("action_button", "sublist-footer-action", ct) : await this.support.LoadDefaultControlSampleAsync("action_button", ct);
    NativeSampleJsonIdRegenerator.RegenerateIds(button);
    button.set("label", str7(label3));
    applyNativeControlToolPresentationDefaults(button);
    const attrs = requireNativeSublistObject(button, "attrs");
    attrs.set("parent", str7(parentId));
    attrs.set("action-type", null);
    attrs.set("control_action", null);
    if (kind2 !== null) {
      attrs.set("icon-type", str7("3"));
      attrs.set("icon", str7(this.ActionIcon(kind2)));
    }
    return button;
  }
  async CreateFooterActionMenuAsync(parentId, requests, ct) {
    const menu = await this.support.LoadControlSampleAsync("dropbar", "row-action-menu", ct);
    NativeSampleJsonIdRegenerator.RegenerateIds(menu);
    this.SetParents(menu, parentId);
    const attrs = requireNativeSublistObject(menu, "attrs"), addMenu = requests.some((request) => request.Kind === "add");
    nativeListObject(nativeListObject(attrs.get("button")).asObject().get("text")).asObject().set("value", str7(addMenu ? "Add" : "操作"));
    nativeListObject(attrs.get("button")).asObject().set("before_icon", str7(addMenu ? "fa-regular fa-plus" : "fa-regular fa-ellipsis"));
    const panel = nativeListObject(this.Bindings.Primitives.Single(nativeListObject(menu.get("children")).asArray())).asObject(), actions3 = nativeListObject(panel.get("children")).asArray(), seed = this.Bindings.Primitives.First(this.Objects(actions3), (node) => text20(node.get("type")) === "action_button");
    actions3.clear();
    const panelId = nativeListObject(panel.get("id")).getValue(nativeJsonDomTypes.string);
    for (const request of requests)
      actions3.add(await this.CreateLayoutActionButtonFromSeedAsync(seed, request.Label, request.Kind, panelId));
    return menu;
  }
  OrderActions(requests) {
    return this.Bindings.Primitives.OrderByInt32ThenByOrdinal(requests, (request) => request.Order ?? this.DefaultActionOrder(request.Kind), (request) => request.Label);
  }
  DefaultActionOrder(kind2) {
    switch (kind2) {
      case "add":
        return 10;
      case "import":
        return 20;
      case "update":
        return 30;
      case "copy":
        return 40;
      case "move":
        return 50;
      case "delete":
        return 100;
      default:
        return 60;
    }
  }
  async CreateLayoutActionButtonFromSeedAsync(seed, label3, kind2, parentId) {
    const button = nativeListObject(seed).deepClone().asObject();
    NativeSampleJsonIdRegenerator.RegenerateIds(button);
    button.set("label", str7(label3));
    applyNativeControlToolPresentationDefaults(button);
    const attrs = requireNativeSublistObject(button, "attrs");
    attrs.set("parent", str7(parentId));
    attrs.set("action-type", null);
    attrs.set("control_action", null);
    if (kind2 !== null) {
      attrs.set("icon-type", str7("3"));
      attrs.set("icon", str7(this.ActionIcon(kind2)));
    }
    return button;
  }
  ActionIcon(kind2) {
    switch (kind2) {
      case "add":
        return "fa-regular fa-plus-large";
      case "import":
        return "fa-regular fa-file-import";
      case "copy":
        return "fa-regular fa-copy";
      case "move":
        return "fa-regular fa-arrow-up";
      case "delete":
        return "fa-regular fa-trash";
      case "update":
        return "fa-regular fa-pencil";
      default:
        return "fa-regular fa-ellipsis";
    }
  }
  *EnumerateActionButtons(node) {
    if (!(node instanceof NativeJsonDomObject))
      return;
    if (text20(node.get("type")) === "action_button")
      yield node;
    const children = node.get("children");
    if (children instanceof NativeJsonDomArray) {
      for (const child3 of children)
        if (child3 !== null)
          yield* this.EnumerateActionButtons(child3);
    }
  }
  SetParents(node, parentId) {
    requireNativeSublistObject(node, "attrs").set("parent", str7(parentId));
    const children = node.get("children");
    if (!(children instanceof NativeJsonDomArray))
      return;
    const id3 = nativeListObject(node.get("id")).getValue(nativeJsonDomTypes.string);
    for (const child3 of this.Objects(children))
      this.SetParents(child3, id3);
  }
  Node(type3) {
    const node = this.Object();
    node.set("id", str7(this.Bindings.Primitives.NextGuid()));
    node.set("type", str7(type3));
    node.set("attrs", this.Object());
    node.set("children", new NativeJsonDomArray());
    return node;
  }
  CreateFieldLayoutControl(controls, field, label3, parentId, displayLabel) {
    const control = nativeListObject(controls).TryGetValue(field);
    if (!control.found)
      throwNativeSublistInvalidData(`Sublist field '${field}' has no approved editor control.`);
    const child3 = this.Bindings.FieldConfiguration.CreateLayoutCopy(nativeListObject(control.value));
    child3.set("label", str7(label3));
    const attrs = requireNativeSublistObject(child3, "attrs");
    attrs.set("parent", str7(parentId));
    child3.set("displayLabel", nativeSublistDeviceValue(displayLabel));
    return child3;
  }
};
var nativeSublistConfigureLayoutInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": [\n    "configuration"\n  ],\n  "properties": {\n    "configuration": {\n      "type": "object",\n      "additionalProperties": false,\n      "minProperties": 1,\n      "properties": {\n        "displayPreference": {\n          "type": "string",\n          "enum": [\n            "default",\n            "list",\n            "card"\n          ]\n        },\n        "cardFields": {\n          "type": "array",\n          "maxItems": 30,\n          "items": {\n            "type": "object",\n            "additionalProperties": false,\n            "required": [\n              "field"\n            ],\n            "properties": {\n              "field": {\n                "type": "string",\n                "minLength": 1\n              },\n              "label": {\n                "type": "string",\n                "minLength": 1\n              }\n            }\n          }\n        },\n        "actionButtons": {\n          "type": "array",\n          "maxItems": 20,\n          "items": {\n            "type": "object",\n            "additionalProperties": false,\n            "required": [\n              "label",\n              "placement"\n            ],\n            "properties": {\n              "id": {\n                "type": "string",\n                "minLength": 1,\n                "description": "Existing button ID to update; omit only when creating a new button."\n              },\n              "label": {\n                "type": "string",\n                "minLength": 1,\n                "maxLength": 200\n              },\n              "placement": {\n                "type": "string",\n                "enum": [\n                  "item",\n                  "footer"\n                ]\n              },\n              "kind": {\n                "type": "string",\n                "enum": [\n                  "add",\n                  "import",\n                  "copy",\n                  "move",\n                  "delete",\n                  "update",\n                  "custom"\n                ]\n              },\n              "order": {\n                "type": "integer",\n                "minimum": 0,\n                "description": "Use only when the requirement explicitly specifies an action order."\n              }\n            }\n          }\n        },\n        "footerChildren": {\n          "type": "array",\n          "minItems": 1,\n          "maxItems": 30,\n          "items": {\n            "$ref": "#/$defs/child"\n          }\n        }\n      }\n    }\n  },\n  "$defs": {\n    "child": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": [\n        "kind"\n      ],\n      "properties": {\n        "kind": {\n          "type": "string",\n          "enum": [\n            "control"\n          ]\n        },\n        "field": {\n          "type": "string",\n          "minLength": 1,\n          "maxLength": 128\n        },\n        "type": {\n          "type": "string",\n          "enum": [\n            "container",\n            "flex_grid",\n            "dropbar",\n            "heading",\n            "text-editor",\n            "picture",\n            "line",\n            "gap",\n            "action_button",\n            "icon",\n            "icon_list",\n            "alert",\n            "qrcode",\n            "barcode",\n            "list-qrcode",\n            "video-player",\n            "embed",\n            "document-embed"\n          ]\n        },\n        "label": {\n          "type": "string",\n          "minLength": 1,\n          "maxLength": 200\n        },\n        "text": {\n          "type": "string",\n          "minLength": 1,\n          "maxLength": 200,\n          "description": "Visible text for a heading."\n        },\n        "properties": {\n          "type": "array",\n          "description": "Schema-marked style or display-property overrides for kind=control."\n        },\n        "children": {\n          "type": "array",\n          "maxItems": 30,\n          "items": {\n            "$ref": "#/$defs/child"\n          }\n        }\n      },\n      "allOf": [\n        {\n          "if": {\n            "properties": {\n              "kind": {\n                "const": "field"\n              }\n            }\n          },\n          "then": {\n            "required": [\n              "field"\n            ],\n            "not": {\n              "required": [\n                "type"\n              ]\n            }\n          }\n        },\n        {\n          "if": {\n            "properties": {\n              "kind": {\n                "const": "control"\n              }\n            }\n          },\n          "then": {\n            "required": [\n              "type"\n            ],\n            "not": {\n              "required": [\n                "field"\n              ]\n            }\n          }\n        }\n      ]\n    }\n  }\n}';
var nativeSublistConfigureLayoutParameters = [{ "Name": "configuration", "ClrType": "System.Nullable`1[System.Text.Json.JsonElement]", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeSublistConfigureLayoutTool = class _NativeSublistConfigureLayoutTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "sublist_configure_layout";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeSublistConfigureLayoutTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Sublist Layout";
  }
  get Description() {
    return "";
  }
  get InputSchemaJson() {
    return nativeSublistConfigureLayoutInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  get AgentContextType() {
    return this.bindings.SublistContextType;
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeSublistConfigureLayoutHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.ConfigureAsync(...args);
    return this.bindings.BindHandler(execute2, nativeSublistConfigureLayoutParameters);
  }
};

// dist/runtime/native-sublist-validate-tool.js
var text21 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeSublistValidateHandler = class {
  AgentContext;
  ResourceCatalog;
  Bindings;
  support;
  constructor(AgentContext, ResourceCatalog, Bindings) {
    this.AgentContext = AgentContext;
    this.ResourceCatalog = ResourceCatalog;
    this.Bindings = Bindings;
    this.support = createNativeSublistCapturedSupport(ResourceCatalog, Bindings);
  }
  async ValidateAsync(mode = null, ct) {
    try {
      return await this.ValidateCoreAsync(mode, ct);
    } catch (error2) {
      if (!isNativeSublistException(error2, "ArgumentException", this.Bindings.Primitives) && !isNativeSublistException(error2, "InvalidDataException", this.Bindings.Primitives))
        throw error2;
      return NativeToolExecutionResult.Reject("sublist_validation_failed", error2.message);
    }
  }
  *Objects(nodes) {
    for (const node of nodes)
      if (node instanceof NativeJsonDomObject)
        yield node;
  }
  async ValidateCoreAsync(mode, ct) {
    const isFinal = mode !== "draft";
    if (mode !== null && mode !== "draft" && mode !== "final")
      throwNativeSublistArgument("mode must be 'draft' or 'final'.", "mode");
    const b = this.Bindings, sublist = getNativeSublistDefinition(this.AgentContext.Current, this.support), operationColumnIds = new Set(nativeListEnumerable(this.AgentContext.GetRequired(b.ContextType).State.OperationColumnIds));
    const binding2 = readRequiredNativeSublistNodeString(sublist, "binding"), sublistId = readRequiredNativeSublistNodeString(sublist, "id"), attrs = requireNativeSublistObject(sublist, "attrs"), fields = attrs.get("list-fields")?.asArray() ?? throwNativeSublistInvalidData("Sublist attrs.list-fields is required."), variables = attrs.get("list-variables")?.asArray() ?? throwNativeSublistInvalidData("Sublist attrs.list-variables is required."), controlIds = /* @__PURE__ */ new Set();
    for (const field of this.Objects(fields)) {
      const editorId = text21(field.get("control")?.get("id"));
      if (editorId !== null) {
        if (controlIds.has(editorId))
          throwNativeSublistInvalidData(`Sublist editor contains duplicate id '${editorId}'.`);
        controlIds.add(editorId);
      }
    }
    visitNativeControlToolTree(sublist, 0, (control) => {
      const id3 = readRequiredNativeSublistNodeString(control, "id");
      if (controlIds.has(id3))
        throwNativeSublistInvalidData(`Sublist control contains duplicate id '${id3}'.`);
      controlIds.add(id3);
    });
    if (fields.count === 0 || variables.count === 0 || fields.count !== variables.count)
      throwNativeSublistInvalidData("Sublist list-fields and list-variables must be non-empty and have equal length.");
    const ids = /* @__PURE__ */ new Set(), fieldTypes2 = /* @__PURE__ */ new Map(), propertyIssues = [], validator = new NativeWorkflowFormDefinitionValidator(this.ResourceCatalog, b.FormValidatorBindings);
    for (const field of this.Objects(fields)) {
      const id3 = readRequiredNativeSublistNodeString(field, "id");
      if (ids.has(id3))
        throwNativeSublistInvalidData(`Sublist field '${id3}' is duplicated.`);
      ids.add(id3);
      fieldTypes2.set(id3, readRequiredNativeSublistNodeString(field, "type"));
      const control = field.get("control")?.asObject() ?? throwNativeSublistInvalidData(`Sublist field '${id3}' must contain a control.`);
      if (control.get("attrs")?.get("list_field")?.getValue(nativeJsonDomTypes.boolean) !== true || text21(control.get("binding")) !== id3 || text21(control.get("attrs")?.get("list_field_binding")) !== binding2 || text21(control.get("attrs")?.get("list_control_id")) !== sublistId)
        throwNativeSublistInvalidData(`Sublist field '${id3}' has inconsistent editor binding metadata.`);
      NativeSublistFieldPropertiesSupport.ValidateLookupMappings(sublist, control);
      b.FieldConfiguration.ValidateRange(control);
      const variable = b.Primitives.SingleOrDefault(this.Objects(variables), (item) => text21(item.get("id")) === id3);
      if (variable === null || ["name", "type", "editable", "idx"].some((key2) => !NativeJsonDomNode.deepEquals(field.get(key2), variable.get(key2))))
        throwNativeSublistInvalidData(`Sublist field '${id3}' has inconsistent list-variable metadata.`);
      const copies = [];
      b.FieldConfiguration.ApplyToCopies(sublist, id3, (copy5) => copies.push(copy5));
      if (copies.some((copy5) => text21(copy5.get("type")) !== text21(control.get("type")) || text21(copy5.get("attrs")?.get("list_field_binding")) !== binding2))
        throwNativeSublistInvalidData(`Sublist field '${id3}' has an inconsistent layout editor.`);
      await validator.ValidateControlAsync(control, readRequiredNativeSublistNodeString(control, "type"), `$/attrs/list-fields/${b.Primitives.FormatCurrentCultureInt32(fields.indexOf(field))}/control`, propertyIssues, ct);
      if (text21(control.get("type")) === "calculated") {
        const calculated = control.get("attrs")?.get("calculated");
        if (!(calculated instanceof NativeJsonDomArray) || calculated.count === 0)
          throwNativeSublistInvalidData(`Calculated Sublist field '${id3}' requires a non-empty attrs.calculated formula.`);
      }
    }
    if (propertyIssues.length > 0)
      return NativeToolExecutionResult.Reject("sublist_field_validation_failed", "Embedded field editors failed Schema validation.", { issues: propertyIssues });
    const validation2 = new NativeSublistValidationSupport(b.Primitives);
    validation2.ValidateAggregates(attrs, fieldTypes2);
    await validator.ValidateControlAsync(sublist, "list", "$", propertyIssues, ct);
    if (propertyIssues.length > 0)
      return NativeToolExecutionResult.Reject("sublist_validation_failed", "Sublist root failed Schema validation.", { issues: propertyIssues });
    if (text21(attrs.get("list-pattern")) === "dynamic") {
      const children = sublist.get("children")?.asArray() ?? throwNativeSublistInvalidData("Dynamic Sublist must contain layout children.");
      let listColumns = null;
      for (const node of this.Objects(children)) {
        if (!["list-body", "list-columns", "list-footer"].includes(text21(node.get("type")) ?? ""))
          throwNativeSublistInvalidData("Dynamic Sublist children must be list-body, list-columns, or list-footer nodes.");
        if (text21(node.get("type")) === "list-columns") {
          const columnChildren = node.get("children")?.asArray();
          if (columnChildren !== void 0) {
            for (const child3 of columnChildren)
              if (text21(child3?.get("type")) !== "list-column")
                throwNativeSublistInvalidData("Dynamic Sublist list-columns may contain only list-column nodes.");
          }
          listColumns = node;
        }
        validation2.ValidateDynamicChildren(node);
      }
      const preference = text21(attrs.get("list-display-preference"));
      if ((preference === "list" || preference === "default") && listColumns === null)
        throwNativeSublistInvalidData("Dynamic Sublist list/default layout requires list-columns configured by sublist_configure_table_columns.");
      if (listColumns !== null)
        validation2.ValidateTableColumns(listColumns, ids, binding2, sublistId, operationColumnIds, isFinal);
      if (preference === "card" || preference === "default") {
        let found = false;
        for (const node of this.Objects(children))
          if (text21(node.get("type")) === "list-body") {
            const content = node.get("children");
            if (content instanceof NativeJsonDomArray && content.count > 0) {
              found = true;
              break;
            }
          }
        if (!found)
          throwNativeSublistInvalidData("Dynamic Sublist card/default layout requires a non-empty list-body.");
      }
    } else {
      const children = sublist.get("children")?.asArray();
      if (children !== void 0) {
        for (const node of this.Objects(children))
          if (["list-body", "list-columns", "list-footer"].includes(text21(node.get("type")) ?? ""))
            throwNativeSublistInvalidData("Standard Sublist cannot contain dynamic list-body, list-columns, or list-footer nodes.");
      }
    }
    for (const action of attrs.get("actions")?.asArray() ?? [])
      if (action instanceof NativeJsonDomObject && text21(action.get("type")) !== "list")
        throwNativeSublistInvalidData("A Sublist-owned Action must use type 'list'.");
    return new NativeToolExecutionResult({ valid: true, mode: isFinal ? "final" : "draft", fieldCount: fields.count });
  }
};
var nativeSublistValidateInputSchemaJson = '{\n  "type":"object", "additionalProperties":false,\n  "properties":{"mode":{"type":"string","enum":["draft","final"],"default":"final"}}\n}';
var nativeSublistValidateParameters = [{ "Name": "mode", "ClrType": "System.String", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeSublistValidateTool = class _NativeSublistValidateTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "sublist_validate";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeSublistValidateTool.ToolName;
  }
  get EventDisplayName() {
    return "Validate Sublist";
  }
  get Description() {
    return "";
  }
  get InputSchemaJson() {
    return nativeSublistValidateInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  get AgentContextType() {
    return this.bindings.SublistContextType;
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeSublistValidateHandler(execution.AgentContext, execution.ResourceCatalog, execution);
    const execute2 = (...args) => handler.ValidateAsync(...args);
    return this.bindings.BindHandler(execute2, nativeSublistValidateParameters);
  }
};

// dist/runtime/native-sublist-field-properties-tool.js
var text22 = (value) => value?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeSublistSetFieldPropertiesHandler = class {
  Context;
  constructor(Context) {
    this.Context = Context;
  }
  *Objects(nodes) {
    for (const node of nodes)
      if (node instanceof NativeJsonDomObject)
        yield node;
  }
  async ExecuteAsync(field, properties3, ct) {
    const b = this.Context, sublist = getNativeSublistDefinition(b.AgentContext.Current, b.Support), listFields = sublist.get("attrs")?.get("list-fields")?.asArray();
    const descriptor = listFields === void 0 ? null : b.Primitives.SingleOrDefault(this.Objects(listFields), (item) => text22(item.get("id")) === field), editor = descriptor?.get("control");
    if (!(editor instanceof NativeJsonDomObject))
      return NativeToolExecutionResult.Reject("sublist_field_not_found", `Sublist field '${field ?? ""}' does not exist. Configure its confirmed listref identity first.`);
    if (properties3.valueKind !== "Array" || properties3.getArrayLength() === 0)
      return NativeToolExecutionResult.Reject("sublist_field_properties_required", "properties must be a non-empty array.");
    const type3 = readRequiredNativeSublistNodeString(editor, "type"), contract4 = await b.Support.LoadControlToolContractAsync(type3, ct, true), configurations = await b.Support.LoadControlConfigurationsAsync(type3, ct);
    const isEditable = (path2) => b.FieldConfiguration.IsStaticPath(path2, configurations), paths2 = [];
    for (const item of properties3.enumerateArray())
      paths2.push(item.getProperty("path").getString() ?? "");
    const unsupported4 = paths2.filter((path2) => !isEditable(path2) || !contract4.Properties.has(path2));
    if (unsupported4.length > 0) {
      const keys = (function* () {
        for (const path2 of contract4.Properties.keys())
          if (isEditable(path2))
            yield path2;
      })();
      return NativeToolExecutionResult.Reject("sublist_field_property_unsupported", "Use documented static properties, including /value, /readonly and /displayLabel. Names belong to sublist_configure; formulas, validation and events require their dedicated tools.", { unsupportedPaths: unsupported4, supportedPaths: [...b.Primitives.OrderCurrentCultureStrings(keys)] });
    }
    const apply = (control) => applyNativeControlToolOverrides(control, properties3, contract4, false, true, b.Support.Bindings.CurrentCulture, b.Support.Bindings.Normalization, b.HashContext);
    try {
      apply(editor);
      NativeSublistFieldPropertiesSupport.ValidateLookupMappings(sublist, editor);
      b.FieldConfiguration.ValidateRange(editor);
      const issues = [];
      await new NativeWorkflowFormDefinitionValidator(b.ResourceCatalog, b.FormValidatorBindings).ValidateControlAsync(editor, type3, "$", issues, ct);
      if (issues.length > 0)
        return NativeToolExecutionResult.Reject("sublist_field_validation_failed", "Field properties failed Schema validation.", { issues });
      visitNativeControlToolTree(sublist, 0, (child3) => {
        if (text22(child3.get("binding")) === field && child3.get("attrs")?.get("list_field")?.getValue(nativeJsonDomTypes.boolean) === true && text22(child3.get("attrs")?.get("list_control_id")) === text22(sublist.get("id"))) {
          if (text22(child3.get("type")) !== type3)
            throwNativeSublistArgument("A layout copy has a different editor type. Rebuild the layout before configuring field properties.");
          const displayLabel = child3.get("displayLabel")?.deepClone() ?? null;
          apply(child3);
          if (NativeSublistFieldPropertiesSupport.IsTableCopy(sublist, child3))
            child3.set("displayLabel", displayLabel);
          b.FieldConfiguration.ValidateRange(child3);
        }
      });
      const copies = [];
      b.FieldConfiguration.ApplyToCopies(sublist, field, (copy5) => copies.push(copy5));
      for (const copy5 of copies)
        await new NativeWorkflowFormDefinitionValidator(b.ResourceCatalog, b.FormValidatorBindings).ValidateControlAsync(copy5, type3, "$/children", issues, ct);
      if (issues.length > 0)
        return NativeToolExecutionResult.Reject("sublist_field_validation_failed", "Layout copies failed Schema validation.", { issues });
    } catch (error2) {
      if (!isNativeSublistException(error2, "ArgumentException", b.Primitives))
        throw error2;
      return NativeToolExecutionResult.Reject("sublist_field_properties_invalid", error2.message);
    }
    await b.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(sublist), ct);
    return new NativeToolExecutionResult({ configured: true, field, paths: paths2 });
  }
};
var nativeSublistSetFieldPropertiesInputSchemaJson = '{"type":"object","additionalProperties":false,"required":["field","properties"],"properties":{\n  "field":{"type":"string","minLength":1},\n  "properties":{"type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["path","value"],"properties":{"path":{"type":"string","minLength":1},"value":{}}}}\n}}';
var nativeSublistSetFieldPropertiesParameters = [{ "Name": "field", "ClrType": "System.String", "Description": null, "Optional": false }, { "Name": "properties", "ClrType": "System.Text.Json.JsonElement", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeSublistSetFieldPropertiesTool = class _NativeSublistSetFieldPropertiesTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "sublist_set_field_properties";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeSublistSetFieldPropertiesTool.ToolName;
  }
  get EventDisplayName() {
    return "Set Sublist Field Properties";
  }
  get Description() {
    return "Set documented non-structural properties on an existing Sublist field editor and every layout copy. ";
  }
  get InputSchemaJson() {
    return nativeSublistSetFieldPropertiesInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, ["field"]);
  }
  get AgentContextType() {
    return this.bindings.SublistContextType;
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeSublistSetFieldPropertiesHandler(execution);
    const execute2 = (...args) => handler.ExecuteAsync(...args);
    return this.bindings.BindHandler(execute2, nativeSublistSetFieldPropertiesParameters);
  }
};

// dist/runtime/native-sublist-table-column-tools.js
var str8 = (value) => NativeJsonDomValue.create(value, nativeJsonDomTypes.string);
var text23 = (node) => node?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeSublistConfigureTableColumnsHandler = class {
  ResourceCatalog;
  AgentContext;
  Bindings;
  support;
  constructor(ResourceCatalog, AgentContext, Bindings) {
    this.ResourceCatalog = ResourceCatalog;
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
    this.support = createNativeSublistCapturedSupport(ResourceCatalog, Bindings);
  }
  Object() {
    return new NativeJsonDomObject(void 0, void 0, this.Bindings.HashContext);
  }
  Title(value) {
    const title = this.Object();
    title.set("value", str8(value));
    title.set("variable", null);
    return title;
  }
  async ConfigureAsync(configuration2 = null, ct) {
    try {
      return await this.ConfigureCoreAsync(configuration2, ct);
    } catch (error2) {
      if (!isNativeSublistException(error2, "ArgumentException", this.Bindings.Primitives))
        throw error2;
      return NativeToolExecutionResult.Reject("sublist_table_configuration_invalid", error2.message);
    }
  }
  async ConfigureCoreAsync(configuration2, ct) {
    const b = this.Bindings, p = b.TablePrimitives, request = b.TableColumns.Parse(configuration2), sublist = getNativeSublistDefinition(this.AgentContext.Current, this.support), attrs = requireNativeSublistObject(sublist, "attrs");
    if (text23(attrs.get("list-pattern")) !== "dynamic")
      return NativeToolExecutionResult.Reject("sublist_dynamic_layout_required", "Call sublist_configure_layout before configuring dynamic Sublist table columns.");
    const listColumns = b.TableColumns.EnsureListColumns(sublist), fieldControls = b.FieldConfiguration.LayoutEditors(sublist, listColumns);
    const variables = attrs.get("list-variables")?.asArray() ?? throwNativeSublistInvalidData("Sublist must contain configured list variables."), fieldNames = p.CreateOrdinalDictionary();
    for (const item of b.TableColumns.Objects(variables)) {
      const id3 = text23(item.get("id"));
      if (id3 !== null && id3.length > 0) {
        const name = text23(item.get("name"));
        if (name !== null && name.length > 0)
          fieldNames.Add(nativeListObject(item.get("id")).getValue(nativeJsonDomTypes.string), nativeListObject(item.get("name")).getValue(nativeJsonDomTypes.string));
      }
    }
    const columns = new NativeJsonDomArray(), sublistId = readRequiredNativeSublistNodeString(sublist, "id");
    for (const item of nativeListObject(request.Columns)) {
      const columnRequest = nativeListObject(item);
      let fieldControl = null, fieldName = null;
      if (columnRequest.Field !== null) {
        const editor = fieldControls.TryGetValue(columnRequest.Field);
        fieldControl = editor.value;
        if (!editor.found)
          throwNativeSublistArgument(`Sublist field '${columnRequest.Field}' does not exist or has no editor control.`);
        const name = fieldNames.TryGetValue(columnRequest.Field);
        fieldName = name.value;
        if (!name.found)
          throwNativeSublistArgument(`Sublist field '${columnRequest.Field}' does not exist or has no editor control.`);
      }
      const existingColumn = columnRequest.Id !== null ? p.SingleOrDefault(b.TableColumns.Objects(nativeListObject(listColumns.get("children")).asArray()), (node) => text23(node.get("id")) === columnRequest.Id) ?? throwNativeSublistArgument(`Table column '${columnRequest.Id}' does not exist.`) : null;
      const column = this.Object();
      column.set("id", existingColumn?.get("id")?.deepClone() ?? str8(p.NextGuid()));
      column.set("mapkey", existingColumn?.get("mapkey")?.deepClone() ?? str8(p.NextGuid()));
      column.set("type", str8("list-column"));
      const settings = this.Object();
      settings.set("title", this.Title(columnRequest.Title ?? fieldName));
      settings.set("iconType", str8("1"));
      settings.set("sortingEnabled", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
      settings.set("style", this.Object());
      settings.set("list_control_id", str8(sublistId));
      column.set("attrs", settings);
      column.set("children", new NativeJsonDomArray());
      if (existingColumn !== null) {
        column.set("attrs", nativeListObject(existingColumn.get("attrs")).deepClone());
        nativeListObject(column.get("attrs")).set("title", this.Title(columnRequest.Title ?? fieldName));
      }
      if (columnRequest.Children !== null)
        column.set("children", await new NativeSublistTableChildBuilder(this.ResourceCatalog, b).BuildContentAsync(columnRequest.Children, fieldControls, nativeListObject(column.get("id")).getValue(nativeJsonDomTypes.string), ct));
      else {
        const control = nativeListObject(fieldControl).deepClone().asObject();
        requireNativeSublistObject(control, "attrs").set("parent", str8(nativeListObject(column.get("id")).getValue(nativeJsonDomTypes.string)));
        control.set("displayLabel", nativeSublistDeviceValue(false));
        nativeListObject(column.get("children")).asArray().add(control);
      }
      columns.add(column);
    }
    let deleteTarget = null;
    const operationTargets = [];
    if (request.RowActions !== null) {
      if (request.OperationColumn !== null)
        throwNativeSublistArgument("Use operationColumn.actions when an operation column is requested; rowActions is only for a dropbar beside the first business field.");
      if (nativeListObject(nativeListObject(request.Columns)[0]).Field === null)
        throwNativeSublistArgument("rowActions requires a field shorthand in the first column; use operationColumn.actions with composed columns.");
      const first2 = nativeListObject(columns.getAt(0)).asObject(), firstId = readRequiredNativeSublistNodeString(first2, "id"), menu = await this.CreateRowActionMenuAsync(firstId, request.RowActions, ct);
      b.TableColumns.PlaceRowActionMenuBesideFirstField(first2, menu);
      for (const button of b.TableColumns.FindActionButtons(menu))
        operationTargets.push({ type: "action_button", objectId: readRequiredNativeSublistNodeString(button, "id"), label: nativeListObject(button.get("label")).getValue(nativeJsonDomTypes.string), kind: nativeListObject(singleNativeListSequence(request.RowActions, (action) => nativeListObject(action).Label === nativeListObject(button.get("label")).getValue(nativeJsonDomTypes.string))).Kind, source: "explicit-row-menu" });
    }
    const operation4 = request.OperationColumn;
    if (operation4 !== null) {
      const columnId = p.NextGuid(), hasExplicitActions = operation4.Actions !== null, defaultDelete = operation4.DefaultDelete ?? !hasExplicitActions;
      if (hasExplicitActions && defaultDelete)
        throwNativeSublistArgument("operationColumn.actions and operationColumn.defaultDelete=true cannot be combined. Explicit actions are authoritative; omit defaultDelete or set it to false.");
      const operationChildren = new NativeJsonDomArray();
      if (defaultDelete) {
        const target2 = await this.CreateDeleteTargetAsync(columnId, operation4.Label ?? "删除", operation4.IconOnly, ct), targetType = nativeListObject(target2.get("type")).getValue(nativeJsonDomTypes.string);
        operationChildren.add(target2);
        deleteTarget = { type: targetType, objectId: nativeListObject(target2.get("id")).getValue(nativeJsonDomTypes.string) };
        operationTargets.push({ type: targetType, objectId: nativeListObject(target2.get("id")).getValue(nativeJsonDomTypes.string), label: operation4.Label ?? "删除", source: "fallback" });
      } else if (operation4.Actions !== null && operation4.Actions.length > 0) {
        if (operation4.Actions.length >= 2) {
          const menu = await this.CreateRowActionMenuAsync(columnId, operation4.Actions, ct);
          operationChildren.add(menu);
          for (const button of b.TableColumns.FindActionButtons(menu))
            operationTargets.push({ type: "action_button", objectId: readRequiredNativeSublistNodeString(button, "id"), label: nativeListObject(button.get("label")).getValue(nativeJsonDomTypes.string), kind: nativeListObject(singleNativeListSequence(operation4.Actions, (action) => nativeListObject(action).Label === nativeListObject(button.get("label")).getValue(nativeJsonDomTypes.string))).Kind, source: "explicit" });
        } else {
          const action = nativeListObject(p.Single(operation4.Actions)), target2 = action.Kind === "delete" && operation4.IconOnly ? await this.CreateDeleteTargetAsync(columnId, action.Label, true, ct) : await this.CreateActionButtonAsync(action, columnId, ct);
          operationChildren.add(target2);
          operationTargets.push({ type: nativeListObject(target2.get("type")).getValue(nativeJsonDomTypes.string), objectId: nativeListObject(target2.get("id")).getValue(nativeJsonDomTypes.string), label: action.Label, kind: action.Kind, source: "explicit" });
        }
      }
      const column = this.Object();
      column.set("id", str8(columnId));
      column.set("mapkey", str8(p.NextGuid()));
      column.set("type", str8("list-column"));
      const settings = this.Object();
      settings.set("title", this.Title(operation4.Title ?? ""));
      const narrow = operation4.Actions !== null && operation4.Actions.length >= 2 || operation4.IconOnly && (defaultDelete || operation4.Actions !== null && operation4.Actions.length === 1 && nativeListObject(operation4.Actions[0]).Kind === "delete");
      settings.set("cw", new NativeJsonDomArray([null, NativeJsonDomValue.create(narrow ? 64 : 120, nativeJsonDomTypes.int32)]));
      settings.set("iconType", str8("1"));
      settings.set("sortingEnabled", NativeJsonDomValue.create(false, nativeJsonDomTypes.boolean));
      settings.set("style", this.Object());
      settings.set("list_control_id", str8(sublistId));
      column.set("attrs", settings);
      column.set("children", operationChildren);
      columns.add(column);
    }
    NativeSublistLayoutSafety.EnsureUniqueFields(columns);
    NativeSublistLayoutSafety.EnsureBoundTargetsRetained(listColumns, columns);
    listColumns.set("children", columns);
    const operationColumnIds = request.OperationColumn === null ? [] : [readRequiredNativeSublistNodeString(nativeListObject(p.Last(columns)).asObject(), "id")];
    await this.AgentContext.UpdateStateAsync(b.ContextType, (current) => p.WithSublistState(nativeListObject(current.State), () => ({ Definition: b.SerializeDefaultNodeToElement(sublist), OperationColumnIds: operationColumnIds })), ct);
    const result = [];
    let index = 0;
    for (const column of b.TableColumns.Objects(columns)) {
      const id3 = nativeListObject(column.get("id")).getValue(nativeJsonDomTypes.string), kind2 = operationColumnIds.includes(nativeListObject(column.get("id")).getValue(nativeJsonDomTypes.string)) ? "operation" : nativeListObject(nativeListObject(request.Columns)[index]).Field === null ? "content" : "field";
      const nodes = column.get("children")?.asArray(), first2 = nodes === void 0 ? null : p.FirstOrDefaultNoPredicate(nodes), field = first2?.get("binding")?.getValue(nativeJsonDomTypes.string) ?? null, title = nativeListObject(nativeListObject(nativeListObject(column.get("attrs")).get("title")).get("value")).getValue(nativeJsonDomTypes.string);
      result.push({ id: id3, kind: kind2, field, title });
      index = index + 1 | 0;
    }
    return new NativeToolExecutionResult({ configured: true, deleteTarget, operationTargets, columns: result });
  }
  async CreateDeleteTargetAsync(columnId, label3, iconOnly, ct) {
    const target2 = await this.support.LoadDefaultControlSampleAsync(iconOnly ? "container" : "action_button", ct);
    NativeSampleJsonIdRegenerator.RegenerateIds(target2);
    target2.set("label", str8(label3));
    const attrs = requireNativeSublistObject(target2, "attrs");
    attrs.set("parent", str8(columnId));
    attrs.set("action-type", null);
    attrs.set("control_action", null);
    if (iconOnly) {
      const icon = await this.support.LoadDefaultControlSampleAsync("icon", ct);
      NativeSampleJsonIdRegenerator.RegenerateIds(icon);
      const iconAttrs = requireNativeSublistObject(icon, "attrs");
      iconAttrs.set("parent", str8(nativeListObject(target2.get("id")).getValue(nativeJsonDomTypes.string)));
      const descriptor = this.Object();
      descriptor.set("icon", str8("fa-regular fa-trash"));
      descriptor.set("size", new NativeJsonDomArray([null, NativeJsonDomValue.create(16, nativeJsonDomTypes.int32)]));
      iconAttrs.set("icon", descriptor);
      target2.set("children", new NativeJsonDomArray([icon]));
    }
    return target2;
  }
  async CreateRowActionMenuAsync(parentId, actions3, ct) {
    const b = this.Bindings, menu = await this.support.LoadControlSampleAsync("dropbar", "row-action-menu", ct);
    NativeSampleJsonIdRegenerator.RegenerateIds(menu);
    b.TableColumns.SetParents(menu, parentId);
    const children = menu.get("children")?.asArray(), panel = children === void 0 ? null : b.TablePrimitives.Single(children)?.asObject();
    if (panel == null)
      throwNativeSublistInvalidData("The row-action-menu sample must contain one menu panel.");
    const buttons = panel.get("children")?.asArray() ?? throwNativeSublistInvalidData("The row-action-menu sample panel must contain action buttons."), seed = b.TablePrimitives.FirstOrDefault(b.TableColumns.Objects(buttons), (node) => text23(node.get("type")) === "action_button") ?? throwNativeSublistInvalidData("The row-action-menu sample must contain an action_button style seed.");
    buttons.clear();
    const panelId = readRequiredNativeSublistNodeString(panel, "id");
    for (const action of b.TableColumns.OrderActions(actions3))
      buttons.add(await this.CreateActionButtonAsync(nativeListObject(action), panelId, ct, seed));
    return menu;
  }
  async CreateActionButtonAsync(action, parentId, ct, seed = null) {
    const button = seed?.deepClone().asObject() ?? await this.support.LoadDefaultControlSampleAsync("action_button", ct);
    NativeSampleJsonIdRegenerator.RegenerateIds(button);
    button.set("label", str8(nativeListObject(action).Label));
    const attrs = requireNativeSublistObject(button, "attrs");
    attrs.set("parent", str8(parentId));
    attrs.set("action-type", null);
    attrs.set("control_action", null);
    if (action.Kind !== null) {
      attrs.set("icon-type", str8("3"));
      attrs.set("icon", str8(this.Bindings.TableColumns.IconFor(action.Kind)));
    }
    return button;
  }
};
var NativeSublistConfigureTableColumnChildrenHandler = class {
  ResourceCatalog;
  AgentContext;
  Bindings;
  support;
  constructor(ResourceCatalog, AgentContext, Bindings) {
    this.ResourceCatalog = ResourceCatalog;
    this.AgentContext = AgentContext;
    this.Bindings = Bindings;
    this.support = createNativeSublistCapturedSupport(ResourceCatalog, Bindings);
  }
  async ConfigureAsync(placements, ct) {
    if (placements.valueKind !== "Array" || placements.getArrayLength() === 0)
      throwNativeSublistArgument("placements must be a non-empty array.", "placements");
    const b = this.Bindings, p = b.TablePrimitives, sublist = getNativeSublistDefinition(this.AgentContext.Current, this.support), attrs = requireNativeSublistObject(sublist, "attrs");
    if (text23(attrs.get("list-pattern")) !== "dynamic")
      return NativeToolExecutionResult.Reject("sublist_dynamic_layout_required", "Call sublist_configure_layout and sublist_configure_table_columns before adding table-column children.");
    const fieldControls = b.FieldConfiguration.LayoutEditors(sublist, null), result = [];
    try {
      for (const placement of placements.enumerateArray()) {
        if (placement.valueKind !== "Object")
          throwNativeSublistArgument("Each table-column placement must be an object.", "placements");
        const columnIdValue = placement.tryGetProperty("columnId"), byId = columnIdValue !== void 0;
        if (byId && placement.tryGetProperty("columnField") !== void 0)
          throwNativeSublistArgument("Specify columnId or columnField, not both.");
        const columnField = byId ? null : readRequiredNativeSublistString(placement, "columnField"), requestedId = byId ? readNativeSublistString(columnIdValue, "columnId") : null;
        let column;
        if (byId) {
          const children = sublist.get("children")?.asArray(), listColumns = children === void 0 ? null : p.SingleOrDefault(b.TableColumns.Objects(children), (node) => text23(node.get("type")) === "list-columns"), columns = listColumns?.get("children")?.asArray();
          column = (columns === void 0 ? null : p.SingleOrDefault(b.TableColumns.Objects(columns), (node) => text23(node.get("id")) === requestedId)) ?? throwNativeSublistArgument(`Table column '${requestedId ?? ""}' does not exist.`);
        } else
          column = this.FindColumnByPrimaryField(sublist, nativeListObject(columnField));
        const destination = column.get("children")?.asArray() ?? throwNativeSublistInvalidData(`Sublist table column '${columnField ?? ""}' must contain a children array.`), childRequests = placement.tryGetProperty("children");
        if (childRequests === void 0 || childRequests.valueKind !== "Array" || childRequests.getArrayLength() === 0)
          throwNativeSublistArgument("Each table-column placement requires non-empty children.", "placements");
        const columnId = readRequiredNativeSublistNodeString(column, "id"), built = await new NativeSublistTableChildBuilder(this.ResourceCatalog, b).BuildContentAsync(childRequests, fieldControls, columnId, ct), autoLayout = built.count === 1 && text23(built.getAt(0)?.get("type")) === "flex_grid" && childRequests.getArrayLength() > 1;
        const layoutId = autoLayout ? text23(built.getAt(0)?.get("id")) : null, content = autoLayout ? nativeListObject(nativeListObject(built.getAt(0)).get("children")).asArray() : built, childIds = [];
        for (const child3 of b.TableColumns.Objects(content))
          childIds.push(nativeListObject(child3.get("id")).getValue(nativeJsonDomTypes.string));
        for (const child3 of [...built]) {
          built.remove(child3);
          destination.add(child3);
        }
        result.push({ columnField, columnId, autoLayout, layoutId, childIds });
      }
      NativeSublistLayoutSafety.EnsureUniqueFields(singleNativeListSequence(b.TableColumns.Objects(nativeListObject(sublist.get("children")).asArray()), (node) => text23(node.get("type")) === "list-columns"));
    } catch (error2) {
      if (!isNativeSublistException(error2, "ArgumentException", b.Primitives))
        throw error2;
      return NativeToolExecutionResult.Reject("sublist_child_configuration_invalid", error2.message);
    }
    await this.AgentContext.SetDefinitionAsync(b.SerializeDefaultNodeToElement(sublist), ct);
    return new NativeToolExecutionResult({ configured: true, placements: result });
  }
  FindColumnByPrimaryField(sublist, field) {
    const b = this.Bindings, children = nativeListObject(sublist).get("children")?.asArray(), listColumns = (children === void 0 ? null : b.TablePrimitives.FirstOrDefault(b.TableColumns.Objects(children), (node) => text23(node.get("type")) === "list-columns")) ?? throwNativeSublistArgument("Configure Sublist table columns before adding their children.", "field");
    const columns = listColumns.get("children")?.asArray(), column = columns === void 0 ? null : b.TablePrimitives.SingleOrDefault(b.TableColumns.Objects(columns), (candidate3) => {
      const content = candidate3.get("children")?.asArray();
      return content !== void 0 && content.count > 0 && text23(content.getAt(0)?.get("binding")) === field;
    });
    return column ?? throwNativeSublistArgument(`No dynamic Sublist table column has primary field '${field}'.`, "field");
  }
};
var nativeSublistConfigureTableColumnsInputSchemaJson = '{\n  "type": "object",\n  "additionalProperties": false,\n  "required": [\n    "configuration"\n  ],\n  "properties": {\n    "configuration": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": [\n        "columns"\n      ],\n      "properties": {\n        "operationColumn": {\n          "type": "object",\n          "additionalProperties": false,\n          "properties": {\n            "title": {\n              "type": "string"\n            },\n            "label": {\n              "type": "string"\n            },\n            "iconOnly": {\n              "type": "boolean",\n              "description": "Applies only to a single delete action (kind=delete) or fallback deletion: defaults to a trash icon inside a clickable container. Never applies the trash icon to other action kinds; they retain their semantic icons and button presentation. Set false for an explicitly requested text delete button.",\n              "default": true\n            },\n            "defaultDelete": {\n              "type": "boolean",\n              "description": "Fallback only. Omit actions to use it; it cannot be combined with explicit actions."\n            },\n            "actions": {\n              "type": "array",\n              "maxItems": 30,\n              "description": "The complete explicit row-action list for a dedicated operation column.",\n              "items": {\n                "$ref": "#/$defs/action"\n              }\n            }\n          }\n        },\n        "rowActions": {\n          "type": "array",\n          "minItems": 2,\n          "maxItems": 30,\n          "description": "Explicit current-item actions without a dedicated operation column. They render as one dropbar beside the first business field.",\n          "items": {\n            "$ref": "#/$defs/action"\n          }\n        },\n        "columns": {\n          "type": "array",\n          "minItems": 1,\n          "maxItems": 50,\n          "items": {\n            "type": "object",\n            "additionalProperties": false,\n            "properties": {\n              "field": {\n                "type": "string",\n                "minLength": 1,\n                "maxLength": 128\n              },\n              "title": {\n                "type": "string",\n                "minLength": 1,\n                "maxLength": 200\n              },\n              "id": {\n                "type": "string",\n                "minLength": 1,\n                "description": "Actual existing column ID to retain when updating this complete column composition."\n              },\n              "children": {\n                "type": "array",\n                "minItems": 1,\n                "maxItems": 30,\n                "items": {\n                  "$ref": "#/$defs/child"\n                }\n              }\n            },\n            "oneOf": [\n              {\n                "required": [\n                  "field"\n                ],\n                "not": {\n                  "required": [\n                    "children"\n                  ]\n                }\n              },\n              {\n                "required": [\n                  "title",\n                  "children"\n                ],\n                "not": {\n                  "required": [\n                    "field"\n                  ]\n                }\n              }\n            ]\n          }\n        }\n      }\n    }\n  },\n  "$defs": {\n    "action": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": [\n        "label"\n      ],\n      "properties": {\n        "label": {\n          "type": "string",\n          "minLength": 1,\n          "maxLength": 200\n        },\n        "kind": {\n          "type": "string",\n          "enum": [\n            "add",\n            "import",\n            "copy",\n            "move",\n            "delete",\n            "update",\n            "custom"\n          ]\n        },\n        "order": {\n          "type": "integer",\n          "minimum": 0,\n          "description": "Use only when the requirement explicitly specifies an action order."\n        }\n      }\n    },\n    "child": {\n      "type": "object",\n      "additionalProperties": false,\n      "required": [\n        "kind"\n      ],\n      "properties": {\n        "kind": {\n          "type": "string",\n          "enum": [\n            "field",\n            "control"\n          ]\n        },\n        "field": {\n          "type": "string",\n          "minLength": 1,\n          "maxLength": 128\n        },\n        "type": {\n          "type": "string",\n          "enum": [\n            "container",\n            "flex_grid",\n            "dropbar",\n            "heading",\n            "text-editor",\n            "picture",\n            "line",\n            "gap",\n            "action_button",\n            "icon",\n            "icon_list",\n            "alert",\n            "qrcode",\n            "barcode",\n            "list-qrcode",\n            "video-player",\n            "embed",\n            "document-embed"\n          ]\n        },\n        "label": {\n          "type": "string",\n          "minLength": 1,\n          "maxLength": 200\n        },\n        "text": {\n          "type": "string",\n          "minLength": 1,\n          "maxLength": 200,\n          "description": "Visible text for a heading."\n        },\n        "properties": {\n          "type": "array",\n          "description": "Schema-marked style or display-property overrides for kind=control."\n        },\n        "children": {\n          "type": "array",\n          "maxItems": 30,\n          "items": {\n            "$ref": "#/$defs/child"\n          }\n        }\n      },\n      "allOf": [\n        {\n          "if": {\n            "properties": {\n              "kind": {\n                "const": "field"\n              }\n            }\n          },\n          "then": {\n            "required": [\n              "field"\n            ],\n            "not": {\n              "required": [\n                "type"\n              ]\n            }\n          }\n        },\n        {\n          "if": {\n            "properties": {\n              "kind": {\n                "const": "control"\n              }\n            }\n          },\n          "then": {\n            "required": [\n              "type"\n            ],\n            "not": {\n              "required": [\n                "field"\n              ]\n            }\n          }\n        }\n      ]\n    }\n  }\n}';
var nativeSublistConfigureTableColumnsParameters = [{ "Name": "configuration", "ClrType": "System.Nullable`1[System.Text.Json.JsonElement]", "Description": null, "Optional": true, "DefaultValue": null }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeSublistConfigureTableColumnsTool = class _NativeSublistConfigureTableColumnsTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "sublist_configure_table_columns";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeSublistConfigureTableColumnsTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Sublist Table Columns";
  }
  get Description() {
    return "";
  }
  get InputSchemaJson() {
    return nativeSublistConfigureTableColumnsInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  get AgentContextType() {
    return this.bindings.SublistContextType;
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeSublistConfigureTableColumnsHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.ConfigureAsync(...args);
    return this.bindings.BindHandler(execute2, nativeSublistConfigureTableColumnsParameters);
  }
};
var nativeSublistConfigureTableColumnChildrenInputSchemaJson = `{
  "type":"object", "additionalProperties":false, "required":["placements"],
  "properties":{"placements":{"type":"array","minItems":1,"maxItems":30,"items":{"$ref":"#/$defs/placement"}}},
  "$defs":{
    "placement":{"type":"object","additionalProperties":false,"required":["children"],"oneOf":[{"required":["columnField"]},{"required":["columnId"]}],"properties":{
      "columnId":{"type":"string","minLength":1,"description":"Actual list-column ID, including the operation column; mutually exclusive with columnField."},
      "columnField":{"type":"string","minLength":1,"maxLength":128,"description":"The field that was used as this column's primary mapping in sublist_configure_table_columns."},
      "children":{"type":"array","minItems":1,"maxItems":30,"items":{"$ref":"#/$defs/child"}}
    }},
    "child":{"type":"object","additionalProperties":false,"required":["kind"],"properties":{
      "kind":{"type":"string","enum":["field","control"]},
      "field":{"type":"string","minLength":1,"maxLength":128},
      "type":{"type":"string","enum":["container","flex_grid","dropbar","heading","text-editor","picture","line","gap","action_button","icon","icon_list","alert","qrcode","barcode","list-qrcode","video-player","embed","document-embed"]},
      "label":{"type":"string","minLength":1,"maxLength":200},
      "text":{"type":"string","minLength":1,"maxLength":200,"description":"Visible text for a heading."},
      "properties":{"type":"array","description":"Schema-marked style or display-property overrides for kind=control."},
      "children":{"type":"array","maxItems":30,"items":{"$ref":"#/$defs/child"}}
    },
    "allOf":[
      {"if":{"properties":{"kind":{"const":"field"}}},"then":{"required":["field"],"not":{"required":["type"]}}},
      {"if":{"properties":{"kind":{"const":"control"}}},"then":{"required":["type"],"not":{"required":["field"]}}}
    ]}
  }
}`;
var nativeSublistConfigureTableColumnChildrenParameters = [{ "Name": "placements", "ClrType": "System.Text.Json.JsonElement", "Description": null, "Optional": false }, { "Name": "cancellationToken", "ClrType": "System.Threading.CancellationToken", "Description": null, "Optional": true }];
var NativeSublistConfigureTableColumnChildrenTool = class _NativeSublistConfigureTableColumnChildrenTool extends NativeAIBuilderTool {
  bindings;
  static ToolName = "sublist_configure_table_column_children";
  constructor(bindings) {
    super(createNativeBuilderToolPlatform(bindings.Base, bindings.Factory));
    this.bindings = bindings;
  }
  get Name() {
    return _NativeSublistConfigureTableColumnChildrenTool.ToolName;
  }
  get EventDisplayName() {
    return "Configure Sublist Table Column Children";
  }
  get Description() {
    return "Append approved children inside a dynamic Sublist table column selected by its primary field or actual columnId (including operation columns). ";
  }
  get InputSchemaJson() {
    return nativeSublistConfigureTableColumnChildrenInputSchemaJson;
  }
  CreateEventDescription(call) {
    return this.DescribeEvent(call, []);
  }
  get AgentContextType() {
    return this.bindings.SublistContextType;
  }
  CreateHandler(context) {
    const execution = this.bindings.GetExecutionBindings(context), handler = new NativeSublistConfigureTableColumnChildrenHandler(execution.ResourceCatalog, execution.AgentContext, execution);
    const execute2 = (...args) => handler.ConfigureAsync(...args);
    return this.bindings.BindHandler(execute2, nativeSublistConfigureTableColumnChildrenParameters);
  }
};
export { createNativeSublistCapturedSupport, getNativeSublistDefinition, isNativeSublistException, NativeCollectionConfigureChildrenHandler, nativeCollectionConfigureChildrenParameters, NativeCollectionConfigureChildrenTool, nativeCollectionConfigureChildrenInputSchema, NativeCollectionConfigureFieldDisplayHandler, nativeCollectionConfigureFieldDisplayParameters, NativeCollectionConfigureFieldDisplayTool, nativeCollectionConfigureFieldDisplayInputSchema, NativeCollectionSelectSampleHandler, NativeCollectionInitializeSelectedSampleHandler, NativeCollectionBindTemplateHandler, nativeCollectionSelectSampleParameters, nativeCollectionInitializeSelectedSampleParameters, nativeCollectionBindTemplateParameters, NativeCollectionSelectSampleTool, NativeCollectionInitializeSelectedSampleTool, NativeCollectionBindTemplateTool, nativeCollectionSelectSampleInputSchema, nativeCollectionBindTemplateInputSchema, NativeCollectionSceneConfigureHandler, nativeCollectionSceneConfigureParameters, NativeCollectionSceneConfigureTool, nativeCollectionSceneConfigureInputSchema, NativeSublistConfigureHandler, nativeSublistConfigureInputSchemaJson, nativeSublistConfigureParameters, NativeSublistConfigureTool, NativeSublistTableChildBuilder, NativeSublistConfigureLayoutHandler, nativeSublistConfigureLayoutInputSchemaJson, nativeSublistConfigureLayoutParameters, NativeSublistConfigureLayoutTool, NativeSublistValidateHandler, nativeSublistValidateInputSchemaJson, nativeSublistValidateParameters, NativeSublistValidateTool, NativeSublistSetFieldPropertiesHandler, nativeSublistSetFieldPropertiesInputSchemaJson, nativeSublistSetFieldPropertiesParameters, NativeSublistSetFieldPropertiesTool, NativeSublistConfigureTableColumnsHandler, NativeSublistConfigureTableColumnChildrenHandler, nativeSublistConfigureTableColumnsInputSchemaJson, nativeSublistConfigureTableColumnsParameters, NativeSublistConfigureTableColumnsTool, nativeSublistConfigureTableColumnChildrenInputSchemaJson, nativeSublistConfigureTableColumnChildrenParameters, NativeSublistConfigureTableColumnChildrenTool };
