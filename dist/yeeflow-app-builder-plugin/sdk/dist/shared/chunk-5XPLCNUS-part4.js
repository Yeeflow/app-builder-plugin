import "./chunk-5XPLCNUS-part3.js";
import { compileJsonSchema, validateDataReportSource } from "./chunk-5XPLCNUS-part3.js";
import { ProtocolError, canonicalJson, isBuilderWhitespace, requireFixedResource, NativeJsonElement, NativeJsonValueError, nativeJsonRethrowableExceptionSource, serializeNativeJsonString, nativeJsonRawStringsEqual, serializeProviderJsonNode, NativeJsonDocument, requireValue, object, deepFreeze, assertJson, requireFixedResources, exact, int64, text, assertAkAgentSecretFree, APP_SCHEMA_PATHS, contentDigest, appResourceWriteItems, isAkAgentKind, sha256 } from "./chunk-5XPLCNUS-part0.js";


// dist/core/domains/list/view-structure.js
var compiledFilterSchemas = /* @__PURE__ */ new WeakMap();
function compiledViewFilterValidation(value3) {
  return compiledFilterSchemas.get(value3);
}
function compileViewFilterSchema(schema4) {
  const compiled = compileJsonSchema(schema4, { assertFormats: false });
  const validator3 = { validate(value3) {
    const result3 = compiled.evaluate(value3);
    if (result3.valid)
      return;
    const issue4 = result3.issues.find((i) => i.keyword === "enum") ?? result3.issues.find((i) => i.keyword === "required") ?? result3.issues[0];
    const code = issue4.keyword === "enum" ? "FilterSchemaEnum" : issue4.keyword === "required" ? "FilterSchemaRequired" : issue4.keyword === "type" ? "FilterSchemaType" : "FilterSchemaInvalid";
    throw new ProtocolError(code, "/filter" + issue4.path);
  } };
  compiledFilterSchemas.set(validator3, validator3.validate);
  return validator3;
}
function diffViewPaths(prior, next, path = "") {
  if (canonicalJson(prior) === canonicalJson(next))
    return [];
  if (prior === null || next === null || typeof prior !== "object" || typeof next !== "object" || Array.isArray(prior) !== Array.isArray(next))
    return [path];
  const a = prior, b = next;
  return [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].flatMap((key2) => {
    const child2 = path + "/" + key2.replace(/~/g, "~0").replace(/\//g, "~1");
    return !Object.hasOwn(a, key2) || !Object.hasOwn(b, key2) ? [child2] : diffViewPaths(a[key2], b[key2], child2);
  });
}

// dist/core/domains/agent-copilot/component-kinds.js
var isAkAgentToolSubtype = (subtype) => Number.isInteger(subtype) && subtype >= 1 && subtype <= 11;
function isAkAgentComponentKind(type3, subtype) {
  return type3 === 1 ? subtype === 0 : type3 === 2 && isAkAgentToolSubtype(subtype);
}

// dist/core/domains/agent-copilot/definition-validation.js
var AkAgentDefinitionError = class extends Error {
  path;
  detail;
  constructor(path, detail) {
    super(`${path}: ${detail}`);
    this.path = path;
    this.detail = detail;
  }
};
function assertDefinition(valid, path, detail) {
  if (!valid)
    throw new AkAgentDefinitionError(path, detail);
}
var nonempty = (v) => typeof v === "string" && !isBuilderWhitespace(v);
var isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var positive = (v) => typeof v === "string" && /^\d+$/.test(v) && BigInt(v) > 0 && BigInt(v) <= 9223372036854775807n;
var sameId = (a, b) => positive(a) && positive(b) && BigInt(a) === BigInt(b);
var sameAkAgentValue = (a, b) => a === b || a !== void 0 && b !== void 0 && canonicalJson(a) === canonicalJson(b);
var changed = (a, b) => !sameAkAgentValue(a, b);
var types = ["text", "number", "boolean", "date", "img", "file", "richtext"];
function attributes(v, path) {
  assertDefinition(v == null || isObject(v), path, "must be an object when supplied.");
}
function validateCompleteAkAgentModel(model5) {
  assertDefinition(model5 != null, "/Draft/Model", "is required.");
  assertDefinition(nonempty(model5.Id) && typeof model5.Type === "string" && typeof model5.ConnectionId === "string", "/Draft/Model", "must contain string settings.");
  if (model5.Type === "connection") {
    assertDefinition(nonempty(model5.ConnectionId), "/Draft/Model/ConnectionId", "is required for a connection model.");
    assertDefinition(model5.Reasoning == null, "/Draft/Model/Reasoning", "must be omitted for a connection model.");
  } else {
    assertDefinition(model5.ConnectionId === "", "/Draft/Model/ConnectionId", "must be empty for a platform or default model.");
    assertDefinition(model5.Type !== "" || model5.Id === "default", "/Draft/Model/Id", "must be default when Type is empty.");
  }
}
function variables(vars, path, before) {
  assertDefinition(Array.isArray(vars), path, "must be an array.");
  const ids = /* @__PURE__ */ new Set();
  for (const v of vars) {
    assertDefinition(v != null, path, "must contain variable objects.");
    const original = before?.find((p) => p != null && p.id === v.id);
    if (before)
      assertDefinition(vars.filter((p) => p?.id === v.id).length <= Math.max(1, before.filter((p) => p?.id === v.id).length), path + "/id", "must not introduce duplicate identities.");
    if (!original) {
      assertDefinition(nonempty(v.id) && !ids.has(v.id), path + "/id", "must be non-empty and unique.");
      ids.add(v.id);
    }
    if (!original || changed(original.type, v.type))
      assertDefinition(types.includes(v.type), path + "/type", "is unsupported.");
    if (!original || changed(original.description, v.description))
      assertDefinition(typeof v.description === "string", path + "/description", "must be a string.");
  }
}
function skills(draft2, copilot) {
  assertDefinition(Array.isArray(draft2.Skills) && draft2.Skills.every((s) => s === "image" || copilot && s === "canvas") && new Set(draft2.Skills).size === draft2.Skills.length, "/Draft/Skills", "must contain unique supported skills.");
}
function validateCompleteAkAgentDefinition(value3, copilot, baseline) {
  if (baseline) {
    validateUpdate(value3, baseline, copilot);
    return;
  }
  assertDefinition(positive(value3.ID), "/ID", "must be positive.");
  assertDefinition(nonempty(value3.Name), "/Name", "is required.");
  assertDefinition(typeof value3.Description === "string", "/Description", "must be a string.");
  assertDefinition([0, 1].includes(value3.Type) && (!copilot || value3.Type === 1), "/Type", "does not match the Agent/Copilot entry.");
  assertDefinition([0, 1].includes(value3.Status), "/Status", "must be 0 or 1.");
  assertDefinition(isObject(value3.Settings), "/Settings", "must be an object.");
  attributes(value3.Attr, "/Attr");
  assertDefinition(value3.IconUrl != null, "/IconUrl", "is required.");
  assertDefinition(nonempty(value3.IconUrl.i) && typeof value3.IconUrl.b === "string" && typeof value3.IconUrl.c === "string", "/IconUrl", "must include i, b and c strings.");
  assertDefinition(value3.Draft != null, "/Draft", "is required.");
  const draft2 = value3.Draft;
  variables(draft2.InputVariables, "/Draft/InputVariables");
  variables(draft2.OutputVariables, "/Draft/OutputVariables");
  if (copilot) {
    assertDefinition(nonempty(draft2.Instructions), "/Draft/Instructions", "is required.");
    assertDefinition(draft2.Prompt == null && draft2.InputVariables.length === 0 && draft2.OutputVariables.length === 0, "/Draft", "Copilot requires a null Prompt and empty InputVariables/OutputVariables.");
    assertDefinition(Array.isArray(draft2.Suggestions) && draft2.Suggestions.every((v) => typeof v === "string"), "/Draft/Suggestions", "must be an array of strings.");
  } else
    assertDefinition(nonempty(draft2.Prompt), "/Draft/Prompt", "is required.");
  validateCompleteAkAgentModel(draft2.Model);
  skills(draft2, copilot);
  assertDefinition(Array.isArray(value3.Components), "/Components", "must be an array.");
  const ids = /* @__PURE__ */ new Set(), sources2 = /* @__PURE__ */ new Set();
  for (const c of value3.Components) {
    assertDefinition(c != null, "/Components", "must contain component objects.");
    assertDefinition(positive(c.ID) && !ids.has(BigInt(c.ID).toString()), "/Components/ID", "must be positive and unique.");
    ids.add(BigInt(c.ID).toString());
    assertDefinition([1, 2].includes(c.Type), "/Components/Type", "must be 1 or 2.");
    assertDefinition([1, 2].includes(c.NameDescType), "/Components/NameDescType", "must be 1 or 2.");
    if (c.Type === 1) {
      assertDefinition(c.SubType === 0, "/Components/SubType", "Knowledge requires SubType 0.");
      assertDefinition(typeof c.Source === "string", "/Components/Source", "Knowledge requires a source string.");
      assertDefinition(!sources2.has(c.Source), "/Components/Source", "Knowledge sources must be unique.");
      sources2.add(c.Source);
    } else {
      assertDefinition(isAkAgentToolSubtype(c.SubType), "/Components/SubType", "Tool requires SubType 1 through 11.");
      assertDefinition(c.NameDescType === 1, "/Components/NameDescType", "Tool requires NameDescType 1.");
    }
    assertDefinition(nonempty(c.Name) && typeof c.Description === "string", "/Components/Name", "must include Name and Description strings.");
    assertDefinition([0, 1].includes(c.Status), "/Components/Status", "must be 0 or 1.");
    attributes(c.Attr, "/Components/Attr");
    assertDefinition(isObject(c.Settings), "/Components/Settings", "must be an object.");
  }
}
function validateUpdate(v, b, copilot) {
  assertDefinition(positive(v.ID) && sameId(v.ID, b.ID) && v.Type === b.Type && v.IsPublished === b.IsPublished && (!copilot || v.Type === 1), "/ID", "preserve the existing identity, type and publication state.");
  if (changed(b.Name, v.Name))
    assertDefinition(nonempty(v.Name), "/Name", "must be non-empty.");
  if (changed(b.Description, v.Description))
    assertDefinition(typeof v.Description === "string", "/Description", "must be a string.");
  if (changed(b.Status, v.Status))
    assertDefinition([0, 1].includes(v.Status), "/Status", "must be 0 or 1.");
  if (changed(b.Settings, v.Settings))
    assertDefinition(isObject(v.Settings), "/Settings", "must be an object.");
  if (changed(b.Attr, v.Attr))
    attributes(v.Attr, "/Attr");
  if (changed(b.IconUrl, v.IconUrl)) {
    assertDefinition(v.IconUrl != null, "/IconUrl", "must be an object.");
    if (changed(b.IconUrl?.i, v.IconUrl.i))
      assertDefinition(nonempty(v.IconUrl.i), "/IconUrl/i", "must be non-empty.");
    for (const key2 of ["b", "c"])
      if (changed(b.IconUrl?.[key2], v.IconUrl[key2]))
        assertDefinition(typeof v.IconUrl[key2] === "string", "/IconUrl/" + key2, "must be a string.");
  }
  if (changed(b.Draft, v.Draft)) {
    assertDefinition(v.Draft != null, "/Draft", "must be an object.");
    const d = v.Draft, old = b.Draft;
    if (changed(old?.Prompt, d.Prompt))
      assertDefinition(copilot ? d.Prompt == null : nonempty(d.Prompt), "/Draft/Prompt", "does not match the Agent kind.");
    if (copilot && changed(old?.Instructions, d.Instructions))
      assertDefinition(nonempty(d.Instructions), "/Draft/Instructions", "must be non-empty.");
    if (changed(old?.Suggestions, d.Suggestions))
      assertDefinition(Array.isArray(d.Suggestions) && d.Suggestions.every((s) => typeof s === "string"), "/Draft/Suggestions", "must be an array of strings.");
    for (const direction of ["InputVariables", "OutputVariables"])
      if (changed(old?.[direction], d[direction])) {
        variables(d[direction], "/Draft/" + direction, old?.[direction]);
        assertDefinition(!copilot || d[direction].length === 0, "/Draft/" + direction, "Copilot has no variables.");
      }
    if (changed(old?.Model, d.Model)) {
      assertDefinition(d.Model != null, "/Draft/Model", "must be an object.");
      const original = old?.Model;
      if (!original || ["Id", "Type", "ConnectionId"].some((k) => changed(original[k], d.Model[k])))
        validateCompleteAkAgentModel(d.Model);
      if (d.Model.Temperature != null && changed(original?.Temperature, d.Model.Temperature))
        assertDefinition(typeof d.Model.Temperature === "number" && Number.isFinite(d.Model.Temperature) && d.Model.Temperature >= 0 && d.Model.Temperature <= 2, "/Draft/Model/Temperature", "must be between 0 and 2.");
    }
    if (changed(old?.Skills, d.Skills))
      skills(d, copilot);
  }
  if (v.Components == null) {
    assertDefinition(b.Components == null, "/Components", "must be an array when changed.");
    return;
  }
  const ids = /* @__PURE__ */ new Set();
  for (const c of v.Components) {
    assertDefinition(c != null && positive(c.ID) && !ids.has(BigInt(c.ID).toString()), "/Components/ID", "must be positive and unique.");
    ids.add(BigInt(c.ID).toString());
    const old = b.Components?.find((p) => sameId(p.ID, c.ID));
    if (!old) {
      assertDefinition(isAkAgentComponentKind(c.Type, c.SubType), "/Components/Type", "invalid component kind.");
      assertDefinition([1, 2].includes(c.NameDescType) && (c.Type !== 2 || c.NameDescType === 1), "/Components/NameDescType", "invalid component naming mode.");
    } else
      assertDefinition(c.Type === old.Type && c.SubType === old.SubType && c.Source === old.Source && c.Published === old.Published, "/Components/ID", "preserve the existing component identity and publication state.");
    if (old && changed(old.NameDescType, c.NameDescType))
      assertDefinition([1, 2].includes(c.NameDescType) && (c.Type !== 2 || c.NameDescType === 1), "/Components/NameDescType", "invalid component naming mode.");
    if (!old || changed(old.Name, c.Name))
      assertDefinition(nonempty(c.Name), "/Components/Name", "must be non-empty.");
    if (!old || changed(old.Description, c.Description))
      assertDefinition(typeof c.Description === "string", "/Components/Description", "must be a string.");
    if (!old || changed(old.Status, c.Status))
      assertDefinition([0, 1].includes(c.Status), "/Components/Status", "must be 0 or 1.");
    if (!old || changed(old.Settings, c.Settings))
      assertDefinition(isObject(c.Settings), "/Components/Settings", "must be an object.");
    if (!old || changed(old.Attr, c.Attr))
      attributes(c.Attr, "/Components/Attr");
    if (c.Type === 1 && !old)
      assertDefinition(nonempty(c.Source) && v.Components.filter((p) => p.Type === 1 && p.Source === c.Source).length === 1, "/Components/Source", "Knowledge requires a unique source.");
  }
}

// dist/core/domains/agent-copilot/component-value-types.js
function akAgentListFieldValueType(type3) {
  if (type3 === null)
    return null;
  if (["input_number", "currency", "percent", "number"].includes(type3))
    return "number";
  if (["switch", "boolean"].includes(type3))
    return "boolean";
  if (["datepicker", "time", "date"].includes(type3))
    return "date";
  for (const [values3, value3] of [
    [["identity-picker", "user"], "user"],
    [["cost-center-picker", "costcenter"], "costcenter"],
    [["organization-picker", "groupselect"], "groupselect"],
    [["location-picker", "location"], "location"],
    [["file-upload", "file-upload-merge", "file"], "file"],
    [["icon-upload", "img"], "img"],
    [["signer", "signature"], "signature"]
  ])
    if (values3.includes(type3))
      return value3;
  return ["metadata", "mutiple-metadata", "lookup"].includes(type3) ? type3 : "text";
}
function normalizeAkAgentValueType(type3) {
  return type3 === "input" ? "text" : type3 === "input_number" ? "number" : type3 === "datepicker" ? "date" : type3 === "switch" ? "boolean" : type3 === "file-upload" ? "file" : type3;
}

// dist/core/domains/agent-copilot/component-values.js
var object4 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
function validateAkAgentComponentValues(schema4, settings3, inputVariables, outputVariables, isEditorValue, useListFieldTypes = false) {
  const issues = [], validator3 = compileJsonSchema(schema4);
  const formula = (value3, path) => {
    if (Array.isArray(value3))
      for (const item3 of value3)
        formula(item3, path);
    else if (object4(value3)) {
      if (value3.type === "expr" && value3.exprType === "agent_ctx") {
        if (!(typeof value3.id === "string" && typeof value3.valueType === "string" && value3.ctx === "agent_input" && inputVariables.some((v) => v.id === value3.id && v.type === value3.valueType)))
          issues.push(`${path} formula must reference an existing current Agent input variable with matching valueType.`);
        return;
      }
      for (const item3 of Object.values(value3))
        formula(item3, path);
    }
  };
  for (const [direction, agentVariables] of [["Inputs", inputVariables], ["Outputs", outputVariables]]) {
    const variables6 = settings3[direction];
    if (!Array.isArray(variables6))
      continue;
    const byId = new Map(agentVariables.map((v) => [v.id, v])), ids = /* @__PURE__ */ new Set();
    for (const variable5 of variables6) {
      if (!object4(variable5))
        continue;
      const id11 = variable5.Id == null ? "" : String(variable5.Id), path = `Settings.${direction}.${id11}.Value`;
      if (ids.has(id11))
        issues.push(`Settings.${direction} contains duplicate variable ID '${id11}'.`);
      ids.add(id11);
      if (String(variable5.FillType) !== "2")
        continue;
      if (!Object.hasOwn(variable5, "Value")) {
        issues.push(`${path} is required when FillType is '2'.`);
        continue;
      }
      const value3 = variable5.Value;
      if (isEditorValue(direction, id11)) {
        formula(value3, path);
        continue;
      }
      if (!validator3.evaluate(value3).valid) {
        issues.push(`${path} must be a variable binding (numeric type 1) or non-empty WorkflowFormulaAgent token array (numeric type 2).`);
        continue;
      }
      const wrapper = value3;
      if (wrapper.type === 2) {
        formula(wrapper.value, path);
        continue;
      }
      const binding3 = wrapper.value, target6 = byId.get(String(binding3.id));
      let sourceType = typeof variable5.Type === "string" ? variable5.Type : null;
      sourceType = useListFieldTypes && direction === "Inputs" ? akAgentListFieldValueType(sourceType) : sourceType === null ? null : { input: "text", input_number: "number", datepicker: "date", switch: "boolean", "file-upload": "file" }[sourceType] ?? sourceType;
      if (!target6 || binding3.valueType !== target6.type || sourceType !== target6.type)
        issues.push(`${path} must reference an existing current Agent ${direction} variable with matching Type and valueType.`);
    }
  }
  return issues;
}

// dist/core/domains/agent-copilot/access-app-resources.js
var masks = { approvalForms: 57, dataLists: 15, documentLibraries: 15, formReports: 8, dataReports: 8, aiAgents: 1 };
var object5 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var nonempty2 = (v) => typeof v === "string" && !isBuilderWhitespace(v);
function assertAccess(v, message2) {
  if (!v)
    throw new Error(message2);
}
function initializeAkAgentAccessAppResources(input2) {
  const settings3 = structuredClone(input2), data2 = settings3.Data;
  assertAccess(object5(data2), "Access App Resources requires Settings.Data for the selected application.");
  const appId = typeof data2.AppID === "string" && /^-?\d+$/.test(data2.AppID) ? Number(data2.AppID) : data2.AppID;
  assertAccess(nonempty2(data2.WorkspaceID) && typeof appId === "number" && Number.isInteger(appId) && appId >= 0 && appId <= 2147483647 && nonempty2(data2.ListSetID), "Access App Resources requires non-empty Data.WorkspaceID/ListSetID and a non-negative AppID.");
  assertAccess(data2.Value == null || data2.Value === data2.ListSetID, "Access App Resources Data.Value must equal the selected application's ListSetID.");
  data2.Value = data2.ListSetID;
  assertAccess(settings3.Inputs == null || Array.isArray(settings3.Inputs) && settings3.Inputs.length === 0, "Access App Resources has no input parameters; use Inputs: [].");
  const resources3 = Object.hasOwn(settings3, "resources") ? settings3.resources : {};
  assertAccess(object5(resources3), "Access App Resources resources must be an object.");
  assertAccess(Object.keys(resources3).every((key2) => Object.hasOwn(masks, key2)), "Access App Resources contains an unsupported resource category.");
  const checkMask = (key2, value3) => {
    assertAccess(object5(value3) && typeof value3.permissions === "number" && Number.isInteger(value3.permissions), `Access App Resources ${key2} permissions must be an integer.`);
    const permissions2 = value3.permissions;
    assertAccess(permissions2 >= 0 && permissions2 <= 2147483647 && (permissions2 & ~masks[key2]) === 0, `Access App Resources ${key2} has unsupported permissions ${permissions2}; allowed mask is ${masks[key2]}.`);
  };
  for (const key2 of Object.keys(masks)) {
    const config4 = resources3[key2];
    if (config4 == null) {
      resources3[key2] = null;
      continue;
    }
    assertAccess(object5(config4), `Access App Resources ${key2} must be an object.`);
    assertAccess(!Object.hasOwn(config4, "permissions"), `Access App Resources ${key2}.permissions must be inside all or items.`);
    if (config4.all != null)
      checkMask(key2, config4.all);
    const items = config4.items;
    assertAccess(items == null || Array.isArray(items), `Access App Resources ${key2}.items must be an array.`);
    const ids = /* @__PURE__ */ new Set();
    for (const item3 of items ?? []) {
      assertAccess(object5(item3) && nonempty2(item3.id) && !ids.has(String(item3.id)), `Access App Resources ${key2}.items requires non-empty, unique resource IDs.`);
      ids.add(String(item3.id));
      checkMask(key2, item3);
    }
    const all = object5(config4.all) ? config4.all : void 0, preserveAll = all && Object.keys(all).some((k) => k !== "permissions");
    if (all && Number(all.permissions) > 0) {
      assertAccess(!Array.isArray(items) || items.length === 0, `Access App Resources ${key2} must select either all or items, not both.`);
      delete config4.items;
    } else if (Array.isArray(items) && items.length > 0) {
      if (!preserveAll)
        delete config4.all;
    } else if (!Object.keys(config4).some((k) => !["all", "items"].includes(k)) && !preserveAll) {
      resources3[key2] = null;
      continue;
    }
    if (config4.all === null)
      delete config4.all;
    if (config4.items === null)
      delete config4.items;
  }
  settings3.resources = resources3;
  return settings3;
}
function akAgentAccessAppResourcesIssues(settings3) {
  try {
    initializeAkAgentAccessAppResources(settings3);
    return [];
  } catch (e) {
    return [e instanceof Error ? e.message : String(e)];
  }
}

// dist/core/domains/agent-copilot/settings-contract.js
var object6 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var nonempty3 = (v) => typeof v === "string" && !isBuilderWhitespace(v);
var elementText = (value3) => value3 == null ? "" : typeof value3 === "object" ? JSON.stringify(value3) : typeof value3 === "boolean" ? value3 ? "True" : "False" : String(value3);
function akAgentSettingsContractIssues(value3, definition2, path, original, updating = false) {
  if (updating && sameAkAgentValue(value3, original))
    return [];
  if (value3 == null)
    return updating && definition2.enum != null ? [`${path} must not be null.`] : [];
  const type3 = definition2.valueType;
  if (typeof type3 === "string" && !(type3 === "any" || type3 === "string" && typeof value3 === "string" || type3 === "boolean" && typeof value3 === "boolean" || type3 === "number" && typeof value3 === "number" || type3 === "object" && object6(value3) || type3 === "array" && Array.isArray(value3) || type3 === "enum" && !object6(value3) && !Array.isArray(value3)))
    return [`${path} must be ${type3}.`];
  const issues = [];
  if (object6(definition2.enum) && !Object.hasOwn(definition2.enum, typeof value3 === "string" ? value3 : JSON.stringify(value3)))
    issues.push(`${path} must be one of: ${Object.keys(definition2.enum).join(", ")}.`);
  if (object6(value3) && object6(definition2.properties)) {
    for (const [key2, contract3] of Object.entries(definition2.properties))
      if (object6(contract3) && Object.hasOwn(value3, key2))
        issues.push(...akAgentSettingsContractIssues(value3[key2], contract3, path + "." + key2, object6(original) ? original[key2] : void 0, updating));
  }
  if (Array.isArray(value3) && object6(definition2.items))
    value3.forEach((item3, index3) => {
      if (item3 != null)
        issues.push(...akAgentSettingsContractIssues(item3, definition2.items, `${path}[${index3}]`));
    });
  return issues;
}
function akAgentToolSettingsIssues(subType, settings3, baseline, accessAppResourcesIssues = akAgentAccessAppResourcesIssues) {
  const issues = [], changed3 = (...keys) => !baseline || keys.some((k) => Object.hasOwn(baseline, k) !== Object.hasOwn(settings3, k) || !sameAkAgentValue(baseline[k], settings3[k]));
  if (!object6(settings3))
    return ["Settings must be an object."];
  if (subType < 1 || subType > 11)
    return [`Unsupported Tool SubType ${subType}.`];
  const runType = elementText(settings3.runType), userType = elementText(settings3.userType), data2 = settings3.Data;
  if (baseline && changed3("runType") && !(typeof settings3.runType === "string" && ["1", "2"].includes(runType)))
    issues.push("Settings.runType must be '1' or '2'.");
  if (baseline && changed3("userType") && !(typeof settings3.userType === "string" && ["1", "2"].includes(userType)))
    issues.push("Settings.userType must be '1' or '2'.");
  if (subType !== 11 && changed3("Data") && !(object6(data2) && data2.Value != null && nonempty3(elementText(data2.Value))))
    issues.push("Settings.Data.Value must identify the selected source for this Tool.");
  if (subType >= 1 && subType <= 6 && changed3("userType", "runAsUserID") && userType === "2" && !nonempty3(elementText(settings3.runAsUserID)))
    issues.push("Settings.runAsUserID is required when userType is '2'.");
  if ([3, 4, 5, 6].includes(subType) && changed3("Data") && !(object6(data2) && Object.hasOwn(data2, "AppID") && Object.hasOwn(data2, "ListSetID")))
    issues.push("Data list Tools require Settings.Data.AppID and Settings.Data.ListSetID from the selected list.");
  if (subType === 4 && changed3("Inputs") && Array.isArray(settings3.Inputs) && settings3.Inputs.length === 0)
    issues.push("Add Item requires at least one input mapped to a field in the selected data list.");
  if (subType === 7) {
    for (const key2 of ["method", "address"])
      if (changed3(key2) && !nonempty3(settings3[key2]))
        issues.push(`Call API requires Settings.${key2}.`);
  }
  if (subType === 8 && changed3("baseurl", "schema") && !nonempty3(settings3.baseurl))
    issues.push("Call REST API requires Settings.baseurl; ask the customer to supply it when absent from schema.");
  if (subType === 10 && changed3("Data", "resources")) {
    if (!(object6(data2) && ["WorkspaceID", "AppID", "ListSetID"].every((k) => Object.hasOwn(data2, k)) && object6(settings3.resources)))
      issues.push("Access App Resources requires Data.WorkspaceID, Data.AppID, Data.ListSetID, and a resources object.");
    issues.push(...accessAppResourcesIssues(settings3));
  }
  const fileName = settings3.generateFileName;
  const documentName = object6(fileName) && (fileName.type === 1 && object6(fileName.value) || fileName.type === 2 && Array.isArray(fileName.value) && fileName.value.length > 0 && fileName.value.every(object6));
  if (subType === 11 && changed3("generateFileName") && !documentName)
    issues.push("Generate Document requires generateFileName as a variable binding or formula Value wrapper.");
  if (subType === 11 && changed3("generateMode", "templateFiles") && settings3.generateMode === "template" && !(Array.isArray(settings3.templateFiles) && settings3.templateFiles.length > 0))
    issues.push("Generate Document template mode requires at least one templateFiles entry with source field bindings.");
  const shape2 = (vars, name) => vars.forEach((v, i) => {
    if (!(object6(v) && nonempty3(v.Id) && nonempty3(v.Name) && nonempty3(v.Type) && ["1", "2"].includes(elementText(v.FillType))))
      issues.push(`Settings.${name}[${i}] must include Id, Name, Type, and FillType ('1' or '2').`);
  });
  const inputs = settings3.Inputs, outputs = settings3.Outputs;
  if (changed3("Inputs")) {
    if (!Array.isArray(inputs))
      issues.push("Settings.Inputs must be an array.");
    else
      shape2(inputs, "Inputs");
  }
  if (subType === 7 && changed3("Inputs") && Array.isArray(inputs))
    for (const input2 of inputs) {
      const types3 = ["text", "number", "boolean", "date", "img", "file", "richtext"];
      if (object6(input2) && Object.hasOwn(input2, "Type") && !types3.includes(elementText(input2.Type)))
        issues.push(`Call API input Type '${elementText(input2.Type)}' is unsupported. Use one of: ${types3.join(", ")}.`);
    }
  if (changed3("runType", "Outputs") && runType === "1") {
    if (!Array.isArray(outputs))
      issues.push("Settings.Outputs must be an array when runType is '1'.");
    else
      shape2(outputs, "Outputs");
  } else if (changed3("runType", "Outputs") && runType === "2" && outputs !== void 0)
    issues.push("Settings.Outputs must be omitted when runType is '2'.");
  else if (changed3("Outputs") && outputs !== void 0) {
    if (!Array.isArray(outputs))
      issues.push("Settings.Outputs must be an array.");
    else
      shape2(outputs, "Outputs");
  }
  const fixed2 = (vars, expected2, name) => {
    if (!Array.isArray(vars) || vars.length !== expected2.length)
      issues.push(`Settings.${name} must contain exactly these fixed IDs: ${expected2.join(", ")}.`);
    else if (!expected2.every((id11, i) => object6(vars[i]) && vars[i].Id === id11))
      issues.push(`Settings.${name} IDs and order must be: ${expected2.join(", ")}.`);
  };
  const inputIds2 = subType === 3 ? ["Filters", "Fields", "Sorts", "PageNumber", "PageSize"] : [5, 6].includes(subType) ? ["ListDataID"] : subType === 11 && settings3.generateMode !== "template" ? ["Content"] : [];
  if (inputIds2.length && changed3("Inputs", "generateMode")) {
    if (subType === 5) {
      if (!Array.isArray(inputs) || inputs.length === 0)
        issues.push("Edit Item Inputs must include the fixed ListDataID input.");
      else {
        if (!object6(inputs[0]) || inputs[0].Id !== "ListDataID")
          issues.push("Edit Item Inputs must start with the fixed ListDataID input.");
        if (inputs.slice(1).some((v) => object6(v) && v.Id === "ListDataID"))
          issues.push("Edit Item may contain the fixed ListDataID input only once.");
      }
    } else
      fixed2(inputs, inputIds2, "Inputs");
  }
  const outputIds2 = subType === 3 ? ["Data", "Message", "Status", "TotalCount"] : [4, 5, 6].includes(subType) ? ["Data", "Message", "Status"] : [7, 8, 10].includes(subType) ? ["Data", "Status"] : subType === 11 ? ["FileObject"] : [];
  if (runType === "1" && outputIds2.length && changed3("runType", "Outputs"))
    fixed2(outputs, outputIds2, "Outputs");
  return issues;
}

// dist/core/domains/agent-copilot/artifact-validation.js
var object7 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var nonempty4 = (v) => typeof v === "string" && !isBuilderWhitespace(v);
function changedVariables(before, after) {
  const changed3 = /* @__PURE__ */ new Set();
  for (const direction of ["InputVariables", "OutputVariables"]) {
    const a = new Map((before?.[direction] ?? []).filter((v) => v != null && v.id).map((v) => [v.id, v.type]));
    const b = new Map((after?.[direction] ?? []).filter((v) => v != null && v.id).map((v) => [v.id, v.type]));
    for (const id11 of /* @__PURE__ */ new Set([...a.keys(), ...b.keys()]))
      if (a.has(id11) !== b.has(id11) || a.get(id11) !== b.get(id11))
        changed3.add(id11);
  }
  return changed3;
}
function references(value3, changed3) {
  return Array.isArray(value3) ? value3.some((v) => references(v, changed3)) : object7(value3) && (typeof value3.id === "string" && changed3.has(value3.id) || Object.values(value3).some((v) => references(v, changed3)));
}
function bindingSettings(settings3, inputs, outputs, changed3) {
  const selected = {};
  for (const key2 of ["Inputs", "Outputs"])
    if (Object.hasOwn(settings3, key2)) {
      const value3 = settings3[key2];
      if (key2 === "Inputs" ? inputs : outputs)
        selected[key2] = value3;
      else if (Array.isArray(value3) && changed3.size)
        selected[key2] = value3.filter((item3) => references(item3, changed3));
    }
  return selected;
}
function validateCompleteAkAgentArtifact(value3, copilot, resources3, baseline) {
  validateCompleteAkAgentDefinition(value3, copilot, baseline);
  const changedVars = changedVariables(baseline?.Draft, value3.Draft), varsChanged = baseline != null && changedVars.size > 0;
  for (const component3 of (value3.Components ?? []).filter((c) => c.Type === 2)) {
    const original = baseline?.Components?.find((c) => BigInt(c.ID) === BigInt(component3.ID)), settings3 = component3.Settings, old = original?.Settings;
    if (original && sameAkAgentValue(old, settings3) && !varsChanged)
      continue;
    if (!object7(settings3))
      continue;
    const changed3 = (...keys) => !original || keys.some((k) => Object.hasOwn(old, k) !== Object.hasOwn(settings3, k) || !sameAkAgentValue(old[k], settings3[k]));
    if (copilot && changed3("resType", "messageToDisplay") && (changed3("resType") && !(typeof settings3.resType === "string" && ["1", "2", "3"].includes(settings3.resType)) || settings3.resType === "3" && !nonempty4(settings3.messageToDisplay)))
      return { code: "agent_component_settings_invalid", message: "Copilot Tool responses require resType 1, 2 or 3; mode 3 requires messageToDisplay.", componentId: component3.ID };
    const path = `schemas/akagent/components/subtype-${component3.SubType}.schema.json`;
    if (!resources3.some((r) => r.relativePath === path))
      return { code: "agent_component_schema_unavailable", message: `Settings schema for Tool SubType ${component3.SubType} is unavailable.`, subType: component3.SubType };
    const schemaDocument = requireFixedResource(resources3, path, "Schema");
    const valuePath = "schemas/akagent/components/variable-value.schema.json";
    if (!resources3.some((r) => r.relativePath === valuePath))
      return { code: "agent_component_schema_unavailable", message: "The shared Tool input/output Value schema is unavailable." };
    const valueSchema = JSON.parse(requireFixedResource(resources3, valuePath, "Schema").content);
    const validateBindings = (selected, editor = (direction, id11) => component3.SubType === 3 && direction === "Inputs" && ["Filters", "Fields", "Sorts"].includes(id11)) => validateAkAgentComponentValues(valueSchema, selected, value3.Draft.InputVariables ?? [], value3.Draft.OutputVariables ?? [], editor, [4, 5].includes(component3.SubType));
    const issues = validateBindings(bindingSettings(settings3, changed3("Inputs"), changed3("Outputs"), changedVars));
    if (component3.SubType === 11 && Object.hasOwn(settings3, "generateFileName") && (changed3("generateFileName") || varsChanged && references(settings3.generateFileName, changedVars)))
      issues.push(...validateBindings({ Inputs: [{ Id: "generateFileName", Type: "text", FillType: "2", Value: settings3.generateFileName }] }, () => false));
    if (component3.SubType === 11 && Array.isArray(settings3.templateFiles) && (changed3("templateFiles") || varsChanged && references(settings3.templateFiles, changedVars))) {
      for (const template of settings3.templateFiles)
        if (object7(template) && Object.hasOwn(template, "fields"))
          issues.push(...validateBindings(bindingSettings({ Inputs: template.fields }, changed3("templateFiles"), false, changedVars), () => false));
    }
    if (issues.length)
      return { code: "agent_component_settings_invalid", message: issues[0], componentId: component3.ID, issues };
    const configurations = JSON.parse(schemaDocument.content).configurations;
    if (!object7(configurations))
      throw new Error(`Component schema '${path}' must define configurations.`);
    const schemaIssues = akAgentSettingsContractIssues(settings3, { valueType: "object", properties: configurations }, "Settings", old, original != null);
    if (schemaIssues.length)
      return { code: "agent_component_settings_invalid", message: `Tool component SubType ${component3.SubType} settings do not match its subtype schema.`, componentId: component3.ID, issues: schemaIssues };
    const contractIssues = akAgentToolSettingsIssues(component3.SubType, settings3, old);
    if (contractIssues.length)
      return { code: "agent_component_settings_invalid", message: `Tool component SubType ${component3.SubType} settings do not match its subtype contract.`, componentId: component3.ID, issues: contractIssues };
  }
  return null;
}
function validateAkAgentTemperature(model5, baseline, approved) {
  if (sameAkAgentValue(model5.Temperature, baseline?.Temperature))
    return;
  if (typeof model5.Temperature !== "number")
    throw new Error("Temperature changes must specify an approved numeric value.");
  if (!Number.isFinite(model5.Temperature) || model5.Temperature < 0 || model5.Temperature > 2)
    throw new Error("/Draft/Model/Temperature: must be a number between 0 and 2.");
  if (approved?.allowTemperature !== true)
    throw new Error("Temperature changes require the selected model's authoritative AllowTemperature=true.");
  const selection = approved.model;
  if (!selection || ["Id", "Type", "ConnectionId", "Temperature"].some((k) => !sameAkAgentValue(selection[k], model5[k])))
    throw new Error("Temperature and model identity must match the approved model selection.");
}

// dist/core/native-json-node.js
function nativeNodeObject(node3) {
  if (node3 instanceof Map)
    return node3;
  if (!(node3 instanceof NativeJsonElement) || node3.valueKind !== "Object")
    return void 0;
  const object35 = /* @__PURE__ */ new Map();
  for (const property7 of node3.enumerateObject()) {
    const name = property7.name;
    if (object35.has(name))
      throw new NativeJsonValueError("ArgumentException", `An item with the same key has already been added. Key: ${name} (Parameter 'key')`, void 0, "key");
    object35.set(name, property7.value);
  }
  return object35;
}
function nodeArray(node3) {
  return Array.isArray(node3) ? node3 : node3 instanceof NativeJsonElement && node3.valueKind === "Array" ? [...node3.enumerateArray()] : void 0;
}
function kind(node3) {
  return node3 === null ? "Null" : node3 instanceof Map ? "Object" : Array.isArray(node3) ? "Array" : node3.valueKind;
}
function cloneNativeJsonNode(node3) {
  return node3 instanceof NativeJsonElement ? node3.clone() : node3 instanceof Map ? new Map([...node3].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)])) : Array.isArray(node3) ? node3.map(cloneNativeJsonNode) : null;
}
function writeNativeJsonNode(node3, encoder = "basic-latin", maxDepth = 1e3) {
  function encode5(node4, depth) {
    if (node4 instanceof NativeJsonElement)
      return node4.write(encoder, { maxDepth, initialDepth: depth });
    if ((node4 instanceof Map || Array.isArray(node4)) && depth >= maxDepth)
      throw new NativeJsonValueError("InvalidOperationException", `CurrentDepth (${depth}) is equal to or larger than the maximum allowed depth of ${maxDepth}. Cannot write the next JSON object or array.`, nativeJsonRethrowableExceptionSource);
    if (node4 instanceof Map)
      return "{" + [...node4].map(([key2, value3]) => serializeNativeJsonString(key2, encoder) + ":" + encode5(value3, depth + 1)).join(",") + "}";
    if (Array.isArray(node4))
      return "[" + node4.map((value3) => encode5(value3, depth + 1)).join(",") + "]";
    return "null";
  }
  return encode5(node3, 0);
}
function normalNumber(text58) {
  const match2 = /^(-?)([0-9]+)(?:\.([0-9]+))?(?:[eE]([+-]?[0-9]+))?$/.exec(text58);
  const rawExponent = BigInt(match2[4] ?? "0");
  if (rawExponent < -2147483648n || rawExponent > 2147483647n)
    throw new NativeJsonValueError("ArgumentOutOfRangeException", "The exponent value in the specified JSON number is too large. (Parameter 'exponent')", void 0, "exponent");
  const significant = match2[2] + (match2[3] ?? ""), digits2 = significant.replace(/^0+|0+$/g, "");
  if (!digits2)
    return { negative: false, digits: "", exponent: 0 };
  const trailing = significant.length - significant.replace(/0+$/, "").length;
  return { negative: match2[1] === "-", digits: digits2, exponent: Number(rawExponent) - (match2[3]?.length ?? 0) + trailing | 0 };
}
function nativeJsonNodeDeepEquals(left, right) {
  const type3 = kind(left);
  if (type3 !== kind(right))
    return false;
  if (["Null", "True", "False"].includes(type3))
    return true;
  if (type3 === "String")
    return nativeJsonRawStringsEqual(left.getRawText(), right.getRawText());
  if (type3 === "Number") {
    const a2 = normalNumber(left.getRawText()), b2 = normalNumber(right.getRawText());
    return a2.negative === b2.negative && a2.digits === b2.digits && a2.exponent === b2.exponent;
  }
  if (type3 === "Array") {
    const a2 = nodeArray(left), b2 = nodeArray(right);
    return a2.length === b2.length && a2.every((value3, index3) => nativeJsonNodeDeepEquals(value3, b2[index3]));
  }
  const a = nativeNodeObject(left), b = nativeNodeObject(right);
  return a.size === b.size && [...a].every(([key2, value3]) => b.has(key2) && nativeJsonNodeDeepEquals(value3, b.get(key2)));
}
function identity(node3) {
  const object35 = nativeNodeObject(node3);
  if (!object35)
    return void 0;
  const id11 = ["ID", "Id", "id"].map((key2) => object35.get(key2)).find((value3) => value3 !== void 0 && kind(value3) !== "Null");
  if (id11 === void 0)
    return void 0;
  return nativeJsonNodeToString(id11) ?? void 0;
}
function nativeJsonNodeToString(node3) {
  if (node3 === void 0 || node3 === null || kind(node3) === "Null")
    return null;
  return kind(node3) === "String" ? node3.getString() : writeIndented(node3, 0);
}
function writeIndented(node3, depth) {
  const type3 = kind(node3), padding = "  ".repeat(depth), inner = padding + "  ";
  if ((type3 === "Object" || type3 === "Array") && depth >= 1e3)
    throw new NativeJsonValueError("InvalidOperationException", `CurrentDepth (${depth}) is equal to or larger than the maximum allowed depth of 1000. Cannot write the next JSON object or array.`, nativeJsonRethrowableExceptionSource);
  if (type3 === "Object") {
    const entries2 = node3 instanceof Map ? [...node3] : [...node3.enumerateObject()].map((property7) => [property7.name, property7.value]);
    return entries2.length ? "{\n" + entries2.map(([name, value3]) => inner + serializeNativeJsonString(name) + ": " + writeIndented(value3, depth + 1)).join(",\n") + "\n" + padding + "}" : "{}";
  }
  const array19 = nodeArray(node3);
  if (array19)
    return array19.length ? "[\n" + array19.map((value3) => inner + writeIndented(value3, depth + 1)).join(",\n") + "\n" + padding + "]" : "[]";
  return writeNativeJsonNode(node3);
}
function applyNativeJsonNode(raw3, before, after) {
  if (nativeJsonNodeDeepEquals(before, after))
    return cloneNativeJsonNode(raw3);
  const oldObject = nativeNodeObject(before), newObject = nativeNodeObject(after);
  if (oldObject && newObject) {
    const result3 = nativeNodeObject(cloneNativeJsonNode(raw3)) ?? /* @__PURE__ */ new Map();
    for (const key2 of /* @__PURE__ */ new Set([...oldObject.keys(), ...newObject.keys()])) {
      if (oldObject.has(key2) === newObject.has(key2) && nativeJsonNodeDeepEquals(oldObject.get(key2) ?? null, newObject.get(key2) ?? null))
        continue;
      if (!newObject.has(key2))
        result3.delete(key2);
      else
        result3.set(key2, applyNativeJsonNode(result3.get(key2) ?? null, oldObject.get(key2) ?? null, newObject.get(key2)));
    }
    return result3;
  }
  const oldArray = nodeArray(before), newArray = nodeArray(after), rawArray = nodeArray(raw3);
  if (oldArray && newArray && rawArray)
    return newArray.map((item3) => {
      const id11 = identity(item3), index3 = id11 === void 0 ? -1 : oldArray.findIndex((original) => identity(original) === id11);
      return index3 >= 0 && index3 < rawArray.length ? applyNativeJsonNode(rawArray[index3], oldArray[index3], item3) : cloneNativeJsonNode(item3);
    });
  return cloneNativeJsonNode(after);
}

