import "./chunk-MILB6EIB-part24.js";
import { nativeListObject, nativeListEnumerable, anyNativeListSequence, mapNativeListSequence, concatNativeListSequence, filterSequence, singleNativeListSequence } from "./chunk-MILB6EIB-part11.js";
import { NativeChildRuntimeError, isBuilderWhitespace, nativePlanRefEquals, contentDigest, nativePlanRefJsonType, NativeJsonElement, emptyNativeContextScope, trimBuilderWhitespace, NativeJsonDocument, NativeJsonParseError } from "./chunk-MILB6EIB-part0.js";
import { NativeJsonDomObject, NativeJsonDomArray, NativeJsonDomNode, nativeJsonDomTypes, NativeJsonDomValue } from "./chunk-MILB6EIB-part7.js";
import { hashNativeDesignPlanValue, nativeDesignPlanHashPolicy, NativeFormJsonPointer } from "./chunk-MILB6EIB-part16.js";
import { nativeApplicationScopeEquals, nativeApplicationScopeJsonType } from "./chunk-MILB6EIB-part19.js";
import { NativeJsonDictionary, NativeJsonSerializerError } from "./chunk-MILB6EIB-part6.js";
import { nativeAppMenuNodeJsonType, nativeExternalResourceJsonType } from "./chunk-MILB6EIB-part23.js";
import { nativePermissionJsonTypes, getRequiredApplicationScopeFromToolContext } from "./chunk-MILB6EIB-part13.js";
import { compileNativeJsonSchemaRaw } from "./chunk-MILB6EIB-part3.js";
import { getNativeSchemaListDetails, permissionBlank } from "./chunk-MILB6EIB-part2.js";
import { NativeAppConfigurationSupport, nativeAppGroupDefinitionJsonType, nativeAppMetadataCategoryDefinitionJsonType, nativeAppTagCategoryDefinitionJsonType } from "./chunk-MILB6EIB-part22.js";
import { nativeDataListLayoutDefinitionJsonType, nativeContextScopeChainJsonType } from "./chunk-MILB6EIB-part15.js";
import { visitNativeControlToolTree } from "./chunk-MILB6EIB-part12.js";


// dist/core/domains/data-report/native-graph-schema.js
var nativeDataReportGraphSchemaBase = "https://schemas.yeeflow.com/ai-builder/";
var nativeDataReportGraphComponentFiles = /* @__PURE__ */ new Map([
  ["input", "datasource"],
  ["join", "merge"],
  ["append", "append"],
  ["group", "group-by"],
  ["filter", "data-filter"],
  ["map", "field-settings"],
  ["distinct", "remove-duplicate"],
  ["output", "data-output"],
  ["SequenceFlow", "sequence-flow"]
]);
var NativeDataReportGraphSchema = class {
  Root;
  Components;
  Primitives;
  constructor(Root, Components, Primitives) {
    this.Root = Root;
    this.Components = Components;
    this.Primitives = Primitives;
  }
  ComponentPath(stencil3) {
    return "schemas/datareport/components/" + this.Primitives.Dictionary.Get(nativeDataReportGraphComponentFiles, stencil3) + ".schema.json";
  }
  ValidateResource(resource8) {
    const validation5 = this.Evaluate(this.Root, resource8);
    if (this.Primitives.IsValid(validation5))
      return;
    const issues = [], shapes = nativeListObject(resource8).tryGetProperty("childshapes");
    if (shapes?.valueKind === "Array") {
      let index3 = 0;
      for (const shape2 of shapes.enumerateArray())
        issues.push(...this.ComponentIssues(shape2, index3++));
    }
    issues.push(...this.Describe(validation5, resource8, "", true));
    this.Throw(issues.length > 0 ? issues : this.Describe(validation5, resource8, ""));
  }
  ValidateComponent(shape2, index3) {
    const issues = Array.from(this.ComponentIssues(shape2, index3));
    if (issues.length > 0)
      this.Throw(issues);
  }
  ComponentIssues(shape2, index3) {
    const prefix4 = "/childshapes/" + this.Primitives.FormatCurrentCultureInt32(index3), stencil3 = this.Text(shape2, ["stencil", "id"]);
    const found = stencil3 === null ? null : this.Primitives.TryGetComponent(this.Components, stencil3);
    if (stencil3 === null || !found?.Found)
      return [`${prefix4}/stencil/id: unknown component type '${stencil3 ?? ""}'.`];
    const validation5 = this.Evaluate(found.Value, shape2);
    return this.Primitives.IsValid(validation5) ? [] : this.Describe(validation5, shape2, prefix4);
  }
  Evaluate(schema4, value3) {
    return this.Primitives.Evaluate(schema4, value3, { OutputFormat: "List" });
  }
  *Describe(validation5, value3, prefix4, skipComponentItems = false) {
    const p = this.Primitives;
    for (const detail of p.Details(validation5) ?? []) {
      if (p.IsValid(detail))
        continue;
      if (p.Errors(detail) === null)
        continue;
      const pointer2 = p.InstanceLocationToString(detail), evaluation = p.EvaluationPathToString(detail);
      if (skipComponentItems && pointer2.startsWith("/childshapes/") || evaluation.includes("/if/"))
        continue;
      let fieldContext = "";
      const segments2 = pointer2.split("/");
      if (segments2.length >= 4 && segments2[1] === "properties" && ["fields", "groups", "metrics", "dimensions"].includes(nativeListObject(segments2[2]))) {
        const parsed = p.TryParseInt32CurrentCultureInteger(nativeListObject(segments2[3]));
        if (parsed.Success) {
          const properties3 = value3.tryGetProperty("properties"), fields2 = properties3 === void 0 ? void 0 : properties3.tryGetProperty(nativeListObject(segments2[2]));
          if (fields2?.valueKind === "Array" && parsed.Value < fields2.getArrayLength()) {
            const field3 = p.GetArrayItem(fields2, parsed.Value);
            if (this.Text(value3, ["stencil", "id"]) === "map") {
              const excludedBranch = this.Text(field3, ["type"]) === "calculated" ? "/oneOf/1/" : "/oneOf/0/";
              if (evaluation.includes(excludedBranch))
                continue;
            }
            fieldContext = `, field '${this.Text(field3, ["id"]) ?? ""}' (${this.Text(field3, ["name"]) ?? ""})`;
          }
        }
      }
      const owner = prefix4.length === 0 ? "Resource" : `component '${this.Text(value3, ["id"]) ?? ""}' (${this.Text(value3, ["properties", "name"]) ?? ""}, ${this.Text(value3, ["stencil", "id"]) ?? ""})`;
      for (const [keyword, message2] of nativeListEnumerable(p.Errors(detail))) {
        if (keyword === "properties" || keyword === "items" || keyword === "oneOf" || keyword === "anyOf" || keyword === "allOf" || keyword === "if" || keyword === "then")
          continue;
        yield `${owner}${fieldContext}, ${prefix4}${pointer2} [${keyword ?? ""}]: ${message2 ?? ""}`;
      }
    }
  }
  Text(value3, path) {
    for (const part3 of path) {
      if (nativeListObject(value3).valueKind !== "Object")
        return null;
      const child2 = value3.tryGetProperty(part3);
      if (child2 === void 0)
        return null;
      value3 = child2;
    }
    return value3.valueKind === "String" ? value3.getString() : null;
  }
  Throw(issues) {
    const seen = /* @__PURE__ */ new Set(), selected = [];
    for (const issue4 of nativeListEnumerable(issues)) {
      if (seen.has(issue4))
        continue;
      seen.add(issue4);
      selected.push(issue4);
      if (selected.length === 20)
        break;
    }
    throw new NativeChildRuntimeError("ArgumentException", "Data Report Resource does not match its Schema: " + selected.join("; "));
  }
  static RemoveAuthoringAnnotations(node3) {
    if (node3 instanceof NativeJsonDomObject) {
      node3.remove("isFormula");
      for (const [, child2] of Array.from(node3))
        this.RemoveAuthoringAnnotations(child2);
    } else if (node3 instanceof NativeJsonDomArray)
      for (const child2 of node3)
        this.RemoveAuthoringAnnotations(child2);
  }
};