// dist/core/domains/agent-copilot/initialization.js
var AkAgentInitializationError = class extends Error {
  code;
  component;
  /** Handler naming diagnostics use a native Int64 JSON number, unlike artifact diagnostics' string IDs. */
  constructor(code, message2, component3) {
    super(message2);
    this.code = code;
    this.component = component3;
  }
};
var object8 = (value3) => value3 != null && typeof value3 === "object" && !Array.isArray(value3);
var nonempty5 = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3);
function invalid(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
var stringValue = (value3) => {
  if (value3 == null)
    return null;
  if (typeof value3 === "object")
    invalid("The node must be of type 'JsonValue'.");
  if (typeof value3 !== "string")
    throw new AkAgentInitializationError("agent_definition_invalid", `An element of type '${typeof value3 === "number" ? "Number" : value3 ? "True" : "False"}' cannot be converted to a 'System.String'.`);
  return value3;
};
function prepareCompleteAkAgentInitializationPatch(value3, baseline) {
  if (!object8(value3))
    invalid("definition must be an object.");
  const patch = structuredClone(value3);
  if (Object.hasOwn(patch, "resType") || Object.hasOwn(patch, "messageToDisplay"))
    invalid("resType and messageToDisplay belong to Tool component Settings, not the Agent/Copilot definition root.");
  if (!object8(patch.Draft) || !object8(patch.Draft.Model))
    return patch;
  const model5 = patch.Draft.Model;
  if (Object.hasOwn(model5, "Temperature") && (typeof model5.Temperature !== "number" || !Number.isFinite(model5.Temperature) || model5.Temperature < 0 || model5.Temperature > 2))
    invalid("/Draft/Model/Temperature: must be a number between 0 and 2.");
  if (baseline && !["Id", "Type", "ConnectionId"].some((key2) => Object.hasOwn(model5, key2)))
    return patch;
  if (stringValue(model5.Id) === "default" && !Object.hasOwn(model5, "Type"))
    model5.Type = "";
  const type3 = Object.hasOwn(model5, "Type") ? stringValue(model5.Type) : baseline?.Type ?? "";
  if (type3 === "" && Object.hasOwn(model5, "Type") && !Object.hasOwn(model5, "Id"))
    model5.Id = "default";
  const identityChanged = !baseline || Object.hasOwn(model5, "Id") && stringValue(model5.Id) !== baseline.Id || Object.hasOwn(model5, "Type") && type3 !== baseline.Type || Object.hasOwn(model5, "ConnectionId") && stringValue(model5.ConnectionId) !== baseline.ConnectionId;
  if (type3 === "connection") {
    if ((baseline?.Type !== type3 || Object.hasOwn(model5, "ConnectionId") && stringValue(model5.ConnectionId) !== baseline.ConnectionId) && !Object.hasOwn(model5, "Id"))
      invalid("/Draft/Model/Id: supply the selected connection's DefaultModel or a Models entry.");
    model5.Reasoning = null;
  } else {
    if (type3 !== "" && type3 !== baseline?.Type && !Object.hasOwn(model5, "Id"))
      invalid("/Draft/Model/Id: supply the queried model when changing provider.");
    model5.ConnectionId = "";
    if (identityChanged && !Object.hasOwn(model5, "Reasoning"))
      model5.Reasoning = type3 === "" ? "medium" : null;
  }
  return patch;
}
function validateCompleteAkAgentCreationShape(input2) {
  if (input2.Draft == null || input2.Draft.InputVariables == null || input2.Draft.OutputVariables == null || input2.Components == null || input2.Components.some((component3) => component3 == null))
    invalid("Draft and variable arrays must not be null; Components must contain component objects.");
}
function applyCompleteAkAgentCreationEntry(input2, patch, entry) {
  const result3 = structuredClone(input2);
  result3.Type = entry.creationType ?? input2.Type;
  if (result3.Type === 1 && !Object.hasOwn(patch, "Status"))
    result3.Status = 0;
  if (entry.copilot) {
    if (result3.Type !== 1)
      throw new AkAgentInitializationError("copilot_type_invalid", "Copilot requires Type 1.");
    if (result3.Draft.Prompt != null || result3.Draft.InputVariables.length !== 0 || result3.Draft.OutputVariables.length !== 0)
      throw new AkAgentInitializationError("copilot_draft_invalid", "Copilot uses Instructions; Prompt must be null and variables empty.");
    result3.Draft.Suggestions ??= [];
  }
  return result3;
}
function validateCompleteAkAgentTemperatureApproval(model5, baseline, approval) {
  if (!model5 || (model5.Temperature ?? null) === (baseline?.Temperature ?? null))
    return;
  if (approval.kind === "NoFrame")
    invalid("Temperature changes require approved model metadata; resolve AllowTemperature during planning.");
  if (approval.kind === "Unavailable")
    invalid("The approved model metadata is unavailable for this Agent execution.");
  if (approval.kind === "WrongKind")
    invalid("Temperature metadata must belong to the approved Agent plan.");
  if (approval.kind === "Approved") {
    try {
      validateAkAgentTemperature(model5, baseline, { model: approval.model, allowTemperature: approval.allowTemperature === true });
    } catch (error2) {
      if (error2 instanceof Error)
        invalid(error2.message);
      throw error2;
    }
  } else
    throw new Error("Agent temperature approval outcome is unavailable.");
}
function completeAkAgentCreatedComponent(component3, settings3, allocateId) {
  const description = component3.Description ?? "";
  if (!nonempty5(component3.Name))
    throw new AkAgentInitializationError("agent_component_name_invalid", component3.Type === 2 ? "Tool components require a Name and Description." : "Custom Knowledge components require a Name and Description.", { componentId: { number: component3.ID }, Type: component3.Type });
  const nameDescType = component3.Type === 2 ? 1 : component3.NameDescType === 2 ? 2 : component3.NameDescType === 1 || nonempty5(component3.Name) && nonempty5(description) ? 1 : 2;
  return {
    ...structuredClone(component3),
    ID: allocateId(),
    Published: false,
    NameDescType: nameDescType,
    Description: description,
    Status: 1,
    Settings: structuredClone(settings3)
  };
}

// dist/core/domains/agent-copilot/component-defaults.js
function input(name, id11, type3) {
  return /* @__PURE__ */ new Map([["Name", name], ["Label", name], ["Desc", name], ["Id", id11], ["Type", type3], ["FillType", "1"]]);
}
function output(name, id11, type3, description) {
  return /* @__PURE__ */ new Map([["Name", name], ["Label", name], ["Id", id11], ["Type", type3], ["FillType", "1"], ["Desc", description]]);
}
function completeAkAgentDefaultInputs(subType) {
  if (subType === 3)
    return [
      input("数据过滤", "Filters", "text"),
      input("字段", "Fields", "text"),
      input("排序", "Sorts", "text"),
      input("页码", "PageNumber", "number"),
      input("每页记录数", "PageSize", "number")
    ];
  if (subType === 5 || subType === 6)
    return [input("记录标识", "ListDataID", "input")];
  return subType === 11 ? [input("内容", "Content", "richtext")] : [];
}
function completeAkAgentDefaultOutputs(subType) {
  if (subType === 3)
    return [
      output("数据", "Data", "list", "Query retrieved items"),
      output("消息", "Message", "text", "消息"),
      output("状态码", "Status", "number", "状态码"),
      output("总数", "TotalCount", "number", "总数")
    ];
  if ([4, 5, 6].includes(subType))
    return [
      output("Data", "Data", "text", "Affected record data"),
      output("Message", "Message", "text", "Result message"),
      output("Status", "Status", "number", "Status code")
    ];
  if ([7, 8, 10].includes(subType))
    return [output("Data", "Data", "text", "Result data"), output("Status", "Status", "number", "Status code")];
  return subType === 11 ? [output("File", "FileObject", "file", "Generated document")] : null;
}
function prepareCompleteAkAgentComponentBase(input2) {
  const settings3 = structuredClone(input2);
  applyBase(settings3, (value3) => value3 == null, (value3) => value3);
  return settings3;
}
function applyCompleteAkAgentComponentDefaults(input2, subType) {
  const settings3 = structuredClone(input2);
  applyDefaults(settings3, subType, (value3) => value3 == null, (value3) => value3);
  return settings3;
}
var providerText = (value3) => typeof value3 === "string" ? value3 : value3 != null && !Array.isArray(value3) && !(value3 instanceof Map) && typeof value3 === "object" ? value3.number : void 0;
function finishCompleteAkAgentComponentSettings(input2, agentType) {
  const settings3 = structuredClone(input2);
  applyFinish(settings3, agentType, (value3) => value3 == null, (value3) => value3, providerText, (value3) => typeof value3 === "string" ? value3 : void 0);
  return settings3;
}
function applyBase(settings3, missing2, text58) {
  if (missing2(settings3.get("runType")))
    settings3.set("runType", text58("1"));
  if (missing2(settings3.get("userType")))
    settings3.set("userType", text58("1"));
}
function applyDefaults(settings3, subType, missing2, defaults2) {
  if (missing2(settings3.get("Inputs")))
    settings3.set("Inputs", defaults2(completeAkAgentDefaultInputs(subType)));
  if (missing2(settings3.get("Outputs")))
    settings3.set("Outputs", defaults2(completeAkAgentDefaultOutputs(subType) ?? []));
}
function applyFinish(settings3, agentType, missing2, text58, readText3, readString5) {
  if (agentType === 1) {
    if (missing2(settings3.get("resType")))
      settings3.set("resType", text58(missing2(settings3.get("messageToDisplay")) ? "1" : "3"));
    if (readText3(settings3.get("resType")) === "3") {
      const message2 = readString5(settings3.get("messageToDisplay"));
      if (message2 === void 0 || isBuilderWhitespace(message2))
        throw new AkAgentInitializationError("agent_definition_invalid", "Component response behavior 3 requires messageToDisplay. Generate it with copilot_delegate_response and the componentId.");
    } else
      settings3.delete("messageToDisplay");
  }
  if (readText3(settings3.get("runType")) === "2")
    settings3.delete("Outputs");
}
var nativeMissing = (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null";
function nativeText(value3) {
  if (value3 == null)
    return void 0;
  if (value3 instanceof NativeJsonElement) {
    if (value3.valueKind === "String")
      return value3.getString();
    if (value3.valueKind === "Number")
      return value3.getRawText();
  }
  writeNativeJsonNode(value3);
  return void 0;
}
var nativeString2 = (value3) => new NativeJsonElement(serializeProviderJsonNode(value3));
var cloneNativeSettings = (input2) => new Map([...input2].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)]));
function prepareCompleteNativeAkAgentComponentBase(input2) {
  const settings3 = cloneNativeSettings(input2);
  applyBase(settings3, nativeMissing, nativeString2);
  return settings3;
}
function applyCompleteNativeAkAgentComponentDefaults(input2, subType) {
  const settings3 = cloneNativeSettings(input2);
  applyDefaults(settings3, subType, nativeMissing, (value3) => new NativeJsonElement(serializeProviderJsonNode(value3)));
  return settings3;
}
function finishCompleteNativeAkAgentComponentSettings(input2, agentType) {
  const settings3 = cloneNativeSettings(input2);
  applyFinish(settings3, agentType, nativeMissing, nativeString2, nativeText, (value3) => value3 instanceof NativeJsonElement && value3.valueKind === "String" ? value3.getString() : void 0);
  return settings3;
}