// dist/core/domains/app/native-app-settings-save-operation.js
var ns6 = "Akmii.AIBuilder.Engine.Execution.";
var text37 = { kind: "string" };
var long5 = { kind: "int64" };
var element16 = { kind: "json-element" };
var blank11 = (value3) => value3 === null || isBuilderWhitespace(value3);
var invalid44 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeAppSettingsSaveIdentity = class {
  TenantId;
  ChatId;
  AcceptedMessageId;
  UserId;
  Application;
  Section;
  ApprovedPlan;
  constructor(TenantId, ChatId, AcceptedMessageId, UserId, Application, Section, ApprovedPlan = null) {
    this.TenantId = TenantId;
    this.ChatId = ChatId;
    this.AcceptedMessageId = AcceptedMessageId;
    this.UserId = UserId;
    this.Application = Application;
    this.Section = Section;
    this.ApprovedPlan = ApprovedPlan;
  }
  get Key() {
    return hashNativeDesignPlanValue({
      TenantId: this.TenantId,
      ChatId: this.ChatId,
      UserId: this.UserId,
      Application: this.Application,
      Section: this.Section,
      Request: this.ApprovedPlan === null ? this.AcceptedMessageId.toString(10) : null,
      ApprovedPlan: this.ApprovedPlan
    }, identityKeyJsonType);
  }
  Validate() {
    if (this.TenantId <= 0n || this.ChatId <= 0n || this.AcceptedMessageId <= 0n || this.UserId <= 0n || nativeListObject(this.Application).AppId < 0 || blank11(this.Application.ListSetId) || !supportedSection(this.Section))
      invalid44("Settings saves require an accepted request, a trusted application and a supported section.");
  }
};
function supportedSection(section) {
  return section === "app-info" || section === "layout" || section === "styles" || section === "permissions" || section === "user-groups" || section === "metadata" || section === "tags";
}
function nativeAppSettingsSaveIdentityEquals(left, right) {
  return left === right || left !== null && right !== null && left.TenantId === right.TenantId && left.ChatId === right.ChatId && left.AcceptedMessageId === right.AcceptedMessageId && left.UserId === right.UserId && nativeApplicationScopeEquals(left.Application, right.Application) && left.Section === right.Section && nativePlanRefEquals(left.ApprovedPlan, right.ApprovedPlan);
}
var NativeAppSettingsSavePhase = { Prepared: 100n, Saving: 101n, Unknown: 102n, Saved: 103n, Abandoned: 104n };
var nativeAppSettingsSavePhaseJsonType = {
  kind: "clr-enum",
  name: ns6 + "AppSettingsSavePhase",
  enumName: "AppSettingsSavePhase",
  underlying: "int32",
  flags: false,
  fields: Object.entries(NativeAppSettingsSavePhase).map(([name, value3]) => ({ name, value: value3 })),
  converter: { allowStrings: false, allowNumbers: true, namingPolicy: "none" }
};
function definedPhase(phase) {
  return phase === NativeAppSettingsSavePhase.Prepared || phase === NativeAppSettingsSavePhase.Saving || phase === NativeAppSettingsSavePhase.Unknown || phase === NativeAppSettingsSavePhase.Saved || phase === NativeAppSettingsSavePhase.Abandoned;
}
var NativeAppSettingsSaveOperation = class _NativeAppSettingsSaveOperation {
  #hashContext;
  OperationId;
  Identity;
  OriginPlanId;
  OriginRunId;
  Input;
  PreparedDefinition;
  Bindings;
  InputHash;
  RequestHash;
  Phase;
  Version;
  Owner;
  Result;
  Verification;
  constructor(hashContext, values3) {
    this.#hashContext = hashContext;
    this.OperationId = values3.OperationId;
    this.Identity = values3.Identity;
    this.OriginPlanId = values3.OriginPlanId;
    this.OriginRunId = values3.OriginRunId;
    this.Input = values3.Input;
    this.PreparedDefinition = values3.PreparedDefinition;
    this.Bindings = values3.Bindings;
    this.InputHash = values3.InputHash;
    this.RequestHash = values3.RequestHash;
    this.Phase = values3.Phase === void 0 ? NativeAppSettingsSavePhase.Prepared : values3.Phase;
    this.Version = values3.Version === void 0 ? 1n : values3.Version;
    this.Owner = values3.Owner === void 0 ? null : values3.Owner;
    this.Result = values3.Result === void 0 ? null : values3.Result;
    this.Verification = values3.Verification === void 0 ? null : values3.Verification;
  }
  ValidatePrepared() {
    this.ValidateStored();
    if (this.Version !== 1n || this.Phase !== NativeAppSettingsSavePhase.Prepared)
      invalid44("A new settings operation must be prepared at version one.");
  }
  ValidateStored() {
    nativeListObject(this.Identity).Validate();
    if (this.OperationId <= 0n || this.OriginPlanId <= 0n || this.OriginRunId <= 0n || this.Version <= 0n || !definedPhase(this.Phase) || this.Input.valueKind !== "Object" || !definitionKind(this.PreparedDefinition.valueKind) || this.Bindings.valueKind !== "Array" || this.InputHash !== _NativeAppSettingsSaveOperation.HashInput(this.Input, this.#hashContext) || this.RequestHash !== hashNativeDesignPlanValue(this.PreparedDefinition, element16))
      invalid44("The prepared settings operation is invalid.");
    if (this.Phase === NativeAppSettingsSavePhase.Prepared || this.Phase === NativeAppSettingsSavePhase.Abandoned ? this.Owner !== null : blank11(this.Owner))
      invalid44("The settings operation ownership is invalid.");
    if (!this.HasValidReceipt)
      invalid44("The settings operation receipt is invalid.");
  }
  CanReplace(previous) {
    if (this.OperationId !== nativeListObject(previous).OperationId || !nativeAppSettingsSaveIdentityEquals(this.Identity, previous.Identity) || this.OriginPlanId !== previous.OriginPlanId || this.OriginRunId !== previous.OriginRunId || this.Version !== BigInt.asIntN(64, previous.Version + 1n) || this.InputHash !== previous.InputHash || this.RequestHash !== previous.RequestHash || this.InputHash !== _NativeAppSettingsSaveOperation.HashInput(this.Input, this.#hashContext) || this.RequestHash !== hashNativeDesignPlanValue(this.PreparedDefinition, element16) || hashNativeDesignPlanValue(this.Bindings, element16) !== hashNativeDesignPlanValue(previous.Bindings, element16))
      return false;
    let transition = false;
    if (previous.Phase === NativeAppSettingsSavePhase.Prepared && this.Phase === NativeAppSettingsSavePhase.Saving)
      transition = !blank11(this.Owner);
    else if (previous.Phase === NativeAppSettingsSavePhase.Prepared && this.Phase === NativeAppSettingsSavePhase.Abandoned)
      transition = this.Owner === null;
    else if (previous.Phase === NativeAppSettingsSavePhase.Saving && this.Phase === NativeAppSettingsSavePhase.Unknown)
      transition = this.Owner === previous.Owner;
    else if ((previous.Phase === NativeAppSettingsSavePhase.Saving || previous.Phase === NativeAppSettingsSavePhase.Unknown) && this.Phase === NativeAppSettingsSavePhase.Saved)
      transition = this.Owner === previous.Owner;
    return transition && this.HasValidReceipt;
  }
  get HasValidReceipt() {
    switch (this.Phase) {
      case NativeAppSettingsSavePhase.Saved:
        return this.Result !== null && this.Result.valueKind === "Object" && (this.Verification === "HostAcknowledged" || this.Verification === "ReadVerified");
      case NativeAppSettingsSavePhase.Abandoned:
        return this.Result === null && this.Verification === "NotWritten";
      default:
        return this.Result === null && this.Verification === null;
    }
  }
  static HashInput(input2, hashContext) {
    function canonical(node4) {
      if (node4 instanceof NativeJsonDomObject) {
        return new NativeJsonDomObject((function* () {
          const ordered2 = [...node4].sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0);
          for (const [key2, value3] of ordered2)
            yield [key2, canonical(value3)];
        })(), void 0, hashContext);
      }
      if (node4 instanceof NativeJsonDomArray)
        return new NativeJsonDomArray(Array.from(node4, canonical), void 0, hashContext);
      return node4?.deepClone() ?? null;
    }
    const node3 = canonical(NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, hashContext));
    return contentDigest(node3 === null ? "null" : node3.toJsonString(nativeDesignPlanHashPolicy));
  }
};
function definitionKind(kind3) {
  return kind3 === "Object" || kind3 === "Array";
}
var NativeAppSettingsApplicationWrite = class {
  Id;
  TenantId;
  Application;
  Version;
  Pending;
  Writer;
  WriterRunId;
  WriterTaskLease;
  constructor(Id, TenantId, Application, Version = 1n, Pending = null, Writer = null, WriterRunId = null, WriterTaskLease = null) {
    this.Id = Id;
    this.TenantId = TenantId;
    this.Application = Application;
    this.Version = Version;
    this.Pending = Pending;
    this.Writer = Writer;
    this.WriterRunId = WriterRunId;
    this.WriterTaskLease = WriterTaskLease;
  }
  get Key() {
    return hashNativeDesignPlanValue({ TenantId: this.TenantId, Application: this.Application }, applicationKeyJsonType);
  }
  Validate() {
    if (this.Id <= 0n || this.TenantId <= 0n || nativeListObject(this.Application).AppId < 0 || blank11(this.Application.ListSetId) || this.Version < 1n || (this.Writer === null ? this.WriterRunId !== null || this.WriterTaskLease !== null : blank11(this.Writer) || this.WriterRunId === null || this.WriterRunId <= 0n || this.Pending === null) || this.Pending !== null && (this.Pending.TenantId !== this.TenantId || !nativeApplicationScopeEquals(this.Pending.Application, this.Application)))
      invalid44("The application settings write ownership is invalid.");
    this.Pending?.Validate();
  }
  CanReplace(previous) {
    return this.Id === nativeListObject(previous).Id && this.TenantId === previous.TenantId && nativeApplicationScopeEquals(this.Application, previous.Application) && this.Version === BigInt.asIntN(64, previous.Version + 1n);
  }
};
var NativeAppSettingsPreparedBatch = class {
  Definition;
  Bindings;
  constructor(Definition, Bindings) {
    this.Definition = Definition;
    this.Bindings = Bindings;
  }
};
var identityKeyJsonType = { kind: "object", name: ns6 + "AppSettingsSaveIdentity.Key.Projection", members: [
  { name: "TenantId", type: long5 },
  { name: "ChatId", type: long5 },
  { name: "UserId", type: long5 },
  { name: "Application", type: nativeApplicationScopeJsonType },
  { name: "Section", type: text37 },
  { name: "Request", type: text37 },
  { name: "ApprovedPlan", type: nativePlanRefJsonType }
] };
var applicationKeyJsonType = { kind: "object", name: ns6 + "AppSettingsApplicationWrite.Key.Projection", members: [
  { name: "TenantId", type: long5 },
  { name: "Application", type: nativeApplicationScopeJsonType }
] };
var nativeAppSettingsSaveIdentityJsonType = { kind: "object", name: ns6 + "AppSettingsSaveIdentity", constructorParameters: true, members: [
  ...["TenantId", "ChatId", "AcceptedMessageId", "UserId"].map((name) => ({ name, type: long5 })),
  { name: "Application", type: nativeApplicationScopeJsonType },
  { name: "Section", type: text37 },
  { name: "ApprovedPlan", type: nativePlanRefJsonType, defaultValue: null },
  { name: "Key", type: text37, readOnly: true, ignore: "always" }
] };
var nativeAppSettingsSaveOperationJsonType = { kind: "object", name: ns6 + "AppSettingsSaveOperation", members: [
  { name: "OperationId", type: long5, required: true },
  { name: "Identity", type: nativeAppSettingsSaveIdentityJsonType, required: true },
  { name: "OriginPlanId", type: long5, required: true },
  { name: "OriginRunId", type: long5, required: true },
  { name: "Input", type: element16, required: true },
  { name: "PreparedDefinition", type: element16, required: true },
  { name: "Bindings", type: element16, required: true },
  { name: "InputHash", type: text37, required: true },
  { name: "RequestHash", type: text37, required: true },
  { name: "Phase", type: nativeAppSettingsSavePhaseJsonType, defaultValue: NativeAppSettingsSavePhase.Prepared },
  { name: "Version", type: long5, defaultValue: 1n },
  { name: "Owner", type: text37, defaultValue: null },
  { name: "Result", type: { kind: "json-element", nullable: true }, defaultValue: null },
  { name: "Verification", type: text37, defaultValue: null }
] };
var nativeAppSettingsApplicationWriteJsonType = { kind: "object", name: ns6 + "AppSettingsApplicationWrite", constructorParameters: true, members: [
  { name: "Id", type: long5 },
  { name: "TenantId", type: long5 },
  { name: "Application", type: nativeApplicationScopeJsonType },
  { name: "Version", type: long5, defaultValue: 1n },
  { name: "Pending", type: nativeAppSettingsSaveIdentityJsonType, defaultValue: null },
  { name: "Writer", type: text37, defaultValue: null },
  { name: "WriterRunId", type: { kind: "int64", nullable: true }, defaultValue: null },
  { name: "WriterTaskLease", type: text37, defaultValue: null },
  { name: "Key", type: text37, readOnly: true, ignore: "always" }
] };
var nativeAppSettingsPreparedBatchJsonType = {
  kind: "object",
  name: ns6 + "AppSettingsPreparedBatch",
  constructorParameters: true,
  members: [{ name: "Definition", type: element16 }, { name: "Bindings", type: element16 }]
};

// dist/core/domains/app/native-app-settings-models.js
var createNativeAppAppearanceDefinition = (values3 = {}) => ({
  GlobalColors: null,
  GlobalFonts: null,
  CustomColors: null,
  CustomFonts: null,
  Appearance: null,
  NavigatorMenu: null,
  ...values3
});
var createNativeAppSystemColors = (values3 = {}) => ({
  Accent: null,
  Text: null,
  Background: null,
  ...values3
});
var createNativeAppSystemFonts = (values3 = {}) => ({
  Text: null,
  Primary: null,
  Secondary: null,
  Accent: null,
  ...values3
});
var createNativeAppCustomColor = (values3 = {}) => ({
  Id: "",
  Label: "",
  Value: "",
  ...values3
});
var createNativeAppCustomFont = (values3 = {}) => ({
  Id: "",
  Label: "",
  Value: null,
  ...values3
});
var createNativeAppAppearanceTypography = (values3 = {}) => ({
  Size: null,
  Sizeu: null,
  Lh: null,
  Lhu: null,
  Ls: null,
  Lsu: null,
  Fam: null,
  Wei: null,
  Tf: null,
  Sty: null,
  Dec: null,
  ...values3
});
var createNativeAppHeaderAppearance = (values3 = {}) => ({
  Height: null,
  HideIcon: null,
  HideTitle: null,
  Ty: null,
  Color: null,
  Bgc: null,
  Border: null,
  ...values3
});
var createNativeAppNavigationAppearance = (values3 = {}) => ({
  Position: null,
  Color: null,
  Bgc: null,
  Border: null,
  Hover: null,
  Active: null,
  ...values3
});
var createNativeAppNavigationItemAppearance = (values3 = {}) => ({
  Color: null,
  BgColor: null,
  Border: null,
  ...values3
});
var createNativeAppAppearanceRadius = (values3 = {}) => ({
  Radius: null,
  RadiusUnit: null,
  ...values3
});
var createNativeAppAppearanceBorder = (values3 = {}) => ({
  ...createNativeAppAppearanceRadius(),
  Type: null,
  Width: null,
  Widthu: null,
  Color: null,
  ...values3
});
var createNativeAppHeaderBorder = (values3 = {}) => ({
  ...createNativeAppAppearanceBorder(),
  BoxShadow: null,
  ...values3
});
var createNativeAppAppearanceShadow = (values3 = {}) => ({
  Color: null,
  X: null,
  Y: null,
  Blur: null,
  Spread: null,
  Position: null,
  ...values3
});
var createNativeAppLayoutDefinition = (values3 = {}) => ({
  CustomCss: null,
  Sort: null,
  SortVer: null,
  Closeautoadd: null,
  Attrs: new NativeJsonDictionary({ kind: "json-element" }),
  OtherProperties: new NativeJsonDictionary({ kind: "json-element" }),
  ...values3
});
var createNativeAppStylesDefinition = (values3 = {}) => ({
  ControlDefaultId: null,
  Primary: createNativeAppGlobalColor(),
  Secondary: createNativeAppGlobalColor(),
  Neutral: createNativeAppGlobalColor(),
  Typography: createNativeAppGlobalTypography(),
  ...values3
});
var createNativeAppGlobalColor = (values3 = {}) => ({
  Value: "",
  ValueStop: null,
  Hue: null,
  Lightmodel: "Luminance",
  ...values3
});
var createNativeAppGlobalTypography = (values3 = {}) => ({
  Fontfamily: null,
  Basevalue: 0,
  Scale: "",
  Lineheight: 0,
  Fontweight: null,
  ...values3
});
var createNativeAppInfoChanges = (values3 = {}) => ({
  Title: null,
  Description: null,
  IconUrl: null,
  ...values3
});
var createNativeAppLayoutChanges = (values3 = {}) => ({
  Attrs: null,
  Sort: null,
  SortVer: null,
  Closeautoadd: null,
  CustomCss: null,
  DefaultLabels: null,
  ReorderMenus: null,
  RemoveEmptyMenuGroupIds: null,
  ...values3
});
var createNativeAppStylesChanges = (values3 = {}) => ({
  Primary: null,
  Secondary: null,
  Neutral: null,
  Typography: null,
  ControlDefaultId: null,
  ...values3
});
var createNativeAppGlobalColorChange = (values3 = {}) => ({
  Value: null,
  ValueStop: new NativeJsonElement(),
  Hue: null,
  Lightmodel: null,
  ...values3
});
var createNativeAppGlobalTypographyChange = (values3 = {}) => ({
  Fontfamily: null,
  Basevalue: null,
  Scale: null,
  Lineheight: null,
  Fontweight: null,
  ...values3
});
var createNativeAppPermissionsChanges = (values3 = {}) => ({
  Manage: null,
  Write: null,
  Read: null,
  ...values3
});
var NativeAppAppearanceDefaultLabels = class {
  Color1;
  Color2;
  Font1;
  Font2;
  constructor(Color1, Color2, Font1, Font2) {
    this.Color1 = Color1;
    this.Color2 = Color2;
    this.Font1 = Font1;
    this.Font2 = Font2;
  }
};
var nativeAppAppearanceDefinitionJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAppearanceDefinition", members: [] };
var nativeAppSystemColorsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppSystemColors", members: [] };
var nativeAppSystemFontsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppSystemFonts", members: [] };
var nativeAppCustomColorJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppCustomColor", members: [] };
var nativeAppCustomFontJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppCustomFont", members: [] };
var nativeAppAppearanceTypographyJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAppearanceTypography", members: [] };
var nativeAppHeaderAppearanceJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppHeaderAppearance", members: [] };
var nativeAppNavigationAppearanceJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppNavigationAppearance", members: [] };
var nativeAppNavigationItemAppearanceJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppNavigationItemAppearance", members: [] };
var nativeAppAppearanceRadiusJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAppearanceRadius", members: [] };
var nativeAppAppearanceBorderJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAppearanceBorder", members: [] };
var nativeAppHeaderBorderJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppHeaderBorder", members: [] };
var nativeAppAppearanceShadowJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAppearanceShadow", members: [] };
var nativeAppLayoutDefinitionJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppLayoutDefinition", members: [] };
var nativeAppStylesDefinitionJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppStylesDefinition", members: [] };
var nativeAppGlobalColorJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppGlobalColor", members: [] };
var nativeAppGlobalTypographyJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppGlobalTypography", members: [] };
var nativeAppInfoChangesJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppInfoChanges", members: [], disallow: true };
var nativeAppLayoutChangesJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppLayoutChanges", members: [], disallow: true };
var nativeAppStylesChangesJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppStylesChanges", members: [], disallow: true };
var nativeAppGlobalColorChangeJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppGlobalColorChange", members: [], disallow: true };
var nativeAppGlobalTypographyChangeJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppGlobalTypographyChange", members: [], disallow: true };
var nativeAppPermissionsChangesJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppPermissionsChanges", members: [], disallow: true };
var nativeAppAppearanceDefaultLabelsJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Context.AppAppearanceDefaultLabels", members: [], disallow: true, constructorParameters: true };
Object.assign(nativeAppAppearanceDefinitionJsonType, { members: [
  { name: "GlobalColors", type: nativeAppSystemColorsJsonType, jsonName: "GlobalColors", ignore: "null" },
  { name: "GlobalFonts", type: nativeAppSystemFontsJsonType, jsonName: "GlobalFonts", ignore: "null" },
  { name: "CustomColors", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeAppCustomColorJsonType }, jsonName: "CustomColors", ignore: "null" },
  { name: "CustomFonts", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeAppCustomFontJsonType }, jsonName: "CustomFonts", ignore: "null" },
  { name: "Appearance", type: nativeAppHeaderAppearanceJsonType, jsonName: "appearance", ignore: "null" },
  { name: "NavigatorMenu", type: nativeAppNavigationAppearanceJsonType, jsonName: "navigator-menu", ignore: "null" }
] });
Object.assign(nativeAppSystemColorsJsonType, { members: [
  { name: "Accent", type: { kind: "string" }, jsonName: "accent", ignore: "null" },
  { name: "Text", type: { kind: "string" }, jsonName: "text", ignore: "null" },
  { name: "Background", type: { kind: "string" }, jsonName: "background", ignore: "null" }
] });
Object.assign(nativeAppSystemFontsJsonType, { members: [
  { name: "Text", type: nativeAppAppearanceTypographyJsonType, jsonName: "text", ignore: "null" },
  { name: "Primary", type: nativeAppAppearanceTypographyJsonType, jsonName: "primary", ignore: "null" },
  { name: "Secondary", type: nativeAppAppearanceTypographyJsonType, jsonName: "secondary", ignore: "null" },
  { name: "Accent", type: nativeAppAppearanceTypographyJsonType, jsonName: "accent", ignore: "null" }
] });
Object.assign(nativeAppCustomColorJsonType, { members: [
  { name: "Id", type: { kind: "string" }, jsonName: "id", ignore: "null", defaultValue: "" },
  { name: "Label", type: { kind: "string" }, jsonName: "label", ignore: "null", defaultValue: "" },
  { name: "Value", type: { kind: "string" }, jsonName: "value", ignore: "null", defaultValue: "" }
] });
Object.assign(nativeAppCustomFontJsonType, { members: [
  { name: "Id", type: { kind: "string" }, jsonName: "id", ignore: "null", defaultValue: "" },
  { name: "Label", type: { kind: "string" }, jsonName: "label", ignore: "null", defaultValue: "" },
  { name: "Value", type: nativeAppAppearanceTypographyJsonType, jsonName: "value", ignore: "null" }
] });
Object.assign(nativeAppAppearanceTypographyJsonType, { members: [
  { name: "Size", type: { kind: "json-element", nullable: true }, jsonName: "size", ignore: "null" },
  { name: "Sizeu", type: { kind: "json-element", nullable: true }, jsonName: "sizeu", ignore: "null" },
  { name: "Lh", type: { kind: "json-element", nullable: true }, jsonName: "lh", ignore: "null" },
  { name: "Lhu", type: { kind: "json-element", nullable: true }, jsonName: "lhu", ignore: "null" },
  { name: "Ls", type: { kind: "json-element", nullable: true }, jsonName: "ls", ignore: "null" },
  { name: "Lsu", type: { kind: "json-element", nullable: true }, jsonName: "lsu", ignore: "null" },
  { name: "Fam", type: { kind: "string" }, jsonName: "fam", ignore: "null" },
  { name: "Wei", type: { kind: "string" }, jsonName: "wei", ignore: "null" },
  { name: "Tf", type: { kind: "string" }, jsonName: "tf", ignore: "null" },
  { name: "Sty", type: { kind: "string" }, jsonName: "sty", ignore: "null" },
  { name: "Dec", type: { kind: "string" }, jsonName: "dec", ignore: "null" }
] });
Object.assign(nativeAppHeaderAppearanceJsonType, { members: [
  { name: "Height", type: { kind: "double", nullable: true }, jsonName: "height", ignore: "null" },
  { name: "HideIcon", type: { kind: "boolean", nullable: true }, jsonName: "hideIcon", ignore: "null" },
  { name: "HideTitle", type: { kind: "boolean", nullable: true }, jsonName: "hideTitle", ignore: "null" },
  { name: "Ty", type: { kind: "json-element", nullable: true }, jsonName: "ty", ignore: "null" },
  { name: "Color", type: { kind: "string" }, jsonName: "color", ignore: "null" },
  { name: "Bgc", type: { kind: "string" }, jsonName: "bgc", ignore: "null" },
  { name: "Border", type: nativeAppHeaderBorderJsonType, jsonName: "border", ignore: "null" }
] });
Object.assign(nativeAppNavigationAppearanceJsonType, { members: [
  { name: "Position", type: { kind: "string" }, jsonName: "position", ignore: "null" },
  { name: "Color", type: { kind: "string" }, jsonName: "color", ignore: "null" },
  { name: "Bgc", type: { kind: "string" }, jsonName: "bgc", ignore: "null" },
  { name: "Border", type: nativeAppAppearanceBorderJsonType, jsonName: "border", ignore: "null" },
  { name: "Hover", type: nativeAppNavigationItemAppearanceJsonType, jsonName: "hover", ignore: "null" },
  { name: "Active", type: nativeAppNavigationItemAppearanceJsonType, jsonName: "active", ignore: "null" }
] });
Object.assign(nativeAppNavigationItemAppearanceJsonType, { members: [
  { name: "Color", type: { kind: "string" }, jsonName: "color", ignore: "null" },
  { name: "BgColor", type: { kind: "string" }, jsonName: "bgColor", ignore: "null" },
  { name: "Border", type: nativeAppAppearanceRadiusJsonType, jsonName: "border", ignore: "null" }
] });
Object.assign(nativeAppAppearanceRadiusJsonType, { members: [
  { name: "Radius", type: { kind: "json-element", nullable: true }, jsonName: "radius", ignore: "null" },
  { name: "RadiusUnit", type: { kind: "json-element", nullable: true }, jsonName: "radiusUnit", ignore: "null" }
] });
Object.assign(nativeAppAppearanceBorderJsonType, { members: [
  ...nativeAppAppearanceRadiusJsonType.members,
  { name: "Type", type: { kind: "string" }, jsonName: "type", ignore: "null" },
  { name: "Width", type: { kind: "json-element", nullable: true }, jsonName: "width", ignore: "null" },
  { name: "Widthu", type: { kind: "json-element", nullable: true }, jsonName: "widthu", ignore: "null" },
  { name: "Color", type: { kind: "string" }, jsonName: "color", ignore: "null" }
] });
Object.assign(nativeAppHeaderBorderJsonType, { members: [
  ...nativeAppAppearanceBorderJsonType.members,
  { name: "BoxShadow", type: nativeAppAppearanceShadowJsonType, jsonName: "boxShadow" }
] });
Object.assign(nativeAppAppearanceShadowJsonType, { members: [
  { name: "Color", type: { kind: "string" }, jsonName: "color", ignore: "null" },
  { name: "X", type: { kind: "double", nullable: true }, jsonName: "x", ignore: "null" },
  { name: "Y", type: { kind: "double", nullable: true }, jsonName: "y", ignore: "null" },
  { name: "Blur", type: { kind: "double", nullable: true }, jsonName: "blur", ignore: "null" },
  { name: "Spread", type: { kind: "double", nullable: true }, jsonName: "spread", ignore: "null" },
  { name: "Position", type: { kind: "string" }, jsonName: "position", ignore: "null" }
] });
Object.assign(nativeAppLayoutDefinitionJsonType, { members: [
  { name: "CustomCss", type: { kind: "string" }, jsonName: "customcss", ignore: "null" },
  { name: "Sort", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeAppMenuNodeJsonType }, jsonName: "sort", ignore: "null" },
  { name: "SortVer", type: { kind: "int32", nullable: true }, jsonName: "sortVer", ignore: "null" },
  { name: "Closeautoadd", type: { kind: "boolean", nullable: true }, jsonName: "closeautoadd", ignore: "null" },
  { name: "Attrs", type: { kind: "dictionary", collection: "System.Collections.Generic.Dictionary`2", value: { kind: "json-element" }, comparer: "ordinal" }, jsonName: "attrs", defaultValue: new NativeJsonDictionary({ kind: "json-element" }) }
], extensionData: "OtherProperties", extensionDataDefault: new NativeJsonDictionary({ kind: "json-element" }) });
Object.assign(nativeAppStylesDefinitionJsonType, { members: [
  { name: "ControlDefaultId", type: { kind: "string" }, jsonName: "controlDefaultId", ignore: "null" },
  { name: "Primary", type: nativeAppGlobalColorJsonType, jsonName: "primary", defaultValue: createNativeAppGlobalColor() },
  { name: "Secondary", type: nativeAppGlobalColorJsonType, jsonName: "secondary", defaultValue: createNativeAppGlobalColor() },
  { name: "Neutral", type: nativeAppGlobalColorJsonType, jsonName: "neutral", defaultValue: createNativeAppGlobalColor() },
  { name: "Typography", type: nativeAppGlobalTypographyJsonType, jsonName: "typography", defaultValue: createNativeAppGlobalTypography() }
] });
Object.assign(nativeAppGlobalColorJsonType, { members: [
  { name: "Value", type: { kind: "string" }, jsonName: "value", defaultValue: "" },
  { name: "ValueStop", type: { kind: "json-element", nullable: true }, jsonName: "valueStop", ignore: "null" },
  { name: "Hue", type: { kind: "double", nullable: true }, jsonName: "hue", ignore: "null" },
  { name: "Lightmodel", type: { kind: "string" }, jsonName: "lightmodel", defaultValue: "Luminance" }
] });
Object.assign(nativeAppGlobalTypographyJsonType, { members: [
  { name: "Fontfamily", type: { kind: "string" }, jsonName: "fontfamily", ignore: "null" },
  { name: "Basevalue", type: { kind: "int32" }, jsonName: "basevalue" },
  { name: "Scale", type: { kind: "string" }, jsonName: "scale", defaultValue: "" },
  { name: "Lineheight", type: { kind: "double" }, jsonName: "lineheight" },
  { name: "Fontweight", type: { kind: "string" }, jsonName: "fontweight", ignore: "null" }
] });
Object.assign(nativeAppInfoChangesJsonType, { members: [
  { name: "Title", type: { kind: "string" }, jsonName: "Title", ignore: "null" },
  { name: "Description", type: { kind: "string" }, jsonName: "Description", ignore: "null" },
  { name: "IconUrl", type: { kind: "string" }, jsonName: "IconUrl", ignore: "null" }
] });
Object.assign(nativeAppLayoutChangesJsonType, { members: [
  { name: "Attrs", type: nativeAppAppearanceDefinitionJsonType, jsonName: "attrs", ignore: "null" },
  { name: "Sort", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeAppMenuNodeJsonType }, jsonName: "sort", ignore: "null" },
  { name: "SortVer", type: { kind: "int32", nullable: true }, jsonName: "sortVer", ignore: "null" },
  { name: "Closeautoadd", type: { kind: "boolean", nullable: true }, jsonName: "closeautoadd", ignore: "null" },
  { name: "CustomCss", type: { kind: "string" }, jsonName: "customcss", ignore: "null" },
  { name: "DefaultLabels", type: nativeAppAppearanceDefaultLabelsJsonType, jsonName: "defaultLabels", ignore: "null" },
  { name: "ReorderMenus", type: { kind: "boolean", nullable: true }, jsonName: "reorderMenus", ignore: "null" },
  { name: "RemoveEmptyMenuGroupIds", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: { kind: "string" } }, jsonName: "removeEmptyMenuGroupIds", ignore: "null" }
] });
Object.assign(nativeAppStylesChangesJsonType, { members: [
  { name: "Primary", type: nativeAppGlobalColorChangeJsonType, jsonName: "primary", ignore: "null" },
  { name: "Secondary", type: nativeAppGlobalColorChangeJsonType, jsonName: "secondary", ignore: "null" },
  { name: "Neutral", type: nativeAppGlobalColorChangeJsonType, jsonName: "neutral", ignore: "null" },
  { name: "Typography", type: nativeAppGlobalTypographyChangeJsonType, jsonName: "typography", ignore: "null" },
  { name: "ControlDefaultId", type: { kind: "string" }, jsonName: "controlDefaultId", ignore: "null" }
] });
Object.assign(nativeAppGlobalColorChangeJsonType, { members: [
  { name: "Value", type: { kind: "string" }, jsonName: "value", ignore: "null" },
  { name: "ValueStop", type: { kind: "json-element" }, jsonName: "valueStop", ignore: "default" },
  { name: "Hue", type: { kind: "double", nullable: true }, jsonName: "hue", ignore: "null" },
  { name: "Lightmodel", type: { kind: "string" }, jsonName: "lightmodel", ignore: "null" }
] });
Object.assign(nativeAppGlobalTypographyChangeJsonType, { members: [
  { name: "Fontfamily", type: { kind: "string" }, jsonName: "fontfamily", ignore: "null" },
  { name: "Basevalue", type: { kind: "int32", nullable: true }, jsonName: "basevalue", ignore: "null" },
  { name: "Scale", type: { kind: "string" }, jsonName: "scale", ignore: "null" },
  { name: "Lineheight", type: { kind: "double", nullable: true }, jsonName: "lineheight", ignore: "null" },
  { name: "Fontweight", type: { kind: "string" }, jsonName: "fontweight", ignore: "null" }
] });
Object.assign(nativeAppPermissionsChangesJsonType, { members: [
  { name: "Manage", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativePermissionJsonTypes.AppPermissionIdentity }, jsonName: "Manage", ignore: "null" },
  { name: "Write", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativePermissionJsonTypes.AppPermissionIdentity }, jsonName: "Write", ignore: "null" },
  { name: "Read", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativePermissionJsonTypes.AppPermissionIdentity }, jsonName: "Read", ignore: "null" }
] });
Object.assign(nativeAppAppearanceDefaultLabelsJsonType, { members: [
  { name: "Color1", type: { kind: "string" }, jsonName: "color1" },
  { name: "Color2", type: { kind: "string" }, jsonName: "color2" },
  { name: "Font1", type: { kind: "string" }, jsonName: "font1" },
  { name: "Font2", type: { kind: "string" }, jsonName: "font2" }
] });
var NativeAppCreateResult = class {
  AppId;
  ListSetId;
  Name;
  constructor(AppId, ListSetId, Name) {
    this.AppId = AppId;
    this.ListSetId = ListSetId;
    this.Name = Name;
  }
};
var nativeAppCreateResultJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.HostServices.AppCreateResult", constructorParameters: true, members: [
  { name: "AppId", type: { kind: "int32" } },
  { name: "ListSetId", type: { kind: "string" } },
  { name: "Name", type: { kind: "string" } }
] };