// dist/core/native-data-filter-operators.js
var nativeDataFilterOperatorDefinitions = Object.freeze([
  { label: "equals", code: "0", requiresRightOperand: true },
  { label: "lessThanOrEqual", code: "1", requiresRightOperand: true },
  { label: "greaterThanOrEqual", code: "2", requiresRightOperand: true },
  { label: "greaterThan", code: "3", requiresRightOperand: true },
  { label: "lessThan", code: "4", requiresRightOperand: true },
  { label: "notEqual", code: "5", requiresRightOperand: true },
  { label: "empty", code: "6", requiresRightOperand: false },
  { label: "notEmpty", code: "7", requiresRightOperand: false },
  { label: "startsWith", code: "8", requiresRightOperand: true },
  { label: "in", code: "9", requiresRightOperand: true },
  { label: "contains", code: "10", requiresRightOperand: true },
  { label: "isCurrentUser", code: "11", requiresRightOperand: false },
  { label: "containsCurrentUser", code: "12", requiresRightOperand: false },
  { label: "endsWith", code: "14", requiresRightOperand: true },
  { label: "between", code: "16", requiresRightOperand: true },
  { label: "notIn", code: "17", requiresRightOperand: true },
  { label: "notContains", code: "18", requiresRightOperand: true }
].map((definition2) => Object.freeze(definition2)));
var operators = new Map(nativeDataFilterOperatorDefinitions.map((definition2) => [definition2.code, definition2.requiresRightOperand]));
function isNativeDataFilterOperator(value3) {
  return value3 !== null && operators.has(value3);
}
function nativeDataFilterRequiresRightOperand(value3) {
  return value3 === null || operators.get(value3) !== false;
}

// dist/core/domains/agent-copilot/query-items-filters.js
function invalid2(message2) {
  throw new AkAgentInitializationError("agent_component_source_binding_invalid", message2);
}
var providerNodes = {
  object: (value3) => value3 instanceof Map ? value3 : void 0,
  array: (value3) => Array.isArray(value3) ? value3 : void 0,
  scalar: (value3) => value3 != null && !(value3 instanceof Map) && !Array.isArray(value3),
  nil: (value3) => value3 == null,
  string: (value3) => typeof value3 === "string" ? value3 : void 0,
  boolean: (value3) => typeof value3 === "boolean" ? value3 : void 0
};
var nativeNodes = {
  object: (value3) => nativeNodeObject(value3 ?? null),
  array: (value3) => Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : void 0,
  scalar: (value3) => value3 instanceof NativeJsonElement && ["String", "Number", "True", "False"].includes(value3.valueKind),
  nil: (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null",
  string: (value3) => value3 instanceof NativeJsonElement && value3.valueKind === "String" ? value3.getString() : void 0,
  boolean: (value3) => value3 instanceof NativeJsonElement && (value3.valueKind === "True" || value3.valueKind === "False") ? value3.valueKind === "True" : void 0
};
function isEncodedArray(text58) {
  const document = new NativeJsonDocument(text58);
  try {
    return document.rootElement.valueKind === "Array";
  } finally {
    document.dispose();
  }
}
function validateCompleteAkAgentQueryItemsFilters(filters, fieldNames) {
  validateFilters(filters, fieldNames, providerNodes);
}
function validateCompleteNativeAkAgentQueryItemsFilters(filters, fieldNames) {
  validateFilters(filters, fieldNames, nativeNodes);
}
function validateFilters(filters, fieldNames, access) {
  const keys = /* @__PURE__ */ new Set();
  const required12 = (node3, name) => {
    const value3 = access.string(node3.get(name));
    if (value3 === void 0 || isBuilderWhitespace(value3))
      invalid2(`Filter ${name} must be a non-empty string.`);
    return value3;
  };
  const visit3 = (nodes2, depth) => {
    if (nodes2.length > 50)
      invalid2("A filter level supports at most 50 conditions.");
    for (const node3 of nodes2) {
      const filter2 = access.object(node3);
      if (!filter2)
        invalid2("Filter entries must be objects.");
      const key2 = required12(filter2, "key");
      if (keys.has(key2))
        invalid2("Filter keys must be unique.");
      keys.add(key2);
      if (!["and", "or"].includes(required12(filter2, "pre")))
        invalid2("Filter pre must be 'and' or 'or'.");
      const children3 = access.array(filter2.get("conditions"));
      if (children3?.length) {
        if (depth > 0)
          invalid2("Filter groups support only one nesting level.");
        if (filter2.has("left") || filter2.has("op"))
          invalid2("A filter group cannot also be a leaf condition.");
        visit3(children3, depth + 1);
        continue;
      }
      const field3 = required12(filter2, "left");
      if (!fieldNames.has(field3))
        invalid2(`Filter field '${field3}' is not a FieldName in the selected list.`);
      const op = required12(filter2, "op");
      if (!isNativeDataFilterOperator(op))
        invalid2(`Unsupported filter operator '${op}'.`);
      const right = filter2.get("right");
      if (!nativeDataFilterRequiresRightOperand(op)) {
        if (!access.nil(right))
          invalid2(`Operator '${op}' does not accept a right operand.`);
        continue;
      }
      const mode = filter2.get("showCus");
      if (!access.scalar(mode))
        invalid2("A filter right operand requires showCus.");
      if (access.string(mode) === "2") {
        const ai = access.object(right);
        if (!ai)
          invalid2("AI filter values require right.Label and right.Desc.");
        required12(ai, "Label");
        required12(ai, "Desc");
      } else if (access.boolean(mode) !== void 0) {
        if (access.boolean(mode)) {
          if (!access.scalar(right))
            invalid2("Static filter right operands must be serialized scalar values.");
          if (op === "9" || op === "17") {
            const encoded = access.string(right);
            if (encoded === void 0 || !isEncodedArray(encoded))
              invalid2("IN/NOT IN require a JSON-encoded array string.");
          }
          if (op === "16") {
            const bounds = access.string(right)?.split("~") ?? [];
            if (bounds.length !== 2 || bounds.some((value3) => isBuilderWhitespace(value3)))
              invalid2("BETWEEN requires a serialized start~end value.");
          }
        } else {
          const expression = access.array(right);
          if (op === "16" || !expression?.length || expression.some((token2) => !access.scalar(access.object(token2)?.get("type"))))
            invalid2("Dynamic filter values require non-empty WorkflowFormulaAgent tokens; BETWEEN does not support expressions.");
        }
      } else
        invalid2("Filter showCus must be true, false, or '2'.");
    }
  };
  visit3(filters, 0);
}

// dist/contracts/akagent-model-options.js
function validateHostModelOptions(model5, contract3) {
  requireValue(typeof model5.Id === "string" && model5.Id.length > 0 && typeof model5.Type === "string" && typeof model5.ConnectionId === "string", "AkAgentModelSelectionUnavailable", "Model");
  const options = object(object(contract3, "contract").ModelOptions, "ModelOptions");
  const identity2 = (value3) => {
    const v = object(value3, "Selection");
    return v.Id === model5.Id && v.Type === model5.Type && v.ConnectionId === model5.ConnectionId;
  };
  const matches7 = Array.isArray(options.Models) ? options.Models.filter((value3) => {
    const entry = object(value3, "ModelOptions.Models");
    return entry.Selection != null && identity2(entry.Selection);
  }) : [];
  const isDefault = options.DefaultSelection != null && identity2(options.DefaultSelection);
  requireValue(matches7.length === 1 || isDefault && matches7.length === 0, "AkAgentModelSelectionUnavailable", "Model");
  if (model5.Temperature != null) {
    requireValue(matches7.length === 1 && object(matches7[0], "model").AllowTemperature === true && typeof model5.Temperature === "number" && Number.isFinite(model5.Temperature) && model5.Temperature >= 0 && model5.Temperature <= 2, "AkAgentModelTemperatureUnsupported", "Model.Temperature");
  }
}

// dist/core/domains/agent-copilot/agent-copilot.js
var AKAGENT_RESOURCE_REQUIREMENTS = deepFreeze([
  ["schemas/akagent/schema.json", "Schema"],
  ["schemas/akagent/components/subtype-3.schema.json", "Schema"],
  ["schemas/akagent/components/variable-value.schema.json", "Schema"],
  ["samples/akagent/components/subtype-3.json", "Sample"]
]);
var AKAGENT_RESOURCE_PATHS = deepFreeze(AKAGENT_RESOURCE_REQUIREMENTS.map(([path]) => path));
var equal2 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function validateAkAgentResources(resources3) {
  const selected = requireFixedResources(resources3, AKAGENT_RESOURCE_REQUIREMENTS);
  requireValue(resources3.length === AKAGENT_RESOURCE_REQUIREMENTS.length, "AkAgentResourceUnavailable", "resources");
  return selected;
}
function declarations(resources3) {
  const selected = validateAkAgentResources(resources3);
  return AKAGENT_RESOURCE_PATHS.map((path) => object(JSON.parse(selected.get(path).content), path));
}
function targetBinding(target6) {
  exact(target6, ["applicationId", "listSetId", "appId", "agentId"], [], "target");
  int64(target6.applicationId);
  int64(target6.listSetId);
  int64(target6.agentId);
  requireValue(target6.applicationId === target6.listSetId && target6.agentId !== target6.applicationId && Number.isSafeInteger(target6.appId) && target6.appId > 0 && target6.appId <= 999, "AkAgentTargetInvalid", "target");
}
function validateAkAgentReferences(refs2, target6) {
  exact(refs2, ["lists", "knowledge"], [], "references");
  requireValue(Array.isArray(refs2.lists) && Array.isArray(refs2.knowledge), "AkAgentReferenceInvalid", "references");
  const ids = /* @__PURE__ */ new Set();
  for (const list8 of refs2.lists) {
    if (list8.kind === "DataReportSource") {
      validateDataReportSource(list8, { applicationId: target6.applicationId, listSetId: target6.listSetId });
    } else {
      exact(list8, ["kind", "proof", "applicationId", "listSetId", "appId", "listId", "listType", "fields"], [], "list");
      int64(list8.listId);
      requireValue(list8.kind === "AkAgentListSource" && list8.proof === "McpListMetadata" && list8.listType === 1 && list8.applicationId === target6.applicationId && list8.listSetId === target6.listSetId && Array.isArray(list8.fields) && list8.fields.length > 0, "AkAgentReferenceInvalid", "list");
      const fields2 = /* @__PURE__ */ new Set();
      for (const field3 of list8.fields) {
        exact(field3, ["FieldName", "DisplayName", "Type"], [], "list.field");
        text(field3.FieldName, "FieldName");
        text(field3.DisplayName, "DisplayName");
        text(field3.Type, "Type");
        requireValue(!fields2.has(field3.FieldName), "AkAgentReferenceInvalid", "FieldName");
        fields2.add(field3.FieldName);
      }
    }
    requireValue(list8.appId === target6.appId && list8.listId !== target6.agentId && !ids.has(list8.listId), "AkAgentReferenceInvalid", "list");
    ids.add(list8.listId);
  }
  for (const k of refs2.knowledge) {
    exact(k, ["kind", "proof", "id", "applicationId", "listSetId", "appId", "name", "description", "icon", "status"], [], "knowledge");
    int64(k.id);
    requireValue(k.kind === "Knowledge" && ["OfflineFixture", "McpKnowledgeMetadata"].includes(k.proof) && k.applicationId === target6.applicationId && k.listSetId === target6.listSetId && k.appId === target6.appId && k.id !== target6.agentId && [0, 1].includes(k.status) && !ids.has(k.id), "AkAgentKnowledgeInvalid", "knowledge");
    text(k.name, "knowledge/name");
    requireValue(typeof k.description === "string", "AkAgentKnowledgeInvalid", "description");
    object(k.icon, "icon");
    ids.add(k.id);
  }
}
function variables2(vars, path, historical = false) {
  requireValue(Array.isArray(vars), "AkAgentVariablesInvalid", path);
  const ids = /* @__PURE__ */ new Set();
  for (const v of vars) {
    object(v, path);
    requireValue(typeof v.id === "string" && (historical || v.id.trim().length > 0) && typeof v.type === "string" && (historical || ["text", "number", "boolean", "date", "img", "file", "richtext"].includes(v.type)) && typeof v.description === "string" && (historical || !ids.has(v.id)), "AkAgentVariablesInvalid", path);
    ids.add(v.id);
  }
}
function validateAkAgentBaselineDefinition(d, kind3) {
  assertAkAgentSecretFree(d);
  object(d, "definition");
  requireValue(["AIAgent", "Copilot"].includes(kind3), "AkAgentKindInvalid", "kind");
  int64(d.ID, "definition/ID");
  text(d.Name, "definition/Name");
  requireValue(typeof d.Description === "string" && d.Type === (kind3 === "AIAgent" ? 0 : 1) && [0, 1].includes(d.Status) && typeof d.IsPublished === "boolean", "AkAgentBaselineInvalid", "definition");
  object(d.IconUrl, "definition/IconUrl");
  object(d.Settings, "definition/Settings");
  object(d.Draft, "definition/Draft");
  const draft2 = d.Draft;
  variables2(draft2.InputVariables, "Draft/InputVariables", true);
  variables2(draft2.OutputVariables, "Draft/OutputVariables", true);
  requireValue((draft2.EnableWebSearch === void 0 || typeof draft2.EnableWebSearch === "boolean") && (draft2.Skills === void 0 || Array.isArray(draft2.Skills) && draft2.Skills.every((s) => typeof s === "string")), "AkAgentBaselineInvalid", "Draft");
  object(draft2.Model, "Draft/Model");
  requireValue(["Id", "Type", "ConnectionId"].every((k) => typeof draft2.Model[k] === "string") && (draft2.Model.Reasoning === void 0 || typeof draft2.Model.Reasoning === "string"), "AkAgentBaselineInvalid", "Draft/Model");
  requireValue(kind3 === "AIAgent" ? typeof draft2.Prompt === "string" : draft2.Prompt === null && typeof draft2.Instructions === "string" && Array.isArray(draft2.Suggestions) && draft2.Suggestions.every((s) => typeof s === "string"), "AkAgentBaselineInvalid", "Draft/instructions");
  requireValue(Array.isArray(d.Components), "AkAgentComponentsInvalid", "Components");
  for (const c of d.Components) {
    object(c, "component");
    int64(c.ID, "component/ID");
    object(c.Settings, "component/Settings");
    requireValue([1, 2].includes(c.Type) && Number.isSafeInteger(c.SubType) && c.SubType >= 0 && [1, 2].includes(c.NameDescType) && [0, 1].includes(c.Status) && typeof c.Name === "string" && typeof c.Description === "string" && (c.Source === void 0 || c.Source === null || typeof c.Source === "string"), "AkAgentBaselineInvalid", "Components");
    if (c.IconUrl !== void 0 && c.IconUrl !== null)
      object(c.IconUrl, "component/IconUrl");
  }
}
function validateAkAgentBaselineCarrierShape(carrier) {
  object(carrier, "baseline/carrier");
  int64(carrier.ID, "carrier/ID");
  for (const key2 of ["Name", "Description", "Settings", "IconUrl", "Draft"])
    requireValue(typeof carrier[key2] === "string", "AkAgentBaselineInvalid", "carrier/" + key2);
  requireValue(["string", "number"].includes(typeof carrier.Type) && ["string", "number"].includes(typeof carrier.Status) && typeof carrier.IsPublished === "boolean" && Array.isArray(carrier.Components), "AkAgentBaselineInvalid", "carrier");
  if (carrier.Attr !== void 0 && carrier.Attr !== null)
    requireValue(typeof carrier.Attr === "string", "AkAgentBaselineInvalid", "carrier/Attr");
  for (const component3 of carrier.Components) {
    object(component3, "carrier/component");
    int64(component3.ID, "carrier/component/ID");
    for (const key2 of ["Name", "Description", "Settings"])
      requireValue(typeof component3[key2] === "string", "AkAgentBaselineInvalid", "carrier/component/" + key2);
    for (const key2 of ["Type", "SubType", "NameDescType", "Status"])
      requireValue(["string", "number"].includes(typeof component3[key2]), "AkAgentBaselineInvalid", "carrier/component/" + key2);
    for (const key2 of ["Source", "IconUrl", "Attr"])
      if (component3[key2] !== void 0 && component3[key2] !== null)
        requireValue(typeof component3[key2] === "string", "AkAgentBaselineInvalid", "carrier/component/" + key2);
  }
}
function draftCheck(d, kind3, modelContract) {
  object(d, "Draft");
  variables2(d.InputVariables, "InputVariables");
  variables2(d.OutputVariables, "OutputVariables");
  if (kind3 === "Copilot")
    requireValue(d.Prompt === null && typeof d.Instructions === "string" && d.Instructions.trim().length > 0 && Array.isArray(d.Suggestions) && d.Suggestions.every((s) => typeof s === "string") && d.InputVariables.length === 0 && d.OutputVariables.length === 0, "CopilotDraftInvalid", "Draft");
  else
    text(d.Prompt, "Draft/Prompt");
  requireValue(typeof d.EnableWebSearch === "boolean" && Array.isArray(d.Skills) && new Set(d.Skills).size === d.Skills.length && d.Skills.every((s) => s === "image" || kind3 === "Copilot" && s === "canvas"), "AkAgentSkillsInvalid", "Draft");
  if (modelContract !== void 0)
    validateHostModelOptions(d.Model, modelContract);
  else
    requireValue(d.Model?.Id === "default" && d.Model.Type === "" && d.Model.ConnectionId === "" && d.Model.Reasoning === "medium" && d.Model.Temperature === void 0, "AkAgentModelRequiresHostFacts", "Draft/Model");
}
function querySettings(source3, fieldNames, values3 = {}, countOutput) {
  requireValue(fieldNames.length > 0 && new Set(fieldNames).size === fieldNames.length, "AkAgentFieldsInvalid", "fieldNames");
  const fields2 = fieldNames.map((name) => {
    const f = source3.fields.find((f2) => f2.FieldName === name);
    requireValue(f, "AkAgentFieldUnresolved", name);
    return { Id: f.FieldName, Name: f.DisplayName, Label: f.DisplayName };
  });
  const inputs = JSON.parse(serializeProviderJsonNode(completeAkAgentDefaultInputs(3)));
  const outputs = JSON.parse(serializeProviderJsonNode(completeAkAgentDefaultOutputs(3) ?? []));
  if (countOutput !== void 0) {
    const output2 = outputs.find((output3) => output3.Id === "TotalCount");
    output2.FillType = "2";
    output2.Value = { type: 1, value: { exprType: "agent_ctx", valueType: "number", id: countOutput, ctx: "agent_input", type: "expr" } };
  }
  for (const input2 of inputs)
    if (["Filters", "Fields", "Sorts"].includes(String(input2.Id))) {
      input2.FillType = "2";
      input2.Value = input2.Id === "Fields" ? fields2 : [];
    }
  for (const input2 of inputs) {
    const value3 = values3[input2.Id];
    if (value3 !== void 0) {
      input2.FillType = "2";
      input2.Value = value3;
    }
  }
  return { Data: { Value: source3.listId, AppID: source3.appId, ListSetID: source3.listSetId }, runType: "1", userType: "1", resType: "1", Inputs: inputs, Outputs: outputs };
}
function buildQueryItems(binding3, refs2, draft2) {
  exact(binding3, ["kind", "componentId", "sourceListId", "fieldNames"], ["name", "description", "equalsInput", "sorts", "pageSize", "countOutput", "enabled"], "binding");
  const source3 = refs2.lists.find((list8) => list8.listId === binding3.sourceListId);
  requireValue(source3, "AkAgentToolSourceUnresolved", "binding");
  requireValue(Array.isArray(binding3.fieldNames) && (binding3.enabled === void 0 || typeof binding3.enabled === "boolean") && (binding3.description === void 0 || typeof binding3.description === "string"), "AkAgentBindingInvalid", "binding");
  const values3 = {};
  if (binding3.equalsInput !== void 0) {
    exact(binding3.equalsInput, ["fieldName", "variableId"], [], "binding.equalsInput");
    const { fieldName: fieldName4, variableId } = binding3.equalsInput;
    requireValue(source3.fields.some((field3) => field3.FieldName === fieldName4 && field3.Type === "input"), "AkAgentQueryTextFieldUnresolved", "binding.equalsInput");
    requireValue(draft2.InputVariables.filter((variable5) => variable5.id === variableId && variable5.type === "text").length === 1, "AkAgentQueryInputVariableUnresolved", "binding.equalsInput");
    const filter2 = {
      key: binding3.componentId,
      pre: "and",
      left: fieldName4,
      op: "0",
      showCus: false,
      right: [{ exprType: "agent_ctx", valueType: "text", id: variableId, ctx: "agent_input", type: "expr", name: "Input variables:" + variableId }]
    };
    validateCompleteNativeAkAgentQueryItemsFilters([new NativeJsonElement(JSON.stringify(filter2))], new Set(source3.fields.map((field3) => field3.FieldName)));
    values3.Filters = [filter2];
  }
  if (binding3.sorts !== void 0) {
    requireValue(Array.isArray(binding3.sorts) && binding3.sorts.length <= 2 && new Set(binding3.sorts.map((sort) => sort.fieldName)).size === binding3.sorts.length, "AkAgentQuerySortInvalid", "binding.sorts");
    values3.Sorts = binding3.sorts.map((sort) => {
      exact(sort, ["fieldName", "descending"], [], "binding.sorts");
      requireValue(typeof sort.descending === "boolean" && source3.fields.some((field3) => field3.FieldName === sort.fieldName), "AkAgentQuerySortInvalid", "binding.sorts");
      return { SortName: sort.fieldName, SortByDesc: sort.descending };
    });
  }
  if (binding3.pageSize !== void 0) {
    requireValue(Number.isSafeInteger(binding3.pageSize) && binding3.pageSize > 0, "AkAgentQueryPageSizeInvalid", "binding.pageSize");
    const numeric = (value3) => ({ type: 2, value: [{ type: "num", value: String(value3) }] });
    values3.PageNumber = numeric(1);
    values3.PageSize = numeric(binding3.pageSize);
  }
  if (binding3.countOutput !== void 0)
    requireValue(draft2.OutputVariables.filter((variable5) => variable5.id === binding3.countOutput && variable5.type === "number").length === 1, "AkAgentQueryOutputVariableUnresolved", "binding.countOutput");
  const name = binding3.name === void 0 ? "Query Items" : text(binding3.name, "binding.name");
  requireValue(name.trim(), "AkAgentBindingInvalid", "binding.name");
  return {
    ID: int64(binding3.componentId),
    Status: binding3.enabled ? 1 : 0,
    Type: 2,
    SubType: 3,
    NameDescType: 1,
    Name: name,
    Description: binding3.description ?? "Selected ordinary List fields",
    Settings: querySettings(source3, binding3.fieldNames, values3, binding3.countOutput)
  };
}
function buildComponents(bindings, refs2, draft2) {
  requireValue(Array.isArray(bindings), "AkAgentBindingInvalid", "bindings");
  return bindings.map((b) => {
    object(b, "binding");
    int64(b.componentId);
    const base = { ID: b.componentId, Status: 0 };
    if (b.kind === "QueryItems")
      return buildQueryItems(b, refs2, draft2);
    requireValue(b.kind === "Knowledge", "AkAgentToolNotMigrated", "binding");
    exact(b, ["kind", "componentId", "sourceId"], [], "binding");
    const source3 = refs2.knowledge.find((k) => k.id === b.sourceId);
    requireValue(source3, "AkAgentKnowledgeUnresolved", "binding");
    return {
      ...base,
      Type: 1,
      SubType: 0,
      NameDescType: 2,
      Source: source3.id,
      Name: source3.name,
      Description: source3.description,
      IconUrl: structuredClone(source3.icon),
      Settings: { Category: String(source3.appId) + "_" + source3.listSetId }
    };
  });
}
function componentsCheck(d, refs2, bindings) {
  requireValue(Array.isArray(d.Components), "AkAgentComponentsInvalid", "Components");
  const ids = /* @__PURE__ */ new Set(), knowledge = /* @__PURE__ */ new Set();
  for (const c of d.Components) {
    object(c, "component");
    int64(c.ID);
    requireValue(c.ID !== d.ID && !ids.has(c.ID) && (c.Status === 0 || c.Type === 2 && bindings !== void 0 && c.Status === 1) && !refs2.lists.some((l) => l.listId === c.ID) && !refs2.knowledge.some((k) => k.id === c.ID), "AkAgentComponentIdentityInvalid", "Components");
    ids.add(c.ID);
    if (c.Type === 1) {
      const k = refs2.knowledge.find((k2) => k2.id === c.Source);
      requireValue(k && c.SubType === 0 && c.NameDescType === 2 && !knowledge.has(k.id), "AkAgentKnowledgeUnresolved", "Components");
      requireValue(equal2(c.Settings, { Category: String(k.appId) + "_" + k.listSetId }) && c.Name === k.name && c.Description === k.description && equal2(c.IconUrl, k.icon), "AkAgentKnowledgeScopeInvalid", "Components");
      knowledge.add(k.id);
    } else {
      requireValue(c.Type === 2 && c.SubType === 3 && c.NameDescType === 1 && c.Source === void 0, "AkAgentToolNotMigrated", "Components");
      const data2 = object(c.Settings.Data, "Data"), source3 = refs2.lists.find((l) => l.listId === data2.Value);
      requireValue(source3, "AkAgentToolSourceUnresolved", "Components");
      const inputs = c.Settings.Inputs;
      requireValue(Array.isArray(inputs) && inputs.length === 5, "AkAgentToolSettingsInvalid", "Inputs");
      const fields2 = object(inputs[1], "Fields").Value;
      requireValue(Array.isArray(fields2), "AkAgentFieldsInvalid", "Fields");
      const approved = bindings?.find((binding3) => binding3.kind === "QueryItems" && binding3.componentId === c.ID);
      requireValue(approved?.kind === "QueryItems" ? equal2(c, buildQueryItems(approved, refs2, d.Draft)) : equal2(c.Settings, querySettings(source3, fields2.map((f) => String(object(f, "field").Id)))), "AkAgentToolSettingsInvalid", "Settings");
    }
  }
}
function validateAkAgentDefinition(d, kind3, target6, refs2, resources3, bindings, modelContract) {
  assertAkAgentSecretFree(d);
  object(d, "definition");
  targetBinding(target6);
  validateAkAgentReferences(refs2, target6);
  const [root2, tool] = declarations(resources3), props = object(root2.configurations, "configurations");
  requireValue(Object.hasOwn(object(object(props.Type, "Type").enum, "enum"), String(d.Type)) && Object.hasOwn(object(tool.configurations, "configurations"), "Inputs"), "AkAgentResourceContractInvalid", "resources");
  requireValue(["AIAgent", "Copilot"].includes(kind3) && d.ID === target6.agentId && d.Type === (kind3 === "AIAgent" ? 0 : 1) && d.Status === 0 && d.IsPublished === false, "AkAgentKindOrDraftInvalid", "definition");
  text(d.Name, "Name");
  requireValue(typeof d.Description === "string", "AkAgentMetadataInvalid", "Description");
  object(d.Settings, "Settings");
  for (const key2 of ["i", "b", "c"])
    requireValue(typeof d.IconUrl?.[key2] === "string", "AkAgentIconInvalid", "IconUrl");
  if (modelContract !== void 0)
    requireValue(kind3 === "Copilot" && Array.isArray(d.Components) && d.Components.length === 0, "AkAgentNativeBindingOutsideScope", "Components");
  draftCheck(d.Draft, kind3, modelContract);
  componentsCheck(d, refs2, bindings);
  validateArtifact(d, kind3, resources3);
}
function validateArtifact(definition2, kind3, resources3, baseline) {
  const failure = validateCompleteAkAgentArtifact(definition2, kind3 === "Copilot", resources3, baseline);
  if (failure)
    throw Object.assign(new ProtocolError(failure.code, failure.componentId ?? "Components"), { details: failure });
}
function missing(d, required12, historical = false) {
  exact(required12, ["tools", "knowledge"], [], "requiredBindings");
  requireValue(typeof required12.tools === "boolean" && typeof required12.knowledge === "boolean", "AkAgentRequirementsInvalid", "requiredBindings");
  return [
    ...required12.tools && !d.Components.some((c) => c.Type === 2) ? ["ToolBindingRequired"] : [],
    ...required12.knowledge && !d.Components.some((c) => c.Type === 1) ? ["KnowledgeBindingRequired"] : [],
    ...historical ? ["HistoricalBindingsNotRevalidated"] : []
  ];
}
function prepareAkAgentCreate(input2) {
  assertAkAgentSecretFree(input2);
  object(input2, "input");
  exact(input2, [
    "kind",
    "target",
    "name",
    "description",
    "bindings",
    "references",
    "requiredBindings",
    "resources",
    ...input2.kind === "AIAgent" ? ["prompt", "inputVariables", "outputVariables"] : ["instructions", "suggestions"]
  ], input2.kind === "Copilot" ? ["modelSelection"] : [], "input");
  targetBinding(input2.target);
  validateAkAgentReferences(input2.references, input2.target);
  if (input2.kind === "Copilot" && input2.modelSelection) {
    exact(input2.modelSelection, ["model", "contract"], [], "modelSelection");
    requireValue(input2.bindings.length === 0, "AkAgentNativeBindingOutsideScope", "bindings");
  }
  const Draft = {
    Prompt: input2.kind === "AIAgent" ? input2.prompt : null,
    ...input2.kind === "Copilot" ? { Instructions: input2.instructions, Suggestions: structuredClone(input2.suggestions) } : {},
    InputVariables: input2.kind === "AIAgent" ? structuredClone(input2.inputVariables) : [],
    OutputVariables: input2.kind === "AIAgent" ? structuredClone(input2.outputVariables) : [],
    EnableWebSearch: false,
    Model: input2.kind === "Copilot" && input2.modelSelection ? structuredClone(input2.modelSelection.model) : { Id: "default", Type: "", ConnectionId: "", Reasoning: "medium" },
    Skills: []
  };
  const definition2 = {
    ID: input2.target.agentId,
    Type: input2.kind === "AIAgent" ? 0 : 1,
    Name: input2.name,
    Description: input2.description,
    IconUrl: { i: "fa-regular fa-vacuum-robot", b: "#666666", c: "#ffffff" },
    Settings: {},
    Draft,
    Status: 0,
    IsPublished: false,
    Components: buildComponents(input2.bindings, input2.references, Draft)
  };
  validateAkAgentDefinition(definition2, input2.kind, input2.target, input2.references, input2.resources, input2.bindings, input2.kind === "Copilot" ? input2.modelSelection?.contract : void 0);
  return deepFreeze({
    kind: "AkAgentCandidate",
    agentKind: input2.kind,
    operation: "Create",
    input: structuredClone(input2),
    definition: definition2,
    diff: [],
    unresolvedDependencies: missing(definition2, input2.requiredBindings),
    payloadRemoved: []
  });
}
function prepareAkAgentUpdate(input2) {
  assertAkAgentSecretFree(input2);
  exact(input2, ["kind", "target", "baseline", "references", "requiredBindings", "edits", "resources"], [], "input");
  targetBinding(input2.target);
  validateAkAgentReferences(input2.references, input2.target);
  declarations(input2.resources);
  exact(input2.baseline, ["definition", "carrier", "proof", "complete"], [], "baseline");
  const original = input2.baseline.definition;
  validateAkAgentBaselineDefinition(original, input2.kind);
  validateAkAgentBaselineCarrierShape(input2.baseline.carrier);
  requireValue(["OfflineFixture", "McpOwnBaseline"].includes(input2.baseline.proof) && input2.baseline.complete === true && original.ID === input2.target.agentId && ["AIAgent", "Copilot"].includes(input2.kind) && original.Type === (input2.kind === "AIAgent" ? 0 : 1), "AkAgentBaselineInvalid", "baseline");
  requireValue((original.AppID === void 0 || String(original.AppID) === String(input2.target.appId)) && (original.ListSetID === void 0 || original.ListSetID === input2.target.listSetId), "AkAgentBaselineOwnershipInvalid", "baseline");
  requireValue(Array.isArray(input2.edits) && input2.edits.length > 0 && Array.isArray(original.Components), "AkAgentEditsInvalid", "edits");
  const definition2 = structuredClone(original), paths3 = /* @__PURE__ */ new Set();
  const queryEdits = input2.edits.filter((edit) => edit?.kind === "AddQueryItems" || edit?.kind === "ConfigureQueryItems");
  for (const edit of input2.edits) {
    object(edit, "edit");
    let path;
    if (edit.kind === "AddQueryItems" || edit.kind === "ConfigureQueryItems")
      continue;
    if (edit.kind === "Capabilities") {
      exact(edit, ["kind", "enableWebSearch", "enableImage"], [], "edit");
      requireValue(input2.kind === "AIAgent" && !original.IsPublished && typeof edit.enableWebSearch === "boolean" && typeof edit.enableImage === "boolean" && !paths3.has("/Draft/EnableWebSearch"), "AkAgentEditValueInvalid", "edit.Capabilities");
      definition2.Draft.EnableWebSearch = edit.enableWebSearch;
      const skills3 = definition2.Draft.Skills ?? [];
      definition2.Draft.Skills = edit.enableImage ? skills3.includes("image") ? skills3 : [...skills3, "image"] : skills3.filter((skill) => skill !== "image");
      paths3.add("/Draft/EnableWebSearch");
      paths3.add("/Draft/Skills");
      continue;
    }
    if (edit.kind === "VariableDescription") {
      exact(edit, ["kind", "direction", "variableId", "value"], [], "edit");
      requireValue(input2.kind === "AIAgent" && ["InputVariables", "OutputVariables"].includes(edit.direction), "AkAgentEditKindInvalid", "edit");
      const vars = definition2.Draft[edit.direction];
      requireValue(Array.isArray(vars), "AkAgentVariablesInvalid", "edit");
      const matches7 = vars.filter((v) => v.id === edit.variableId);
      requireValue(matches7.length === 1 && typeof edit.value === "string", "AkAgentVariableReferenceInvalid", "edit");
      const index3 = vars.indexOf(matches7[0]);
      path = "/Draft/" + edit.direction + "/" + index3 + "/description";
      matches7[0].description = edit.value;
    } else if (edit.kind === "AddVariable") {
      exact(edit, ["kind", "direction", "value"], [], "edit");
      requireValue(input2.kind === "AIAgent" && ["InputVariables", "OutputVariables"].includes(edit.direction), "AkAgentEditKindInvalid", "edit");
      exact(edit.value, ["id", "type", "description"], [], "edit.value");
      variables2([edit.value], "edit.value");
      const values3 = definition2.Draft[edit.direction];
      requireValue(!values3.some((value3) => value3.id === edit.value.id), "AkAgentDuplicateVariable", "edit.value.id");
      path = `/Draft/${edit.direction}/${values3.length}`;
      values3.push(structuredClone(edit.value));
    } else if (edit.kind === "Suggestions") {
      exact(edit, ["kind", "value"], [], "edit");
      requireValue(input2.kind === "Copilot" && Array.isArray(edit.value) && edit.value.every((suggestion) => typeof suggestion === "string"), "AkAgentEditValueInvalid", "edit.Suggestions");
      path = "/Draft/Suggestions";
      definition2.Draft.Suggestions = [...edit.value];
    } else {
      exact(edit, ["kind", "value"], [], "edit");
      requireValue(["Name", "Description", input2.kind === "AIAgent" ? "Prompt" : "Instructions"].includes(edit.kind), "AkAgentEditKindInvalid", "edit");
      requireValue(typeof edit.value === "string" && (edit.kind === "Description" || edit.value.trim().length > 0), "AkAgentEditValueInvalid", "edit");
      path = (["Prompt", "Instructions"].includes(edit.kind) ? "/Draft/" : "/") + edit.kind;
      if (edit.kind === "Prompt" || edit.kind === "Instructions")
        definition2.Draft[edit.kind] = edit.value;
      else
        definition2[edit.kind] = edit.value;
    }
    requireValue(!paths3.has(path), "AkAgentDuplicateEdit", path);
    paths3.add(path);
  }
  for (const edit of queryEdits) {
    exact(edit, ["kind", "binding"], [], "edit");
    requireValue(!original.IsPublished && edit.binding.kind === "QueryItems", "AkAgentQueryEditOutsideDraft", "edit");
    const query = buildQueryItems(edit.binding, input2.references, definition2.Draft);
    requireValue(query.ID !== original.ID && !input2.references.lists.some((list8) => list8.listId === query.ID) && !input2.references.knowledge.some((item3) => item3.id === query.ID), "AkAgentComponentIdentityInvalid", "binding.componentId");
    const index3 = definition2.Components.findIndex((component3) => component3.ID === query.ID);
    const current = definition2.Components[index3];
    const path = "/Components/" + (current ? index3 : definition2.Components.length);
    requireValue(!paths3.has(path), "AkAgentDuplicateEdit", path);
    paths3.add(path);
    if (edit.kind === "AddQueryItems") {
      requireValue(!current, "AkAgentComponentIdentityInvalid", "binding.componentId");
      definition2.Components.push(query);
    } else {
      requireValue(current?.Type === 2 && current.SubType === 3 && current.NameDescType === 1 && object(current.Settings.Data, "Settings.Data").Value === edit.binding.sourceListId, "AkAgentQueryEditOutsideDraft", "binding.componentId");
      const currentInputs = current.Settings.Inputs, desiredInputs = query.Settings.Inputs;
      requireValue(Array.isArray(currentInputs) && Array.isArray(desiredInputs) && currentInputs.length === desiredInputs.length, "AkAgentToolSettingsInvalid", "Inputs");
      const changedInputs = /* @__PURE__ */ new Set([
        "Fields",
        ...edit.binding.equalsInput ? ["Filters"] : [],
        ...edit.binding.sorts ? ["Sorts"] : [],
        ...edit.binding.pageSize ? ["PageNumber", "PageSize"] : []
      ]);
      const settings3 = { ...current.Settings, Inputs: desiredInputs.map((item3, position) => {
        const id11 = object(item3, "input").Id, previous = currentInputs[position];
        requireValue(previous !== void 0 && object(previous, "input").Id === id11, "AkAgentToolSettingsInvalid", "Inputs");
        return changedInputs.has(String(id11)) ? item3 : previous;
      }) };
      if (edit.binding.countOutput !== void 0) {
        const existingOutputs = current.Settings.Outputs, desiredOutputs = query.Settings.Outputs;
        requireValue(Array.isArray(existingOutputs) && Array.isArray(desiredOutputs), "AkAgentToolSettingsInvalid", "Outputs");
        requireValue(existingOutputs.filter((output2) => object(output2, "output").Id === "TotalCount").length === 1, "AkAgentToolSettingsInvalid", "Outputs.TotalCount");
        settings3.Outputs = existingOutputs.map((output2) => object(output2, "output").Id === "TotalCount" ? desiredOutputs.find((candidate2) => object(candidate2, "output").Id === "TotalCount") : output2);
      }
      definition2.Components[index3] = {
        ...current,
        Settings: settings3,
        Name: edit.binding.name ?? current.Name,
        Description: edit.binding.description ?? current.Description,
        Status: edit.binding.enabled === void 0 ? current.Status : query.Status
      };
    }
  }
  validateArtifact(definition2, input2.kind, input2.resources, original);
  const changed3 = diffViewPaths(original, definition2);
  const summary = [...new Set(changed3.map((path) => path.startsWith("/Draft/Suggestions/") ? "/Draft/Suggestions" : path.startsWith("/Draft/Skills/") ? "/Draft/Skills" : path.match(/^\/Components\/\d+/)?.[0] ?? path))];
  requireValue(summary.every((path) => paths3.has(path)), "AkAgentUpdateScopeInvalid", "diff");
  const at6 = (value3, path) => path.slice(1).split("/").reduce((v, k) => v[k.replace(/~1/g, "/").replace(/~0/g, "~")], value3);
  const diff = summary.map((path) => {
    const before = at6(original, path);
    return { path, ...before === void 0 ? {} : { before }, after: at6(definition2, path) };
  });
  return deepFreeze({
    kind: "AkAgentCandidate",
    agentKind: input2.kind,
    operation: "Update",
    input: structuredClone(input2),
    definition: definition2,
    diff,
    unresolvedDependencies: missing(definition2, input2.requiredBindings, original.Components.length > 0),
    payloadRemoved: []
  });
}
function validateOfflineAkAgentCandidate(candidate2) {
  assertAkAgentSecretFree(candidate2);
  exact(candidate2, ["kind", "agentKind", "operation", "input", "definition", "diff", "unresolvedDependencies", "payloadRemoved"], [], "candidate");
  const expected2 = candidate2.operation === "Create" ? prepareAkAgentCreate(candidate2.input) : candidate2.operation === "Update" ? prepareAkAgentUpdate(candidate2.input) : null;
  requireValue(expected2 !== null && equal2(candidate2, expected2), "AkAgentCandidateDiffMismatch", "candidate");
}
var AgentFacade = class {
  prepareCreate(input2) {
    requireValue(input2.kind === "AIAgent", "AkAgentKindInvalid", "input");
    return prepareAkAgentCreate(input2);
  }
  prepareUpdate(input2) {
    requireValue(input2.kind === "AIAgent", "AkAgentKindInvalid", "input");
    return prepareAkAgentUpdate(input2);
  }
};
var CopilotFacade = class {
  prepareCreate(input2) {
    requireValue(input2.kind === "Copilot", "AkAgentKindInvalid", "input");
    return prepareAkAgentCreate(input2);
  }
  prepareUpdate(input2) {
    requireValue(input2.kind === "Copilot", "AkAgentKindInvalid", "input");
    return prepareAkAgentUpdate(input2);
  }
};

// dist/core/domains/app/execution.js
var same3 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function checkAppExecutionTarget(target6, operation, objectKind) {
  requireValue(operation === "Create" || operation === "Update", "AppOperationOutsideScope", "operation");
  exact(target6, ["kind", "workspaceId", "appId", "category"], operation === "Create" ? ["title"] : ["applicationId"], "target");
  text(target6.workspaceId, "workspaceId");
  requireValue(target6.kind === "App" && Number.isInteger(target6.appId) && target6.appId > 0 && target6.appId <= 999, "InvalidAppTarget", "target");
  if (operation === "Create") {
    requireValue(objectKind === "AppRoot" && target6.category === "Info", "AppCreateShellOnly", "target");
    text(target6.title, "title");
  } else {
    int64(target6.applicationId);
    requireValue(objectKind === "AppRoot" ? ["Info", "Appearance", "Menus", "Css"].includes(target6.category) : ["Group", "Metadata", "Tag", "Theme"].includes(target6.category), "AppCategoryOutsideScope", "target");
  }
}
function checkedAppExecutionInput(input2) {
  assertJson(input2);
  exact(input2, ["objectKind", "operation", "target", "definition", "changedPaths", "references", "resources", "preparation", "publication"], [], "appInput");
  requireValue(["AppRoot", "AppResource"].includes(input2.objectKind) && ["Create", "Update"].includes(input2.operation), "AppOperationOutsideScope", "input");
  checkAppExecutionTarget(input2.target, input2.operation, input2.objectKind);
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && Array.isArray(input2.resources) && same3(input2.resources, input2.definition.resources), "AppCandidateMismatch", "resources/references");
  const path = APP_SCHEMA_PATHS[input2.target.category];
  requireValue(input2.target.category === "Css" ? input2.resources.length === 0 : input2.resources.length === 1 && input2.resources[0].relativePath === path && input2.resources[0].kind === "Schema" && contentDigest(input2.resources[0].content) === input2.resources[0].contentHash, "AppSchemaSourceMismatch", "resources");
  const prepared = input2.definition;
  requireValue(prepared.workspaceId === input2.target.workspaceId && prepared.category === input2.target.category && same3(prepared.changedPaths, input2.changedPaths), "AppCandidateMismatch", "definition/target");
  if (input2.operation === "Create")
    requireValue(!Array.isArray(prepared.definition) && prepared.definition.Title === input2.target.title, "AppCreateTitleMismatch", "definition/Title");
  if (prepared.identity)
    requireValue(prepared.identity.applicationId === input2.target.applicationId && prepared.identity.appId === input2.target.appId, "AppIdentityMismatch", "identity");
  return deepFreeze(structuredClone(input2));
}
function submittedAppIds(input2) {
  if (!Array.isArray(input2.definition.definition))
    return [];
  return appResourceWriteItems(input2.definition).flatMap((item3) => {
    const record51 = item3;
    const primary = input2.target.category === "Metadata" ? record51.CategoryID : record51.ID;
    const nested2 = input2.target.category === "Metadata" ? record51.Metadatas : input2.target.category === "Tag" ? record51.Tags : [];
    return [String(primary), ...Array.isArray(nested2) ? nested2.map((child2) => String(child2[input2.target.category === "Metadata" ? "ID" : "TagID"])) : []];
  });
}