// dist/core/domains/app/native-app-settings-persistence-support.js
function objects7(nodes2) {
  const source3 = nativeListEnumerable(nodes2);
  return (function* () {
    for (const item3 of source3)
      if (item3 instanceof NativeJsonDomObject)
        yield item3;
  })();
}
var invalid45 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var validation3 = (message2) => {
  throw new NativeChildRuntimeError("AIBuilderValidationException", message2, "AI_INVALID_REQUEST");
};
var NativeAppStylesPersistence = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Find(themes, scope) {
    const matches7 = [];
    for (const theme of nativeListEnumerable(themes))
      if (nativeListObject(theme).ID === nativeListObject(scope).AppCategory)
        matches7.push(theme);
    if (matches7.length > 1 || matches7.some((theme) => nativeListObject(theme).Type !== 0))
      invalid45("The application Master theme identity is ambiguous or has another type.");
    return this.Primitives.SingleOrDefault(matches7);
  }
  Project(theme) {
    const config4 = theme?.Config == null ? null : this.Primitives.Deserialize(theme.Config, this.Primitives.StylesType, "context");
    if (config4 === null)
      return null;
    let id11 = null;
    const ext = nativeListObject(theme).Ext;
    if (ext?.valueKind === "Object") {
      const value3 = ext.tryGetProperty("controlDefaultId");
      if (value3 !== void 0) {
        if (value3.valueKind !== "String" && value3.valueKind !== "Null")
          invalid45("Master Ext.controlDefaultId must be a string.");
        id11 = value3.getString();
      }
    }
    return { ...config4, ControlDefaultId: id11 };
  }
};
var NativeAppAppearanceAssembly = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Assemble(configuration2, defaultLabels, existing, schema4) {
    const keys = ["color1", "color2", "font1", "font2"];
    if (defaultLabels.valueKind !== "Object" || [...defaultLabels.enumerateObject()].length !== 4 || keys.some((key2) => {
      const label = defaultLabels.tryGetProperty(key2);
      return label === void 0 || label.valueKind !== "String" || isBuilderWhitespace(nativeListObject(label.getString()));
    }))
      validation3("defaultLabels must contain runtime translations of color1, color2, font1 and font2.");
    const color1 = nativeListObject(defaultLabels.getProperty("color1").getString()), color2 = nativeListObject(defaultLabels.getProperty("color2").getString());
    const font1 = nativeListObject(defaultLabels.getProperty("font1").getString()), font2 = nativeListObject(defaultLabels.getProperty("font2").getString());
    const result3 = nativeListObject(NativeJsonDomNode.parse(configuration2.getRawText(), void 0, {}, this.Primitives.HashContext)).asObject();
    if (result3.count === 0)
      validation3("At least one appearance property is required.");
    if (result3.get("CustomColors") === null && (result3.containsKey("CustomColors") || (existing?.CustomColors?.length ?? 0) === 0))
      result3.set("CustomColors", new NativeJsonDomArray());
    if (result3.get("CustomFonts") === null && (result3.containsKey("CustomFonts") || (existing?.CustomFonts?.length ?? 0) === 0))
      result3.set("CustomFonts", new NativeJsonDomArray());
    for (const key2 of ["CustomColors", "CustomFonts"]) {
      const collection = result3.get(key2);
      if (collection instanceof NativeJsonDomArray) {
        for (const item3 of collection)
          if (item3 instanceof NativeJsonDomObject && !item3.containsKey("id"))
            item3.set("id", NativeJsonDomNode.convertFromValue(this.Primitives.NewGuidToString(), nativeJsonDomTypes.string));
      }
    }
    const colors = result3.get("CustomColors");
    if (colors instanceof NativeJsonDomArray && (colors.count === 0 || (existing?.CustomColors?.length ?? 0) === 0)) {
      for (const entry of [{ Id: "extra-color-2", Label: color2, Value: "#F61515" }, { Id: "extra-color-1", Label: color1, Value: "#F9C434" }])
        if (!anyNativeListSequence(objects7(colors), (item3) => item3.get("id")?.getValue(nativeJsonDomTypes.string) === entry.Id))
          colors.insert(0, new NativeJsonDomObject([
            ["id", NativeJsonDomNode.convertFromValue(entry.Id, nativeJsonDomTypes.string)],
            ["label", NativeJsonDomNode.convertFromValue(entry.Label, nativeJsonDomTypes.string)],
            ["value", NativeJsonDomNode.convertFromValue(entry.Value, nativeJsonDomTypes.string)]
          ], void 0, this.Primitives.HashContext));
    }
    const fonts = result3.get("CustomFonts");
    if (fonts instanceof NativeJsonDomArray && (fonts.count === 0 || (existing?.CustomFonts?.length ?? 0) === 0)) {
      for (const label of [font2, font1])
        if (!anyNativeListSequence(objects7(fonts), (item3) => item3.get("label")?.getValue(nativeJsonDomTypes.string) === label))
          fonts.insert(0, new NativeJsonDomObject([
            ["id", NativeJsonDomNode.convertFromValue(this.Primitives.NewGuidToString(), nativeJsonDomTypes.string)],
            ["label", NativeJsonDomNode.convertFromValue(label, nativeJsonDomTypes.string)]
          ], void 0, this.Primitives.HashContext));
    }
    const output2 = this.Primitives.SerializeNodeDefault(result3);
    const resultValidation = compileNativeJsonSchemaRaw(schema4).evaluateHierarchyText(output2.getRawText());
    if (!resultValidation.valid) {
      const issues = this.Primitives.DistinctIssues((function* () {
        for (const detail of getNativeSchemaListDetails(resultValidation))
          if (!detail.valid && Object.keys(detail.errors).length > 0)
            for (const [keyword, message2] of Object.entries(detail.errors))
              yield { path: detail.path, keyword, message: message2 };
      })());
      const first2 = [];
      for (const issue4 of issues) {
        first2.push(issue4);
        if (first2.length === 12)
          break;
      }
      const error3 = new NativeChildRuntimeError("AIBuilderValidationException", "Appearance does not match its Schema. " + first2.map((issue4) => `${issue4.path}: ${issue4.message}`).join("; "), "AI_INVALID_REQUEST");
      this.Primitives.SetExceptionData(error3, "validationIssues", first2);
      throw error3;
    }
    const definition2 = this.Primitives.Deserialize(output2, this.Primitives.AppearanceType, "context");
    const error2 = this.ValidateReferences(nativeListObject(definition2), existing, output2);
    if (error2 !== null)
      validation3(error2);
    return output2;
  }
  ValidateReferences(definition2, existing, output2) {
    for (const entries2 of [
      definition2.CustomColors === null ? null : mapNativeListSequence(definition2.CustomColors, (item3) => [nativeListObject(item3).Id, item3.Label]),
      definition2.CustomFonts === null ? null : mapNativeListSequence(definition2.CustomFonts, (item3) => [nativeListObject(item3).Id, item3.Label])
    ]) {
      if (entries2 === null)
        continue;
      const ids = /* @__PURE__ */ new Set(), labels2 = /* @__PURE__ */ new Set();
      for (const [id11, label] of entries2) {
        const duplicateId = ids.has(id11);
        if (!duplicateId)
          ids.add(id11);
        if (duplicateId || !this.Primitives.RegexLabelIsMatch(label, "^[\\w\\s\\u4e00-\\u9fa5]+$"))
          return "Color/font IDs and normalized labels must be unique; labels may contain letters, digits, underscores, spaces, and Chinese characters.";
        const normalized = this.Normalize(nativeListObject(label));
        if (labels2.has(normalized))
          return "Color/font IDs and normalized labels must be unique; labels may contain letters, digits, underscores, spaces, and Chinese characters.";
        labels2.add(normalized);
      }
    }
    const colors = /* @__PURE__ */ new Set();
    for (const item3 of nativeListEnumerable(definition2.CustomColors ?? existing?.CustomColors ?? []))
      if (nativeListObject(item3).Id !== "extra-color-1" && item3.Id !== "extra-color-2")
        colors.add(this.Normalize(item3.Label));
    const fonts = /* @__PURE__ */ new Set();
    for (const item3 of nativeListEnumerable(definition2.CustomFonts ?? existing?.CustomFonts ?? []))
      fonts.add(this.Normalize(nativeListObject(item3).Label));
    const checkStrings = (value3) => {
      if (value3.valueKind === "String") {
        const text58 = nativeListObject(value3.getString());
        for (const name of this.Primitives.RegexColorMatches(text58, "var\\(--cus-c--([^)]+)\\)"))
          if (!colors.has(name))
            return `Unknown custom color reference '${name}'. Include its authoritative definition.`;
        if (text58.startsWith("cus-f--") && !fonts.has(text58.slice(7)))
          return `Unknown custom font reference '${text58.slice(7)}'. Include its authoritative definition.`;
      } else if (value3.valueKind === "Object") {
        for (const property7 of value3.enumerateObject()) {
          const error2 = checkStrings(property7.value);
          if (error2 !== null)
            return error2;
        }
      } else if (value3.valueKind === "Array")
        for (const item3 of value3.enumerateArray()) {
          const error2 = checkStrings(item3);
          if (error2 !== null)
            return error2;
        }
      return null;
    };
    return checkStrings(output2);
  }
  Normalize(label) {
    return this.Primitives.RegexNormalize(label, "\\s+", "_");
  }
};
var NativeAppSettingsPersistenceSupport = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Equivalent(current, prepared) {
    return NativeJsonDomNode.deepEquals(this.Normalize(current), this.Normalize(prepared));
  }
  Normalize(element18) {
    const node3 = NativeJsonDomNode.parse(element18.getRawText(), void 0, {}, this.Primitives.HashContext);
    if (node3 instanceof NativeJsonDomArray) {
      for (const record51 of node3)
        if (record51 instanceof NativeJsonDomObject)
          this.NormalizeRecord(record51);
      const key2 = anyNativeListSequence(objects7(node3), (record51) => record51.containsKey("CategoryID")) ? "CategoryID" : "ID";
      this.Sort(node3, (record51) => record51.get(key2)?.toString() ?? null);
    } else if (node3 instanceof NativeJsonDomObject)
      this.NormalizeRecord(node3);
    return node3;
  }
  NormalizeRecord(record51) {
    for (const [name, key2] of [["Metadatas", "ID"], ["Tags", "TagID"], ["Themes", "ID"]]) {
      const rows5 = record51.get(name);
      if (rows5 instanceof NativeJsonDomArray)
        this.Sort(rows5, (item3) => item3.get(key2)?.toString() ?? null);
    }
    const permissions2 = record51.get("Perms");
    if (permissions2 instanceof NativeJsonDomArray)
      this.Sort(permissions2, (item3) => (item3.get("PermType")?.toString() ?? "") + ":" + (item3.get("PermObjID")?.toString() ?? ""));
  }
  Sort(records2, key2) {
    for (const item3 of records2)
      if (!(item3 instanceof NativeJsonDomObject) || key2(item3) === null)
        return;
    const ordered2 = [...this.Primitives.OrderByOrdinal((function* () {
      for (const item3 of records2)
        if (item3 instanceof NativeJsonDomObject)
          yield item3;
    })(), key2)];
    records2.clear();
    for (const record51 of ordered2)
      records2.add(record51);
  }
  ReadIconBackground(icon2) {
    if (icon2 === null || !this.Primitives.TrimStart(icon2).startsWith("{"))
      return null;
    try {
      const document = this.Primitives.ParseJsonDocument(icon2);
      try {
        const background = document.rootElement.tryGetProperty("b");
        return background?.valueKind === "String" ? background.getString() : null;
      } finally {
        document.dispose();
      }
    } catch (error2) {
      if (this.Primitives.IsJsonException(error2))
        return null;
      throw error2;
    }
  }
  HasExistingDisplayName(entries2, id11) {
    return anyNativeListSequence(entries2, (entry) => nativeListObject(entry).ListID === id11 && !isBuilderWhitespace(entry.DisplayName ?? "") || entry.List !== null && this.HasExistingDisplayName(entry.List, id11));
  }
  PreserveRecordExtensions(existing, updated, key2, fallback3 = null, tree = null) {
    const identity2 = (record51) => (record51.get(key2) ?? (fallback3 === null ? null : record51.get(fallback3)))?.getValue(nativeJsonDomTypes.string) ?? null;
    const baseline = tree === null ? (function* () {
      for (const record51 of existing)
        if (record51 instanceof NativeJsonDomObject)
          yield record51;
    })() : tree;
    const result3 = new NativeJsonDomArray();
    for (const item3 of updated)
      if (item3 instanceof NativeJsonDomObject) {
        const matching = () => (function* () {
          for (const record51 of baseline) {
            const id11 = identity2(record51);
            if (id11 !== null && id11 === identity2(item3))
              yield record51;
          }
        })();
        const previous = tree === null ? this.Primitives.SingleOrDefault(matching()) : this.Primitives.FirstOrDefault(matching(), (record51) => record51.parent === existing && NativeJsonDomNode.deepEquals(record51.get("IsHidden"), item3.get("IsHidden"))) ?? this.Primitives.FirstOrDefault(matching(), (record51) => record51.parent === existing) ?? this.Primitives.FirstOrDefault(matching());
        if (previous !== null && tree !== null) {
          const index3 = tree.indexOf(previous);
          if (index3 >= 0)
            tree.splice(index3, 1);
        }
        const merged = previous?.deepClone().asObject() ?? new NativeJsonDomObject([], void 0, this.Primitives.HashContext);
        NativeAppConfigurationSupport.Merge(merged, item3);
        const changed3 = item3.get("list");
        if (changed3 instanceof NativeJsonDomArray)
          merged.set("list", this.PreserveRecordExtensions(previous?.get("list") instanceof NativeJsonDomArray ? previous.get("list") : new NativeJsonDomArray(), changed3, key2, fallback3, tree));
        result3.add(merged);
      }
    return result3;
  }
};

// dist/core/domains/app/native-app-shared-resources.js
var NativeAppSharedResourceSnapshot = class {
  Scope;
  Section;
  Groups;
  Metadata;
  Tags;
  constructor(Scope, Section, Groups = null, Metadata = null, Tags = null) {
    this.Scope = Scope;
    this.Section = Section;
    this.Groups = Groups;
    this.Metadata = Metadata;
    this.Tags = Tags;
  }
};
var nativeAppSharedResourceSnapshotJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.HostServices.AppSharedResourceSnapshot", constructorParameters: true, members: [
  { name: "Scope", type: nativeApplicationScopeJsonType },
  { name: "Section", type: { kind: "string" } },
  { name: "Groups", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeAppGroupDefinitionJsonType }, defaultValue: null },
  { name: "Metadata", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeAppMetadataCategoryDefinitionJsonType }, defaultValue: null },
  { name: "Tags", type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: nativeAppTagCategoryDefinitionJsonType }, defaultValue: null }
] };
var documentTypes = Object.fromEntries([
  ["Groups", nativeAppGroupDefinitionJsonType],
  ["Metadata", nativeAppMetadataCategoryDefinitionJsonType],
  ["Tags", nativeAppTagCategoryDefinitionJsonType]
].map(([name, type3]) => [name, { kind: "object", name: "AppSharedResources.Document." + name, members: [{ name, type: { kind: "array", collection: "System.Collections.Generic.IReadOnlyList`1", element: type3 } }] }]));
var argument41 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var invalid46 = (message2) => {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
};
var NativeAppSharedResources = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Document(snapshot) {
    switch (nativeListObject(snapshot).Section) {
      case "user-groups":
        return this.Primitives.SerializeDocument({ Groups: snapshot.Groups }, documentTypes.Groups, "context");
      case "metadata":
        return this.Primitives.SerializeDocument({ Metadata: snapshot.Metadata }, documentTypes.Metadata, "context");
      case "tags":
        return this.Primitives.SerializeDocument({ Tags: snapshot.Tags }, documentTypes.Tags, "context");
      default:
        return argument41("Unsupported shared resource section.");
    }
  }
  Validate(context3, snapshot) {
    if (!nativeApplicationScopeEquals(nativeListObject(snapshot).Scope, getRequiredApplicationScopeFromToolContext(context3)))
      invalid46("Resource scope mismatch.");
    const schema4 = this.Primitives.Query.SingleOrDefault(nativeListObject(nativeListObject(context3).ResourceSnapshot).Resources, (resource8) => nativeListObject(resource8).RelativePath === `schemas/app/${snapshot.Section ?? ""}/schema.json`) ?? invalid46("Shared resource Schema is unavailable in the fixed snapshot.");
    const compiled = compileNativeJsonSchemaRaw(schema4.Content);
    const validation5 = compiled.evaluateHierarchyText(this.Document(snapshot).getRawText());
    if (!validation5.valid) {
      const messages2 = this.Primitives.DistinctString((function* () {
        for (const detail of getNativeSchemaListDetails(validation5))
          if (!detail.valid && Object.keys(detail.errors).length > 0)
            for (const message2 of Object.values(detail.errors))
              yield `${detail.path}: ${message2}`;
      })());
      const first2 = [];
      for (const message2 of messages2) {
        first2.push(message2);
        if (first2.length === 8)
          break;
      }
      argument41("Application data Schema: " + first2.join("; "));
    }
    if (snapshot.Groups !== null)
      this.Unique(mapNativeListSequence(snapshot.Groups, (group4) => nativeListObject(group4).ID));
    if (snapshot.Metadata !== null) {
      this.Unique((function* () {
        for (const root2 of nativeListEnumerable(snapshot.Metadata)) {
          yield nativeListObject(root2).CategoryID;
          for (const item3 of nativeListEnumerable(root2.Metadatas))
            yield nativeListObject(item3).ID;
        }
      })());
      for (const root2 of nativeListEnumerable(snapshot.Metadata)) {
        const items = this.Primitives.ToMetadataDictionary(nativeListObject(root2).Metadatas);
        for (const item3 of nativeListEnumerable(root2.Metadatas)) {
          let parent = nativeListObject(item3).ParentID;
          const visited = /* @__PURE__ */ new Set([item3.ID]);
          while (parent !== root2.CategoryID) {
            const duplicate3 = visited.has(parent);
            if (!duplicate3)
              visited.add(parent);
            if (duplicate3 || !items.has(parent))
              argument41("Metadata parents must form a tree within their category.");
            parent = nativeListObject(items.get(parent)).ParentID;
          }
        }
      }
    }
    if (snapshot.Tags !== null) {
      this.Unique(mapNativeListSequence(snapshot.Tags, (category3) => nativeListObject(category3).ID), true);
      this.Unique((function* () {
        for (const category3 of nativeListEnumerable(snapshot.Tags))
          for (const tag of nativeListEnumerable(nativeListObject(category3).Tags))
            yield nativeListObject(tag).TagID;
      })());
    }
  }
  Unique(ids, allowZero = false) {
    const values3 = [...nativeListEnumerable(ids)];
    if (values3.some((value3) => allowZero ? value3 < 0n : value3 <= 0n) || this.Primitives.DistinctInt64Count(values3) !== values3.length)
      argument41("Resource IDs are duplicated or outside the supported range.");
  }
};