// dist/core/domains/agent-copilot/execution.js
var same4 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function checkAkAgentExecutionTarget(target6, operation, allowCreate = false) {
  exact(target6, ["kind", "workspaceId", "appId", "applicationId", "listSetId", "agentId"], [], "target");
  text(target6.workspaceId, "workspaceId");
  const { kind: kind3, workspaceId: _workspace, ...domainTarget } = target6;
  requireValue(isAkAgentKind(kind3) && (operation === "Update" || allowCreate && operation === "Create"), "AkAgentExecutionTargetMismatch", "target");
  for (const id11 of [domainTarget.applicationId, domainTarget.listSetId, domainTarget.agentId])
    int64(id11);
  requireValue(domainTarget.agentId !== domainTarget.applicationId, "AkAgentExecutionTargetMismatch", "target");
  requireValue(target6.applicationId === target6.listSetId && typeof target6.appId === "number" && Number.isInteger(target6.appId) && target6.appId >= 1 && target6.appId <= 999, "AkAgentExecutionTargetMismatch", "target");
}
function checkedAkAgentExecutionInput(input2) {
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
  checkAkAgentExecutionTarget(input2.target, input2.operation);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  object(input2.publication, "publication");
  object(input2.publication.parameters, "parameters");
  object(input2.definition, "definition");
  validateOfflineAkAgentCandidate(input2.preparation);
  const { kind: kind3, workspaceId: _workspace, ...target6 } = input2.target;
  requireValue(input2.objectKind === kind3 && input2.operation === "Update" && input2.preparation.operation === "Update" && input2.preparation.agentKind === kind3 && input2.definition.kind === "NativeAkAgentUpdateCandidate" && input2.definition.agentKind === kind3 && same4(input2.preparation.input.target, target6) && same4(input2.definition.target, target6) && same4(input2.resources, input2.preparation.input.resources) && input2.parentApp.category === "Info" && input2.parentApp.applicationId === target6.applicationId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.parentApp.appId === input2.target.appId && input2.publication.parameters.appId === input2.target.appId, "AkAgentExecutionBindingMismatch", "input");
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && same4(input2.changedPaths, input2.preparation.diff.map((d) => d.path)) && Array.isArray(input2.allowedScopes) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "AkAgentExecutionScopeMismatch", "references/paths/scopes");
  return deepFreeze(structuredClone(input2));
}