// dist/core/domains/data-report/native-graph-identity.js
var NativeDataReportGraphIdentityResult = class {
  Resource;
  Replacements;
  constructor(Resource, Replacements) {
    this.Resource = Resource;
    this.Replacements = Replacements;
  }
};
var nativeDataReportGraphIdentityResultJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportGraphIdentity+Result", constructorParameters: true, members: [
  { name: "Resource", type: { kind: "json-element" } },
  { name: "Replacements", type: { kind: "dictionary", value: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyDictionary`2" } }
] };
var argument42 = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var invalid47 = (message2) => {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
};
var NativeDataReportGraphIdentity = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Normalize(resource8, existingResource, nextId, deriveInheritedFields = false) {
    const p = this.Primitives, d = p.Dictionary, root2 = nativeListObject(NativeJsonDomNode.parse(resource8.getRawText(), void 0, {}, p.HashContext)).asObject(), shapes = this.Shapes(root2);
    const previous = existingResource === null ? [] : this.Shapes(nativeListObject(NativeJsonDomNode.parse(existingResource, void 0, {}, p.HashContext)).asObject());
    const existingShapes = new Set(mapNativeListSequence(previous, this.Id)), existingFields = new Set(mapNativeListSequence(this.AllFields(previous), this.Id)), replacements = d.NewOrdinal();
    const reserved = new Set(concatNativeListSequence(concatNativeListSequence(concatNativeListSequence(mapNativeListSequence(shapes, this.Id), mapNativeListSequence(this.AllFields(shapes), this.Id)), existingShapes), existingFields));
    const allocate = (id11, prefix4, existing) => {
      if (!nativeListObject(id11).startsWith(prefix4) || id11.length === prefix4.length)
        argument42(`Data Report ID '${id11 ?? ""}' must begin with '${prefix4}'.`);
      if (existing.has(id11) || d.ContainsKey(replacements, id11))
        return;
      for (let attempt = 0; attempt < 100; attempt++) {
        const generated = prefix4 + (nativeListObject(nextId)() ?? "");
        if (!this.IsNumericId(generated, prefix4))
          invalid47("The ID generator must produce decimal digits for Data Report component IDs.");
        if (reserved.has(generated))
          continue;
        reserved.add(generated);
        d.Add(replacements, id11, generated);
        return;
      }
      invalid47("The ID generator could not allocate a unique Data Report component ID.");
    };
    const map = (id11) => {
      const found = d.TryGet(replacements, id11);
      return found.Found ? found.Value : id11;
    };
    const string47 = (value3) => NativeJsonDomValue.create(value3, nativeJsonDomTypes.string);
    const replace = (value3, property7) => {
      const token2 = nativeListObject(value3).get(property7);
      if (token2 instanceof NativeJsonDomValue) {
        const id11 = token2.tryGetValue("System.String");
        if (id11.success)
          value3.set(property7, string47(map(id11.value)));
      }
    };
    const rewriteMap = (value3) => {
      const rewritten = new NativeJsonDomObject([], void 0, p.HashContext);
      for (const [key2, field3] of nativeListObject(value3))
        rewritten.set(map(key2), string47(map(nativeListObject(field3).getValue("System.String"))));
      return rewritten;
    };
    const rewriteFormula = (value3) => {
      if (value3 instanceof NativeJsonDomArray)
        for (const token2 of value3)
          rewriteFormula(token2);
      else if (value3 instanceof NativeJsonDomObject) {
        const type3 = value3.get("type");
        if ((type3 === null ? null : type3.getValue("System.String")) === "expr") {
          const exprType = value3.get("exprType");
          if ((exprType === null ? null : exprType.getValue("System.String")) === "list_field")
            replace(value3, "id");
        }
        rewriteFormula(value3.get("params"));
      }
    };
    const rewriteConditions = (value3) => {
      if (!(value3 instanceof NativeJsonDomArray))
        return;
      for (const item3 of value3)
        if (item3 instanceof NativeJsonDomObject) {
          replace(item3, "left");
          rewriteFormula(item3.get("right"));
          rewriteConditions(item3.get("conditions"));
        }
    };
    for (const shape2 of shapes)
      allocate(this.Id(shape2), "s_", existingShapes);
    for (const field3 of this.AllFields(shapes))
      allocate(this.Id(field3), "f_", existingFields);
    for (const shape2 of shapes) {
      replace(shape2, "id");
      for (const references2 of ["incoming", "outgoing"]) {
        const refs2 = shape2.get(references2);
        if (refs2 instanceof NativeJsonDomArray) {
          for (const reference of refs2)
            if (reference instanceof NativeJsonDomObject)
              replace(reference, "id");
        }
      }
      const stencil3 = nativeListObject(nativeListObject(shape2.get("stencil")).get("id")).getValue("System.String");
      if (stencil3 === "SequenceFlow") {
        replace(nativeListObject(shape2.get("source")).asObject(), "id");
        replace(nativeListObject(shape2.get("target")).asObject(), "id");
        continue;
      }
      const properties3 = shape2.get("properties");
      if (!(properties3 instanceof NativeJsonDomObject))
        continue;
      for (const field3 of this.Fields(shape2)) {
        replace(field3, "id");
        if (deriveInheritedFields && stencil3 === "map") {
          const fieldType2 = field3.get("type"), type3 = fieldType2 instanceof NativeJsonDomValue ? fieldType2.tryGetValue("System.String") : null;
          if (!(type3?.success && type3.value === "calculated"))
            continue;
        }
        const lineage = field3.get("source");
        if (lineage instanceof NativeJsonDomValue) {
          const parts2 = nativeListObject(lineage.getValue("System.String")).split("#");
          if (parts2.length === 2)
            field3.set("source", string47((map(parts2[0]) ?? "") + "#" + (map(parts2[1]) ?? "")));
        }
        const sourceMap2 = field3.get("src");
        if (sourceMap2 instanceof NativeJsonDomObject)
          field3.set("src", rewriteMap(sourceMap2));
        const rules3 = field3.get("rules");
        rewriteFormula(rules3 === null ? null : rules3.get("calculated"));
      }
      const order = properties3.get("dataSort");
      if (order instanceof NativeJsonDomArray)
        for (let index3 = 0; index3 < order.count; index3++)
          order.setAt(index3, string47(map(nativeListObject(order.getAt(index3)).getValue("System.String"))));
      const relations = properties3.get("relation");
      if (relations instanceof NativeJsonDomArray)
        for (let index3 = 0; index3 < relations.count; index3++)
          relations.setAt(index3, rewriteMap(nativeListObject(relations.getAt(index3)).asObject()));
      if (stencil3 === "filter") {
        rewriteConditions(properties3.get("conditions"));
        const filters = properties3.get("filters");
        if (filters instanceof NativeJsonDomArray) {
          for (const filter2 of filters)
            if (filter2 instanceof NativeJsonDomObject) {
              replace(filter2, "WhereName");
              rewriteFormula(filter2.get("Value"));
            }
        }
      }
    }
    return new NativeDataReportGraphIdentityResult(p.SerializeDefaultToElement(root2), replacements);
  }
  IsNumericId(id11, prefix4) {
    if (!nativeListObject(id11).startsWith(prefix4) || id11.length <= prefix4.length)
      return false;
    for (let index3 = prefix4.length; index3 < id11.length; index3++) {
      const digit3 = id11.charCodeAt(index3);
      if (digit3 < 48 || digit3 > 57)
        return false;
    }
    return true;
  }
  Shapes(root2) {
    return [...mapNativeListSequence(nativeListObject(nativeListObject(root2).get("childshapes")).asArray(), (node3) => nativeListObject(node3).asObject())];
  }
  Id(value3) {
    return nativeListObject(nativeListObject(value3).get("id")).getValue("System.String");
  }
  *AllFields(shapes) {
    for (const shape2 of shapes)
      yield* this.Fields(shape2);
  }
  *Fields(shape2) {
    const properties3 = nativeListObject(shape2).get("properties");
    if (!(properties3 instanceof NativeJsonDomObject))
      return;
    for (const key2 of ["fields", "groups", "metrics", "dimensions"]) {
      const fields2 = properties3.get(key2);
      if (fields2 instanceof NativeJsonDomArray) {
        for (const field3 of fields2)
          if (field3 instanceof NativeJsonDomObject)
            yield field3;
      }
    }
  }
};

// dist/core/domains/report/native-data-report-view-draft.js
var NativeDataReportViewRequest = class {
  Title;
  Type;
  IsDefault;
  Requirement;
  LayoutId;
  constructor(Title, Type, IsDefault, Requirement, LayoutId = null) {
    this.Title = Title;
    this.Type = Type;
    this.IsDefault = IsDefault;
    this.Requirement = Requirement;
    this.LayoutId = LayoutId;
  }
};
var NativeDataReportViewOperation = class {
  Request;
  ChildRunId;
  Result;
  AppliedContentHash;
  constructor(Request, ChildRunId, Result = null, AppliedContentHash = null) {
    this.Request = Request;
    this.ChildRunId = ChildRunId;
    this.Result = Result;
    this.AppliedContentHash = AppliedContentHash;
  }
};
var NativeDataReportViewDraft = class {
  Operations;
  RetainedViews;
  Completed;
  constructor(Operations, RetainedViews, Completed = false) {
    this.Operations = Operations;
    this.RetainedViews = RetainedViews;
    this.Completed = Completed;
  }
  ResolveViews(primitives) {
    let views2 = [...nativeListEnumerable(this.RetainedViews)];
    for (const operation of nativeListEnumerable(this.Operations)) {
      if (nativeListObject(operation).Result === null)
        continue;
      const layout2 = operation.Result;
      const index3 = views2.findIndex((view3) => nativeListObject(view3).LayoutId === layout2.LayoutId);
      if (index3 < 0)
        views2.push(layout2);
      else
        views2[index3] = layout2;
      if (layout2.IsDefault)
        views2 = views2.map((view3) => nativeListObject(view3).LayoutId === layout2.LayoutId ? view3 : primitives.WithRecord(nativeListObject(view3), () => ({ IsDefault: false })));
    }
    return views2;
  }
};
var string44 = { kind: "string" };
var dto2 = (name, members2) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context." + name,
  constructorParameters: true,
  members: members2
});
var nativeDataReportViewRequestJsonType = dto2("DataReportViewRequest", [
  { name: "Title", type: string44 },
  { name: "Type", type: { kind: "int32" } },
  { name: "IsDefault", type: { kind: "boolean" } },
  { name: "Requirement", type: string44 },
  { name: "LayoutId", type: string44, defaultValue: null }
]);
var nativeDataReportViewOperationJsonType = dto2("DataReportViewOperation", [
  { name: "Request", type: nativeDataReportViewRequestJsonType },
  { name: "ChildRunId", type: { kind: "int64" } },
  { name: "Result", type: nativeDataListLayoutDefinitionJsonType, defaultValue: null },
  { name: "AppliedContentHash", type: string44, defaultValue: null }
]);
var nativeDataReportViewDraftJsonType = dto2("DataReportViewDraft", [
  { name: "Operations", type: { kind: "array", element: nativeDataReportViewOperationJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "RetainedViews", type: { kind: "array", element: nativeDataListLayoutDefinitionJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "Completed", type: { kind: "boolean" }, defaultValue: false }
]);

// dist/core/domains/report/native-data-report-agent-context.js
var NativeDataReportAgentRequirements = class {
  ReportId;
  Operation;
  ContextScope = emptyNativeContextScope;
  UseDraftWorkflow = false;
  IsDesignerDraft = false;
  SourceLists = [];
  constructor(ReportId = null, Operation = null) {
    this.ReportId = ReportId;
    this.Operation = Operation;
  }
};
function createNativeDataReportAgentStateData() {
  return {
    Definition: null,
    DesignerBaseline: null,
    DesignerResult: null,
    DesignerPreparedResource: null,
    DesignerOutputFields: null,
    IsEditingExisting: false,
    Metadata: null,
    Draft: null,
    FinalizedDraftId: null,
    ViewDraft: null,
    ApprovedViews: null,
    ApprovedViewApplicationCategory: null
  };
}
var nativeDataReportAgentRequirementsJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.DataReportAgentRequirements",
  constructorParameters: true,
  members: [
    { name: "ReportId", type: { kind: "string" }, defaultValue: null },
    { name: "Operation", type: { kind: "string" }, defaultValue: null },
    { name: "ContextScope", type: nativeContextScopeChainJsonType, defaultValue: emptyNativeContextScope, constructorParameter: false },
    { name: "UseDraftWorkflow", type: { kind: "boolean" }, constructorParameter: false },
    { name: "IsDesignerDraft", type: { kind: "boolean" }, constructorParameter: false },
    { name: "SourceLists", type: { kind: "array", element: nativeExternalResourceJsonType, collection: "System.Collections.Generic.IReadOnlyList`1" }, defaultValue: [], constructorParameter: false }
  ]
};
function normalizeNativeDataReportRequirement(value3) {
  return value3 === null || isBuilderWhitespace(value3) ? null : trimBuilderWhitespace(value3);
}
function readNativeDataReportRequirementString(taskInput, ...propertyNames) {
  if (taskInput === null || isBuilderWhitespace(taskInput))
    return null;
  try {
    const document = new NativeJsonDocument(taskInput);
    try {
      if (document.rootElement.valueKind !== "Object")
        return null;
      for (const name of propertyNames) {
        const value3 = document.rootElement.tryGetProperty(name);
        if (value3?.valueKind === "String")
          return normalizeNativeDataReportRequirement(value3.getString());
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

// dist/core/domains/design-plan/native-data-list-plan-completion.js
var NativeDataListPlanContinuationState = class {
  RevisionId;
  NodeId;
  ChildNodeIds;
  constructor(RevisionId, NodeId, ChildNodeIds) {
    this.RevisionId = RevisionId;
    this.NodeId = NodeId;
    this.ChildNodeIds = ChildNodeIds;
  }
};
var nativeDataListPlanContinuationStateJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.DesignPlans.DataListPlanCompletion+ContinuationState",
  constructorParameters: true,
  members: [
    { name: "RevisionId", type: { kind: "string" } },
    { name: "NodeId", type: { kind: "string" } },
    { name: "ChildNodeIds", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }
  ]
};
function createNativeDataListPlanInstructionsJsonType(node3, requirement, source3, reference, previous) {
  return { kind: "object", name: "System.Object", members: [
    { name: "Language", type: { kind: "string" } },
    { name: "Sources", type: { kind: "array", element: source3, collection: "System.Collections.Generic.IReadOnlyList`1" } },
    { name: "targetRef", type: reference },
    { name: "requirements", type: { kind: "array", element: requirement, clrArray: true } },
    { name: "previousPlan", type: previous },
    { name: "changeRequest", type: source3 },
    { name: "parentContract", type: nativeListObject(node3.members.find((member8) => member8.name === "Contract")).type },
    { name: "parentPlan", type: node3 },
    { name: "currentNode", type: node3 }
  ] };
}

// dist/core/domains/form/native-control-record-sort-validation.js
var NativeControlRecordSortIssue = class {
  Code;
  Message;
  constructor(Code, Message) {
    this.Code = Code;
    this.Message = Message;
  }
};
var nativeControlRecordSortIssueJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.ControlRecordSortIssue",
  constructorParameters: true,
  members: [{ name: "Code", type: { kind: "string" } }, { name: "Message", type: { kind: "string" } }]
};
var NativeControlRecordSortValidationCore = class _NativeControlRecordSortValidationCore {
  JsonDomHashContext;
  static SystemSortFields = ["ListDataID"];
  constructor(JsonDomHashContext) {
    this.JsonDomHashContext = JsonDomHashContext;
  }
  ReadIntent(value3) {
    if (value3.valueKind !== "Object")
      return null;
    const parsed = NativeJsonDomNode.parse(value3.getRawText(), void 0, {}, this.JsonDomHashContext);
    let intent3 = parsed instanceof NativeJsonDomObject ? parsed : null;
    if (intent3 === null || intent3.containsKey("controlType"))
      return intent3;
    const instructions = intent3.get("Instructions");
    if (!(instructions instanceof NativeJsonDomValue))
      return intent3;
    const text58 = instructions.tryGetValue(nativeJsonDomTypes.string);
    if (!text58.success)
      return intent3;
    try {
      const structured = NativeJsonDomNode.parse(text58.value, void 0, {}, this.JsonDomHashContext);
      intent3 = structured instanceof NativeJsonDomObject ? structured : intent3;
      return intent3;
    } catch (error2) {
      if (!(error2 instanceof NativeJsonParseError))
        throw error2;
      return intent3;
    }
  }
  Check(sort, boundListId, intent3, hostFields = null, allowEmpty = false) {
    if (nativeListObject(sort).count === 0 && !allowEmpty)
      return new NativeControlRecordSortIssue("control_sort_invalid", "Data sort must be a non-empty array; use null to remove it.");
    if (boundListId === null || isBuilderWhitespace(boundListId))
      return new NativeControlRecordSortIssue("control_sort_source_required", "Bind a confirmed data source before configuring record sorting.");
    const dataSource = intent3?.get("dataSource"), dataContext = dataSource instanceof NativeJsonDomObject ? null : intent3?.get("dataContext");
    const source3 = dataSource instanceof NativeJsonDomObject ? dataSource : dataContext instanceof NativeJsonDomObject ? dataContext : null;
    const trustedListId = source3?.get("ListID")?.toString() ?? null;
    if (trustedListId !== null && trustedListId !== boundListId)
      return new NativeControlRecordSortIssue("control_sort_source_mismatch", "The bound ListID differs from the trusted control intent.");
    const fields2 = new Set(_NativeControlRecordSortValidationCore.SystemSortFields);
    if (hostFields !== null) {
      for (const field3 of hostFields)
        fields2.add(field3);
    } else if (trustedListId === boundListId) {
      const fieldsNode = intent3?.get("fields"), sourceFields = fieldsNode instanceof NativeJsonDomArray ? null : source3?.get("fields");
      const trustedFields = fieldsNode instanceof NativeJsonDomArray ? fieldsNode : sourceFields instanceof NativeJsonDomArray ? sourceFields : null;
      for (const field3 of trustedFields ?? []) {
        if (!(field3 instanceof NativeJsonDomObject))
          continue;
        const name = (field3.get("fieldName") ?? field3.get("FieldName") ?? field3.get("id"))?.toString() ?? null;
        if (name !== null && !isBuilderWhitespace(name))
          fields2.add(name);
      }
    }
    const seen = /* @__PURE__ */ new Set();
    for (const node3 of sort) {
      if (!(node3 instanceof NativeJsonDomObject))
        return new NativeControlRecordSortIssue("control_sort_invalid", "Each sort entry requires a non-empty SortName and boolean SortByDesc.");
      const nameValue = node3.get("SortName");
      if (!(nameValue instanceof NativeJsonDomValue))
        return new NativeControlRecordSortIssue("control_sort_invalid", "Each sort entry requires a non-empty SortName and boolean SortByDesc.");
      const result3 = nameValue.tryGetValue(nativeJsonDomTypes.string), name = result3.value;
      if (!result3.success || name === null || isBuilderWhitespace(name))
        return new NativeControlRecordSortIssue("control_sort_invalid", "Each sort entry requires a non-empty SortName and boolean SortByDesc.");
      const direction = node3.get("SortByDesc");
      if (!(direction instanceof NativeJsonDomValue) || !direction.tryGetValue(nativeJsonDomTypes.boolean).success)
        return new NativeControlRecordSortIssue("control_sort_invalid", "Each sort entry requires a non-empty SortName and boolean SortByDesc.");
      if (seen.has(name))
        return new NativeControlRecordSortIssue("control_sort_duplicate_field", `Sort field '${name}' is repeated.`);
      seen.add(name);
      if (!fields2.has(name)) {
        const available = [...fields2].sort((a, b) => a === null ? b === null ? 0 : -1 : b === null ? 1 : a < b ? -1 : a > b ? 1 : 0).slice(0, 10).join(", ");
        return new NativeControlRecordSortIssue("control_sort_field_untrusted", `Sort field '${name}' is not an exact trusted FieldName of ListID '${boundListId}'. Available: ${available}.`);
      }
    }
    return null;
  }
};

// dist/core/domains/form/native-specialized-control-support.js
var NativeKanbanField = class {
  Id;
  Label;
  Type;
  constructor(Id, Label, Type) {
    this.Id = Id;
    this.Label = Label;
    this.Type = Type;
  }
};
var NativeGanttField = class {
  Id;
  Label;
  Type;
  FieldId;
  Multiple;
  constructor(Id, Label, Type, FieldId, Multiple) {
    this.Id = Id;
    this.Label = Label;
    this.Type = Type;
    this.FieldId = FieldId;
    this.Multiple = Multiple;
  }
};
var nativeKanbanFieldJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.KanbanField",
  constructorParameters: true,
  members: ["Id", "Label", "Type"].map((name) => ({ name, type: { kind: "string" } }))
};
var nativeGanttFieldJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.GanttField",
  constructorParameters: true,
  members: [...["Id", "Label", "Type", "FieldId"].map((name) => ({ name, type: { kind: "string" } })), { name: "Multiple", type: { kind: "boolean", nullable: true } }]
};
function invalid48(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function argument43(message2) {
  throw new NativeChildRuntimeError("ArgumentException", message2);
}
var text38 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
var value2 = (text58) => NativeJsonDomValue.create(text58, nativeJsonDomTypes.string);
var blank12 = (text58) => text58 === null || isBuilderWhitespace(text58);
var objects8 = (array19) => filterSequence(array19, (node3) => node3 instanceof NativeJsonDomObject);
function minimumCoordinate(values3, index3) {
  let minimum = values3[0][index3];
  for (let at6 = 1; at6 < values3.length; at6++)
    if (values3[at6][index3] < minimum)
      minimum = values3[at6][index3];
  return minimum;
}
function maximumCoordinate(values3, index3) {
  let maximum2 = values3[0][index3];
  for (let at6 = 1; at6 < values3.length; at6++)
    if (values3[at6][index3] > maximum2)
      maximum2 = values3[at6][index3];
  return maximum2;
}
var NativeKanbanSupportCore = class {
  Primitives;
  RecordSort;
  constructor(Primitives, RecordSort) {
    this.Primitives = Primitives;
    this.RecordSort = RecordSort;
  }
  Validate(root2, intent3, hasPendingFormulas = false, hostFields = null, validateRecordSort = true) {
    const data2 = nativeListObject(root2).get("attrs")?.get("data")?.asObject() ?? invalid48("Kanban data is required.");
    const source3 = nativeListObject(intent3).get("dataSource")?.asObject() ?? invalid48("Trusted dataSource is required.");
    if (text38(data2.get("list")?.get("ListID")) !== text38(source3.get("ListID")))
      invalid48("Kanban source differs from trusted dataSource.");
    this.Field(intent3, text38(data2.get("cateField")) ?? invalid48("Kanban category field is required."));
    this.Region(root2, "body");
    this.Region(root2, "footer");
    if (nativeListObject(root2.get("children")).asArray().count !== 2)
      invalid48("Kanban requires exactly body and footer.");
    const categorySort = data2.get("cateSort")?.get("SortName");
    if (categorySort instanceof NativeJsonDomValue)
      this.Field(intent3, text38(categorySort));
    const sort = validateRecordSort ? data2.get("sort") : null;
    if (sort instanceof NativeJsonDomArray) {
      const issue4 = this.RecordSort.Check(sort, data2.get("list")?.get("ListID")?.toString() ?? null, intent3, hostFields, true);
      if (issue4 !== null)
        invalid48(issue4.Message);
    }
    const filters = (array19) => {
      for (const filter3 of array19 ?? []) {
        if (!(filter3 instanceof NativeJsonDomObject))
          continue;
        const left = filter3.get("left");
        if (left instanceof NativeJsonDomValue)
          this.Field(intent3, text38(left));
        const group4 = filter3.get("conditions");
        if (group4 instanceof NativeJsonDomArray)
          filters(group4);
      }
    };
    const filter2 = data2.get("filter");
    filters(filter2 instanceof NativeJsonDomArray ? filter2 : null);
    const ids = /* @__PURE__ */ new Set();
    visitNativeControlToolTree(root2, 0, (node3) => {
      ids.add(text38(nativeListObject(node3.get("id"))));
    });
    const actions2 = /* @__PURE__ */ new Set();
    const actionArray = root2.get("attrs")?.get("actions")?.asArray();
    for (const action2 of actionArray ?? []) {
      if (!(action2 instanceof NativeJsonDomObject))
        continue;
      const id11 = text38(nativeListObject(action2.get("id")));
      if (actions2.has(id11))
        invalid48("Kanban local actions require unique IDs and coll type.");
      actions2.add(id11);
      if (text38(action2.get("type")) !== "coll")
        invalid48("Kanban local actions require unique IDs and coll type.");
    }
    visitNativeControlToolTree(root2, 0, (node3) => {
      if (node3.containsKey("binding"))
        invalid48("Kanban cards cannot bind form inputs.");
      const field3 = node3.get("attrs")?.get("obj-f");
      if (field3 instanceof NativeJsonDomValue)
        this.Field(intent3, text38(field3));
      const reference = node3.get("attrs")?.get("control_action");
      if (reference instanceof NativeJsonDomValue && !actions2.has(text38(reference)))
        invalid48("Kanban button references an unknown local Action.");
      for (const rule2 of node3.get("attrs")?.get("control_display")?.asArray() ?? []) {
        if (!(rule2 instanceof NativeJsonDomObject))
          continue;
        if (!ids.has(text38(nativeListObject(rule2.get("controlId")))))
          invalid48("Kanban display rule references a missing control.");
        const category3 = nativeListObject(rule2.get("formulas")).toJsonString().includes("__ctx_kanban");
        if (category3 && text38(nativeListObject(rule2.get("controlId"))) !== text38(nativeListObject(root2.get("id"))))
          invalid48("Category rules must target the Kanban root.");
      }
    });
    const references2 = (node3) => {
      if (node3 instanceof NativeJsonDomObject) {
        if (text38(node3.get("exprType")) === "variable_ctx") {
          const ctx = text38(node3.get("ctx")), id11 = text38(node3.get("id"));
          if (ctx === "__ctx_coll" && id11 !== "ListDataID") {
            const field3 = this.Field(intent3, id11 ?? "");
            if (text38(node3.get("valueType")) !== field3.Type)
              invalid48(`Kanban field '${id11 ?? ""}' requires formula valueType '${field3.Type ?? ""}'.`);
          } else if (ctx === "__ctx_kanban" && id11 !== "_cate" && id11 !== "_count")
            invalid48("Invalid Kanban category reference.");
          else if (ctx !== "__ctx_coll" && ctx !== "__ctx_kanban")
            invalid48("Foreign record context in Kanban.");
        }
        for (const [, child2] of node3)
          references2(child2);
      } else if (node3 instanceof NativeJsonDomArray)
        for (const child2 of node3)
          references2(child2);
    };
    references2(root2);
    if (hasPendingFormulas)
      invalid48("Kanban has unapplied Formula artifacts.");
  }
  Node(type3) {
    const node3 = new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext);
    node3.set("id", value2(this.Primitives.NextGuid()));
    node3.set("type", value2(type3));
    node3.set("attrs", new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext));
    node3.set("children", new NativeJsonDomArray());
    return node3;
  }
  Obj(parent, key2) {
    const existing = nativeListObject(parent).get(key2);
    if (existing instanceof NativeJsonDomObject)
      return existing;
    const created = new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext);
    parent.set(key2, created);
    return created;
  }
  Field(intent3, id11) {
    const fieldArray = nativeListObject(intent3).get("fields");
    if (!(fieldArray instanceof NativeJsonDomArray))
      invalid48("dependency_required: trusted intent.fields is missing.");
    const field3 = this.Primitives.SingleOrDefaultEnumerable(objects8(fieldArray), (field4) => text38(field4.get("id") ?? field4.get("FieldName")) === id11) ?? invalid48(`Unknown trusted field '${id11 ?? ""}'.`);
    const label = text38(field3.get("label") ?? field3.get("DisplayName")), type3 = text38(field3.get("type") ?? field3.get("Type"));
    if (blank12(label) || blank12(type3))
      invalid48(`Trusted field '${id11 ?? ""}' requires a label and type.`);
    return new NativeKanbanField(id11, label, type3);
  }
  Variable(field3) {
    const node3 = new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext);
    node3.set("exprType", value2("variable_ctx"));
    node3.set("valueType", value2(nativeListObject(field3).Type));
    node3.set("id", value2(field3.Id));
    node3.set("ctx", value2("__ctx_coll"));
    node3.set("type", value2("expr"));
    node3.set("name", value2("Collection item:" + (field3.Label ?? "")));
    return node3;
  }
  Region(root2, region) {
    return singleNativeListSequence(objects8(nativeListObject(nativeListObject(root2).get("children")).asArray()), (node3) => text38(node3.get("type")) === "kanban-" + (region ?? ""));
  }
  Find(root2, id11) {
    let result3 = null;
    visitNativeControlToolTree(root2, 0, (node3) => {
      if (text38(node3.get("id")) === id11)
        result3 = node3;
    });
    return result3 ?? argument43(`Control '${id11 ?? ""}' is not in the target region.`);
  }
  Contains(root2, target6) {
    let found = false;
    visitNativeControlToolTree(root2, 0, (node3) => {
      if (node3 === target6)
        found = true;
    });
    return found;
  }
  Summary(root2) {
    const nodes2 = [];
    visitNativeControlToolTree(root2, 0, (node3) => {
      nodes2.push({
        id: node3.get("id"),
        type: node3.get("type"),
        label: node3.get("label"),
        field: node3.get("attrs")?.get("obj-f") ?? null,
        parentId: node3.parent?.parent?.get("id") ?? null
      });
    });
    return nodes2;
  }
  EnsureUnreferenced(root2, node3) {
    const ids = /* @__PURE__ */ new Set();
    visitNativeControlToolTree(node3, 0, (current) => {
      ids.add(text38(nativeListObject(current.get("id"))));
    });
    const scan = (current) => {
      if (current === node3)
        return;
      if (current instanceof NativeJsonDomObject)
        for (const [key2, child2] of current) {
          if (key2 === "controlId" && child2 instanceof NativeJsonDomValue && ids.has(text38(child2)))
            invalid48("Remove referencing display rules before deleting this control.");
          scan(child2);
        }
      else if (current instanceof NativeJsonDomArray)
        for (const child2 of current)
          scan(child2);
    };
    scan(root2);
  }
};
var NativeGanttSupportCore = class {
  Primitives;
  RecordSort;
  constructor(Primitives, RecordSort) {
    this.Primitives = Primitives;
    this.RecordSort = RecordSort;
  }
  Obj(owner, name) {
    const existing = nativeListObject(owner).get(name);
    if (existing instanceof NativeJsonDomObject)
      return existing;
    const created = new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext);
    owner.set(name, created);
    return created;
  }
  Field(intent3, id11) {
    const fields2 = nativeListObject(intent3).get("fields")?.asArray();
    const field3 = fields2 === void 0 ? null : this.Primitives.SingleOrDefaultEnumerable(objects8(fields2), (field4) => text38(field4.get("id") ?? field4.get("FieldName")) === id11);
    if (field3 === null)
      invalid48(`Unknown trusted Gantt field '${id11 ?? ""}'.`);
    const label = nativeListObject(field3.get("label") ?? field3.get("DisplayName") ?? value2(id11)).getValue(nativeJsonDomTypes.string);
    const type3 = nativeListObject(field3.get("type") ?? field3.get("Type") ?? value2("")).getValue(nativeJsonDomTypes.string);
    const fieldId = text38(field3.get("fieldId") ?? field3.get("FieldID")), multiple = field3.get("multiple")?.getValue(nativeJsonDomTypes.boolean);
    return new NativeGanttField(id11, label, type3, fieldId, multiple ?? null);
  }
  Validate(root2, intent3, hasPendingFormulas = false, hostFields = null, validateRecordSort = true) {
    if (text38(nativeListObject(root2).get("type")) !== "gantt")
      invalid48("Gantt root type is invalid.");
    const data2 = root2.get("attrs")?.get("data")?.asObject() ?? invalid48("Gantt requires attrs.data.");
    if (blank12(text38(data2.get("list")?.get("ListID"))))
      invalid48("Gantt requires a source ListID.");
    if ((nativeListObject(intent3).get("dataSource")?.get("ListID")?.toString() ?? null) !== (data2.get("list")?.get("ListID")?.toString() ?? null))
      invalid48("Gantt source differs from trusted dataSource.");
    const mappings = data2.get("gantt")?.get("fields")?.asObject() ?? invalid48("Gantt requires data.gantt.fields.");
    const roles2 = [["text", "input", null], ["start_date", "datepicker", null], ["end_date", "datepicker", null], ["progress", "percent", null], ["dependency", "lookup", true], ["parent", "lookup", false]];
    for (const [role2, type3, multiple] of roles2) {
      const mapping2 = mappings.get(role2);
      if (!(mapping2 instanceof NativeJsonDomObject))
        continue;
      const field3 = this.Field(intent3, text38(mapping2.get("FieldName")) ?? "");
      if (field3.Type !== type3 || multiple !== null && field3.Multiple !== null && field3.Multiple !== multiple)
        invalid48(`Gantt ${role2} mapping has an incompatible trusted field.`);
    }
    if (mappings.get("text") === null || mappings.get("start_date") === null || mappings.get("end_date") === null)
      invalid48("Gantt requires text, start_date, and end_date mappings.");
    const assigned = [];
    for (const [, mapping2] of mappings)
      if (mapping2 instanceof NativeJsonDomObject) {
        const name = text38(mapping2.get("FieldName"));
        if (name !== null)
          assigned.push(name);
      }
    if (new Set(assigned).size !== assigned.length)
      invalid48("A Gantt field cannot serve multiple semantic roles.");
    const sort = validateRecordSort ? data2.get("sort") : null;
    if (sort instanceof NativeJsonDomArray) {
      const issue4 = this.RecordSort.Check(sort, data2.get("list")?.get("ListID")?.toString() ?? null, intent3, hostFields, true);
      if (issue4 !== null)
        invalid48(issue4.Message);
    }
    const filters = data2.get("filter");
    this.ValidateFields(filters instanceof NativeJsonDomArray ? filters : null, intent3);
    if (hasPendingFormulas)
      invalid48("Gantt has unapplied Formula artifacts.");
  }
  ValidateFields(values3, intent3) {
    if (values3 === null)
      return;
    for (const item3 of values3) {
      if (!(item3 instanceof NativeJsonDomObject))
        continue;
      const left = item3.get("left");
      if (left instanceof NativeJsonDomValue)
        this.Field(intent3, text38(left));
      const conditions = item3.get("conditions");
      this.ValidateFields(conditions instanceof NativeJsonDomArray ? conditions : null, intent3);
    }
  }
};
var NativeTableGridSupport = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Occupied(table3) {
    const result3 = this.Primitives.CreateCoordinateSet();
    for (const cell of nativeListObject(nativeListObject(table3).get("children")).asArray())
      if (cell instanceof NativeJsonDomObject)
        this.Primitives.AddCoordinate(result3, nativeListObject(nativeListObject(cell.get("attrs")).get("table-row-index")).getValue(nativeJsonDomTypes.int32), nativeListObject(nativeListObject(cell.get("attrs")).get("table-col-index")).getValue(nativeJsonDomTypes.int32));
    const merges = table3.get("attrs")?.get("table-merges");
    for (const [, coords] of merges instanceof NativeJsonDomObject ? merges : new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext))
      for (const coord of nativeListObject(coords).asArray()) {
        const array19 = nativeListObject(coord);
        this.Primitives.AddCoordinate(result3, nativeListObject(array19.get(0)).getValue(nativeJsonDomTypes.int32), nativeListObject(array19.get(1)).getValue(nativeJsonDomTypes.int32));
      }
    return result3;
  }
  Property(schema4, path) {
    let scope = schema4, definition2 = null;
    for (const part3 of nativeListObject(path).replace(/^\/+/, "").split("/")) {
      const node3 = nativeListObject(scope).get(part3.replace(/~1/g, "/").replace(/~0/g, "~"));
      definition2 = node3 instanceof NativeJsonDomObject ? node3 : argument43(`Undocumented property '${path}'.`);
      const properties3 = definition2.get("properties");
      scope = properties3 instanceof NativeJsonDomObject ? properties3 : new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext);
    }
    return nativeListObject(definition2);
  }
  NormalizeProperties(schema4, cell, properties3) {
    const flattened = new NativeJsonDomArray();
    const add = (path, input2) => {
      const definition2 = this.Property(schema4, path);
      if (definition2.get("properties") instanceof NativeJsonDomObject && input2.valueKind === "Object") {
        for (const child2 of input2.enumerateObject())
          add(path + "/" + child2.name.replace(/~/g, "~0").replace(/\//g, "~1"), child2.value);
        return;
      }
      this.RequireStatic(schema4, path);
      let normalized = NativeJsonDomNode.parse(input2.getRawText(), void 0, {}, this.Primitives.JsonDomHashContext);
      if (definition2.get("allowDevice")?.getValue(nativeJsonDomTypes.boolean) === true && input2.valueKind !== "Array") {
        const clone2 = NativeFormJsonPointer.Get(cell, path, this.Primitives.CurrentCulture)?.deepClone();
        const devices2 = clone2 instanceof NativeJsonDomArray ? clone2 : new NativeJsonDomArray();
        while (devices2.count < 2)
          devices2.add(null);
        devices2.setAt(1, normalized);
        normalized = devices2;
      }
      const property7 = new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext);
      property7.set("path", value2(path));
      property7.set("value", normalized);
      flattened.add(property7);
    };
    for (const property7 of properties3.enumerateArray())
      add(property7.getProperty("path").getString(), property7.getProperty("value"));
    return this.Primitives.SerializeDefaultNodeToElement(flattened);
  }
  RequireStatic(schema4, path) {
    if (["/id", "/type", "/children"].includes(path) || nativeListObject(path).includes("control_display") || path.includes("control_validation") || path.includes("control_event_rule") || path.includes("control_action") || path.includes("table-row-index") || path.includes("table-col-index"))
      argument43("This property is owned by a structural, formula, validation or Action tool.");
    if (this.HasAgentProperty(this.Property(schema4, path)))
      argument43(`'${path}' contains Agent-backed properties; set individual static leaves or use a formula tool.`);
  }
  HasAgentProperty(definition2) {
    if (nativeListObject(definition2).get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true || definition2.get("isCode")?.getValue(nativeJsonDomTypes.boolean) === true || definition2.get("isFormulaVars")?.getValue(nativeJsonDomTypes.boolean) === true)
      return true;
    const properties3 = definition2.get("properties");
    if (properties3 instanceof NativeJsonDomObject) {
      for (const [, property7] of properties3)
        if (property7 instanceof NativeJsonDomObject && this.HasAgentProperty(property7))
          return true;
    }
    return false;
  }
  Validate(table3, requireComplete) {
    const rows5 = nativeListObject(nativeListObject(nativeListObject(nativeListObject(nativeListObject(table3).get("attrs")).get("rows")).get("1")).get("list")).asArray().count;
    const columns = nativeListObject(nativeListObject(nativeListObject(nativeListObject(table3.get("attrs")).get("columns")).get("1")).get("list")).asArray().count, cells = this.Primitives.CreateCoordinateSet();
    for (const cell of nativeListObject(table3.get("children")).asArray()) {
      if (!(cell instanceof NativeJsonDomObject))
        continue;
      const row = nativeListObject(nativeListObject(cell.get("attrs")).get("table-row-index")).getValue(nativeJsonDomTypes.int32), column2 = nativeListObject(nativeListObject(cell.get("attrs")).get("table-col-index")).getValue(nativeJsonDomTypes.int32);
      if (row < 0 || column2 < 0 || row >= rows5 || column2 >= columns || !this.Primitives.AddCoordinate(cells, row, column2))
        invalid48("Invalid or duplicate table cell position.");
    }
    const merged = this.Primitives.CreateCoordinateSet(), merges = table3.get("attrs")?.get("table-merges");
    for (const [key2, node3] of merges instanceof NativeJsonDomObject ? merges : new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext)) {
      const anchor2 = key2.split(",").map((part3) => this.Primitives.ParseCurrentCultureInt32(part3)), coords = [];
      for (const coord of nativeListObject(node3).asArray()) {
        const array19 = nativeListObject(coord);
        coords.push([nativeListObject(array19.get(0)).getValue(nativeJsonDomTypes.int32), nativeListObject(array19.get(1)).getValue(nativeJsonDomTypes.int32)]);
      }
      if (anchor2.length !== 2 || coords.length < 2 || !this.Primitives.ContainsCoordinate(cells, anchor2[0], anchor2[1]) || minimumCoordinate(coords, 0) !== anchor2[0] || minimumCoordinate(coords, 1) !== anchor2[1])
        invalid48("Merge must have a top-left anchor control.");
      if (coords.length !== Math.imul(maximumCoordinate(coords, 0) - anchor2[0] + 1 | 0, maximumCoordinate(coords, 1) - anchor2[1] + 1 | 0))
        invalid48("Merge must cover a complete rectangle.");
      for (const [row, column2] of coords) {
        if (row < 0 || column2 < 0 || row >= rows5 || column2 >= columns || !this.Primitives.AddCoordinate(merged, row, column2) || (row !== anchor2[0] || column2 !== anchor2[1]) && this.Primitives.ContainsCoordinate(cells, row, column2))
          invalid48("Invalid merge overlap or bounds.");
      }
    }
    if (requireComplete && this.Primitives.CountCoordinates(this.Occupied(table3)) !== Math.imul(rows5, columns))
      invalid48("Table contains unconfigured cells. Complete the planned content or explicitly represent intentional blank cells.");
  }
};
function tryGetNativeTableCellIndex(control, name) {
  const node3 = control?.get("attrs")?.get(name);
  if (!(node3 instanceof NativeJsonDomValue))
    return { success: false, value: -1 };
  const result3 = node3.tryGetValue(nativeJsonDomTypes.int32);
  return { success: result3.success, value: result3.value };
}
function validateNativeTableTrack(track, row, primitives) {
  if (track.valueKind !== "Object")
    argument43("Each track must be an object.");
  const sizing = track.tryGetProperty("sizing"), mode = sizing === void 0 ? "default" : sizing.getString() ?? "";
  const units = row ? ["px", "vw", "fr", "vh", "rem", "auto"] : ["px", "%", "fr", "em", "rem", "vw", "vh", "auto"];
  const unit2 = (key2) => {
    const property7 = track.tryGetProperty(key2);
    if (property7 === void 0 || property7.valueKind !== "String" || !units.includes(property7.getString()))
      argument43(`Invalid or missing ${key2}.`);
    return property7.getString();
  };
  const number3 = (key2) => {
    const property7 = track.tryGetProperty(key2);
    if (property7 === void 0 || property7.valueKind !== "Number")
      argument43(`${key2} must be a nonnegative finite number.`);
    const result3 = primitives.TryGetDouble(property7);
    if (!result3.success || !Number.isFinite(result3.value) || result3.value < 0)
      argument43(`${key2} must be a nonnegative finite number.`);
    return result3.value;
  };
  if (mode === "minmax") {
    const min = number3("min"), max = number3("max"), minUnit = unit2("minU"), maxUnit = unit2("maxU");
    if (minUnit === maxUnit && min > max)
      argument43("min exceeds max for the same unit.");
  } else if (mode === "default") {
    if (unit2("unit") === "auto") {
      const property7 = track.tryGetProperty("value");
      if (property7 === void 0 || property7.valueKind !== "Null")
        argument43("auto requires value:null.");
    } else
      number3("value");
  } else
    argument43("sizing must be default or minmax.");
}

// dist/core/domains/data-report/native-graph-routing.js
var Point = class {
  X;
  Y;
  constructor(X, Y) {
    this.X = X;
    this.Y = Y;
  }
};
var Box = class {
  X;
  Y;
  constructor(X, Y) {
    this.X = X;
    this.Y = Y;
  }
  get Right() {
    return this.X + NativeDataReportGraphRouting.NodeWidth;
  }
  get Bottom() {
    return this.Y + NativeDataReportGraphRouting.NodeHeight;
  }
  get Center() {
    return new Point(this.X + NativeDataReportGraphRouting.NodeWidth / 2, this.Y + NativeDataReportGraphRouting.NodeHeight / 2);
  }
};
var Segment = class {
  Start;
  End;
  constructor(Start, End) {
    this.Start = Start;
    this.End = End;
  }
  get Vertical() {
    return this.Start.X === this.End.X;
  }
  get Length() {
    return Math.abs(this.Start.X - this.End.X) + Math.abs(this.Start.Y - this.End.Y);
  }
};
var Route = class {
  Vertices;
  Segments;
  constructor(Vertices, Segments) {
    this.Vertices = Vertices;
    this.Segments = Segments;
  }
};
var clearance = 36;
var NativeDataReportGraphRouting = class {
  Primitives;
  static NodeWidth = 230;
  static NodeHeight = 66;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  Apply(resource8, existingResource) {
    const p = this.Primitives, d = p.Dictionary, shapes = [...this.OfObjects(nativeListObject(nativeListObject(resource8).get("childshapes")).asArray())];
    const nodes2 = d.ToOrdinal(filterSequence(shapes, (shape2) => nativeListObject(nativeListObject(shape2.get("stencil")).get("id")).getValue("System.String") !== "SequenceFlow"), (shape2) => this.Text(shape2, "id"), (shape2) => new Box(nativeListObject(nativeListObject(shape2.get("position")).get("x")).getValue(nativeJsonDomTypes.double), nativeListObject(nativeListObject(shape2.get("position")).get("y")).getValue(nativeJsonDomTypes.double)));
    const flows = [...filterSequence(shapes, (shape2) => nativeListObject(nativeListObject(shape2.get("stencil")).get("id")).getValue("System.String") === "SequenceFlow")];
    const fanOut = d.ToOrdinal(p.GroupByOrdinal(flows, (flow) => this.Text(flow, "source", "id")), (group4) => group4.Key, (group4) => p.Count(group4));
    const fanIn = d.ToOrdinal(p.GroupByOrdinal(flows, (flow) => this.Text(flow, "target", "id")), (group4) => group4.Key, (group4) => p.Count(group4));
    const oldShapes = existingResource === null ? null : existingResource.get("childshapes");
    const existing = oldShapes === null ? null : d.ToOrdinal(filterSequence(this.OfObjects(oldShapes.asArray()), (shape2) => {
      const stencil3 = shape2.get("stencil"), id11 = stencil3 === null ? null : stencil3.get("id");
      return (id11 === null ? null : id11.getValue("System.String")) === "SequenceFlow";
    }), (shape2) => this.Text(shape2, "id"), (shape2) => shape2);
    const occupied = [], pending = [];
    for (const flow of flows) {
      const sourceId7 = this.Text(flow, "source", "id"), targetId7 = this.Text(flow, "target", "id");
      const old = existing === null ? null : d.TryGet(existing, this.Text(flow, "id"));
      if (old?.Found && this.Text(nativeListObject(old.Value), "source", "id") === sourceId7 && this.Text(nativeListObject(old.Value), "target", "id") === targetId7) {
        const vertices = this.TryReadVertices(nativeListObject(old.Value));
        if (vertices !== null && vertices.length > 0) {
          const segments2 = this.SafeSegments(d.Get(nodes2, sourceId7), d.Get(nodes2, targetId7), vertices, d.Values(nodes2));
          if (segments2 !== null) {
            flow.set("vertices", nativeListObject(nativeListObject(old.Value).get("vertices")).deepClone());
            occupied.push(...segments2);
            continue;
          }
        }
      }
      pending.push(flow);
    }
    for (const flow of [...pending]) {
      const sourceId7 = this.Text(flow, "source", "id"), targetId7 = this.Text(flow, "target", "id");
      const segments2 = this.NativeSegments(d.Get(nodes2, sourceId7), d.Get(nodes2, targetId7), d.Get(fanOut, sourceId7), d.Get(fanIn, targetId7), d.Values(nodes2));
      if (segments2 === null)
        continue;
      flow.set("vertices", new NativeJsonDomArray([], void 0, p.HashContext));
      occupied.push(...segments2);
      pending.splice(pending.indexOf(flow), 1);
    }
    function* rows5(boxes) {
      for (const box of boxes)
        yield* [box.Y - clearance, box.Bottom + clearance];
    }
    function* columns(boxes) {
      for (const box of boxes)
        yield* [box.X - clearance, box.Right + clearance];
    }
    const rowValues = [...p.OrderDouble(p.DistinctDouble(rows5(d.Values(nodes2))))], columnValues = [...p.OrderDouble(p.DistinctDouble(columns(d.Values(nodes2))))];
    for (const flow of p.OrderByDouble(pending, (flow2) => Math.abs(d.Get(nodes2, this.Text(flow2, "target", "id")).X - d.Get(nodes2, this.Text(flow2, "source", "id")).X))) {
      const sourceId7 = this.Text(flow, "source", "id"), targetId7 = this.Text(flow, "target", "id"), source3 = d.Get(nodes2, sourceId7), target6 = d.Get(nodes2, targetId7);
      const verticalFirst = d.Get(fanOut, sourceId7) > 1 && source3.Center.Y !== target6.Center.Y, horizontalFirst = !verticalFirst && d.Get(fanIn, targetId7) > 1 && source3.Center.Y !== target6.Center.Y;
      let selected = null, bestDirection = 2147483647, bestCost = Infinity;
      for (const candidate2 of this.Candidates(source3, target6, rowValues, columnValues)) {
        const vertices = this.Normalize(candidate2), segments2 = this.SafeSegments(source3, target6, vertices, d.Values(nodes2));
        if (segments2 === null)
          continue;
        const direction = verticalFirst && !segments2[0].Vertical || horizontalFirst && segments2[0].Vertical ? 1 : 0;
        const cost = this.Sum(segments2, (segment) => segment.Length) + vertices.length * 20 + this.Sum(segments2, (segment) => this.Sum(occupied, (other) => this.Conflict(segment, other))) * 1e4;
        if (direction > bestDirection || direction === bestDirection && p.CompareDouble(cost, bestCost) >= 0)
          continue;
        bestDirection = direction;
        bestCost = cost;
        selected = new Route(vertices, segments2);
      }
      if (selected === null)
        throw new NativeChildRuntimeError("ArgumentException", `Sequence Flow '${this.Text(flow, "id") ?? ""}' cannot be routed without crossing a component. Check component positions.`);
      flow.set("vertices", new NativeJsonDomArray(selected.Vertices.map((point) => {
        const value3 = new NativeJsonDomObject([], void 0, p.HashContext);
        value3.set("x", NativeJsonDomValue.create(point.X, nativeJsonDomTypes.double));
        value3.set("y", NativeJsonDomValue.create(point.Y, nativeJsonDomTypes.double));
        return value3;
      }), void 0, p.HashContext));
      occupied.push(...selected.Segments);
    }
  }
  NativeSegments(source3, target6, fanOut, fanIn, boxes) {
    if (source3.Center.X === target6.Center.X || source3.Center.Y === target6.Center.Y)
      return this.SafeSegments(source3, target6, [], boxes);
    if (target6.X <= source3.Right)
      return null;
    const verticalFirst = [new Point(source3.Center.X, target6.Center.Y)], horizontalFirst = [new Point(target6.Center.X, source3.Center.Y)];
    if (fanOut > 1 && fanIn === 1)
      return this.SafeSegments(source3, target6, verticalFirst, boxes);
    if (fanIn > 1 && fanOut === 1)
      return this.SafeSegments(source3, target6, horizontalFirst, boxes);
    const vertical2 = this.SafeSegments(source3, target6, verticalFirst, boxes), horizontal = this.SafeSegments(source3, target6, horizontalFirst, boxes);
    return vertical2 !== null && horizontal !== null ? [...vertical2, ...horizontal] : null;
  }
  *Candidates(source3, target6, rows5, columns) {
    const start = source3.Center, end = target6.Center;
    if (start.X === end.X || start.Y === end.Y)
      yield [];
    yield [new Point(start.X, end.Y)];
    yield [new Point(end.X, start.Y)];
    for (const y of rows5) {
      yield [new Point(start.X, y), new Point(end.X, y)];
      const sourceX = source3.Right + clearance, targetX = target6.X - clearance;
      yield [new Point(sourceX, start.Y), new Point(sourceX, y), new Point(targetX, y), new Point(targetX, end.Y)];
      yield [new Point(start.X, y), new Point(targetX, y), new Point(targetX, end.Y)];
      yield [new Point(sourceX, start.Y), new Point(sourceX, y), new Point(end.X, y)];
    }
    for (const x of columns)
      yield [new Point(x, start.Y), new Point(x, end.Y)];
  }
  Normalize(vertices) {
    const result3 = [];
    for (const point of vertices) {
      const last4 = result3.at(-1);
      if (last4 !== void 0 && this.Primitives.EqualsDouble(last4.X, point.X) && this.Primitives.EqualsDouble(last4.Y, point.Y))
        continue;
      while (result3.length >= 2 && this.Between(result3.at(-1), result3.at(-2), point))
        result3.pop();
      result3.push(point);
    }
    return result3;
  }
  Between(point, start, end) {
    return (start.X === point.X && point.X === end.X || start.Y === point.Y && point.Y === end.Y) && point.X >= Math.min(start.X, end.X) && point.X <= Math.max(start.X, end.X) && point.Y >= Math.min(start.Y, end.Y) && point.Y <= Math.max(start.Y, end.Y);
  }
  SafeSegments(source3, target6, vertices, boxes) {
    if (anyNativeListSequence(vertices, (point) => anyNativeListSequence(boxes, (box) => point.X > box.X && point.X < box.Right && point.Y > box.Y && point.Y < box.Bottom)))
      return null;
    const start = source3.Center, end = target6.Center, path = [start, ...vertices, end], segments2 = [];
    for (let index3 = 0; index3 < path.length - 1; index3++) {
      const segment = new Segment(path[index3], path[index3 + 1]);
      if (segment.Length > 0)
        segments2.push(segment);
    }
    if (segments2.length === 0 || anyNativeListSequence(segments2, (segment) => segment.Start.X !== segment.End.X && segment.Start.Y !== segment.End.Y))
      return null;
    segments2[0] = this.Primitives.WithRecord(segments2[0], () => ({ Start: this.Anchor(source3, segments2[0].End) }));
    segments2[segments2.length - 1] = this.Primitives.WithRecord(segments2.at(-1), () => ({ End: this.Anchor(target6, segments2.at(-1).Start) }));
    return anyNativeListSequence(segments2, (segment) => anyNativeListSequence(boxes, (box) => this.Intersects(segment, box))) ? null : segments2;
  }
  Anchor(box, next) {
    return next.X === box.Center.X ? new Point(next.X, next.Y < box.Center.Y ? box.Y : box.Bottom) : new Point(next.X < box.Center.X ? box.X : box.Right, box.Center.Y);
  }
  Intersects(segment, box) {
    return segment.Start.X === segment.End.X ? segment.Start.X > box.X && segment.Start.X < box.Right && Math.max(segment.Start.Y, segment.End.Y) > box.Y && Math.min(segment.Start.Y, segment.End.Y) < box.Bottom : segment.Start.Y > box.Y && segment.Start.Y < box.Bottom && Math.max(segment.Start.X, segment.End.X) > box.X && Math.min(segment.Start.X, segment.End.X) < box.Right;
  }
  Conflict(first2, second) {
    const firstVertical = first2.Vertical, secondVertical = second.Vertical;
    if (firstVertical !== secondVertical) {
      const vertical2 = firstVertical ? first2 : second, horizontal = firstVertical ? second : first2;
      return vertical2.Start.X > Math.min(horizontal.Start.X, horizontal.End.X) && vertical2.Start.X < Math.max(horizontal.Start.X, horizontal.End.X) && horizontal.Start.Y > Math.min(vertical2.Start.Y, vertical2.End.Y) && horizontal.Start.Y < Math.max(vertical2.Start.Y, vertical2.End.Y) ? 1 : 0;
    }
    if (firstVertical ? first2.Start.X !== second.Start.X : first2.Start.Y !== second.Start.Y)
      return 0;
    return firstVertical ? Math.max(0, Math.min(Math.max(first2.Start.Y, first2.End.Y), Math.max(second.Start.Y, second.End.Y)) - Math.max(Math.min(first2.Start.Y, first2.End.Y), Math.min(second.Start.Y, second.End.Y))) : Math.max(0, Math.min(Math.max(first2.Start.X, first2.End.X), Math.max(second.Start.X, second.End.X)) - Math.max(Math.min(first2.Start.X, first2.End.X), Math.min(second.Start.X, second.End.X)));
  }
  TryReadVertices(flow) {
    const array19 = nativeListObject(flow).get("vertices");
    if (!(array19 instanceof NativeJsonDomArray))
      return null;
    const points = [];
    for (const item3 of array19) {
      if (!(item3 instanceof NativeJsonDomObject) || item3.count !== 2)
        return null;
      const x = item3.get("x");
      if (!(x instanceof NativeJsonDomValue))
        return null;
      const y = item3.get("y");
      if (!(y instanceof NativeJsonDomValue))
        return null;
      const px = x.tryGetValue(nativeJsonDomTypes.double);
      if (!px.success)
        return null;
      const py = y.tryGetValue(nativeJsonDomTypes.double);
      if (!py.success || !Number.isFinite(px.value) || !Number.isFinite(py.value))
        return null;
      points.push(new Point(px.value, py.value));
    }
    return points;
  }
  Text(shape2, ...path) {
    let value3 = shape2;
    for (const part3 of path)
      value3 = nativeListObject(value3).get(part3);
    return nativeListObject(value3).getValue("System.String");
  }
  *OfObjects(values3) {
    for (const value3 of values3)
      if (value3 instanceof NativeJsonDomObject)
        yield value3;
  }
  Sum(values3, selector) {
    let result3 = 0;
    for (const value3 of values3)
      result3 += selector(value3);
    return result3;
  }
};