// dist/core/domains/agent-copilot/native-save.js
var same5 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function prepareAkAgentNativeDomain(p, resources3) {
  assertJson(p);
  object(p, "construction");
  requireValue(p.kind === "AkAgentSaveCreate" || p.kind === "AkAgentSaveUpdate", "AkAgentSaveConstructionInvalid", "kind");
  if (p.kind === "AkAgentSaveCreate")
    exact(p, ["kind", "create", "allocation", "components", "contract"], [], "construction");
  else
    exact(p, ["kind", "update", "baselineRead", "confirmedCreate"], ["baselineParent", "activateQueryItems"], "construction");
  const base = p.kind === "AkAgentSaveCreate" ? prepareAkAgentCreate({ ...p.create, resources: resources3 }) : prepareAkAgentUpdate({ ...p.update, resources: resources3 });
  requireValue(base.unresolvedDependencies.every((d) => d === "HistoricalBindingsNotRevalidated") && base.payloadRemoved.length === 0, "AkAgentSaveReferencesUnresolved", "dependencies");
  const definition2 = structuredClone(base.definition);
  if (p.kind === "AkAgentSaveUpdate" && p.activateQueryItems !== void 0) {
    requireValue(p.activateQueryItems === true && definition2.Status === 0 && definition2.IsPublished === false && definition2.Components.length === 1 && definition2.Components[0].Type === 2 && definition2.Components[0].SubType === 3, "AkAgentActivationOutsideScope", "activation");
    definition2.Status = 1;
    definition2.Components[0].Status = 1;
  }
  validateAkAgentBaselineDefinition(definition2, base.agentKind);
  const changedPaths = base.operation === "Create" ? [] : diffViewPaths(base.input.baseline.definition, definition2);
  return deepFreeze({ base, definition: definition2, changedPaths });
}
function checkedAkAgentNativeSaveInput(input2) {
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
  checkAkAgentExecutionTarget(input2.target, input2.operation, true);
  checkAppExecutionTarget(input2.parentApp, "Update", "AppRoot");
  object(input2.definition, "definition");
  object(input2.publication, "publication");
  object(input2.publication.parameters, "parameters");
  const d = input2.definition, rebuilt = prepareAkAgentNativeDomain(d.construction, input2.resources);
  const { kind: kind3, workspaceId: _workspace, ...target6 } = input2.target;
  requireValue(d.kind === "NativeAkAgentSaveCandidate" && d.agentKind === kind3 && input2.objectKind === kind3 && input2.operation === d.operation && rebuilt.base.operation === input2.operation && rebuilt.base.agentKind === kind3 && same5(rebuilt, d.domain) && same5(rebuilt, input2.preparation) && same5(target6, rebuilt.base.input.target) && same5(target6, d.target), "AkAgentNativeExecutionMismatch", "candidate");
  requireValue(input2.parentApp.category === "Info" && input2.parentApp.applicationId === target6.applicationId && input2.parentApp.appId === target6.appId && input2.parentApp.workspaceId === input2.target.workspaceId && input2.publication.parameters.appId === target6.appId, "AkAgentNativeParentMismatch", "parentApp");
  requireValue(Array.isArray(input2.references) && input2.references.length === 0 && same5(input2.changedPaths, rebuilt.changedPaths) && Array.isArray(input2.allowedScopes) && input2.allowedScopes.length > 0 && input2.allowedScopes.every((s) => typeof s === "string" && s.trim().length > 0), "AkAgentNativeScopeMismatch", "scopes/paths");
  return deepFreeze(structuredClone(input2));
}

// dist/contracts/dashboard-save.generated.js
var dashboardSaveContractHash = sha256("3412b992599a2c16a644b5bc17c0e9ca4613116b44382f0e56d44345e3cf6137");

// dist/core/controls.js
function controlTreeEntries(value3, path = "") {
  if (Array.isArray(value3))
    return value3.flatMap((v, i) => controlTreeEntries(v, path + "/" + i));
  const node3 = object(value3, path);
  requireValue(node3.type === void 0 || typeof node3.type === "string" && typeof node3.id === "string", "InvalidControlIdentity", path);
  const own2 = typeof node3.type === "string" ? [{ control: node3, path }] : [];
  requireValue(node3.children === void 0 || Array.isArray(node3.children), "InvalidControlChildren", path + "/children");
  return [...own2, ...Array.isArray(node3.children) ? controlTreeEntries(node3.children, path + "/children") : []];
}
function controlTreeNodes(value3) {
  return controlTreeEntries(value3).map((e) => e.control);
}
function validateControlIds(value3) {
  const ids = controlTreeEntries(value3).map((e) => e.control.id);
  requireValue(new Set(ids).size === ids.length && ids.every((id11) => typeof id11 === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id11)), "InvalidControlIds", "controls");
}

// dist/core/domains/list/native-filter-scalars.js
function nativeFilterFiniteNumber(text58) {
  const scalar6 = text58.replace(/\0+$/, "").replace(/^[\u0009-\u000d ]+|[\u0009-\u000d ]+$/g, "");
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(scalar6) && Number.isFinite(Number(scalar6));
}
function nativeFilterBoolean(text58) {
  let start = 0, end = text58.length;
  const trim3 = (character) => character === "\0" || isBuilderWhitespace(character);
  while (start < end && trim3(text58[start]))
    start++;
  while (end > start && trim3(text58[end - 1]))
    end--;
  return /^(true|false)$/i.test(text58.slice(start, end));
}

// dist/core/domains/list/filter-field-capabilities.js
var filterNumericTypes = Object.freeze(["number", "decimal", "integer", "input_number", "currency", "percent", "rate"]);
var filterDateTypes = Object.freeze(["datetime", "date", "datepicker", "time"]);
var filterScalarTextTypes = Object.freeze(["string", "text", "input", "autonumber", "radio", "select", "metadata", "hyperlink"]);
var filterReferenceTypes = Object.freeze(["mutiple-metadata", "lookup", "identity-picker", "cost-center-picker", "organization-picker", "location-picker", "tag", "checkbox"]);
var capabilities = /* @__PURE__ */ new Map();
function assign(types3, operators5) {
  for (const type3 of types3)
    capabilities.set(type3, Object.freeze([...operators5]));
}
assign(["string", "text", "input", "autonumber"], ["0", "5", "6", "7", "8", "9", "17"]);
assign(["hyperlink"], ["0", "5", "6", "7", "8"]);
assign(["radio", "select", "metadata"], ["0", "5", "6", "7", "9", "17"]);
assign(["checkbox"], ["6", "7", "9", "17"]);
assign(filterNumericTypes.filter((type3) => type3 !== "rate"), ["0", "1", "2", "3", "4", "5", "6", "7", "9", "17"]);
assign(filterDateTypes, ["0", "1", "2", "3", "4", "5", "6", "7", "16"]);
assign(["boolean", "bool", "switch"], ["0"]);
assign(["mutiple-metadata"], ["10", "18", "6", "7"]);
assign(["location-picker"], ["0", "6", "7", "9", "17"]);
assign(["tag"], ["9", "10"]);
assign(["textarea", "richtext", "file-upload", "icon-upload", "signer", "list", "rate", "vacation", "lookup-list"], ["0", "1", "2", "3", "4", "5", "6", "7"]);
function filterFieldOperatorCapabilities(fieldName4, type3, multiple, encrypted) {
  if (fieldName4 === "_Path")
    return ["0"];
  if (encrypted)
    return ["0", "5", "6", "7"];
  if (type3 === "lookup")
    return multiple ? ["10", "18", "6", "7", "9", "17"] : ["0", "5", "6", "7", "9", "17"];
  if (type3 === "identity-picker")
    return multiple ? ["10", "18", "12", "6", "7", "9", "17"] : ["0", "5", "11", "6", "7", "9", "17"];
  if (type3 === "cost-center-picker" || type3 === "organization-picker")
    return multiple ? ["10", "18", "6", "7", "9", "17"] : ["0", "6", "7", "9", "17"];
  return capabilities.get(type3);
}
function filterStaticValueCategory(type3) {
  if (filterNumericTypes.includes(type3))
    return "number";
  if (filterDateTypes.includes(type3))
    return "datetime";
  if (["boolean", "bool", "switch"].includes(type3))
    return "boolean";
  if ([...filterScalarTextTypes, ...filterReferenceTypes, "textarea", "richtext", "file-upload", "icon-upload", "signer"].includes(type3))
    return "string";
  return void 0;
}

// dist/core/domains/list/filter-source-error.js
var FilterSourceError = class extends ProtocolError {
  sourceMessage;
  exceptionType;
  constructor(code, path, sourceMessage, exceptionType = "System.ArgumentException") {
    super(code, path);
    this.sourceMessage = sourceMessage;
    this.exceptionType = exceptionType;
  }
};
var NativeFilterNullReferenceError = class extends Error {
  exceptionType = "System.NullReferenceException";
  constructor() {
    super("Object reference not set to an instance of an object.");
    this.name = "NullReferenceException";
  }
};

// dist/core/domains/list/native-date-letter.js
var letterRanges = [
  [65, 90],
  [97, 122],
  [170, 170],
  [181, 181],
  [186, 186],
  [192, 214],
  [216, 246],
  [248, 705],
  [710, 721],
  [736, 740],
  [748, 748],
  [750, 750],
  [880, 884],
  [886, 887],
  [890, 893],
  [895, 895],
  [902, 902],
  [904, 906],
  [908, 908],
  [910, 929],
  [931, 1013],
  [1015, 1153],
  [1162, 1327],
  [1329, 1366],
  [1369, 1369],
  [1376, 1416],
  [1488, 1514],
  [1519, 1522],
  [1568, 1610],
  [1646, 1647],
  [1649, 1747],
  [1749, 1749],
  [1765, 1766],
  [1774, 1775],
  [1786, 1788],
  [1791, 1791],
  [1808, 1808],
  [1810, 1839],
  [1869, 1957],
  [1969, 1969],
  [1994, 2026],
  [2036, 2037],
  [2042, 2042],
  [2048, 2069],
  [2074, 2074],
  [2084, 2084],
  [2088, 2088],
  [2112, 2136],
  [2144, 2154],
  [2160, 2183],
  [2185, 2190],
  [2208, 2249],
  [2308, 2361],
  [2365, 2365],
  [2384, 2384],
  [2392, 2401],
  [2417, 2432],
  [2437, 2444],
  [2447, 2448],
  [2451, 2472],
  [2474, 2480],
  [2482, 2482],
  [2486, 2489],
  [2493, 2493],
  [2510, 2510],
  [2524, 2525],
  [2527, 2529],
  [2544, 2545],
  [2556, 2556],
  [2565, 2570],
  [2575, 2576],
  [2579, 2600],
  [2602, 2608],
  [2610, 2611],
  [2613, 2614],
  [2616, 2617],
  [2649, 2652],
  [2654, 2654],
  [2674, 2676],
  [2693, 2701],
  [2703, 2705],
  [2707, 2728],
  [2730, 2736],
  [2738, 2739],
  [2741, 2745],
  [2749, 2749],
  [2768, 2768],
  [2784, 2785],
  [2809, 2809],
  [2821, 2828],
  [2831, 2832],
  [2835, 2856],
  [2858, 2864],
  [2866, 2867],
  [2869, 2873],
  [2877, 2877],
  [2908, 2909],
  [2911, 2913],
  [2929, 2929],
  [2947, 2947],
  [2949, 2954],
  [2958, 2960],
  [2962, 2965],
  [2969, 2970],
  [2972, 2972],
  [2974, 2975],
  [2979, 2980],
  [2984, 2986],
  [2990, 3001],
  [3024, 3024],
  [3077, 3084],
  [3086, 3088],
  [3090, 3112],
  [3114, 3129],
  [3133, 3133],
  [3160, 3162],
  [3165, 3165],
  [3168, 3169],
  [3200, 3200],
  [3205, 3212],
  [3214, 3216],
  [3218, 3240],
  [3242, 3251],
  [3253, 3257],
  [3261, 3261],
  [3293, 3294],
  [3296, 3297],
  [3313, 3314],
  [3332, 3340],
  [3342, 3344],
  [3346, 3386],
  [3389, 3389],
  [3406, 3406],
  [3412, 3414],
  [3423, 3425],
  [3450, 3455],
  [3461, 3478],
  [3482, 3505],
  [3507, 3515],
  [3517, 3517],
  [3520, 3526],
  [3585, 3632],
  [3634, 3635],
  [3648, 3654],
  [3713, 3714],
  [3716, 3716],
  [3718, 3722],
  [3724, 3747],
  [3749, 3749],
  [3751, 3760],
  [3762, 3763],
  [3773, 3773],
  [3776, 3780],
  [3782, 3782],
  [3804, 3807],
  [3840, 3840],
  [3904, 3911],
  [3913, 3948],
  [3976, 3980],
  [4096, 4138],
  [4159, 4159],
  [4176, 4181],
  [4186, 4189],
  [4193, 4193],
  [4197, 4198],
  [4206, 4208],
  [4213, 4225],
  [4238, 4238],
  [4256, 4293],
  [4295, 4295],
  [4301, 4301],
  [4304, 4346],
  [4348, 4680],
  [4682, 4685],
  [4688, 4694],
  [4696, 4696],
  [4698, 4701],
  [4704, 4744],
  [4746, 4749],
  [4752, 4784],
  [4786, 4789],
  [4792, 4798],
  [4800, 4800],
  [4802, 4805],
  [4808, 4822],
  [4824, 4880],
  [4882, 4885],
  [4888, 4954],
  [4992, 5007],
  [5024, 5109],
  [5112, 5117],
  [5121, 5740],
  [5743, 5759],
  [5761, 5786],
  [5792, 5866],
  [5873, 5880],
  [5888, 5905],
  [5919, 5937],
  [5952, 5969],
  [5984, 5996],
  [5998, 6e3],
  [6016, 6067],
  [6103, 6103],
  [6108, 6108],
  [6176, 6264],
  [6272, 6276],
  [6279, 6312],
  [6314, 6314],
  [6320, 6389],
  [6400, 6430],
  [6480, 6509],
  [6512, 6516],
  [6528, 6571],
  [6576, 6601],
  [6656, 6678],
  [6688, 6740],
  [6823, 6823],
  [6917, 6963],
  [6981, 6988],
  [7043, 7072],
  [7086, 7087],
  [7098, 7141],
  [7168, 7203],
  [7245, 7247],
  [7258, 7293],
  [7296, 7304],
  [7312, 7354],
  [7357, 7359],
  [7401, 7404],
  [7406, 7411],
  [7413, 7414],
  [7418, 7418],
  [7424, 7615],
  [7680, 7957],
  [7960, 7965],
  [7968, 8005],
  [8008, 8013],
  [8016, 8023],
  [8025, 8025],
  [8027, 8027],
  [8029, 8029],
  [8031, 8061],
  [8064, 8116],
  [8118, 8124],
  [8126, 8126],
  [8130, 8132],
  [8134, 8140],
  [8144, 8147],
  [8150, 8155],
  [8160, 8172],
  [8178, 8180],
  [8182, 8188],
  [8305, 8305],
  [8319, 8319],
  [8336, 8348],
  [8450, 8450],
  [8455, 8455],
  [8458, 8467],
  [8469, 8469],
  [8473, 8477],
  [8484, 8484],
  [8486, 8486],
  [8488, 8488],
  [8490, 8493],
  [8495, 8505],
  [8508, 8511],
  [8517, 8521],
  [8526, 8526],
  [8579, 8580],
  [11264, 11492],
  [11499, 11502],
  [11506, 11507],
  [11520, 11557],
  [11559, 11559],
  [11565, 11565],
  [11568, 11623],
  [11631, 11631],
  [11648, 11670],
  [11680, 11686],
  [11688, 11694],
  [11696, 11702],
  [11704, 11710],
  [11712, 11718],
  [11720, 11726],
  [11728, 11734],
  [11736, 11742],
  [11823, 11823],
  [12293, 12294],
  [12337, 12341],
  [12347, 12348],
  [12353, 12438],
  [12445, 12447],
  [12449, 12538],
  [12540, 12543],
  [12549, 12591],
  [12593, 12686],
  [12704, 12735],
  [12784, 12799],
  [13312, 19903],
  [19968, 42124],
  [42192, 42237],
  [42240, 42508],
  [42512, 42527],
  [42538, 42539],
  [42560, 42606],
  [42623, 42653],
  [42656, 42725],
  [42775, 42783],
  [42786, 42888],
  [42891, 42954],
  [42960, 42961],
  [42963, 42963],
  [42965, 42969],
  [42994, 43009],
  [43011, 43013],
  [43015, 43018],
  [43020, 43042],
  [43072, 43123],
  [43138, 43187],
  [43250, 43255],
  [43259, 43259],
  [43261, 43262],
  [43274, 43301],
  [43312, 43334],
  [43360, 43388],
  [43396, 43442],
  [43471, 43471],
  [43488, 43492],
  [43494, 43503],
  [43514, 43518],
  [43520, 43560],
  [43584, 43586],
  [43588, 43595],
  [43616, 43638],
  [43642, 43642],
  [43646, 43695],
  [43697, 43697],
  [43701, 43702],
  [43705, 43709],
  [43712, 43712],
  [43714, 43714],
  [43739, 43741],
  [43744, 43754],
  [43762, 43764],
  [43777, 43782],
  [43785, 43790],
  [43793, 43798],
  [43808, 43814],
  [43816, 43822],
  [43824, 43866],
  [43868, 43881],
  [43888, 44002],
  [44032, 55203],
  [55216, 55238],
  [55243, 55291],
  [63744, 64109],
  [64112, 64217],
  [64256, 64262],
  [64275, 64279],
  [64285, 64285],
  [64287, 64296],
  [64298, 64310],
  [64312, 64316],
  [64318, 64318],
  [64320, 64321],
  [64323, 64324],
  [64326, 64433],
  [64467, 64829],
  [64848, 64911],
  [64914, 64967],
  [65008, 65019],
  [65136, 65140],
  [65142, 65276],
  [65313, 65338],
  [65345, 65370],
  [65382, 65470],
  [65474, 65479],
  [65482, 65487],
  [65490, 65495],
  [65498, 65500]
];
function isNativeDateLetter(value3) {
  if (value3 === void 0)
    return false;
  const unit2 = value3.charCodeAt(0);
  let lower2 = 0, upper = letterRanges.length;
  while (lower2 < upper) {
    const middle = lower2 + upper >>> 1, range = letterRanges[middle];
    if (unit2 < range[0])
      upper = middle;
    else if (unit2 > range[1])
      lower2 = middle + 1;
    else
      return true;
  }
  return false;
}