// dist/core/domains/app/native-app-settings-save-lifecycle.js
var NativeAppSettingsSaveOutcome = class {
  Operation;
  Replayed;
  constructor(Operation, Replayed) {
    this.Operation = Operation;
    this.Replayed = Replayed;
  }
};
var nativeAppSettingsSaveOutcomeJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Execution.AppSettingsSaveOutcome",
  constructorParameters: true,
  members: [
    { name: "Operation", type: nativeAppSettingsSaveOperationJsonType },
    { name: "Replayed", type: { kind: "boolean" } }
  ]
};
var NativeAppSettingsSaveException = class extends NativeChildRuntimeError {
  Code;
  InnerException;
  constructor(Code, message2, InnerException = null) {
    super("AppSettingsSaveException", message2, Code);
    this.Code = Code;
    this.InnerException = InnerException;
  }
};

// dist/core/domains/data-report/native-graph-layout.js
var NativeDataReportLayoutResult = class {
  Resource;
  PreservedExistingPositions;
  constructor(Resource, PreservedExistingPositions) {
    this.Resource = Resource;
    this.PreservedExistingPositions = PreservedExistingPositions;
  }
};
var nativeDataReportLayoutResultJsonType = { kind: "object", name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.DataReport.DataReportLayoutResult", constructorParameters: true, members: [
  { name: "Resource", type: { kind: "json-element" } },
  { name: "PreservedExistingPositions", type: { kind: "boolean" } }
] };
var Node = class {
  Id;
  Type;
  Index;
  Shape;
  constructor(Id, Type, Index, Shape) {
    this.Id = Id;
    this.Type = Type;
    this.Index = Index;
    this.Shape = Shape;
  }
};
var Flow = class {
  Id;
  SourceId;
  TargetId;
  constructor(Id, SourceId, TargetId) {
    this.Id = Id;
    this.SourceId = SourceId;
    this.TargetId = TargetId;
  }
};
var Position = class {
  X;
  Y;
  constructor(X, Y) {
    this.X = X;
    this.Y = Y;
  }
};
var Graph = class {
  Nodes;
  Flows;
  ById;
  Output;
  constructor(Nodes, Flows, ById, Output) {
    this.Nodes = Nodes;
    this.Flows = Flows;
    this.ById = ById;
    this.Output = Output;
  }
};
var MarginX = 100;
var MarginY = 100;
var ColumnGap = 350;
var RowGap = 180;
function argument44(message2, paramName = null) {
  throw new NativeChildRuntimeError("ArgumentException", paramName === null ? message2 : message2 + ` (Parameter '${paramName}')`, null, paramName);
}
var NativeDataReportGraphLayout = class {
  Primitives;
  Routing;
  constructor(Primitives, Routing) {
    this.Primitives = Primitives;
    this.Routing = Routing;
  }
  Apply(resource8, existingResource = null) {
    const p = this.Primitives, d = p.Dictionary, root2 = this.ParseRoot(resource8);
    if (!root2.containsKey("lineType"))
      root2.set("lineType", NativeJsonDomValue.create("rounded", nativeJsonDomTypes.string));
    const graph = this.ReadGraph(root2);
    this.NormalizeDataSourceLineage(graph);
    let existingPositions = null, preservedRoot = null, preserve = false;
    if (!permissionBlank(existingResource)) {
      try {
        const existingNode = NativeJsonDomNode.parse(existingResource, void 0, {}, p.HashContext);
        if (existingNode instanceof NativeJsonDomObject) {
          const existing = this.ReadGraph(existingNode);
          preserve = this.HasSameTopology(graph, existing);
          if (preserve) {
            existingPositions = this.ReadPositions(existing);
            if (existingPositions.size === graph.Nodes.length)
              preservedRoot = existingNode;
          }
        }
      } catch (error2) {
        if (!(error2 instanceof NativeJsonSerializerError || error2 instanceof NativeChildRuntimeError) || error2.exceptionType !== "JsonException")
          throw error2;
        preserve = false;
      }
    }
    const generated = this.Layout(graph);
    for (const node3 of graph.Nodes) {
      const current = existingPositions === null ? null : d.TryGet(existingPositions, node3.Id);
      const position = current?.Found ? current.Value : d.Get(generated, node3.Id);
      const value3 = new NativeJsonDomObject([], void 0, p.HashContext);
      value3.set("x", NativeJsonDomValue.create(position.X, nativeJsonDomTypes.double));
      value3.set("y", NativeJsonDomValue.create(position.Y, nativeJsonDomTypes.double));
      node3.Shape.set("position", value3);
    }
    this.Routing.Apply(root2, preservedRoot);
    return new NativeDataReportLayoutResult(p.SerializeDefaultToElement(root2), preserve && existingPositions?.size === graph.Nodes.length);
  }
  ParseRoot(resource8) {
    if (resource8.valueKind !== "Object")
      argument44("Data Report Resource must be an object.", "resource");
    const value3 = NativeJsonDomNode.parse(resource8.getRawText(), void 0, {}, this.Primitives.HashContext);
    return value3 === null ? argument44("Data Report Resource must be a JSON object.", "resource") : value3.asObject();
  }
  NormalizeDataSourceLineage(graph) {
    for (const node3 of filterSequence(graph.Nodes, (node4) => node4.Type === "input")) {
      const properties3 = node3.Shape.get("properties");
      if (!(properties3 instanceof NativeJsonDomObject))
        continue;
      const fields2 = properties3.get("fields");
      if (!(fields2 instanceof NativeJsonDomArray))
        continue;
      for (const field3 of fields2)
        if (field3 instanceof NativeJsonDomObject) {
          const idValue = field3.get("id");
          if (!(idValue instanceof NativeJsonDomValue))
            continue;
          const fieldId = idValue.tryGetValue("System.String");
          if (fieldId.success && !permissionBlank(fieldId.value))
            field3.set("source", NativeJsonDomValue.create(node3.Id + "#" + fieldId.value, nativeJsonDomTypes.string));
        }
    }
  }
  ReadGraph(root2) {
    const d = this.Primitives.Dictionary, shapes = root2.get("childshapes");
    if (!(shapes instanceof NativeJsonDomArray))
      argument44("Data Report Resource childshapes must be an array.");
    const nodes2 = [], flows = [], ids = /* @__PURE__ */ new Set();
    for (let index3 = 0; index3 < shapes.count; index3++) {
      const value3 = shapes.getAt(index3);
      if (!(value3 instanceof NativeJsonDomObject))
        argument44(`Data Report childshape at index ${this.Primitives.FormatInt32CurrentCulture(index3)} must be an object.`);
      const id11 = this.RequiredString(value3, "id", `childshape at index ${this.Primitives.FormatInt32CurrentCulture(index3)}`);
      if (ids.has(id11))
        argument44(`Data Report shape ID '${id11}' is duplicated.`);
      ids.add(id11);
      const stencil3 = value3.get("stencil");
      if (!(stencil3 instanceof NativeJsonDomObject))
        argument44(`Data Report shape '${id11}' must contain stencil.`);
      const type3 = this.RequiredString(stencil3, "id", `shape '${id11}' stencil`);
      if (type3 === "SequenceFlow") {
        const source3 = value3.get("source");
        if (!(source3 instanceof NativeJsonDomObject))
          argument44(`Sequence Flow '${id11}' must contain source.`);
        const target6 = value3.get("target");
        if (!(target6 instanceof NativeJsonDomObject))
          argument44(`Sequence Flow '${id11}' must contain target.`);
        flows.push(new Flow(id11, this.RequiredString(source3, "id", `Sequence Flow '${id11}' source`), this.RequiredString(target6, "id", `Sequence Flow '${id11}' target`)));
      } else
        nodes2.push(new Node(id11, type3, index3, value3));
    }
    if (nodes2.length === 0)
      argument44("Data Report graph must contain nodes.");
    const byId = d.ToOrdinal(nodes2, (node3) => node3.Id, (node3) => node3);
    for (const flow of flows) {
      if (!d.ContainsKey(byId, flow.SourceId))
        argument44(`Sequence Flow '${flow.Id}' source '${flow.SourceId}' is not a node.`);
      if (!d.ContainsKey(byId, flow.TargetId))
        argument44(`Sequence Flow '${flow.Id}' target '${flow.TargetId}' is not a node.`);
      if (flow.SourceId === flow.TargetId)
        argument44(`Sequence Flow '${flow.Id}' cannot connect a node to itself.`);
    }
    const outputs = [...filterSequence(nodes2, (node3) => node3.Type === "output")];
    if (outputs.length !== 1)
      argument44("Data Report graph must contain exactly one output node.");
    return new Graph(nodes2, flows, byId, outputs[0]);
  }
  Layout(graph) {
    const p = this.Primitives, d = p.Dictionary;
    const incoming = d.ToOrdinal(graph.Nodes, (node3) => node3.Id, () => []), outgoing = d.ToOrdinal(graph.Nodes, (node3) => node3.Id, () => []);
    for (const flow of graph.Flows) {
      d.Get(incoming, flow.TargetId).push(flow.SourceId);
      d.Get(outgoing, flow.SourceId).push(flow.TargetId);
    }
    const contributesToOutput = /* @__PURE__ */ new Set(), ancestors = [];
    ancestors.push(graph.Output.Id);
    while (ancestors.length > 0) {
      const id11 = ancestors.pop();
      if (contributesToOutput.has(id11))
        continue;
      contributesToOutput.add(id11);
      for (const source3 of d.Get(incoming, id11))
        ancestors.push(source3);
    }
    const detached2 = [...mapNativeListSequence(filterSequence(graph.Nodes, (node3) => !contributesToOutput.has(node3.Id)), (node3) => node3.Id)];
    if (detached2.length > 0)
      argument44("Every Data Report node must contribute to Data output. Disconnected: " + detached2.join(", "));
    const remaining = d.ToOrdinal(incoming, (pair) => pair[0], (pair) => pair[1].length), ready = p.NewStringIntStringPriorityQueue();
    for (const node3 of filterSequence(graph.Nodes, (node4) => d.Get(remaining, node4.Id) === 0))
      ready.Enqueue(node3.Id, [node3.Index, node3.Id]);
    const topological = [];
    for (let next = ready.TryDequeue(); next.Success; next = ready.TryDequeue()) {
      const id11 = next.Element;
      topological.push(id11);
      const targets = p.ThenBy(p.OrderBy(d.Get(outgoing, id11), (target6) => d.Get(graph.ById, target6).Index, "System.Int32.Default"), (target6) => target6, "StringComparer.Ordinal");
      for (const target6 of targets) {
        const count5 = d.Get(remaining, target6) - 1;
        remaining.set(target6, count5);
        if (count5 === 0)
          ready.Enqueue(target6, [d.Get(graph.ById, target6).Index, target6]);
      }
    }
    if (topological.length !== graph.Nodes.length)
      argument44("Data Report graph must be acyclic.");
    const distanceToOutput = d.NewOrdinal();
    distanceToOutput.set(graph.Output.Id, 0);
    for (let index3 = topological.length - 1; index3 >= 0; index3--) {
      const id11 = topological[index3];
      if (id11 === graph.Output.Id)
        continue;
      const distances = [...mapNativeListSequence(filterSequence(d.Get(outgoing, id11), (target6) => d.ContainsKey(distanceToOutput, target6)), (target6) => d.Get(distanceToOutput, target6) + 1)];
      if (distances.length > 0)
        distanceToOutput.set(id11, p.MaxInt(distances));
    }
    const disconnected = [...mapNativeListSequence(filterSequence(graph.Nodes, (node3) => !d.ContainsKey(distanceToOutput, node3.Id)), (node3) => node3.Id)];
    if (disconnected.length > 0)
      argument44("Every Data Report node must contribute to Data output. Disconnected: " + disconnected.join(", "));
    const maxDistance = p.MaxInt(d.Values(distanceToOutput)), rank = d.ToOrdinal(distanceToOutput, (pair) => pair[0], (pair) => maxDistance - pair[1]);
    const layers = d.ToInt(p.GroupByInt(graph.Nodes, (node3) => d.Get(rank, node3.Id)), (group4) => group4.Key, (group4) => [...p.ThenBy(p.OrderBy(group4, (node3) => node3.Index, "System.Int32.Default"), (node3) => node3.Id, "StringComparer.Ordinal")]);
    for (let sweep = 0; sweep < 2; sweep++) {
      this.ReorderLayers(layers, rank, incoming, true);
      this.ReorderLayers(layers, rank, outgoing, false);
    }
    const maximumLayerSize = p.MaxInt(mapNativeListSequence(layers.values(), (layer) => layer.length)), positions = d.NewOrdinal();
    for (const [layerIndex, layer] of p.OrderBy(layers, (pair) => pair[0], "System.Int32.Default")) {
      const startY = MarginY + (maximumLayerSize - layer.length) * RowGap / 2;
      for (let index3 = 0; index3 < layer.length; index3++)
        positions.set(layer[index3].Id, new Position(MarginX + layerIndex * ColumnGap, startY + index3 * RowGap));
      if (layer.length <= 1)
        continue;
      const centerY = MarginY + (maximumLayerSize - 1) * RowGap / 2;
      const alignedRows = [...mapNativeListSequence(layer, (node3) => {
        const candidates2 = mapNativeListSequence(filterSequence(d.Get(incoming, node3.Id), (source3) => d.Get(rank, source3) === layerIndex - 1), (source3) => d.Get(positions, source3).Y);
        const ordered2 = p.ThenBy(p.ThenBy(p.OrderBy(candidates2, (y) => Math.abs(y - d.Get(positions, node3.Id).Y), "System.Double.Default"), (y) => Math.abs(y - centerY), "System.Double.Default"), (y) => y, "System.Double.Default");
        const fallback3 = d.Get(positions, node3.Id).Y;
        for (const y of ordered2)
          return y;
        return fallback3;
      })];
      let close = false;
      for (let index3 = 0; index3 < alignedRows.length - 1; index3++)
        if (alignedRows[index3 + 1] - alignedRows[index3] < RowGap) {
          close = true;
          break;
        }
      if (close)
        continue;
      for (let index3 = 0; index3 < layer.length; index3++) {
        const id11 = layer[index3].Id;
        positions.set(id11, p.WithRecord(d.Get(positions, id11), () => ({ Y: alignedRows[index3] })));
      }
    }
    return positions;
  }
  ReorderLayers(layers, rank, neighbors, forward) {
    const p = this.Primitives, d = p.Dictionary;
    const layerIndexes = [...forward ? p.OrderBy(layers.keys(), (value3) => value3, "System.Int32.Default") : p.OrderByDescending(layers.keys(), (value3) => value3, "System.Int32.Default")];
    function* indexed(values3) {
      for (const layer of values3)
        for (let index3 = 0; index3 < layer.length; index3++)
          yield { Id: layer[index3].Id, index: index3 };
    }
    const order = d.ToOrdinal(indexed(layers.values()), (pair) => pair.Id, (pair) => pair.index);
    for (const layerIndex of layerIndexes) {
      const items = mapNativeListSequence(d.GetInt(layers, layerIndex), (node3) => ({ Node: node3, Barycenter: this.NeighborOrder(node3.Id, layerIndex, rank, neighbors, order), StableOrder: d.Get(order, node3.Id) }));
      const sorted = p.ThenBy(p.ThenBy(p.OrderBy(items, (item3) => item3.Barycenter ?? item3.StableOrder, "System.Double.Default"), (item3) => item3.StableOrder, "System.Int32.Default"), (item3) => item3.Node.Id, "StringComparer.Ordinal");
      d.SetInt(layers, layerIndex, [...mapNativeListSequence(sorted, (item3) => item3.Node)]);
      for (let index3 = 0; index3 < d.GetInt(layers, layerIndex).length; index3++)
        order.set(d.GetInt(layers, layerIndex)[index3].Id, index3);
    }
  }
  NeighborOrder(id11, layerIndex, rank, neighbors, order) {
    const d = this.Primitives.Dictionary, values3 = [...mapNativeListSequence(filterSequence(d.Get(neighbors, id11), (neighbor) => d.Get(rank, neighbor) !== layerIndex), (neighbor) => d.Get(order, neighbor))];
    return values3.length === 0 ? null : this.Primitives.AverageInt(values3);
  }
  HasSameTopology(current, existing) {
    if (current.Nodes.length !== existing.Nodes.length || current.Flows.length !== existing.Flows.length)
      return false;
    const p = this.Primitives, d = p.Dictionary, existingNodes = d.ToOrdinal(existing.Nodes, (node3) => node3.Id, (node3) => node3.Type);
    if (anyNativeListSequence(current.Nodes, (node3) => {
      const found = d.TryGet(existingNodes, node3.Id);
      return !found.Found || found.Value !== node3.Type;
    }))
      return false;
    const currentEdges = [...p.OrderBy(mapNativeListSequence(current.Flows, this.EdgeKey), (value3) => value3, "StringComparer.Ordinal")];
    const existingEdges = [...p.OrderBy(mapNativeListSequence(existing.Flows, this.EdgeKey), (value3) => value3, "StringComparer.Ordinal")];
    return p.SequenceEqualOrdinal(currentEdges, existingEdges);
  }
  ReadPositions(graph) {
    const positions = this.Primitives.Dictionary.NewOrdinal();
    for (const node3 of graph.Nodes) {
      const position = node3.Shape.get("position");
      if (!(position instanceof NativeJsonDomObject))
        continue;
      const x = this.TryNumber(position.get("x"));
      if (!x.Success)
        continue;
      const y = this.TryNumber(position.get("y"));
      if (!y.Success)
        continue;
      positions.set(node3.Id, new Position(x.Value, y.Value));
    }
    return positions;
  }
  TryNumber(node3) {
    if (node3 instanceof NativeJsonDomValue) {
      const value3 = node3.tryGetValue(nativeJsonDomTypes.double);
      if (value3.success && !Number.isNaN(value3.value) && Math.abs(value3.value) !== Infinity)
        return { Success: true, Value: value3.value };
    }
    return { Success: false, Value: 0 };
  }
  RequiredString(source3, property7, owner) {
    const token2 = source3.get(property7), value3 = token2 === null ? null : token2.getValue("System.String");
    if (permissionBlank(value3))
      argument44(`Data Report ${owner} must contain non-empty ${property7}.`);
    return value3;
  }
  EdgeKey(flow) {
    return flow.SourceId + "\0" + flow.TargetId;
  }
};
export { tryGetNativeTableCellIndex, nativeDataReportGraphSchemaBase, nativeDataReportGraphComponentFiles, NativeDataReportGraphSchema, NativeAppSettingsSaveIdentity, nativeAppSettingsSaveIdentityEquals, NativeAppSettingsSavePhase, nativeAppSettingsSavePhaseJsonType, NativeAppSettingsSaveOperation, NativeAppSettingsApplicationWrite, NativeAppSettingsPreparedBatch, nativeAppSettingsSaveIdentityJsonType, nativeAppSettingsSaveOperationJsonType, nativeAppSettingsApplicationWriteJsonType, nativeAppSettingsPreparedBatchJsonType, createNativeAppAppearanceDefinition, createNativeAppSystemColors, createNativeAppSystemFonts, createNativeAppCustomColor, createNativeAppCustomFont, createNativeAppAppearanceTypography, createNativeAppHeaderAppearance, createNativeAppNavigationAppearance, createNativeAppNavigationItemAppearance, createNativeAppAppearanceRadius, createNativeAppAppearanceBorder, createNativeAppHeaderBorder, createNativeAppAppearanceShadow, createNativeAppLayoutDefinition, createNativeAppStylesDefinition, createNativeAppGlobalColor, createNativeAppGlobalTypography, createNativeAppInfoChanges, createNativeAppLayoutChanges, createNativeAppStylesChanges, createNativeAppGlobalColorChange, createNativeAppGlobalTypographyChange, createNativeAppPermissionsChanges, NativeAppAppearanceDefaultLabels, nativeAppAppearanceDefinitionJsonType, nativeAppSystemColorsJsonType, nativeAppSystemFontsJsonType, nativeAppCustomColorJsonType, nativeAppCustomFontJsonType, nativeAppAppearanceTypographyJsonType, nativeAppHeaderAppearanceJsonType, nativeAppNavigationAppearanceJsonType, nativeAppNavigationItemAppearanceJsonType, nativeAppAppearanceRadiusJsonType, nativeAppAppearanceBorderJsonType, nativeAppHeaderBorderJsonType, nativeAppAppearanceShadowJsonType, nativeAppLayoutDefinitionJsonType, nativeAppStylesDefinitionJsonType, nativeAppGlobalColorJsonType, nativeAppGlobalTypographyJsonType, nativeAppInfoChangesJsonType, nativeAppLayoutChangesJsonType, nativeAppStylesChangesJsonType, nativeAppGlobalColorChangeJsonType, nativeAppGlobalTypographyChangeJsonType, nativeAppPermissionsChangesJsonType, nativeAppAppearanceDefaultLabelsJsonType, NativeAppCreateResult, nativeAppCreateResultJsonType, NativeAppStylesPersistence, NativeAppAppearanceAssembly, NativeAppSettingsPersistenceSupport, NativeAppSharedResourceSnapshot, nativeAppSharedResourceSnapshotJsonType, NativeAppSharedResources, NativeDataReportGraphIdentityResult, nativeDataReportGraphIdentityResultJsonType, NativeDataReportGraphIdentity, NativeDataReportViewRequest, NativeDataReportViewOperation, NativeDataReportViewDraft, nativeDataReportViewRequestJsonType, nativeDataReportViewOperationJsonType, nativeDataReportViewDraftJsonType, NativeDataReportAgentRequirements, createNativeDataReportAgentStateData, nativeDataReportAgentRequirementsJsonType, normalizeNativeDataReportRequirement, readNativeDataReportRequirementString, NativeDataListPlanContinuationState, nativeDataListPlanContinuationStateJsonType, createNativeDataListPlanInstructionsJsonType, NativeControlRecordSortIssue, nativeControlRecordSortIssueJsonType, NativeControlRecordSortValidationCore, NativeKanbanField, NativeGanttField, nativeKanbanFieldJsonType, nativeGanttFieldJsonType, NativeKanbanSupportCore, NativeGanttSupportCore, NativeTableGridSupport, validateNativeTableTrack, NativeDataReportGraphRouting, NativeAppSettingsSaveOutcome, nativeAppSettingsSaveOutcomeJsonType, NativeAppSettingsSaveException, NativeDataReportLayoutResult, nativeDataReportLayoutResultJsonType, NativeDataReportGraphLayout };