// dist/core/domains/list/native-date.js
var ticksPerSecond = 10000000n;
var ticksPerDay = 864000000000n;
var maxTicks = 3155378975999999999n;
var daysBeforeYear = (year) => {
  const y = year - 1;
  return y * 365 + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400);
};
var monthDays = (year) => [31, year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function validDate(year, month, day) {
  return year >= 1 && year <= 9999 && month >= 1 && month <= 12 && day >= 1 && day <= monthDays(year)[month - 1];
}
function dateTicks(year, month, day, hour, minute, second, fraction = 0) {
  if (!validDate(year, month, day) || hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59)
    return null;
  const days = daysBeforeYear(year) + monthDays(year).slice(0, month - 1).reduce((sum, value3) => sum + value3, 0) + day - 1;
  const ticks = BigInt(days) * ticksPerDay + BigInt(hour * 3600 + minute * 60 + second) * ticksPerSecond + BigInt(fraction);
  return ticks < 0n || ticks > maxTicks ? null : ticks;
}
function dateFromTicks(ticks) {
  const totalDays = Number(ticks / ticksPerDay);
  let lower2 = 1, upper = 1e4;
  while (lower2 + 1 < upper) {
    const middle = Math.floor((lower2 + upper) / 2);
    if (daysBeforeYear(middle) <= totalDays)
      lower2 = middle;
    else
      upper = middle;
  }
  let days = totalDays - daysBeforeYear(lower2), month = 1;
  const lengths = monthDays(lower2);
  while (days >= lengths[month - 1]) {
    days -= lengths[month - 1];
    month++;
  }
  return [lower2, month, days + 1];
}
var isDigit = (value3) => value3 !== void 0 && value3 >= "0" && value3 <= "9";
var isLetter = isNativeDateLetter;
var roundEven = (value3) => {
  const floor = Math.floor(value3), fraction = value3 - floor;
  return fraction < 0.5 ? floor : fraction > 0.5 ? floor + 1 : floor % 2 === 0 ? floor : floor + 1;
};
var DS;
(function(DS2) {
  DS2[DS2["BEGIN"] = 0] = "BEGIN";
  DS2[DS2["N"] = 1] = "N";
  DS2[DS2["NN"] = 2] = "NN";
  DS2[DS2["D_Nd"] = 3] = "D_Nd";
  DS2[DS2["D_NN"] = 4] = "D_NN";
  DS2[DS2["D_NNd"] = 5] = "D_NNd";
  DS2[DS2["D_M"] = 6] = "D_M";
  DS2[DS2["D_MN"] = 7] = "D_MN";
  DS2[DS2["D_NM"] = 8] = "D_NM";
  DS2[DS2["D_MNd"] = 9] = "D_MNd";
  DS2[DS2["D_NDS"] = 10] = "D_NDS";
  DS2[DS2["D_Y"] = 11] = "D_Y";
  DS2[DS2["D_YN"] = 12] = "D_YN";
  DS2[DS2["D_YNd"] = 13] = "D_YNd";
  DS2[DS2["D_YM"] = 14] = "D_YM";
  DS2[DS2["D_YMd"] = 15] = "D_YMd";
  DS2[DS2["D_S"] = 16] = "D_S";
  DS2[DS2["T_S"] = 17] = "T_S";
  DS2[DS2["T_Nt"] = 18] = "T_Nt";
  DS2[DS2["T_NNt"] = 19] = "T_NNt";
  DS2[DS2["ERROR"] = 20] = "ERROR";
  DS2[DS2["DX_NN"] = 21] = "DX_NN";
  DS2[DS2["DX_NNN"] = 22] = "DX_NNN";
  DS2[DS2["DX_MN"] = 23] = "DX_MN";
  DS2[DS2["DX_NM"] = 24] = "DX_NM";
  DS2[DS2["DX_MNN"] = 25] = "DX_MNN";
  DS2[DS2["DX_DS"] = 26] = "DX_DS";
  DS2[DS2["DX_DSN"] = 27] = "DX_DSN";
  DS2[DS2["DX_NDS"] = 28] = "DX_NDS";
  DS2[DS2["DX_NNDS"] = 29] = "DX_NNDS";
  DS2[DS2["DX_YNN"] = 30] = "DX_YNN";
  DS2[DS2["DX_YMN"] = 31] = "DX_YMN";
  DS2[DS2["DX_YN"] = 32] = "DX_YN";
  DS2[DS2["DX_YM"] = 33] = "DX_YM";
  DS2[DS2["TX_N"] = 34] = "TX_N";
  DS2[DS2["TX_NN"] = 35] = "TX_NN";
  DS2[DS2["TX_NNN"] = 36] = "TX_NNN";
  DS2[DS2["TX_TS"] = 37] = "TX_TS";
  DS2[DS2["DX_NNY"] = 38] = "DX_NNY";
})(DS || (DS = {}));
var states = [
  [DS.BEGIN, DS.ERROR, DS.TX_N, DS.N, DS.D_Nd, DS.T_Nt, DS.ERROR, DS.D_M, DS.D_M, DS.D_S, DS.T_S, DS.BEGIN, DS.D_Y, DS.D_Y, DS.ERROR, DS.BEGIN, DS.BEGIN, DS.ERROR],
  [DS.ERROR, DS.DX_NN, DS.TX_NN, DS.NN, DS.D_NNd, DS.ERROR, DS.DX_NM, DS.D_NM, DS.D_MNd, DS.D_NDS, DS.ERROR, DS.N, DS.D_YN, DS.D_YNd, DS.DX_YN, DS.N, DS.N, DS.ERROR],
  [DS.DX_NN, DS.DX_NNN, DS.TX_NNN, DS.DX_NNN, DS.ERROR, DS.T_Nt, DS.DX_MNN, DS.DX_MNN, DS.ERROR, DS.ERROR, DS.T_S, DS.NN, DS.DX_NNY, DS.ERROR, DS.DX_NNY, DS.NN, DS.NN, DS.ERROR],
  [DS.ERROR, DS.DX_NN, DS.ERROR, DS.D_NN, DS.D_NNd, DS.ERROR, DS.DX_NM, DS.D_MN, DS.D_MNd, DS.ERROR, DS.ERROR, DS.D_Nd, DS.D_YN, DS.D_YNd, DS.DX_YN, DS.ERROR, DS.D_Nd, DS.ERROR],
  [DS.DX_NN, DS.DX_NNN, DS.TX_N, DS.DX_NNN, DS.ERROR, DS.T_Nt, DS.DX_MNN, DS.DX_MNN, DS.ERROR, DS.DX_DS, DS.T_S, DS.D_NN, DS.DX_NNY, DS.ERROR, DS.DX_NNY, DS.ERROR, DS.D_NN, DS.ERROR],
  [DS.ERROR, DS.DX_NNN, DS.DX_NNN, DS.DX_NNN, DS.ERROR, DS.ERROR, DS.DX_MNN, DS.DX_MNN, DS.ERROR, DS.DX_DS, DS.ERROR, DS.D_NNd, DS.DX_NNY, DS.ERROR, DS.DX_NNY, DS.ERROR, DS.D_NNd, DS.ERROR],
  [DS.ERROR, DS.DX_MN, DS.ERROR, DS.D_MN, DS.D_MNd, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_M, DS.D_YM, DS.D_YMd, DS.DX_YM, DS.ERROR, DS.D_M, DS.ERROR],
  [DS.DX_MN, DS.DX_MNN, DS.DX_MNN, DS.DX_MNN, DS.ERROR, DS.T_Nt, DS.ERROR, DS.ERROR, DS.ERROR, DS.DX_DS, DS.T_S, DS.D_MN, DS.DX_YMN, DS.ERROR, DS.DX_YMN, DS.ERROR, DS.D_MN, DS.ERROR],
  [DS.DX_NM, DS.DX_MNN, DS.DX_MNN, DS.DX_MNN, DS.ERROR, DS.T_Nt, DS.ERROR, DS.ERROR, DS.ERROR, DS.DX_DS, DS.T_S, DS.D_NM, DS.DX_YMN, DS.ERROR, DS.DX_YMN, DS.ERROR, DS.D_NM, DS.ERROR],
  [DS.ERROR, DS.DX_MNN, DS.ERROR, DS.DX_MNN, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_MNd, DS.DX_YMN, DS.ERROR, DS.DX_YMN, DS.ERROR, DS.D_MNd, DS.ERROR],
  [DS.DX_NDS, DS.DX_NNDS, DS.DX_NNDS, DS.DX_NNDS, DS.ERROR, DS.T_Nt, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_NDS, DS.T_S, DS.D_NDS, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_NDS, DS.ERROR],
  [DS.ERROR, DS.DX_YN, DS.ERROR, DS.D_YN, DS.D_YNd, DS.ERROR, DS.DX_YM, DS.D_YM, DS.D_YMd, DS.D_YM, DS.ERROR, DS.D_Y, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_Y, DS.ERROR],
  [DS.DX_YN, DS.DX_YNN, DS.DX_YNN, DS.DX_YNN, DS.ERROR, DS.ERROR, DS.DX_YMN, DS.DX_YMN, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YN, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YN, DS.ERROR],
  [DS.ERROR, DS.DX_YNN, DS.DX_YNN, DS.DX_YNN, DS.ERROR, DS.ERROR, DS.DX_YMN, DS.DX_YMN, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YN, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YN, DS.ERROR],
  [DS.DX_YM, DS.DX_YMN, DS.DX_YMN, DS.DX_YMN, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YM, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YM, DS.ERROR],
  [DS.ERROR, DS.DX_YMN, DS.DX_YMN, DS.DX_YMN, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YM, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_YM, DS.ERROR],
  [DS.DX_DS, DS.DX_DSN, DS.TX_N, DS.T_Nt, DS.ERROR, DS.T_Nt, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_S, DS.T_S, DS.D_S, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_S, DS.ERROR],
  [DS.TX_TS, DS.TX_TS, DS.TX_TS, DS.T_Nt, DS.D_Nd, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.D_S, DS.T_S, DS.T_S, DS.ERROR, DS.ERROR, DS.ERROR, DS.T_S, DS.T_S, DS.ERROR],
  [DS.ERROR, DS.TX_NN, DS.TX_NN, DS.TX_NN, DS.ERROR, DS.T_NNt, DS.DX_NM, DS.D_NM, DS.ERROR, DS.ERROR, DS.T_S, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.T_Nt, DS.T_Nt, DS.TX_NN],
  [DS.ERROR, DS.TX_NNN, DS.TX_NNN, DS.TX_NNN, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.ERROR, DS.T_S, DS.T_NNt, DS.ERROR, DS.ERROR, DS.ERROR, DS.T_NNt, DS.T_NNt, DS.TX_NNN]
];
var DTT;
(function(DTT2) {
  DTT2[DTT2["End"] = 0] = "End";
  DTT2[DTT2["NumEnd"] = 1] = "NumEnd";
  DTT2[DTT2["NumAmpm"] = 2] = "NumAmpm";
  DTT2[DTT2["NumSpace"] = 3] = "NumSpace";
  DTT2[DTT2["NumDatesep"] = 4] = "NumDatesep";
  DTT2[DTT2["NumTimesep"] = 5] = "NumTimesep";
  DTT2[DTT2["MonthEnd"] = 6] = "MonthEnd";
  DTT2[DTT2["MonthSpace"] = 7] = "MonthSpace";
  DTT2[DTT2["MonthDatesep"] = 8] = "MonthDatesep";
  DTT2[DTT2["NumDatesuff"] = 9] = "NumDatesuff";
  DTT2[DTT2["NumTimesuff"] = 10] = "NumTimesuff";
  DTT2[DTT2["DayOfWeek"] = 11] = "DayOfWeek";
  DTT2[DTT2["YearSpace"] = 12] = "YearSpace";
  DTT2[DTT2["YearDateSep"] = 13] = "YearDateSep";
  DTT2[DTT2["YearEnd"] = 14] = "YearEnd";
  DTT2[DTT2["TimeZone"] = 15] = "TimeZone";
  DTT2[DTT2["Era"] = 16] = "Era";
  DTT2[DTT2["NumUTCTimeMark"] = 17] = "NumUTCTimeMark";
  DTT2[DTT2["Unk"] = 18] = "Unk";
  DTT2[DTT2["NumLocalTimeMark"] = 19] = "NumLocalTimeMark";
})(DTT || (DTT = {}));
var Sep;
(function(Sep2) {
  Sep2[Sep2["End"] = 0] = "End";
  Sep2[Sep2["Space"] = 1] = "Space";
  Sep2[Sep2["Am"] = 4] = "Am";
  Sep2[Sep2["Pm"] = 5] = "Pm";
  Sep2[Sep2["Date"] = 6] = "Date";
  Sep2[Sep2["Time"] = 7] = "Time";
  Sep2[Sep2["Year"] = 8] = "Year";
  Sep2[Sep2["Month"] = 9] = "Month";
  Sep2[Sep2["Day"] = 10] = "Day";
  Sep2[Sep2["Hour"] = 11] = "Hour";
  Sep2[Sep2["Minute"] = 12] = "Minute";
  Sep2[Sep2["Second"] = 13] = "Second";
  Sep2[Sep2["Local"] = 14] = "Local";
  Sep2[Sep2["DateOrOffset"] = 15] = "DateOrOffset";
})(Sep || (Sep = {}));
var words = [];
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
months.forEach((word, index3) => {
  words.push({ word, type: 5, value: index3 + 1 });
  if (word.length > 3)
    words.push({ word: word.slice(0, 3), type: 5, value: index3 + 1 });
});
weekdays.forEach((word, index3) => words.push({ word, type: 7, value: index3 }, { word: word.slice(0, 3), type: 7, value: index3 }));
words.push({ word: "AM", type: 1027, value: 0 }, { word: "PM", type: 1284, value: 1 }, { word: "GMT", type: 8, value: 0 }, { word: "Z", type: 8, value: 0 }, { word: "AD", type: 9, value: 1 }, { word: "A.D.", type: 9, value: 1 }, { word: ",", type: 15, value: 0 }, { word: ".", type: 15, value: 0 }, { word: "-", type: 3840, value: 0 }, { word: "/", type: 1536, value: 0 }, { word: ":", type: 1792, value: 0 }, { word: "T", type: 3584, value: 0 });
for (const [word, sep] of [
  ["年", Sep.Year],
  ["년", Sep.Year],
  ["月", Sep.Month],
  ["월", Sep.Month],
  ["日", Sep.Day],
  ["일", Sep.Day],
  ["时", Sep.Hour],
  ["時", Sep.Hour],
  ["分", Sep.Minute],
  ["秒", Sep.Second]
])
  words.push({ word, type: sep * 256, value: 0 });
var tokenTable = Array.from({ length: 199 });
function insertToken(token2) {
  const ch = token2.word[0].toLowerCase(), code = ch.charCodeAt(0), probe = 1 + code % 197;
  let slot = code % 199;
  for (let i = 0; i < 199; i++, slot = (slot + probe) % 199) {
    const previous = tokenTable[slot];
    if (!previous) {
      tokenTable[slot] = token2;
      return;
    }
    if (token2.word.length >= previous.word.length && token2.word.slice(0, previous.word.length).toLowerCase() === previous.word.toLowerCase()) {
      if (token2.word.length === previous.word.length) {
        if ((previous.type & 255) === 0 && (token2.type & 255) !== 0 || (previous.type & 65280) === 0 && (token2.type & 65280) !== 0)
          tokenTable[slot] = { ...previous, type: previous.type | token2.type, ...token2.value === 0 ? {} : { value: token2.value } };
        return;
      }
      tokenTable[slot] = token2;
      let displaced = previous;
      while (++i < 199) {
        slot = (slot + probe) % 199;
        const entry = tokenTable[slot];
        if (entry && entry.word[0].toLowerCase() !== ch)
          continue;
        tokenTable[slot] = displaced;
        if (!entry)
          return;
        displaced = entry;
      }
      return;
    }
  }
}
var tokenOrder = [
  ",",
  ".",
  ":",
  "AM",
  "PM",
  "年",
  "년",
  "月",
  "월",
  "日",
  "일",
  "时",
  "時",
  "分",
  "秒",
  "-",
  "/",
  ...months,
  ...months.map((word) => word.slice(0, 3)),
  ...weekdays.flatMap((word) => [word, word.slice(0, 3)]),
  "AD",
  "A.D.",
  "T",
  "GMT",
  "Z"
];
for (const word of tokenOrder) {
  const token2 = words.find((token3) => token3.word === word);
  if (token2)
    insertToken(token2);
}
var hebrewValues = [[4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [5, 6], [5, 7], [4, 8], [7, 9], [3, 10], [-1, -1], [3, 20], [3, 30], [-1, -1], [3, 40], [-1, -1], [3, 50], [3, 60], [3, 70], [-1, -1], [3, 80], [-1, -1], [3, 90], [2, 100], [1, 200], [1, 300], [0, 400]];
var hebrewStates = [1, 10, 10, 9, 8, 8, 8, 14, -1, -1, 2, 3, 3, 4, -1, -1, -1, 15, 100, 11, -1, -1, 13, 4, -1, -1, -1, 15, -1, 12, -1, -1, -1, 6, -1, -1, -1, 15, -1, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, -1, -1, -1, 100, 100, 100, 100, 100, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, -1, -1, -1, -1, 100, 100, 100, 100, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 100, -1, -1, -1, -1, -1, -1, -1, -1, -1, 100, 7, -1, -1, -1, 4, -1, -1, -1, 15, 100, 5, 100, 100, 100, 100, 100, 100, 100, 100, -1, -1, -1, -1, 100, 100, 100, 100, 100, 100, -1, -1, -1, -1, -1, 6, -1, -1, -1, 15, -1, 5, -1, -1, -1, -1, -1, -1, -1, -1, 100, 16, -1, -1, -1, -1, -1, -1, -1, -1, -1, 16, -1, -1, -1, -1, -1, 100, 100, -1, -1, -1];
function readHebrew(value3, start) {
  let state2 = 0, number3 = 0, cursor = start;
  while (cursor < value3.length) {
    const char = value3[cursor++];
    let token2;
    if (char === "'")
      token2 = 8;
    else if (char === '"')
      token2 = 9;
    else {
      const digit3 = hebrewValues[char.charCodeAt(0) - 1488];
      if (!digit3 || digit3[0] < 0)
        return void 0;
      token2 = digit3[0];
      number3 += digit3[1];
    }
    state2 = hebrewStates[state2 * 10 + token2];
    if (state2 < 0)
      return void 0;
    if (state2 === 100)
      return { number: number3, length: cursor - start };
  }
  return void 0;
}
var Parser = class {
  value;
  environment;
  cursor = 0;
  numbers = [];
  rawYear = -1;
  rawMonth = -1;
  dayOfWeek = -1;
  timeMark = -1;
  fraction = -1;
  year = -1;
  month = -1;
  day = -1;
  hour = 0;
  minute = 0;
  second = 0;
  haveDate = false;
  haveTime = false;
  suffixes = /* @__PURE__ */ new Set();
  zoneUsed = false;
  zoneOffset = 0n;
  constructor(value3, environment) {
    this.value = value3;
    this.environment = environment;
  }
  nowDate() {
    if (!this.environment.context)
      throw new ProtocolError("NativeDateContextRequired", "dateContext");
    return dateFromTicks(BigInt(this.environment.context.hostNowLocalTicks));
  }
  adjustYear(year) {
    if (year >= 100)
      return year;
    if (!this.environment.context)
      throw new ProtocolError("NativeDateContextRequired", "calendarTwoDigitYearMax");
    const maximum2 = this.environment.context.calendarTwoDigitYearMax;
    return (Math.floor(maximum2 / 100) - (year > maximum2 % 100 ? 1 : 0)) * 100 + year;
  }
  setDate(year, month, day) {
    if (!validDate(year, month, day))
      return false;
    this.year = year;
    this.month = month;
    this.day = day;
    return true;
  }
  token(mask) {
    const first2 = this.value[this.cursor];
    if (first2 === void 0)
      return void 0;
    let lower2 = first2;
    if (isLetter(first2)) {
      if (first2.charCodeAt(0) < 128)
        lower2 = first2.toLowerCase();
      else {
        if (!this.environment.lowerInvariantCharacter)
          throw new ProtocolError("DependencyIncomplete", "lowerInvariantCharacter");
        lower2 = this.environment.lowerInvariantCharacter({ value: first2 });
      }
    }
    const code = lower2.charCodeAt(0), probe = 1 + code % 197;
    let slot = code % 199;
    for (let i = 0; i < 199; i++, slot = (slot + probe) % 199) {
      const token2 = tokenTable[slot];
      if (!token2)
        break;
      if ((token2.type & mask) === 0)
        continue;
      const candidate2 = this.value.slice(this.cursor, this.cursor + token2.word.length);
      if (candidate2.length !== token2.word.length || isLetter(first2) && isLetter(this.value[this.cursor + token2.word.length]))
        continue;
      let matches7;
      if (/^[\x00-\x7f]*$/.test(candidate2))
        matches7 = candidate2.toLowerCase() === token2.word.toLowerCase();
      else if (candidate2 === token2.word)
        matches7 = true;
      else {
        if (!this.environment.compareInvariantWord)
          throw new ProtocolError("DependencyIncomplete", "compareInvariantWord");
        matches7 = this.environment.compareInvariantWord({ candidate: candidate2, token: token2.word });
      }
      if (matches7) {
        this.cursor += token2.word.length;
        return token2;
      }
    }
    return void 0;
  }
  skipWhite(rtl2 = false) {
    while (this.cursor < this.value.length && (isBuilderWhitespace(this.value[this.cursor]) || rtl2 && this.value[this.cursor] === "‏"))
      this.cursor++;
  }
  separator() {
    const original = this.cursor;
    this.skipWhite(true);
    if (this.cursor === this.value.length)
      return { kind: Sep.End, original };
    const token2 = isDigit(this.value[this.cursor]) ? void 0 : this.token(65280);
    return { kind: token2 ? token2.type >> 8 : Sep.Space, original };
  }
  readNumber() {
    const start = this.cursor;
    while (isDigit(this.value[this.cursor]))
      this.cursor++;
    const length2 = this.cursor - start;
    return { number: length2 > 8 ? -1 : Number(this.value.slice(start, this.cursor)), length: length2 };
  }
  readFraction() {
    this.cursor++;
    let decimalBase = 0.1, fraction = 0, count5 = 0;
    while (isDigit(this.value[this.cursor])) {
      fraction += Number(this.value[this.cursor]) * decimalBase;
      decimalBase *= 0.1;
      this.cursor++;
      count5++;
    }
    this.fraction = fraction;
    return count5 > 0;
  }
  readZone() {
    const sign = this.value[this.cursor++] === "-" ? -1 : 1, first2 = this.readNumber();
    let hour = 0, minute = 0;
    if (first2.length === 1 || first2.length === 2) {
      hour = first2.number;
      if (this.value[this.cursor] === ":") {
        this.cursor++;
        const next = this.readNumber();
        if (next.length < 1 || next.length > 2)
          return false;
        minute = next.number;
      }
    } else if (first2.length === 3 || first2.length === 4) {
      hour = Math.floor(first2.number / 100);
      minute = first2.number % 100;
    } else
      return false;
    if (minute >= 60)
      return false;
    this.zoneUsed = true;
    this.zoneOffset = BigInt(sign * (hour * 3600 + minute * 60)) * ticksPerSecond;
    return true;
  }
  handleZone() {
    let index3 = this.cursor;
    while (index3 < this.value.length - 1 && isBuilderWhitespace(this.value[index3]))
      index3++;
    if (index3 < this.value.length - 1 && (this.value[index3] === "+" || this.value[index3] === "-")) {
      if (this.zoneUsed)
        return false;
      this.cursor = index3;
      return this.readZone();
    }
    return true;
  }
  punctuation() {
    if (this.value[this.cursor] === "\0") {
      if (!/^\0*$/.test(this.value.slice(this.cursor)))
        return false;
      this.cursor = this.value.length;
      return true;
    }
    if (this.value[this.cursor] !== "#")
      return false;
    const first2 = this.value.indexOf("#"), last4 = this.value.lastIndexOf("#");
    if (first2 === last4 || this.value.indexOf("#", first2 + 1) !== last4)
      return false;
    for (const char of this.value.slice(0, first2) + this.value.slice(last4 + 1))
      if (!isBuilderWhitespace(char) && char !== "\0")
        return false;
    this.cursor++;
    return true;
  }
  suffix(kind3, num) {
    if (this.suffixes.has(kind3))
      return false;
    this.suffixes.add(kind3);
    switch (kind3) {
      case Sep.Year:
        this.rawYear = this.year = num;
        break;
      case Sep.Month:
        this.rawMonth = this.month = num;
        break;
      case Sep.Day:
        this.day = num;
        break;
      case Sep.Hour:
        this.hour = num;
        break;
      case Sep.Minute:
        this.minute = num;
        break;
      case Sep.Second:
        this.second = num;
        break;
    }
    return true;
  }
  lex(state2) {
    this.skipWhite();
    if (this.cursor >= this.value.length)
      return DTT.End;
    if (this.value.charCodeAt(this.cursor) >= 1424 && this.value.charCodeAt(this.cursor) <= 1535) {
      const numeral = readHebrew(this.value, this.cursor);
      if (numeral) {
        this.cursor += numeral.length;
        const sep = this.separator();
        if (numeral.number >= 100) {
          if (this.rawYear !== -1)
            return null;
          this.rawYear = numeral.number;
          if (sep.kind === Sep.End)
            return DTT.YearEnd;
          if (sep.kind === Sep.Space)
            return DTT.YearSpace;
          if (sep.kind === Sep.DateOrOffset && states[state2][DTT.YearSpace] > DS.ERROR) {
            this.cursor = sep.original;
            return DTT.YearSpace;
          }
          return null;
        }
        this.numbers.push(numeral.number);
        if (sep.kind === Sep.End)
          return DTT.NumEnd;
        if (sep.kind === Sep.Space || sep.kind === Sep.Date)
          return DTT.NumDatesep;
        if (sep.kind === Sep.DateOrOffset) {
          if (states[state2][DTT.NumDatesep] === DS.ERROR && states[state2][DTT.NumSpace] > DS.ERROR) {
            this.cursor = sep.original;
            return DTT.NumSpace;
          }
          return DTT.NumDatesep;
        }
        return null;
      }
    }
    if (isDigit(this.value[this.cursor])) {
      const value3 = this.readNumber(), year = value3.length >= 3;
      let number3 = value3.number;
      if (this.numbers.length === 3 || number3 === -1)
        return null;
      if (state2 === DS.T_NNt && this.cursor < this.value.length - 1 && (this.value[this.cursor] === "." || this.value[this.cursor] === ","))
        this.readFraction();
      if ((state2 === DS.T_Nt || state2 === DS.T_NNt) && !this.handleZone())
        return null;
      const sep = this.separator();
      if (year) {
        if (this.rawYear !== -1)
          return null;
        this.rawYear = number3;
      }
      if (sep.kind >= Sep.Year && sep.kind <= Sep.Second) {
        if (sep.kind === Sep.Year && !year)
          number3 = this.adjustYear(number3);
        if (!this.suffix(sep.kind, number3))
          return null;
        return sep.kind <= Sep.Day ? DTT.NumDatesuff : DTT.NumTimesuff;
      }
      let kind3;
      switch (sep.kind) {
        case Sep.End:
          kind3 = year ? DTT.YearEnd : DTT.NumEnd;
          break;
        case Sep.Am:
        case Sep.Pm:
          if (this.timeMark !== -1)
            return DTT.Unk;
          this.timeMark = sep.kind === Sep.Am ? 0 : 1;
          if (!year && state2 === DS.D_NN && !this.terminal(DS.DX_NN))
            return null;
          kind3 = year ? DTT.YearSpace : DTT.NumAmpm;
          if (!year && (state2 === DS.T_Nt || state2 === DS.T_NNt) && !this.handleZone())
            return null;
          break;
        case Sep.Space:
          kind3 = year ? DTT.YearSpace : DTT.NumSpace;
          break;
        case Sep.Date:
          kind3 = year ? DTT.YearDateSep : DTT.NumDatesep;
          break;
        case Sep.DateOrOffset: {
          const date3 = year ? DTT.YearDateSep : DTT.NumDatesep, space = year ? DTT.YearSpace : DTT.NumSpace;
          if (states[state2][date3] === DS.ERROR && states[state2][space] > DS.ERROR) {
            this.cursor = sep.original;
            kind3 = space;
          } else
            kind3 = date3;
          break;
        }
        case Sep.Time:
          if (year)
            return null;
          kind3 = DTT.NumTimesep;
          break;
        case Sep.Local:
          if (year)
            return null;
          kind3 = DTT.NumLocalTimeMark;
          break;
        default:
          return null;
      }
      if (!year)
        this.numbers.push(number3);
      return kind3;
    }
    const token2 = this.token(255);
    if (token2) {
      switch (token2.type & 255) {
        case 5: {
          if (this.rawMonth !== -1)
            return null;
          this.rawMonth = token2.value;
          const sep = this.separator();
          if (sep.kind === Sep.End)
            return DTT.MonthEnd;
          if (sep.kind === Sep.Space)
            return DTT.MonthSpace;
          if (sep.kind === Sep.Date)
            return DTT.MonthDatesep;
          if (sep.kind === Sep.DateOrOffset) {
            if (states[state2][DTT.MonthDatesep] === DS.ERROR && states[state2][DTT.MonthSpace] > DS.ERROR) {
              this.cursor = sep.original;
              return DTT.MonthSpace;
            }
            return DTT.MonthDatesep;
          }
          return null;
        }
        case 7:
          if (this.dayOfWeek !== -1)
            return null;
          this.dayOfWeek = token2.value;
          return DTT.DayOfWeek;
        case 8:
          if (this.zoneUsed)
            return null;
          this.zoneUsed = true;
          this.zoneOffset = 0n;
          return DTT.TimeZone;
        case 9:
          return DTT.Era;
        case 3:
        case 4:
          if (this.timeMark !== -1)
            return null;
          this.timeMark = token2.value;
          return DTT.Unk;
        case 15:
          return DTT.Unk;
      }
    }
    if (isLetter(this.value[this.cursor]))
      return null;
    if (!this.zoneUsed && (this.value[this.cursor] === "+" || this.value[this.cursor] === "-")) {
      const original = this.cursor;
      if (this.readZone())
        return DTT.Unk;
      this.cursor = original;
    }
    return this.punctuation() ? DTT.Unk : null;
  }
  terminal(state2) {
    const [n1 = -1, n22 = -1, n3 = -1] = this.numbers;
    let accepted;
    const set2 = (year, month, day, have = true) => {
      if (this.haveDate || !this.setDate(year, month, day))
        return false;
      if (have)
        this.haveDate = true;
      return true;
    };
    switch (state2) {
      case DS.DX_NN:
        accepted = set2(this.nowDate()[0], n1, n22);
        break;
      case DS.DX_NNN:
        accepted = set2(this.adjustYear(n3), n1, n22);
        break;
      case DS.DX_MN:
        accepted = set2(this.nowDate()[0], this.rawMonth, n1, false);
        break;
      case DS.DX_NM:
        accepted = set2(this.adjustYear(n1), this.rawMonth, 1, false);
        break;
      case DS.DX_MNN:
        accepted = set2(this.adjustYear(n22), this.rawMonth, n1) || set2(this.adjustYear(n1), this.rawMonth, n22);
        break;
      case DS.DX_YNN:
      case DS.DX_NNY:
        accepted = set2(this.rawYear, n1, n22);
        break;
      case DS.DX_YMN:
        accepted = set2(this.rawYear, this.rawMonth, n1);
        break;
      case DS.DX_YN:
        accepted = set2(this.rawYear, n1, 1);
        break;
      case DS.DX_YM:
        accepted = set2(this.rawYear, this.rawMonth, 1);
        break;
      case DS.TX_N:
      case DS.TX_NN:
      case DS.TX_NNN:
        accepted = !this.haveTime && (state2 !== DS.TX_N || this.timeMark !== -1);
        if (accepted) {
          this.hour = n1;
          if (state2 !== DS.TX_N)
            this.minute = n22;
          if (state2 === DS.TX_NNN)
            this.second = n3;
          this.haveTime = true;
        }
        break;
      case DS.DX_DS:
      case DS.TX_TS:
        accepted = true;
        break;
      case DS.DX_DSN:
        accepted = this.numbers.length === 1 && this.day === -1;
        if (accepted)
          this.day = n1;
        break;
      case DS.DX_NDS:
        accepted = this.month !== -1 && this.year === -1;
        if (accepted) {
          this.year = this.adjustYear(n1);
          this.day = 1;
        }
        break;
      case DS.DX_NNDS:
        accepted = false;
        if (this.suffixes.has(Sep.Year) && !this.suffixes.has(Sep.Month) && !this.suffixes.has(Sep.Day))
          accepted = this.setDate(this.adjustYear(this.rawYear), n1, n22);
        else if (this.suffixes.has(Sep.Month) && !this.suffixes.has(Sep.Year) && !this.suffixes.has(Sep.Day))
          accepted = this.setDate(this.adjustYear(n22), this.month, n1);
        break;
      default:
        return false;
    }
    if (accepted)
      this.numbers = [];
    return accepted;
  }
  finish(timeOnly = false, iso = false) {
    if (!iso) {
      if (this.timeMark === 0) {
        if (this.hour < 0 || this.hour > 12)
          return null;
        if (this.hour === 12)
          this.hour = 0;
      } else if (this.timeMark === 1) {
        if (this.hour < 0 || this.hour > 23)
          return null;
        if (this.hour < 12)
          this.hour += 12;
      }
      if (this.year === -1 || this.month === -1 || this.day === -1) {
        const now = this.nowDate();
        if (this.year === -1 && this.month === -1 && this.day === -1)
          [this.year, this.month, this.day] = now;
        else {
          if (this.year === -1)
            this.year = now[0];
          if (this.month === -1)
            this.month = 1;
          if (this.day === -1)
            this.day = 1;
        }
      }
    }
    let ticks = dateTicks(this.year, this.month, this.day, this.hour, this.minute, this.second, this.fraction > 0 ? roundEven(this.fraction * 1e7) : 0);
    if (ticks === null)
      return null;
    if (!iso && this.dayOfWeek !== -1 && Number((ticks / ticksPerDay + 1n) % 7n) !== this.dayOfWeek)
      return null;
    if (!this.zoneUsed)
      return { ticks: String(ticks), kind: "Unspecified" };
    if (this.zoneOffset < -504000000000n || this.zoneOffset > 504000000000n)
      return null;
    const resolver = this.environment.resolveOffset;
    if (!resolver)
      throw new ProtocolError("DependencyIncomplete", "resolveOffset");
    const wall = ticks;
    let ambiguousLocalDst = false;
    ticks -= this.zoneOffset;
    if (wall < ticksPerDay) {
      const context3 = this.environment.context;
      if (timeOnly && !context3)
        throw new ProtocolError("NativeDateContextRequired", "hostNowLocalTicks");
      ticks += BigInt(resolver({ kind: "local", ticks: timeOnly ? context3.hostNowLocalTicks : String(wall), source: timeOnly ? "hostNow" : "parsed" }).offsetTicks);
      if (ticks < 0n)
        ticks += ticksPerDay;
    } else if (ticks < 0n || ticks > maxTicks)
      ticks += BigInt(resolver({ kind: "local", ticks: String(wall), source: "parsed" }).offsetTicks);
    else {
      const offset = resolver({ kind: "utc", ticks: String(ticks), source: "parsed" });
      ticks += BigInt(offset.offsetTicks);
      ambiguousLocalDst = offset.ambiguousLocalDst ?? false;
    }
    return ticks < 0n || ticks > maxTicks ? null : { ticks: String(ticks), kind: "Local", ambiguousLocalDst };
  }
  iso() {
    const twoDigits = () => {
      this.skipWhite();
      if (!isDigit(this.value[this.cursor]) || !isDigit(this.value[this.cursor + 1]))
        return null;
      const number3 = Number(this.value.slice(this.cursor, this.cursor + 2));
      this.cursor += 2;
      return number3;
    };
    const hour = twoDigits();
    if (hour === null)
      return null;
    this.skipWhite();
    if (this.value[this.cursor++] !== ":")
      return null;
    const minute = twoDigits();
    if (minute === null)
      return null;
    this.skipWhite();
    let second = 0;
    if (this.value[this.cursor] === ":") {
      this.cursor++;
      const parsed = twoDigits();
      if (parsed === null)
        return null;
      second = parsed;
      if (this.value[this.cursor] === "." || this.value[this.cursor] === ",") {
        if (!this.readFraction())
          return null;
      }
      this.skipWhite();
    }
    if (this.value[this.cursor] === "+" || this.value[this.cursor] === "-") {
      if (!this.readZone())
        return null;
    } else if (this.value[this.cursor] === "Z" || this.value[this.cursor] === "z") {
      this.cursor++;
      this.zoneUsed = true;
      this.zoneOffset = 0n;
    }
    this.skipWhite();
    if (this.value[this.cursor] === "#") {
      if (!this.punctuation())
        return null;
      this.skipWhite();
    }
    if (this.value[this.cursor] === "\0" && !this.punctuation())
      return null;
    if (this.cursor < this.value.length)
      return null;
    [this.year, this.month, this.day] = [this.rawYear, this.numbers[0], this.numbers[1]];
    this.hour = hour;
    this.minute = minute;
    this.second = second;
    return this.finish(false, true);
  }
  parse() {
    let state2 = DS.BEGIN, reachedTerminal = false;
    while (true) {
      const token2 = this.lex(state2);
      if (token2 === null)
        return null;
      if (token2 === DTT.NumLocalTimeMark)
        return state2 === DS.D_YN || state2 === DS.D_YNd ? this.iso() : null;
      if (token2 !== DTT.Unk) {
        state2 = states[state2][token2];
        if (state2 === DS.ERROR || state2 === void 0)
          return null;
        if (state2 > DS.ERROR) {
          if (!this.terminal(state2))
            return null;
          state2 = DS.BEGIN;
          reachedTerminal = true;
        }
      }
      if (token2 === DTT.End || token2 === DTT.NumEnd || token2 === DTT.MonthEnd)
        break;
    }
    return reachedTerminal ? this.finish(this.year === -1 && this.month === -1 && this.day === -1) : null;
  }
};
function parseNativeInvariantDate(value3, environment = {}) {
  return value3.length === 0 ? null : new Parser(value3, environment).parse();
}
export { nativeDataFilterOperatorDefinitions, FilterSourceError, filterFieldOperatorCapabilities, parseNativeInvariantDate, nativeFilterFiniteNumber, nativeFilterBoolean, filterStaticValueCategory, filterDateTypes, nativeDataFilterRequiresRightOperand, filterScalarTextTypes, filterReferenceTypes, filterNumericTypes, controlTreeEntries, validateControlIds, compileViewFilterSchema, diffViewPaths, checkAppExecutionTarget, dashboardSaveContractHash, nativeJsonNodeDeepEquals, cloneNativeJsonNode, nativeNodeObject, writeNativeJsonNode, checkedAkAgentNativeSaveInput, checkedAkAgentExecutionInput, checkedAppExecutionInput, controlTreeNodes, NativeFilterNullReferenceError, AkAgentInitializationError, nativeJsonNodeToString, prepareCompleteNativeAkAgentComponentBase, applyCompleteNativeAkAgentComponentDefaults, finishCompleteNativeAkAgentComponentSettings, akAgentListFieldValueType, normalizeAkAgentValueType, applyNativeJsonNode, isAkAgentToolSubtype, isAkAgentComponentKind, validateCompleteAkAgentQueryItemsFilters, validateCompleteNativeAkAgentQueryItemsFilters, completeAkAgentDefaultInputs, compiledViewFilterValidation, isNativeDataFilterOperator, AkAgentDefinitionError, sameAkAgentValue, validateCompleteAkAgentModel, validateCompleteAkAgentDefinition, validateAkAgentComponentValues, initializeAkAgentAccessAppResources, akAgentAccessAppResourcesIssues, akAgentSettingsContractIssues, akAgentToolSettingsIssues, validateCompleteAkAgentArtifact, validateAkAgentTemperature, prepareCompleteAkAgentInitializationPatch, validateCompleteAkAgentCreationShape, applyCompleteAkAgentCreationEntry, validateCompleteAkAgentTemperatureApproval, completeAkAgentCreatedComponent, completeAkAgentDefaultOutputs, prepareCompleteAkAgentComponentBase, applyCompleteAkAgentComponentDefaults, finishCompleteAkAgentComponentSettings, validateHostModelOptions, AKAGENT_RESOURCE_REQUIREMENTS, AKAGENT_RESOURCE_PATHS, validateAkAgentResources, validateAkAgentReferences, validateAkAgentBaselineDefinition, validateAkAgentBaselineCarrierShape, validateAkAgentDefinition, prepareAkAgentCreate, prepareAkAgentUpdate, validateOfflineAkAgentCandidate, AgentFacade, CopilotFacade, submittedAppIds, checkAkAgentExecutionTarget, prepareAkAgentNativeDomain };
