import "./chunk-5XPLCNUS-part12.js";
import { NativeJsonElement, NativeJsonValueError, isBuilderWhitespace, serializeProviderJsonNode, nativeJsonRethrowableExceptionSource, validateNativeJsonText, NativeJsonParseError, parseNativeJson, scanNativeJsonValue, nativeJsonPosition, ordinalIgnoreCaseKey, materializeProviderJson, NativeJsonDocument, ProtocolError, trimBuilderWhitespace, requireFixedResource } from "./chunk-5XPLCNUS-part0.js";
import { prepareCompleteNativeAkAgentComponentBase, nativeNodeObject, writeNativeJsonNode, AkAgentInitializationError, cloneNativeJsonNode, applyCompleteNativeAkAgentComponentDefaults, finishCompleteNativeAkAgentComponentSettings, nativeJsonNodeDeepEquals, nativeJsonNodeToString, akAgentListFieldValueType, normalizeAkAgentValueType, applyNativeJsonNode, isAkAgentToolSubtype, isAkAgentComponentKind, validateCompleteAkAgentQueryItemsFilters, validateCompleteNativeAkAgentQueryItemsFilters, completeAkAgentDefaultInputs } from "./chunk-5XPLCNUS-part4.js";
import { resolveNativeJsonSerializerPolicy, NativeJsonSerializerError, deserializeNativeJson, serializeNativeJson } from "./chunk-5XPLCNUS-part6.js";
import { initializeCompleteNativeAkAgentRestOperations, initializeCompleteNativeAkAgentAccessAppResources, validateCompleteNativeAkAgentAccessAppResources } from "./chunk-5XPLCNUS-part12.js";
import { normalizeTypedWorkflowFormula } from "./chunk-5XPLCNUS-part9.js";
import { compileJsonSchema, compileNativeJsonSchema } from "./chunk-5XPLCNUS-part3.js";


// dist/core/domains/agent-copilot/native-component-settings.js
function prepareCompleteNativeAkAgentComponentSettings(component3) {
  const source3 = component3.Settings;
  if (component3.Type !== 2)
    return source3.valueKind === "Undefined" ? new NativeJsonElement("{}") : source3;
  const parsed = source3.valueKind === "Object" ? new NativeJsonElement(source3.getRawText()) : source3.valueKind === "String" ? new NativeJsonElement(source3.getString() ?? "{}") : null;
  return prepareCompleteNativeAkAgentComponentBase(parsed == null ? /* @__PURE__ */ new Map() : nativeNodeObject(parsed) ?? /* @__PURE__ */ new Map());
}
function serializeCompleteNativeAkAgentComponentSettings(settings3) {
  return serializeCompleteNativeAkAgentNodeValue(new Map(settings3));
}
function serializeCompleteNativeAkAgentNodeValue(node3, options = "context") {
  const { maxDepth: depth, encoder } = resolveNativeJsonSerializerPolicy(options);
  try {
    return new NativeJsonElement(writeNativeJsonNode(node3, encoder, depth), { maxDepth: depth });
  } catch (error2) {
    if (error2 instanceof NativeJsonValueError && error2.exceptionType === "InvalidOperationException")
      throw new NativeJsonSerializerError("JsonException", "The object or value could not be serialized. Path: $.", "$", null, null);
    throw error2;
  }
}

// dist/core/domains/agent-copilot/document-settings.js
function invalid5(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
var object19 = (value3) => value3 instanceof Map ? value3 : void 0;
var scalar2 = (value3) => typeof value3 === "string" ? value3 : typeof value3 === "boolean" ? String(value3) : value3 != null && !Array.isArray(value3) && !(value3 instanceof Map) ? value3.number : void 0;
function nativeLong(value3) {
  if (value3 == null || typeof value3 !== "object" || Array.isArray(value3) || value3 instanceof Map)
    return void 0;
  return readLong(value3.number);
}
function readLong(text58) {
  try {
    return deserializeNativeJson(text58, { kind: "int64" });
  } catch (error2) {
    if (error2 instanceof NativeJsonSerializerError)
      return void 0;
    throw error2;
  }
}
function isCompleteAkAgentDocumentNameValue(value3) {
  if (!(value3 instanceof Map))
    return false;
  const type3 = value3.get("type"), mode = type3 != null && typeof type3 === "object" && !Array.isArray(type3) && !(type3 instanceof Map) ? type3.number : void 0;
  const content = value3.get("value");
  return mode === "1" && content instanceof Map || mode === "2" && Array.isArray(content) && content.length > 0 && content.every((token2) => token2 instanceof Map);
}
function initializeCompleteAkAgentDocumentSettings(input2, nextTemplateId) {
  return initializeDocument(structuredClone(input2), nextTemplateId, providerNodes2);
}
var providerNodes2 = {
  object: object19,
  array: (value3) => Array.isArray(value3) ? value3 : void 0,
  fromObject: (value3) => value3,
  fromArray: (value3) => value3,
  string: (value3) => value3,
  number: (value3) => ({ number: value3 }),
  null: null,
  missing: (value3) => value3 == null,
  scalar: scalar2,
  nodeText: scalar2,
  long: nativeLong,
  clone: (value3) => structuredClone(value3),
  nameValue: isCompleteAkAgentDocumentNameValue
};
function initializeDocument(settings3, nextTemplateId, nodes2) {
  const required12 = (value3, name, location = name) => {
    const result3 = nodes2.scalar(value3?.get(name));
    if (result3 === void 0 || isBuilderWhitespace(result3))
      invalid5(`Missing '${location}' in tool source settings.`);
    return result3;
  };
  const readObject2 = (parent, key2) => {
    const value3 = nodes2.object(parent?.get(key2));
    if (value3)
      parent.set(key2, nodes2.fromObject(value3));
    return value3;
  };
  const readArray = (parent, key2) => {
    const value3 = nodes2.array(parent.get(key2));
    if (value3)
      parent.set(key2, nodes2.fromArray(value3));
    return value3;
  };
  const objectAt = (array19, index3) => {
    const value3 = nodes2.object(array19[index3]);
    if (value3)
      array19[index3] = nodes2.fromObject(value3);
    return value3;
  };
  settings3.set("Data", nodes2.null);
  if (nodes2.missing(settings3.get("generateMode")))
    settings3.set("generateMode", nodes2.string("generate"));
  if (nodes2.missing(settings3.get("generateType")))
    settings3.set("generateType", nodes2.string("word"));
  const fileName = nodes2.array(settings3.get("generateFileName"));
  if (fileName)
    settings3.set("generateFileName", nodes2.fromObject(/* @__PURE__ */ new Map([
      ["type", nodes2.number("2")],
      ["value", nodes2.fromArray(fileName.map((value3) => nodes2.clone(value3)))]
    ])));
  if (!nodes2.nameValue(settings3.get("generateFileName")))
    invalid5("Generate Document requires generateFileName as a variable binding (type 1) or formula Value (type 2 with non-empty token array).");
  const mode = required12(settings3, "generateMode");
  if (mode !== "generate" && mode !== "template")
    invalid5("Document generateMode must be generate or template.");
  if (!["word", "pdf"].includes(required12(settings3, "generateType")))
    invalid5("Document generateType must be word or pdf.");
  const outputs = readArray(settings3, "Outputs");
  let firstOutput;
  if (nodes2.nodeText(settings3.get("runType")) !== "2" && (!outputs || outputs.length !== 1 || !(firstOutput = objectAt(outputs, 0)) || required12(firstOutput, "Id") !== "FileObject" || required12(firstOutput, "Type") !== "file"))
    invalid5("Generate Document returns FileObject/file.");
  if (mode === "generate") {
    const inputs = readArray(settings3, "Inputs");
    let firstInput;
    if (!inputs || inputs.length !== 1 || !(firstInput = objectAt(inputs, 0)) || required12(firstInput, "Id") !== "Content" || required12(firstInput, "Type") !== "richtext")
      invalid5("Generate mode requires the Content/richtext input.");
    return settings3;
  }
  settings3.set("Inputs", nodes2.fromArray([]));
  const templates = readArray(settings3, "templateFiles");
  if (!templates || !templates.length)
    invalid5("Template mode requires selected templateFiles.");
  const ids = /* @__PURE__ */ new Set();
  for (let index3 = 0; index3 < templates.length; index3++) {
    const node3 = objectAt(templates, index3);
    if (!node3)
      invalid5("Template entries must be objects.");
    if (nodes2.missing(node3.get("id")))
      node3.set("id", nodes2.string(nextTemplateId()));
    const id11 = required12(node3, "id");
    if (ids.has(id11))
      invalid5("Template card IDs must be unique.");
    ids.add(id11);
    const list8 = readObject2(node3, "list");
    required12(list8, "ListID", "templateFiles[].list.ListID");
    required12(list8, "ListSetID", "templateFiles[].list.ListSetID");
    if (nodes2.missing(list8?.get("AppID")))
      invalid5("Template list requires AppID.");
    const path = readObject2(node3, "path");
    const selected = required12(path, "selected", "templateFiles[].path.selected (document item ListDataID)");
    required12(path, "currentParentID", "templateFiles[].path.currentParentID");
    const file2 = readObject2(node3, "fileInfo"), fileId = required12(file2, "id");
    if (selected === id11 || selected === fileId)
      invalid5("Template path.selected must be the document item's ListDataID, not the template card ID or file ID.");
    const pathFile = readObject2(path, "file");
    if (fileId !== required12(pathFile, "id") || required12(file2, "name") !== required12(pathFile, "name"))
      invalid5("Template fileInfo must match path.file.");
    const bytes = nodes2.long(file2?.get("fileSize"));
    if (bytes === void 0 || bytes < 0n || nodes2.long(pathFile?.get("fileSize")) !== bytes)
      invalid5("Template fileInfo must match path.file.");
    const fields2 = readArray(node3, "fields");
    if (!fields2)
      invalid5("Template fields must contain the selected Word controls.");
    const names3 = /* @__PURE__ */ new Set();
    for (let fieldIndex = 0; fieldIndex < fields2.length; fieldIndex++) {
      const field3 = objectAt(fields2, fieldIndex);
      if (!field3)
        invalid5("Template fields must be objects.");
      const name = required12(field3, "Id");
      if (names3.has(name) || required12(field3, "Name") !== name)
        invalid5("Template fields require unique matching Id and Name.");
      names3.add(name);
      if (["name", "type", "value"].some((key2) => field3.has(key2)))
        invalid5("Agent template mappings use Id/Name/Type/FillType/Value, not node mappings.");
      if (!["text", "richtext", "img", "boolean"].includes(required12(field3, "Type")))
        invalid5("Unsupported Word control mapping type.");
      if (nodes2.missing(field3.get("FillType")))
        field3.set("FillType", nodes2.string("1"));
      if (nodes2.missing(field3.get("SubFields")))
        field3.set("SubFields", nodes2.fromArray([]));
    }
  }
  return settings3;
}
function isCompleteNativeAkAgentDocumentNameValue(value3) {
  if (value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null")
    return false;
  const element18 = serializeCompleteNativeAkAgentNodeValue(value3, "default");
  if (element18.valueKind !== "Object")
    return false;
  const type3 = element18.tryGetProperty("type"), content = element18.tryGetProperty("value");
  if (type3?.valueKind !== "Number" || !content)
    return false;
  const mode = type3.getRawText();
  return mode === "1" && content.valueKind === "Object" || mode === "2" && content.valueKind === "Array" && content.getArrayLength() > 0 && [...content.enumerateArray()].every((token2) => token2.valueKind === "Object");
}
var nativeNodes2 = {
  object: (value3) => nativeNodeObject(value3 ?? null),
  array: (value3) => Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : void 0,
  fromObject: (value3) => value3,
  fromArray: (value3) => value3,
  string: (value3) => new NativeJsonElement(serializeProviderJsonNode(value3)),
  number: (value3) => new NativeJsonElement(value3),
  null: null,
  missing: (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null",
  scalar: (value3) => value3 instanceof NativeJsonElement ? value3.valueKind === "String" ? value3.getString() : ["Number", "True", "False"].includes(value3.valueKind) ? value3.getRawText() : void 0 : void 0,
  nodeText: (value3) => {
    if (value3 == null)
      return void 0;
    if (value3 instanceof NativeJsonElement && value3.valueKind === "String")
      return value3.getString();
    return writeNativeJsonNode(value3);
  },
  long: (value3) => value3 instanceof NativeJsonElement && value3.valueKind === "Number" ? readLong(value3.getRawText()) : void 0,
  clone: cloneNativeJsonNode,
  nameValue: isCompleteNativeAkAgentDocumentNameValue
};
function initializeCompleteNativeAkAgentDocumentSettings(input2, nextTemplateId) {
  return initializeDocument(new Map([...input2].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)])), nextTemplateId, nativeNodes2);
}

// dist/core/domains/agent-copilot/native-component-initialization.js
var object20 = (node3) => nativeNodeObject(node3 ?? null);
var clone = (settings3) => cloneNativeJsonNode(settings3);
var nil4 = (node3) => node3 == null || node3 instanceof NativeJsonElement && node3.valueKind === "Null";
var NativeAkAgentListComponentSettingsError = class extends AkAgentInitializationError {
  exceptionType = "ListComponentSettingsException";
  constructor(message2) {
    super("agent_component_source_binding_invalid", message2);
  }
};
function* initializeCompleteNativeAkAgentComponent(component3, agentType, nextTemplateId) {
  const prepared = prepareCompleteNativeAkAgentComponentSettings(component3);
  if (component3.Type !== 2)
    return prepared;
  let settings3 = object20(prepared);
  if (component3.SubType === 1)
    settings3 = yield { kind: "RunAgent", settings: settings3 };
  else if (component3.SubType === 2)
    settings3 = yield { kind: "Workflow", settings: settings3 };
  settings3 = applyCompleteNativeAkAgentComponentDefaults(settings3, component3.SubType);
  if ([3, 4, 5, 6].includes(component3.SubType)) {
    try {
      settings3 = yield { kind: "List", settings: settings3, subType: component3.SubType };
    } catch (error2) {
      if (error2 instanceof AkAgentInitializationError || error2 instanceof NativeJsonValueError && error2.exceptionType === "InvalidOperationException")
        throw new NativeAkAgentListComponentSettingsError(error2.message);
      throw error2;
    }
  }
  switch (component3.SubType) {
    case 7:
      settings3 = yield { kind: "CallApi", settings: settings3, baseline: null, refreshConnections: false };
      break;
    case 8:
      if (nil4(settings3.get("credentialstype")))
        settings3.set("credentialstype", new NativeJsonElement('"1"'));
      yield* initializeCompleteNativeAkAgentRestOperations(settings3);
      break;
    case 9:
      if (nil4(settings3.get("Connections")))
        settings3.set("Connections", []);
      settings3 = yield { kind: "Service", settings: settings3, baseline: null, refreshConnections: false };
      break;
    case 10:
      settings3 = initializeCompleteNativeAkAgentAccessAppResources(settings3);
      break;
    case 11:
      settings3 = initializeCompleteNativeAkAgentDocumentSettings(settings3, nextTemplateId);
      break;
  }
  return serializeCompleteNativeAkAgentComponentSettings(finishCompleteNativeAkAgentComponentSettings(settings3, agentType));
}
function* updateCompleteNativeAkAgentComponent(component3, previous, refreshConnections) {
  if (component3.Type !== 2 || component3.Settings.valueKind !== "Object")
    return component3.Settings;
  let settings3 = object20(new NativeJsonElement(component3.Settings.getRawText()));
  const original = previous.Settings.valueKind === "Object" ? object20(new NativeJsonElement(previous.Settings.getRawText())) : /* @__PURE__ */ new Map();
  const changed3 = (...keys) => keys.some((key2) => !nativeJsonNodeDeepEquals(original.get(key2) ?? null, settings3.get(key2) ?? null));
  if (component3.SubType >= 1 && component3.SubType <= 6 && changed3("Inputs", "Outputs")) {
    let bindings = clone(settings3);
    if (!changed3("Inputs"))
      bindings.delete("Inputs");
    if (!changed3("Outputs"))
      bindings.delete("Outputs");
    if (component3.SubType === 1)
      bindings = yield { kind: "RunAgent", settings: bindings };
    else if (component3.SubType === 2)
      bindings = yield { kind: "Workflow", settings: bindings };
    else if (changed3("Inputs")) {
      try {
        bindings = yield { kind: "List", settings: bindings, subType: component3.SubType };
      } catch (error2) {
        if (error2 instanceof AkAgentInitializationError)
          throw new NativeJsonValueError("InvalidOperationException", error2.message);
        throw error2;
      }
    }
    for (const key2 of ["Inputs", "Outputs"])
      if (changed3(key2) && bindings.has(key2))
        settings3.set(key2, cloneNativeJsonNode(bindings.get(key2)));
  }
  if (component3.SubType === 7 && (refreshConnections || changed3("method", "address", "Inputs", "credentialstype", "contentType", "body")))
    settings3 = yield { kind: "CallApi", settings: settings3, baseline: original, refreshConnections };
  if (component3.SubType === 9 && (refreshConnections || changed3("Inputs", "Outputs", "Connections")))
    settings3 = yield { kind: "Service", settings: settings3, baseline: original, refreshConnections };
  if (component3.SubType === 8 && changed3("schema"))
    yield* initializeCompleteNativeAkAgentRestOperations(settings3);
  if (component3.SubType === 10 && changed3("resources")) {
    const normalized = initializeCompleteNativeAkAgentAccessAppResources(clone(settings3)), resources3 = object20(settings3.get("resources"));
    if (resources3) {
      const oldResources = object20(original.get("resources")), normalizedResources = object20(normalized.get("resources"));
      for (const [key2, value3] of resources3)
        if (!nativeJsonNodeDeepEquals(oldResources?.get(key2) ?? null, value3))
          resources3.set(key2, cloneNativeJsonNode(normalizedResources?.get(key2) ?? null));
      settings3.set("resources", resources3);
    }
  }
  if (changed3("runType") && nativeJsonNodeToString(settings3.get("runType")) === "2")
    settings3.delete("Outputs");
  if (changed3("resType", "messageToDisplay") && ["1", "2"].includes(nativeJsonNodeToString(settings3.get("resType")) ?? ""))
    settings3.delete("messageToDisplay");
  return serializeCompleteNativeAkAgentComponentSettings(settings3);
}

// dist/core/domains/agent-copilot/native-validation-json.js
var NativeAkAgentValidationValueError = class extends Error {
  exceptionType;
  constructor(exceptionType, message2) {
    super(message2);
    this.exceptionType = exceptionType;
  }
};
function nativeAkAgentElementText(value3) {
  if (value3 === void 0 || ["Null", "Undefined"].includes(value3.valueKind))
    return "";
  if (value3.valueKind === "String")
    return value3.getString();
  if (value3.valueKind === "True")
    return "True";
  if (value3.valueKind === "False")
    return "False";
  return value3.getRawText();
}
function sameCompleteNativeAkAgentElements(before, after) {
  if (before instanceof NativeJsonElement && after instanceof NativeJsonElement && (before.valueKind === "Undefined" || after.valueKind === "Undefined"))
    return before.valueKind === after.valueKind;
  const node3 = (value3) => new NativeJsonElement(serializeNativeJson(value3, { kind: "json-element", nullable: true }, "context"), { maxDepth: resolveNativeJsonSerializerPolicy("context").maxDepth });
  return nativeJsonNodeDeepEquals(node3(before), node3(after));
}
function sameCompleteNativeAkAgentProperty(before, after, key2) {
  const a = before.valueKind === "Object" ? before.tryGetProperty(key2) : void 0;
  const b = after.valueKind === "Object" ? after.tryGetProperty(key2) : void 0;
  return a !== void 0 === (b !== void 0) && (a === void 0 || sameCompleteNativeAkAgentElements(a, b));
}
function nativeAkAgentElementInt32(value3) {
  if (value3.valueKind === "Undefined")
    value3.getRawText();
  if (value3.valueKind !== "Number")
    throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'Number', but the target element has type '${value3.valueKind}'.`, nativeJsonRethrowableExceptionSource);
  try {
    return deserializeNativeJson(value3.getRawText(), { kind: "int32" });
  } catch (error2) {
    if (error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException")
      throw new NativeAkAgentValidationValueError("FormatException", "One of the identified items was in an invalid format.");
    throw error2;
  }
}
function nativeAkAgentNullReference() {
  throw new NativeAkAgentValidationValueError("NullReferenceException", "Object reference not set to an instance of an object.");
}
function isCompleteNativeAkAgentDocumentNameElement(value3) {
  if (value3.valueKind !== "Object")
    return false;
  const type3 = value3.tryGetProperty("type");
  if (type3?.valueKind !== "Number")
    return false;
  let mode;
  try {
    mode = nativeAkAgentElementInt32(type3);
  } catch (error2) {
    if (error2 instanceof NativeAkAgentValidationValueError && error2.exceptionType === "FormatException")
      return false;
    throw error2;
  }
  const content = value3.tryGetProperty("value");
  if (!content)
    return false;
  return mode === 1 && content.valueKind === "Object" || mode === 2 && content.valueKind === "Array" && content.getArrayLength() > 0 && [...content.enumerateArray()].every((token2) => token2.valueKind === "Object");
}

// dist/core/domains/agent-copilot/native-settings-contract.js
var nil5 = (node3) => node3 == null || node3 instanceof NativeJsonElement && node3.valueKind === "Null";
var isObject7 = (node3) => node3 instanceof Map || node3 instanceof NativeJsonElement && node3.valueKind === "Object";
var object21 = (node3) => nativeNodeObject(node3 ?? null);
var array7 = (node3) => Array.isArray(node3) ? node3 : node3 instanceof NativeJsonElement && node3.valueKind === "Array" ? [...node3.enumerateArray()] : void 0;
function strictString(node3) {
  if (nil5(node3))
    return null;
  if (node3 instanceof NativeJsonElement && node3.valueKind === "String")
    return node3.getString();
  throw new NativeJsonValueError("InvalidOperationException", node3 instanceof NativeJsonElement && !["Object", "Array"].includes(node3.valueKind) ? `An element of type '${node3.valueKind}' cannot be converted to a 'System.String'.` : "The node must be of type 'JsonValue'.");
}
function matches4(node3, type3) {
  if (type3 === "any")
    return true;
  if (type3 === "object")
    return node3 instanceof Map || node3 instanceof NativeJsonElement && node3.valueKind === "Object";
  if (type3 === "array")
    return Array.isArray(node3) || node3 instanceof NativeJsonElement && node3.valueKind === "Array";
  if (!(node3 instanceof NativeJsonElement) || !["String", "Number", "True", "False"].includes(node3.valueKind))
    return false;
  if (type3 === "enum")
    return true;
  if (type3 === "string") {
    if (node3.valueKind !== "String")
      return false;
    node3.getString();
    return true;
  }
  if (type3 === "boolean")
    return ["True", "False"].includes(node3.valueKind);
  if (type3 === "number" && node3.valueKind === "Number") {
    try {
      deserializeNativeJson(node3.getRawText(), { kind: "double" });
      return true;
    } catch (error2) {
      if (error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException")
        return false;
      throw error2;
    }
  }
  return false;
}
function validateCompleteNativeAkAgentSettingsContract(value3, definition2, path, original = null, updating = false) {
  if (updating && nativeJsonNodeDeepEquals(value3, original))
    return [];
  const contract3 = object21(definition2);
  if (nil5(value3))
    return updating && !nil5(contract3.get("enum")) ? [`${path} must not be null.`] : [];
  const type3 = strictString(contract3.get("valueType"));
  if (type3 !== null && !matches4(value3, type3))
    return [`${path} must be ${type3}.`];
  const issues = [], allowedNode = contract3.get("enum");
  if (isObject7(allowedNode)) {
    let actual = writeNativeJsonNode(value3), start = 0, end = actual.length;
    while (actual[start] === '"')
      start++;
    while (end > start && actual[end - 1] === '"')
      end--;
    actual = actual.slice(start, end);
    const allowed2 = object21(allowedNode);
    if (!allowed2.has(actual))
      issues.push(`${path} must be one of: ${[...allowed2.keys()].join(", ")}.`);
  }
  const propertiesNode = isObject7(value3) ? contract3.get("properties") : void 0;
  if (isObject7(value3) && isObject7(propertiesNode))
    for (const [name, raw3] of object21(propertiesNode)) {
      if (isObject7(raw3)) {
        const fields2 = object21(value3);
        if (fields2.has(name))
          issues.push(...validateCompleteNativeAkAgentSettingsContract(fields2.get(name), raw3, `${path}.${name}`, object21(original)?.get(name) ?? null, updating));
      }
    }
  const values3 = array7(value3), items = values3 ? contract3.get("items") : void 0;
  if (values3 && isObject7(items)) {
    for (let index3 = 0; index3 < values3.length; index3++)
      if (!nil5(values3[index3]))
        issues.push(...validateCompleteNativeAkAgentSettingsContract(values3[index3], items, `${path}[${index3}]`));
  }
  return issues;
}
function nonempty9(value3, key2) {
  if (value3.valueKind !== "Object")
    return false;
  const property7 = value3.tryGetProperty(key2);
  return property7?.valueKind === "String" && !isBuilderWhitespace(property7.getString());
}
function shape(variables6, direction, issues) {
  let index3 = 0;
  for (const variable5 of variables6.enumerateArray()) {
    if (variable5.valueKind !== "Object" || !nonempty9(variable5, "Id") || !nonempty9(variable5, "Name") || !nonempty9(variable5, "Type") || variable5.tryGetProperty("FillType") === void 0 || !["1", "2"].includes(nativeAkAgentElementText(variable5.getProperty("FillType"))))
      issues.push(`Settings.${direction}[${index3}] must include Id, Name, Type, and FillType ('1' or '2').`);
    index3++;
  }
}
function fixed(variables6, ids, direction, issues) {
  if (variables6?.valueKind !== "Array" || variables6.getArrayLength() !== ids.length) {
    issues.push(`Settings.${direction} must contain exactly these fixed IDs: ${ids.join(", ")}.`);
    return;
  }
  const actual = [...variables6.enumerateArray()].map((item3) => item3.valueKind === "Object" ? item3.tryGetProperty("Id")?.getString() ?? "" : "");
  if (actual.some((id11, index3) => id11 !== ids[index3]))
    issues.push(`Settings.${direction} IDs and order must be: ${ids.join(", ")}.`);
}
function editInputs(variables6, issues) {
  if (variables6?.valueKind !== "Array" || !variables6.getArrayLength()) {
    issues.push("Edit Item Inputs must include the fixed ListDataID input.");
    return;
  }
  const entries2 = [...variables6.enumerateArray()], id11 = entries2[0].tryGetProperty("Id");
  if (id11 === void 0 || id11.getString() !== "ListDataID")
    issues.push("Edit Item Inputs must start with the fixed ListDataID input.");
  if (entries2.slice(1).some((input2) => input2.tryGetProperty("Id")?.getString() === "ListDataID"))
    issues.push("Edit Item may contain the fixed ListDataID input only once.");
}
function validateCompleteNativeAkAgentToolSettings(subType, settings3, baseline = null) {
  if (settings3.valueKind !== "Object")
    return ["Settings must be an object."];
  if (subType < 1 || subType > 11)
    return [`Unsupported Tool SubType ${subType}.`];
  const issues = [], changed3 = (...keys) => baseline === null || keys.some((key2) => !sameCompleteNativeAkAgentProperty(baseline, settings3, key2));
  const run = settings3.tryGetProperty("runType"), user = settings3.tryGetProperty("userType"), runType = nativeAkAgentElementText(run), userType = nativeAkAgentElementText(user);
  if (baseline !== null && changed3("runType") && (run?.valueKind !== "String" || !["1", "2"].includes(runType)))
    issues.push("Settings.runType must be '1' or '2'.");
  if (baseline !== null && changed3("userType") && (user?.valueKind !== "String" || !["1", "2"].includes(userType)))
    issues.push("Settings.userType must be '1' or '2'.");
  const data2 = settings3.tryGetProperty("Data"), selected = data2?.valueKind === "Object" ? data2.tryGetProperty("Value") : void 0;
  const hasData = selected !== void 0 && !["Null", "Undefined"].includes(selected.valueKind) && !isBuilderWhitespace(nativeAkAgentElementText(selected));
  if (subType !== 11 && changed3("Data") && !hasData)
    issues.push("Settings.Data.Value must identify the selected source for this Tool.");
  if (subType >= 1 && subType <= 6 && changed3("userType", "runAsUserID") && userType === "2" && isBuilderWhitespace(nativeAkAgentElementText(settings3.tryGetProperty("runAsUserID"))))
    issues.push("Settings.runAsUserID is required when userType is '2'.");
  if ([3, 4, 5, 6].includes(subType) && changed3("Data") && (data2?.valueKind !== "Object" || data2.tryGetProperty("AppID") === void 0 || data2.tryGetProperty("ListSetID") === void 0))
    issues.push("Data list Tools require Settings.Data.AppID and Settings.Data.ListSetID from the selected list.");
  if (subType === 4 && changed3("Inputs")) {
    const addInputs = settings3.tryGetProperty("Inputs");
    if (addInputs?.valueKind === "Array" && addInputs.getArrayLength() === 0)
      issues.push("Add Item requires at least one input mapped to a field in the selected data list.");
  }
  if (subType === 7) {
    if (changed3("method") && !nonempty9(settings3, "method"))
      issues.push("Call API requires Settings.method.");
    if (changed3("address") && !nonempty9(settings3, "address"))
      issues.push("Call API requires Settings.address.");
  }
  if (subType === 8 && changed3("baseurl", "schema") && !nonempty9(settings3, "baseurl"))
    issues.push("Call REST API requires Settings.baseurl; ask the customer to supply it when absent from schema.");
  if (subType === 10 && changed3("Data", "resources") && (data2?.valueKind !== "Object" || data2.tryGetProperty("WorkspaceID") === void 0 || data2.tryGetProperty("AppID") === void 0 || data2.tryGetProperty("ListSetID") === void 0 || settings3.tryGetProperty("resources")?.valueKind !== "Object"))
    issues.push("Access App Resources requires Data.WorkspaceID, Data.AppID, Data.ListSetID, and a resources object.");
  if (subType === 10 && changed3("Data", "resources"))
    issues.push(...validateCompleteNativeAkAgentAccessAppResources(settings3));
  if (subType === 11 && changed3("generateFileName") && (settings3.tryGetProperty("generateFileName") === void 0 || !isCompleteNativeAkAgentDocumentNameElement(settings3.getProperty("generateFileName"))))
    issues.push("Generate Document requires generateFileName as a variable binding or formula Value wrapper.");
  if (subType === 11 && changed3("generateMode", "templateFiles")) {
    const generateMode = settings3.tryGetProperty("generateMode");
    if (generateMode?.valueKind === "String" && generateMode.getString() === "template" && (settings3.tryGetProperty("templateFiles")?.valueKind !== "Array" || !settings3.getProperty("templateFiles").getArrayLength()))
      issues.push("Generate Document template mode requires at least one templateFiles entry with source field bindings.");
  }
  const inputs = settings3.tryGetProperty("Inputs");
  if (changed3("Inputs")) {
    if (inputs?.valueKind !== "Array")
      issues.push("Settings.Inputs must be an array.");
    else
      shape(inputs, "Inputs", issues);
  }
  if (subType === 7 && changed3("Inputs") && inputs?.valueKind === "Array")
    for (const input2 of inputs.enumerateArray()) {
      const type3 = input2.tryGetProperty("Type"), supported = ["text", "number", "boolean", "date", "img", "file", "richtext"];
      if (type3 !== void 0 && !supported.includes(nativeAkAgentElementText(type3)))
        issues.push(`Call API input Type '${nativeAkAgentElementText(type3)}' is unsupported. Use one of: ${supported.join(", ")}.`);
    }
  const outputs = settings3.tryGetProperty("Outputs");
  if (changed3("runType", "Outputs") && runType === "1") {
    if (outputs?.valueKind !== "Array")
      issues.push("Settings.Outputs must be an array when runType is '1'.");
    else
      shape(outputs, "Outputs", issues);
  } else if (changed3("runType", "Outputs") && runType === "2" && outputs !== void 0)
    issues.push("Settings.Outputs must be omitted when runType is '2'.");
  else if (changed3("Outputs") && outputs !== void 0) {
    if (outputs.valueKind !== "Array")
      issues.push("Settings.Outputs must be an array.");
    else
      shape(outputs, "Outputs", issues);
  }
  const inputIds2 = subType === 3 ? ["Filters", "Fields", "Sorts", "PageNumber", "PageSize"] : [5, 6].includes(subType) ? ["ListDataID"] : subType === 11 && (settings3.tryGetProperty("generateMode") === void 0 || settings3.getProperty("generateMode").getString() !== "template") ? ["Content"] : [];
  if (inputIds2.length && changed3("Inputs", "generateMode")) {
    if (subType === 5)
      editInputs(inputs, issues);
    else
      fixed(inputs, inputIds2, "Inputs", issues);
  }
  const outputIds2 = subType === 3 ? ["Data", "Message", "Status", "TotalCount"] : [4, 5, 6].includes(subType) ? ["Data", "Message", "Status"] : [7, 8, 10].includes(subType) ? ["Data", "Status"] : subType === 11 ? ["FileObject"] : [];
  if (runType === "1" && outputIds2.length && changed3("runType", "Outputs"))
    fixed(outputs, outputIds2, "Outputs", issues);
  return issues;
}

// dist/core/domains/agent-copilot/native-component-values.js
function* validateCompleteNativeAkAgentComponentValues(settings3, inputVariables, outputVariables, isEditorValue, useListFieldTypes = false) {
  const issues = [];
  function formula(value3, path) {
    if (value3.valueKind === "Array")
      for (const item3 of value3.enumerateArray())
        formula(item3, path);
    else if (value3.valueKind === "Object") {
      const type3 = value3.tryGetProperty("type");
      let expressionType;
      if (type3?.valueKind === "String" && type3.getString() === "expr" && (expressionType = value3.tryGetProperty("exprType"))?.valueKind === "String" && expressionType.getString() === "agent_ctx") {
        const id11 = value3.tryGetProperty("id");
        let valueType2, context3;
        const valid = id11?.valueKind === "String" && (valueType2 = value3.tryGetProperty("valueType"))?.valueKind === "String" && (context3 = value3.tryGetProperty("ctx"))?.valueKind === "String" && context3.getString() === "agent_input" && inputVariables.some((variable5) => {
          if (variable5 === null)
            nativeAkAgentNullReference();
          return variable5.Id === id11.getString() && variable5.Type === valueType2.getString();
        });
        if (!valid)
          issues.push(`${path} formula must reference an existing current Agent input variable with matching valueType.`);
        return;
      }
      for (const property7 of value3.enumerateObject())
        formula(property7.value, path);
    }
  }
  for (const [direction, agentVariables] of [["Inputs", inputVariables], ["Outputs", outputVariables]]) {
    const variables6 = settings3.tryGetProperty(direction);
    if (variables6?.valueKind !== "Array")
      continue;
    const byId = /* @__PURE__ */ new Map(), ids = /* @__PURE__ */ new Set();
    for (const variable5 of agentVariables) {
      if (variable5 === null)
        nativeAkAgentNullReference();
      if (variable5.Id === null)
        throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
      if (byId.has(variable5.Id))
        throw new NativeJsonValueError("ArgumentException", `An item with the same key has already been added. Key: ${variable5.Id}`);
      byId.set(variable5.Id, variable5);
    }
    for (const variable5 of variables6.enumerateArray()) {
      if (variable5.valueKind !== "Object")
        continue;
      const id11 = nativeAkAgentElementText(variable5.tryGetProperty("Id")), path = `Settings.${direction}.${id11}.Value`;
      if (ids.has(id11))
        issues.push(`Settings.${direction} contains duplicate variable ID '${id11}'.`);
      ids.add(id11);
      const fillType = variable5.tryGetProperty("FillType");
      if (fillType === void 0 || nativeAkAgentElementText(fillType) !== "2")
        continue;
      const value3 = variable5.tryGetProperty("Value");
      if (value3 === void 0) {
        issues.push(`${path} is required when FillType is '2'.`);
        continue;
      }
      if (isEditorValue(direction, id11)) {
        formula(value3, path);
        continue;
      }
      if (!(yield { kind: "EvaluateVariableValue", value: value3 })) {
        issues.push(`${path} must be a variable binding (numeric type 1) or non-empty WorkflowFormulaAgent token array (numeric type 2).`);
        continue;
      }
      if (nativeAkAgentElementInt32(value3.getProperty("type")) === 2) {
        formula(value3.getProperty("value"), path);
        continue;
      }
      const binding3 = value3.getProperty("value"), targetId7 = binding3.getProperty("id").getString();
      let sourceType = variable5.tryGetProperty("Type")?.getString() ?? null;
      sourceType = useListFieldTypes && direction === "Inputs" ? akAgentListFieldValueType(sourceType) : normalizeAkAgentValueType(sourceType);
      if (targetId7 === null)
        throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
      const target6 = byId.get(targetId7);
      if (!target6 || binding3.getProperty("valueType").getString() !== target6.Type || sourceType !== target6.Type)
        issues.push(`${path} must reference an existing current Agent ${direction} variable with matching Type and valueType.`);
    }
  }
  return issues;
}

// dist/core/agent-json.js
var sourceNamespace = "Akmii.AIBuilder.Engine.Context.";
var string10 = { kind: "string" };
var int323 = { kind: "int32" };
var boolean2 = { kind: "boolean" };
var element3 = { kind: "json-element" };
var nullableElement2 = { kind: "json-element", nullable: true };
var member3 = (name, type3, jsonName = name, extra = {}) => ({ name, type: type3, jsonName, ...extra });
var object22 = (name, members2) => ({ kind: "object", name: sourceNamespace + name, members: members2, extensionData: "AdditionalProperties" });
var array8 = (element18) => ({ kind: "array", element: element18 });
var icon = object22("AkAgentIconDefinition", [member3("Icon", string10, "i"), member3("Background", string10, "b"), member3("Color", string10, "c")]);
var model2 = object22("AkAgentModelDefinition", [member3("Id", string10, "Id", { defaultValue: "default" }), member3("Type", string10, "Type", { defaultValue: "" }), member3("ConnectionId", string10, "ConnectionId", { defaultValue: "" }), member3("Reasoning", string10, "Reasoning", { ignore: "null" }), member3("Temperature", { kind: "double", nullable: true }, "Temperature", { ignore: "null" })]);
var variable3 = object22("AkAgentDraftVariable", [member3("Id", string10, "id"), member3("Type", string10, "type"), member3("Description", string10, "description")]);
var draft = object22("AkAgentDraftDefinition", [
  member3("Prompt", string10, "Prompt", { ignore: "never" }),
  member3("Instructions", string10, "Instructions", { ignore: "null" }),
  member3("Suggestions", array8(string10), "Suggestions", { ignore: "null" }),
  member3("InputVariables", array8(variable3), "InputVariables", { defaultValue: [] }),
  member3("OutputVariables", array8(variable3), "OutputVariables", { defaultValue: [] }),
  member3("EnableWebSearch", boolean2),
  member3("Model", model2, "Model", { defaultValue: { AdditionalProperties: null, Id: "default", Type: "", ConnectionId: "", Reasoning: "medium", Temperature: null } }),
  member3("Skills", array8(string10), "Skills", { defaultValue: [] })
]);
var component = object22("AkAgentComponentDefinition", [
  member3("ID", { kind: "int64", longString: true }),
  member3("Type", int323),
  member3("SubType", int323),
  member3("NameDescType", int323),
  member3("Published", boolean2),
  member3("IconUrl", element3, "IconUrl", { ignore: "default" }),
  member3("Name", string10),
  member3("Description", string10),
  member3("Status", int323),
  member3("Settings", element3, "Settings", { ignore: "default" }),
  member3("Source", string10, "Source", { ignore: "null" }),
  member3("Attr", nullableElement2, "Attr", { ignore: "null" })
]);
var nativeAgentJsonTypes = { AkAgentIconDefinition: icon, AkAgentModelDefinition: model2, AkAgentDraftVariable: variable3, AkAgentDraftDefinition: draft, AkAgentComponentDefinition: component };
var nativeAgentDefinitionFields = object22("AkAgentDefinition", [
  member3("ID", { kind: "int64", longString: true }),
  member3("AppId", { kind: "int32", nullable: true }, "AppID", { ignore: "null" }),
  member3("ListSetId", string10, "ListSetID", { ignore: "null" }),
  member3("Name", string10),
  member3("Description", string10),
  member3("Type", int323),
  member3("IconUrl", icon, "IconUrl", { defaultValue: { AdditionalProperties: null, Icon: "fa-regular fa-vacuum-robot", Background: "#666666", Color: "#ffffff" } }),
  member3("Settings", element3, "Settings", { defaultValue: new NativeJsonElement("{}") }),
  member3("Draft", draft),
  member3("Attr", nullableElement2, "Attr", { ignore: "null" }),
  member3("Status", int323, "Status", { defaultValue: 1 }),
  member3("IsPublished", boolean2),
  member3("Components", array8(component), "Components", { defaultValue: [] })
]);
var originalDefinitions = /* @__PURE__ */ new WeakMap();
function values(definition2, options) {
  const policy = resolveNativeJsonSerializerPolicy(options);
  const result3 = /* @__PURE__ */ new Map();
  const record51 = definition2;
  for (const field3 of nativeAgentDefinitionFields.members) {
    const item3 = record51[field3.name];
    const ignore = field3.ignore ?? policy.defaultIgnoreCondition;
    if (item3 === null && ["null", "default", "when-writing-null", "when-writing-default"].includes(ignore))
      continue;
    const text58 = field3.name === "ID" ? serializeProviderJsonNode(String(definition2.ID)) : serializeNativeJson(item3, field3.type, options);
    result3.set(field3.jsonName, new NativeJsonElement(text58, { maxDepth: policy.maxDepth }));
  }
  for (const [name, item3] of definition2.AdditionalProperties ?? [])
    if (!result3.has(name))
      result3.set(name, new NativeJsonElement(item3.getRawText()));
  return result3;
}
function readNativeAkAgentDefinition(text58, options = "context") {
  validateNativeJsonText(text58);
  let raw3, start = 0, end = 0;
  const policy = resolveNativeJsonSerializerPolicy(options), maxDepth = policy.maxDepth;
  function parseError(error2) {
    if (error2 instanceof NativeJsonParseError)
      throw new NativeJsonSerializerError("JsonException", error2.message.replace(" LineNumber:", " Path: $ | LineNumber:"), "$", error2.lineNumber, error2.bytePositionInLine);
    throw error2;
  }
  function checkTrailing() {
    try {
      parseNativeJson(text58, { maxDepth });
    } catch (error2) {
      parseError(error2);
    }
  }
  try {
    scanNativeJsonValue(text58, (token2) => {
      if (token2.depth !== 0)
        return;
      if (token2.type === "StartObject" || token2.type === "StartArray")
        start = token2.start;
      else {
        end = token2.end;
        if (token2.type !== "EndObject" && token2.type !== "EndArray")
          start = token2.start;
      }
    }, { maxDepth });
    raw3 = new NativeJsonElement(text58.slice(start, end), { maxDepth });
  } catch (error2) {
    parseError(error2);
  }
  if (raw3.valueKind === "Null") {
    checkTrailing();
    return null;
  }
  const position = nativeJsonPosition(text58, end);
  if (raw3.valueKind !== "Object")
    throw new NativeJsonSerializerError("JsonException", "AgentInfo must be an object.", "$", position.lineNumber, position.bytePositionInLine);
  try {
    const object35 = nativeNodeObject(raw3);
    const definition2 = deserializeNativeJson("{}", nativeAgentDefinitionFields, options);
    const extra = /* @__PURE__ */ new Map();
    const normalize6 = (name) => policy.propertyNameCaseInsensitive ? ordinalIgnoreCaseKey(name) : name;
    for (const [name, node3] of object35) {
      const normalized = normalize6(name), field3 = nativeAgentDefinitionFields.members.find((field4) => normalize6(field4.jsonName) === normalized);
      if (!field3) {
        const encoded = serializeNativeJson(node3, { kind: "json-element" });
        extra.set(name, new NativeJsonElement(encoded));
      } else {
        const encoded = writeNativeJsonNode(node3, field3.name === "ID" ? "basic-latin" : policy.encoder, field3.name === "ID" ? 1e3 : maxDepth);
        definition2[field3.name] = deserializeNativeJson(encoded, field3.type, field3.name === "ID" ? "default" : options);
      }
    }
    definition2.AdditionalProperties = extra.size ? extra : null;
    originalDefinitions.set(definition2, { raw: raw3, values: values(definition2, "context") });
    checkTrailing();
    return definition2;
  } catch (error2) {
    if (error2 instanceof NativeJsonValueError && error2.exceptionType === "InvalidOperationException" && error2.source === nativeJsonRethrowableExceptionSource)
      throw new NativeJsonSerializerError("JsonException", `The JSON value could not be converted to Akmii.AIBuilder.Engine.Context.AkAgentDefinition. Path: $ | LineNumber: ${position.lineNumber} | BytePositionInLine: ${position.bytePositionInLine}.`, "$", position.lineNumber, position.bytePositionInLine);
    throw error2;
  }
}
function withNativeAkAgentDefinition(definition2, changes, options = {}) {
  const updated = { ...definition2, ...changes }, original = originalDefinitions.get(definition2);
  if (original && !options.clearOriginal)
    originalDefinitions.set(updated, original);
  return updated;
}
function writeNativeAkAgentDefinition(definition2, options = "context") {
  const policy = resolveNativeJsonSerializerPolicy(options);
  if (definition2 === null)
    return "null";
  try {
    const original = originalDefinitions.get(definition2), current = values(definition2, original ? "context" : options);
    const result3 = original ? applyNativeJsonNode(original.raw, original.values, current) : current;
    return writeNativeJsonNode(result3, policy.encoder, policy.maxDepth);
  } catch (error2) {
    if (error2 instanceof NativeJsonParseError)
      throw new NativeJsonSerializerError("JsonReaderException", error2.message, "$", error2.lineNumber, error2.bytePositionInLine);
    if (error2 instanceof NativeJsonValueError && error2.exceptionType === "InvalidOperationException" && error2.source === nativeJsonRethrowableExceptionSource)
      throw new NativeJsonSerializerError("JsonException", "The object or value could not be serialized. Path: $.", "$", null, null);
    throw error2;
  }
}
function agentDtoType(type3) {
  return type3 === "AkAgentDefinition" ? nativeAgentDefinitionFields : nativeAgentJsonTypes[type3];
}
function deserializeNativeAgentJson(text58, type3, options = "context") {
  return type3 === "AkAgentDefinition" ? readNativeAkAgentDefinition(text58, options) : deserializeNativeJson(text58, agentDtoType(type3), options);
}
function serializeNativeAgentJson(value3, type3, options = "context") {
  return type3 === "AkAgentDefinition" ? writeNativeAkAgentDefinition(value3, options) : serializeNativeJson(value3, agentDtoType(type3), options);
}

// dist/core/domains/agent-copilot/native-definition-validation.js
var NativeAkAgentDefinitionError = class extends Error {
  path;
  detail;
  exceptionType = "InvalidDataException";
  constructor(path, detail) {
    super(`${path}: ${detail}`);
    this.path = path;
    this.detail = detail;
  }
};
function requireValue2(valid, path, message2) {
  if (!valid)
    throw new NativeAkAgentDefinitionError(path, message2);
}
var nonempty10 = (value3) => value3 !== null && !isBuilderWhitespace(value3);
var variableTypes = ["text", "number", "boolean", "date", "img", "file", "richtext"];
var textType = { kind: "string" };
var intType = { kind: "int32" };
var strings3 = { kind: "array", element: textType };
var variablesType = { kind: "array", element: nativeAgentJsonTypes.AkAgentDraftVariable };
function sameCompleteNativeAkAgentTypedValue(before, after, type3) {
  const node3 = (value3) => new NativeJsonElement(serializeNativeJson(value3, type3, "context"), { maxDepth: resolveNativeJsonSerializerPolicy("context").maxDepth });
  return nativeJsonNodeDeepEquals(node3(before), node3(after));
}
var changed2 = (before, after, type3) => !sameCompleteNativeAkAgentTypedValue(before, after, type3);
var textChanged = (before, after) => changed2(before, after, textType);
var elementsChanged = (before, after) => !sameCompleteNativeAkAgentElements(before, after);
var attributes3 = (attr, path) => requireValue2(attr === null || attr.valueKind === "Object", path, "must be an object when supplied.");
function variables5(values3, path) {
  requireValue2(values3 !== null, path, "must be an array.");
  const ids = /* @__PURE__ */ new Set();
  for (const value3 of values3) {
    requireValue2(value3 !== null, path, "must contain variable objects.");
    requireValue2(nonempty10(value3.Id) && !ids.has(value3.Id), path + "/id", "must be non-empty and unique.");
    ids.add(value3.Id);
    requireValue2(variableTypes.includes(value3.Type), path + "/type", "is unsupported.");
    requireValue2(value3.Description !== null, path + "/description", "must be a string.");
  }
}
function variableUpdates(baseline, values3, path) {
  requireValue2(values3 !== null, path, "must be an array.");
  for (const value3 of values3) {
    requireValue2(value3 !== null, path, "must contain variable objects.");
    const original = baseline?.find((item3) => item3 !== null && item3.Id === value3.Id);
    requireValue2(values3.filter((item3) => (item3?.Id ?? null) === value3.Id).length <= Math.max(1, baseline?.filter((item3) => (item3?.Id ?? null) === value3.Id).length ?? 0), path + "/id", "must not introduce duplicate identities.");
    if (!original) {
      variables5([value3], path);
      continue;
    }
    if (textChanged(original.Type, value3.Type))
      requireValue2(variableTypes.includes(value3.Type), path + "/type", "is unsupported.");
    if (textChanged(original.Description, value3.Description))
      requireValue2(value3.Description !== null, path + "/description", "must be a string.");
  }
}
function skills2(draft2, copilot) {
  requireValue2(draft2.Skills !== null && draft2.Skills.every((skill) => skill === "image" || copilot && skill === "canvas") && new Set(draft2.Skills).size === draft2.Skills.length, "/Draft/Skills", "must contain unique supported skills.");
}
function validateCompleteNativeAkAgentModel(model5) {
  requireValue2(model5 !== null, "/Draft/Model", "is required.");
  requireValue2(nonempty10(model5.Id) && model5.Type !== null && model5.ConnectionId !== null, "/Draft/Model", "must contain string settings.");
  if (model5.Type === "connection") {
    requireValue2(nonempty10(model5.ConnectionId), "/Draft/Model/ConnectionId", "is required for a connection model.");
    requireValue2(model5.Reasoning === null, "/Draft/Model/Reasoning", "must be omitted for a connection model.");
  } else {
    requireValue2(model5.ConnectionId === "", "/Draft/Model/ConnectionId", "must be empty for a platform or default model.");
    requireValue2(model5.Type !== "" || model5.Id === "default", "/Draft/Model/Id", "must be default when Type is empty.");
  }
}
function validateCompleteNativeAkAgentDefinition(value3, copilot, baseline = null) {
  if (value3 === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'value')");
  if (baseline !== null) {
    validateUpdate2(value3, baseline, copilot);
    return;
  }
  requireValue2(value3.ID > 0n, "/ID", "must be positive.");
  requireValue2(nonempty10(value3.Name), "/Name", "is required.");
  requireValue2(value3.Description !== null, "/Description", "must be a string.");
  requireValue2([0, 1].includes(value3.Type) && (!copilot || value3.Type === 1), "/Type", "does not match the Agent/Copilot entry.");
  requireValue2([0, 1].includes(value3.Status), "/Status", "must be 0 or 1.");
  requireValue2(value3.Settings.valueKind === "Object", "/Settings", "must be an object.");
  attributes3(value3.Attr, "/Attr");
  requireValue2(value3.IconUrl !== null, "/IconUrl", "is required.");
  requireValue2(nonempty10(value3.IconUrl.Icon) && value3.IconUrl.Background !== null && value3.IconUrl.Color !== null, "/IconUrl", "must include i, b and c strings.");
  requireValue2(value3.Draft !== null, "/Draft", "is required.");
  const draft2 = value3.Draft;
  variables5(draft2.InputVariables, "/Draft/InputVariables");
  variables5(draft2.OutputVariables, "/Draft/OutputVariables");
  if (copilot) {
    requireValue2(nonempty10(draft2.Instructions), "/Draft/Instructions", "is required.");
    requireValue2(draft2.Prompt === null && draft2.InputVariables.length === 0 && draft2.OutputVariables.length === 0, "/Draft", "Copilot requires a null Prompt and empty InputVariables/OutputVariables.");
    requireValue2(draft2.Suggestions !== null && draft2.Suggestions.every((item3) => item3 !== null), "/Draft/Suggestions", "must be an array of strings.");
  } else
    requireValue2(nonempty10(draft2.Prompt), "/Draft/Prompt", "is required.");
  validateCompleteNativeAkAgentModel(draft2.Model);
  skills2(draft2, copilot);
  requireValue2(value3.Components !== null, "/Components", "must be an array.");
  const ids = /* @__PURE__ */ new Set(), sources2 = /* @__PURE__ */ new Set();
  for (const component3 of value3.Components) {
    requireValue2(component3 !== null, "/Components", "must contain component objects.");
    requireValue2(component3.ID > 0n && !ids.has(component3.ID), "/Components/ID", "must be positive and unique.");
    ids.add(component3.ID);
    requireValue2([1, 2].includes(component3.Type), "/Components/Type", "must be 1 or 2.");
    requireValue2([1, 2].includes(component3.NameDescType), "/Components/NameDescType", "must be 1 or 2.");
    if (component3.Type === 1) {
      requireValue2(component3.SubType === 0, "/Components/SubType", "Knowledge requires SubType 0.");
      requireValue2(component3.Source !== null, "/Components/Source", "Knowledge requires a source string.");
      requireValue2(!sources2.has(component3.Source), "/Components/Source", "Knowledge sources must be unique.");
      sources2.add(component3.Source);
    } else {
      requireValue2(isAkAgentToolSubtype(component3.SubType), "/Components/SubType", "Tool requires SubType 1 through 11.");
      requireValue2(component3.NameDescType === 1, "/Components/NameDescType", "Tool requires NameDescType 1.");
    }
    requireValue2(nonempty10(component3.Name) && component3.Description !== null, "/Components/Name", "must include Name and Description strings.");
    requireValue2([0, 1].includes(component3.Status), "/Components/Status", "must be 0 or 1.");
    attributes3(component3.Attr, "/Components/Attr");
    requireValue2(component3.Settings.valueKind === "Object", "/Components/Settings", "must be an object.");
  }
}
function validateUpdate2(value3, baseline, copilot) {
  requireValue2(value3.ID > 0n && value3.ID === baseline.ID && value3.Type === baseline.Type && value3.IsPublished === baseline.IsPublished && (!copilot || value3.Type === 1), "/ID", "preserve the existing identity, type and publication state.");
  if (textChanged(baseline.Name, value3.Name))
    requireValue2(nonempty10(value3.Name), "/Name", "must be non-empty.");
  if (textChanged(baseline.Description, value3.Description))
    requireValue2(value3.Description !== null, "/Description", "must be a string.");
  if (changed2(baseline.Status, value3.Status, intType))
    requireValue2([0, 1].includes(value3.Status), "/Status", "must be 0 or 1.");
  if (elementsChanged(baseline.Settings, value3.Settings))
    requireValue2(value3.Settings.valueKind === "Object", "/Settings", "must be an object.");
  if (elementsChanged(baseline.Attr, value3.Attr))
    attributes3(value3.Attr, "/Attr");
  if (changed2(baseline.IconUrl, value3.IconUrl, nativeAgentJsonTypes.AkAgentIconDefinition)) {
    requireValue2(value3.IconUrl !== null, "/IconUrl", "must be an object.");
    if (textChanged(baseline.IconUrl?.Icon ?? null, value3.IconUrl.Icon))
      requireValue2(nonempty10(value3.IconUrl.Icon), "/IconUrl/i", "must be non-empty.");
    if (textChanged(baseline.IconUrl?.Background ?? null, value3.IconUrl.Background))
      requireValue2(value3.IconUrl.Background !== null, "/IconUrl/b", "must be a string.");
    if (textChanged(baseline.IconUrl?.Color ?? null, value3.IconUrl.Color))
      requireValue2(value3.IconUrl.Color !== null, "/IconUrl/c", "must be a string.");
  }
  if (changed2(baseline.Draft, value3.Draft, nativeAgentJsonTypes.AkAgentDraftDefinition)) {
    requireValue2(value3.Draft !== null, "/Draft", "must be an object.");
    const draft2 = value3.Draft, old = baseline.Draft;
    if (textChanged(old?.Prompt ?? null, draft2.Prompt))
      requireValue2(copilot ? draft2.Prompt === null : nonempty10(draft2.Prompt), "/Draft/Prompt", "does not match the Agent kind.");
    if (copilot && textChanged(old?.Instructions ?? null, draft2.Instructions))
      requireValue2(nonempty10(draft2.Instructions), "/Draft/Instructions", "must be non-empty.");
    if (changed2(old?.Suggestions ?? null, draft2.Suggestions, strings3))
      requireValue2(draft2.Suggestions !== null && draft2.Suggestions.every((item3) => item3 !== null), "/Draft/Suggestions", "must be an array of strings.");
    for (const direction of ["InputVariables", "OutputVariables"])
      if (changed2(old?.[direction] ?? null, draft2[direction], variablesType)) {
        variableUpdates(old?.[direction] ?? null, draft2[direction], "/Draft/" + direction);
        requireValue2(!copilot || draft2[direction].length === 0, "/Draft/" + direction, "Copilot has no variables.");
      }
    if (changed2(old?.Model ?? null, draft2.Model, nativeAgentJsonTypes.AkAgentModelDefinition)) {
      requireValue2(draft2.Model !== null, "/Draft/Model", "must be an object.");
      const original = old?.Model;
      if (!original || textChanged(original.Id, draft2.Model.Id) || textChanged(original.Type, draft2.Model.Type) || textChanged(original.ConnectionId, draft2.Model.ConnectionId))
        validateCompleteNativeAkAgentModel(draft2.Model);
      if (draft2.Model.Temperature !== null && changed2(original?.Temperature ?? null, draft2.Model.Temperature, { kind: "double", nullable: true }))
        requireValue2(Number.isFinite(draft2.Model.Temperature) && draft2.Model.Temperature >= 0 && draft2.Model.Temperature <= 2, "/Draft/Model/Temperature", "must be between 0 and 2.");
    }
    if (changed2(old?.Skills ?? null, draft2.Skills, strings3))
      skills2(draft2, copilot);
  }
  if (value3.Components === null) {
    requireValue2(baseline.Components === null, "/Components", "must be an array when changed.");
    return;
  }
  const ids = /* @__PURE__ */ new Set();
  for (const component3 of value3.Components) {
    requireValue2(component3 !== null && component3.ID > 0n && !ids.has(component3.ID), "/Components/ID", "must be positive and unique.");
    ids.add(component3.ID);
    const original = baseline.Components?.find((item3) => {
      if (item3 === null)
        nativeAkAgentNullReference();
      return item3.ID === component3.ID;
    });
    if (!original) {
      requireValue2(isAkAgentComponentKind(component3.Type, component3.SubType), "/Components/Type", "invalid component kind.");
      requireValue2([1, 2].includes(component3.NameDescType) && (component3.Type !== 2 || component3.NameDescType === 1), "/Components/NameDescType", "invalid component naming mode.");
    } else
      requireValue2(component3.Type === original.Type && component3.SubType === original.SubType && component3.Source === original.Source && component3.Published === original.Published, "/Components/ID", "preserve the existing component identity and publication state.");
    if (original && changed2(original.NameDescType, component3.NameDescType, intType))
      requireValue2([1, 2].includes(component3.NameDescType) && (component3.Type !== 2 || component3.NameDescType === 1), "/Components/NameDescType", "invalid component naming mode.");
    if (!original || textChanged(original.Name, component3.Name))
      requireValue2(nonempty10(component3.Name), "/Components/Name", "must be non-empty.");
    if (!original || textChanged(original.Description, component3.Description))
      requireValue2(component3.Description !== null, "/Components/Description", "must be a string.");
    if (!original || changed2(original.Status, component3.Status, intType))
      requireValue2([0, 1].includes(component3.Status), "/Components/Status", "must be 0 or 1.");
    if (!original || elementsChanged(original.Settings, component3.Settings))
      requireValue2(component3.Settings.valueKind === "Object", "/Components/Settings", "must be an object.");
    if (!original || elementsChanged(original.Attr, component3.Attr))
      attributes3(component3.Attr, "/Components/Attr");
    if (component3.Type === 1 && !original)
      requireValue2(nonempty10(component3.Source) && value3.Components.filter((item3) => {
        if (item3 === null)
          nativeAkAgentNullReference();
        return item3.Type === 1 && item3.Source === component3.Source;
      }).length === 1, "/Components/Source", "Knowledge requires a unique source.");
  }
}

// dist/core/domains/agent-copilot/native-artifact-validation.js
var NativeAkAgentArtifactSchemaError = class extends Error {
  exceptionType = "InvalidDataException";
};
function changedVariables2(before, after) {
  const changed3 = /* @__PURE__ */ new Set();
  for (const direction of ["InputVariables", "OutputVariables"]) {
    const collect2 = (draft2) => {
      const types3 = /* @__PURE__ */ new Map();
      for (const variable5 of draft2?.[direction] ?? [])
        if (variable5 !== null && variable5.Id !== null && variable5.Id !== "")
          types3.set(variable5.Id, variable5.Type);
      return types3;
    };
    const a = collect2(before), b = collect2(after);
    for (const id11 of /* @__PURE__ */ new Set([...a.keys(), ...b.keys()]))
      if (a.has(id11) !== b.has(id11) || a.get(id11) !== b.get(id11))
        changed3.add(id11);
  }
  return changed3;
}
function referencesChanged(value3, changed3) {
  if (value3.valueKind === "Array")
    return [...value3.enumerateArray()].some((item3) => referencesChanged(item3, changed3));
  if (value3.valueKind !== "Object")
    return false;
  const id11 = value3.tryGetProperty("id");
  return id11?.valueKind === "String" && changed3.has(id11.getString()) || [...value3.enumerateObject()].some((property7) => referencesChanged(property7.value, changed3));
}
function bindingSettings2(settings3, inputs, outputs, changed3) {
  const selected = /* @__PURE__ */ new Map();
  for (const key2 of ["Inputs", "Outputs"]) {
    const value3 = settings3.tryGetProperty(key2);
    if (!value3)
      continue;
    if (key2 === "Inputs" ? inputs : outputs)
      selected.set(key2, new NativeJsonElement(value3.getRawText()));
    else if (value3.valueKind === "Array" && changed3.size > 0)
      selected.set(key2, new NativeJsonElement(serializeNativeJson([...value3.enumerateArray()].filter((item3) => referencesChanged(item3, changed3)), { kind: "array", element: { kind: "json-element" } }, "default")));
  }
  return serializeCompleteNativeAkAgentNodeValue(selected, "default");
}
function* values2(...args) {
  const iterator = validateCompleteNativeAkAgentComponentValues(...args);
  let step = iterator.next();
  while (!step.done) {
    let valid;
    try {
      valid = yield step.value;
    } catch (error2) {
      step = iterator.throw(error2);
      continue;
    }
    step = iterator.next(valid);
  }
  return step.value;
}
var nonempty11 = (value3, key2) => {
  const item3 = value3.tryGetProperty(key2);
  return item3?.valueKind === "String" && !isBuilderWhitespace(item3.getString());
};
var objectRequired = () => {
  throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
};
function* validateCompleteNativeAkAgentArtifact(value3, copilot, baseline = null) {
  yield { kind: "CheckCancellation" };
  validateCompleteNativeAkAgentDefinition(value3, copilot, baseline);
  const changed3 = changedVariables2(baseline?.Draft ?? null, value3.Draft), variablesChanged = baseline !== null && changed3.size > 0;
  let compiled = false;
  for (const component3 of value3.Components ?? []) {
    if (component3 === null)
      nativeAkAgentNullReference();
    if (component3.Type !== 2)
      continue;
    const original = baseline?.Components?.find((item3) => {
      if (item3 === null)
        nativeAkAgentNullReference();
      return item3.ID === component3.ID;
    });
    const settingsChanged = !original || !sameCompleteNativeAkAgentElements(original.Settings, component3.Settings);
    if (!settingsChanged && !variablesChanged || component3.Settings.valueKind !== "Object")
      continue;
    const propertyChanged = (...keys) => !original || keys.some((key2) => !sameCompleteNativeAkAgentProperty(original.Settings, component3.Settings, key2));
    const reject9 = (message2, issues) => ({ code: "agent_component_settings_invalid", message: message2, componentId: String(component3.ID), ...issues ? { issues } : {} });
    if (copilot && propertyChanged("resType", "messageToDisplay")) {
      const response2 = component3.Settings.tryGetProperty("resType");
      if (propertyChanged("resType") && (!response2 || response2.valueKind !== "String" || !["1", "2", "3"].includes(response2.getString())) || response2?.valueKind === "String" && response2.getString() === "3" && !nonempty11(component3.Settings, "messageToDisplay"))
        return reject9("Copilot Tool responses require resType 1, 2 or 3; mode 3 requires messageToDisplay.");
    }
    const document = yield { kind: "ReadSchema", relativePath: `schemas/akagent/components/subtype-${component3.SubType}.schema.json` };
    if (document === null)
      return { code: "agent_component_schema_unavailable", message: `Settings schema for Tool SubType ${component3.SubType} is unavailable.`, subType: component3.SubType };
    if (!compiled) {
      const valueDocument = yield { kind: "ReadSchema", relativePath: "schemas/akagent/components/variable-value.schema.json" };
      if (valueDocument === null)
        return { code: "agent_component_schema_unavailable", message: "The shared Tool input/output Value schema is unavailable." };
      yield { kind: "CompileVariableValueSchema", document: valueDocument };
      compiled = true;
    }
    const inputs = value3.Draft?.InputVariables ?? [], outputs = value3.Draft?.OutputVariables ?? [];
    const bindingIssues = yield* values2(bindingSettings2(component3.Settings, propertyChanged("Inputs"), propertyChanged("Outputs"), changed3), inputs, outputs, (direction, id11) => component3.SubType === 3 && direction === "Inputs" && ["Filters", "Fields", "Sorts"].includes(id11), [4, 5].includes(component3.SubType));
    const name = component3.SubType === 11 ? component3.Settings.tryGetProperty("generateFileName") : void 0;
    if (name && (propertyChanged("generateFileName") || variablesChanged && referencesChanged(name, changed3))) {
      const variable5 = /* @__PURE__ */ new Map([["Id", new NativeJsonElement('"generateFileName"')], ["Type", new NativeJsonElement('"text"')], ["FillType", new NativeJsonElement('"2"')], ["Value", name]]);
      bindingIssues.push(...yield* values2(serializeCompleteNativeAkAgentNodeValue(/* @__PURE__ */ new Map([["Inputs", [variable5]]]), "default"), inputs, outputs, () => false));
    }
    const templates = component3.SubType === 11 ? component3.Settings.tryGetProperty("templateFiles") : void 0;
    if (templates && (propertyChanged("templateFiles") || variablesChanged && referencesChanged(templates, changed3)) && templates.valueKind === "Array") {
      for (const template of templates.enumerateArray()) {
        const fields2 = template.tryGetProperty("fields");
        if (fields2)
          bindingIssues.push(...yield* values2(bindingSettings2(serializeCompleteNativeAkAgentNodeValue(/* @__PURE__ */ new Map([["Inputs", fields2]]), "default"), propertyChanged("templateFiles"), false, changed3), inputs, outputs, () => false));
      }
    }
    if (bindingIssues.length > 0)
      return reject9(bindingIssues[0], bindingIssues);
    const schema4 = new NativeJsonElement(document.content);
    if (schema4.valueKind === "Null")
      throw new NativeAkAgentArtifactSchemaError(`Component schema '${document.relativePath}' must be a JSON object.`);
    if (schema4.valueKind !== "Object")
      objectRequired();
    const configurations = nativeNodeObject(schema4).get("configurations");
    if (configurations === void 0 || configurations === null || configurations instanceof NativeJsonElement && configurations.valueKind === "Null")
      throw new NativeAkAgentArtifactSchemaError(`Component schema '${document.relativePath}' must define configurations.`);
    if (!(configurations instanceof Map) && !(configurations instanceof NativeJsonElement && configurations.valueKind === "Object"))
      objectRequired();
    const settingsNode = new NativeJsonElement(serializeNativeJson(component3.Settings, { kind: "json-element" }, "context"));
    const contract3 = /* @__PURE__ */ new Map([["valueType", new NativeJsonElement('"object"')], ["properties", cloneNativeJsonNode(configurations)]]);
    const previous = original ? new NativeJsonElement(original.Settings.getRawText()) : null;
    const schemaIssues = validateCompleteNativeAkAgentSettingsContract(settingsNode, contract3, "Settings", previous, original !== void 0);
    if (schemaIssues.length > 0)
      return reject9(`Tool component SubType ${component3.SubType} settings do not match its subtype schema.`, schemaIssues);
    const componentIssues = validateCompleteNativeAkAgentToolSettings(component3.SubType, component3.Settings, original?.Settings ?? null);
    if (componentIssues.length > 0)
      return reject9(`Tool component SubType ${component3.SubType} settings do not match its subtype contract.`, componentIssues);
  }
  return null;
}

// dist/core/domains/agent-copilot/component-sources.js
var nativeObject2 = (value3) => value3 != null && typeof value3 === "object" && !Array.isArray(value3) && "properties" in value3;
var nonempty12 = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3);
function invalid6(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
var decoded = (value3) => materializeProviderJson(value3);
function firstOrdinal(value3, name) {
  if (!nativeObject2(value3))
    return void 0;
  const target6 = ordinalIgnoreCaseKey(name);
  for (const [key2, item3] of value3.properties)
    if (ordinalIgnoreCaseKey(decoded(key2)) === target6)
      return item3;
  return void 0;
}
function lastExact(value3, name) {
  for (let index3 = value3.properties.length - 1; index3 >= 0; index3--)
    if (value3.properties[index3][0] === name)
      return value3.properties[index3][1];
  return void 0;
}
function agentVariableRows(settings3, draft2, property7, reader) {
  let variables6 = reader.first(settings3, property7);
  if (variables6 === void 0) {
    variables6 = reader.first(draft2(), property7);
    if (variables6 === void 0)
      invalid6(`Selected Agent Draft.${property7} must be an array.`);
  }
  const entries2 = reader.array(variables6);
  if (!entries2)
    invalid6(`Selected Agent Settings.${property7} must be an array.`);
  return entries2.map((variable5, index3) => {
    const failure = `Selected Agent Settings.${property7}[${index3}] must include non-empty string id and type values.`;
    if (!reader.isObject(variable5))
      invalid6(failure);
    const id11 = reader.string(reader.first(variable5, "id"));
    if (!nonempty12(id11))
      invalid6(failure);
    const type3 = reader.string(reader.first(variable5, "type"));
    if (!nonempty12(type3))
      invalid6(failure);
    return { id: id11, type: type3, description: reader.string(reader.first(variable5, "description")) };
  });
}
var legacyReader = {
  isObject: nativeObject2,
  array: (value3) => Array.isArray(value3) ? value3 : void 0,
  first: firstOrdinal,
  string: (value3) => typeof value3 === "string" ? decoded(value3) : null,
  last(value3, name) {
    if (!nativeObject2(value3)) {
      const kind3 = value3 === null ? "Null" : Array.isArray(value3) ? "Array" : typeof value3 === "string" ? "String" : typeof value3 === "boolean" ? value3 ? "True" : "False" : "Number";
      throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'Object', but the target element has type '${kind3}'.`);
    }
    return lastExact(value3, name);
  }
};
var elementReader = {
  isObject: (value3) => value3.valueKind === "Object",
  array: (value3) => value3.valueKind === "Array" ? [...value3.enumerateArray()] : void 0,
  first(value3, name) {
    if (value3.valueKind !== "Object")
      return void 0;
    const target6 = ordinalIgnoreCaseKey(name);
    for (const property7 of value3.enumerateObject())
      if (ordinalIgnoreCaseKey(property7.name) === target6)
        return property7.value;
    return void 0;
  },
  last: (value3, name) => value3.tryGetProperty(name),
  string: (value3) => value3?.valueKind === "String" ? value3.getString() : null
};
function readCompleteSelectedAkAgentVariables(source3, property7) {
  let settings3 = source3.Settings;
  if (typeof settings3 === "string") {
    try {
      settings3 = parseNativeJson(decoded(settings3));
    } catch (error2) {
      if (error2 instanceof NativeJsonParseError)
        invalid6("Selected Agent Settings contains invalid JSON.");
      throw error2;
    }
  } else if (!nativeObject2(settings3))
    invalid6("Selected Agent Settings must be a JSON object or a JSON-encoded object string.");
  return agentVariableRows(settings3, () => source3.Draft, property7, legacyReader);
}
function readCompleteNativeSelectedAkAgentVariables(source3, property7) {
  let document;
  try {
    let settings3 = source3.Settings;
    if (settings3.valueKind === "String") {
      document = new NativeJsonDocument(settings3.getString() ?? "{}");
      settings3 = document.rootElement;
    } else if (settings3.valueKind !== "Object")
      invalid6("Selected Agent Settings must be a JSON object or a JSON-encoded object string.");
    return agentVariableRows(settings3, () => new NativeJsonElement(serializeNativeAgentJson(source3.Draft, "AkAgentDraftDefinition", "default")), property7, elementReader);
  } catch (error2) {
    if (error2 instanceof NativeJsonParseError || error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException")
      invalid6("Selected Agent Settings contains invalid JSON.");
    throw error2;
  } finally {
    document?.dispose();
  }
}
function readCompleteWorkflowBasicVariables(value3) {
  return workflowVariableRows(value3, legacyReader);
}
function readCompleteNativeWorkflowBasicVariables(value3) {
  return workflowVariableRows(value3, elementReader);
}
function workflowVariableRows(value3, reader) {
  let basic = value3;
  if (reader.isObject(basic)) {
    const nested2 = reader.last(basic, "basic");
    if (nested2 !== void 0)
      basic = nested2;
  }
  if (reader.isObject(basic)) {
    const nested2 = reader.last(basic, "Basic");
    if (nested2 !== void 0)
      basic = nested2;
  }
  const entries2 = reader.array(basic);
  if (!entries2)
    invalid6("Selected Workflow metadata does not contain a Basic variables array.");
  const ids = /* @__PURE__ */ new Set();
  const string47 = (variable5, ...names3) => {
    for (const name of names3) {
      const item3 = reader.string(reader.last(variable5, name));
      if (item3 !== null)
        return item3;
    }
    return null;
  };
  return entries2.map((variable5) => {
    const id11 = string47(variable5, "id", "Id");
    if (id11 == null)
      invalid6("A Workflow Basic variable is missing its id.");
    const type3 = string47(variable5, "type", "Type");
    if (type3 == null)
      invalid6(`Workflow Basic variable '${id11}' is missing its type.`);
    if (ids.has(id11))
      invalid6(`Workflow Basic variable ID '${id11}' is duplicated.`);
    ids.add(id11);
    return { id: id11, type: type3, description: string47(variable5, "description", "Description") ?? string47(variable5, "name", "Name") };
  });
}
var providerBindings = {
  object: (value3) => value3 instanceof Map ? value3 : void 0,
  nil: (value3) => value3 == null,
  string: (value3) => typeof value3 === "string" ? value3 : null,
  text: (value3) => serializeProviderJsonNode(value3).replace(/^"+|"+$/g, ""),
  clone: (value3) => structuredClone(value3),
  makeObject: (value3) => value3,
  makeString: (value3) => value3,
  duplicateSource: (id11) => invalid6(`An item with the same key has already been added. Key: ${id11}`)
};
var nativeBindings = {
  object: nativeNodeObject,
  nil: (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null",
  string: (value3) => value3 instanceof NativeJsonElement && value3.valueKind === "String" ? value3.getString() : null,
  text: (value3) => writeNativeJsonNode(value3).replace(/^"+|"+$/g, ""),
  clone: cloneNativeJsonNode,
  makeObject: (value3) => value3,
  makeString: (value3) => new NativeJsonElement(serializeProviderJsonNode(value3)),
  duplicateSource(id11) {
    throw new NativeJsonValueError("ArgumentException", `An item with the same key has already been added. Key: ${id11}`);
  }
};
function buildCompleteRunAgentInputs(requested, variables6) {
  return buildSourceInputs(requested, variables6, providerBindings);
}
function buildCompleteNativeRunAgentInputs(requested, variables6) {
  return buildSourceInputs(requested, variables6, nativeBindings);
}
function buildSourceInputs(requested, variables6, nodes2) {
  const byId = /* @__PURE__ */ new Map();
  for (const item3 of requested) {
    const entry = nodes2.object(item3), id11 = nodes2.string(entry?.get("Id"));
    if (!entry || !nonempty12(id11))
      invalid6("Run Agent Inputs must include an Id from the selected Agent.");
    if (byId.has(id11))
      invalid6(`Run Agent Inputs contains duplicate Id '${id11}'.`);
    byId.set(id11, entry);
  }
  const sourceIds = new Set(variables6.map((variable5) => variable5.id)), unknown2 = [...byId.keys()].filter((id11) => !sourceIds.has(id11));
  if (unknown2.length)
    invalid6(`Run Agent Inputs contains IDs not defined by the selected Agent: ${unknown2.join(", ")}.`);
  const optionalString4 = (value3, name) => {
    const text58 = nodes2.string(value3?.get(name));
    return nonempty12(text58) ? text58 : null;
  };
  return variables6.map((source3) => {
    const selected = byId.get(source3.id), name = optionalString4(selected, "Name") ?? optionalString4(selected, "Label") ?? source3.id;
    const description = optionalString4(selected, "Desc") ?? (nonempty12(source3.description) ? source3.description : source3.id);
    const fillType = optionalString4(selected, "FillType") ?? "1";
    const fields2 = [["Name", name], ["Label", name], ["Desc", description], ["Id", source3.id], ["Type", source3.type], ["FillType", fillType]];
    const input2 = new Map(fields2.map(([key2, value3]) => [key2, nodes2.makeString(value3)]));
    if (fillType === "2" && selected?.has("Value"))
      input2.set("Value", nodes2.clone(selected.get("Value")));
    return nodes2.makeObject(input2);
  });
}
function validateCompleteAkAgentSourceVariables(selected, variables6, path) {
  return validateSourceBindings(selected, variables6, path, providerBindings);
}
function validateCompleteNativeAkAgentSourceVariables(selected, variables6, path) {
  return validateSourceBindings(selected, variables6, path, nativeBindings);
}
function validateSourceBindings(selected, variables6, path, nodes2) {
  const byId = /* @__PURE__ */ new Map();
  for (const source3 of variables6) {
    if (byId.has(source3.id))
      nodes2.duplicateSource(source3.id);
    byId.set(source3.id, source3);
  }
  const used = /* @__PURE__ */ new Set(), result3 = [];
  for (const selectedItem of selected) {
    const item3 = nodes2.object(nodes2.clone(selectedItem));
    if (!item3 || nodes2.nil(item3.get("Id")))
      invalid6(`${path} entries must include an Id from the selected source.`);
    const id11 = nodes2.text(item3.get("Id"));
    if (used.has(id11))
      invalid6(`${path} contains duplicate variable ID '${id11}'.`);
    used.add(id11);
    const source3 = byId.get(id11);
    if (!source3)
      invalid6(`${path} contains '${id11}', which is not defined by the selected source.`);
    const selectedType = nodes2.nil(item3.get("Type")) ? null : nodes2.text(item3.get("Type"));
    if (selectedType != null && selectedType !== source3.type)
      invalid6(`${path} variable '${id11}' has Type '${selectedType}', but its source Type is '${source3.type}'.`);
    for (const [key2, value3] of [["Name", source3.id], ["Label", source3.id], ["Desc", nonempty12(source3.description) ? source3.description : source3.id]])
      if (nodes2.nil(item3.get(key2)))
        item3.set(key2, nodes2.makeString(value3));
    item3.set("Type", nodes2.makeString(source3.type));
    if (nodes2.nil(item3.get("FillType")))
      item3.set("FillType", nodes2.makeString("1"));
    result3.push(nodes2.makeObject(item3));
  }
  return result3;
}
function requiredCompleteAkAgentSourceId(data2, component3) {
  return requiredSourceId(data2, component3, providerBindings);
}
function requiredCompleteNativeAkAgentSourceId(data2, component3) {
  return requiredSourceId(data2, component3, nativeBindings);
}
function readCompleteNativeAkAgentSourceString(data2, property7) {
  const value3 = data2.get(property7);
  return nativeBindings.nil(value3) ? null : nativeBindings.text(value3);
}
function requiredSourceId(data2, component3, nodes2) {
  const value3 = data2.get("Value"), id11 = nodes2.nil(value3) ? "" : nodes2.text(value3);
  if (isBuilderWhitespace(id11))
    invalid6(`${component3} requires Settings.Data.Value from the selected source.`);
  return id11;
}
function validateCompleteAkAgentSourceIdentity(data2, source3, component3) {
  validateSourceIdentity(data2, source3, component3, providerBindings);
}
function validateCompleteNativeAkAgentSourceIdentity(data2, source3, component3) {
  validateSourceIdentity(data2, source3, component3, nativeBindings);
}
function validateSourceIdentity(data2, source3, component3, nodes2) {
  const appId = data2.get("AppID"), listSetId = data2.get("ListSetID");
  if (source3.appId != null && !nodes2.nil(appId) && nodes2.text(appId) !== String(source3.appId))
    invalid6(`${component3} Settings.Data.AppID does not match the selected source.`);
  if (source3.listSetId != null && !nodes2.nil(listSetId) && nodes2.text(listSetId) !== source3.listSetId)
    invalid6(`${component3} Settings.Data.ListSetID does not match the selected source.`);
}

// dist/core/native-current-culture-int32.js
var white = (code) => code === 32 || code >= 9 && code <= 13;
var digit2 = (code) => code >= 48 && code <= 57;
function tryParseNativeCurrentCultureInt32(value3, culture) {
  if (value3 === null || value3.length === 0)
    return null;
  let at6 = 0;
  while (white(value3.charCodeAt(at6)))
    at6++;
  let negative = false;
  if (culture.hasInvariantNumberSigns) {
    if (value3[at6] === "-" || value3[at6] === "+")
      negative = value3[at6++] === "-";
  } else if (culture.allowHyphenDuringParsing && value3[at6] === "-") {
    negative = true;
    at6++;
  } else if (culture.positiveSign.length && value3.startsWith(culture.positiveSign, at6)) {
    at6 += culture.positiveSign.length;
  } else if (culture.negativeSign.length && value3.startsWith(culture.negativeSign, at6)) {
    negative = true;
    at6 += culture.negativeSign.length;
  }
  if (!digit2(value3.charCodeAt(at6)))
    return null;
  const limit = negative ? 2147483648 : 2147483647;
  let result3 = 0;
  do {
    result3 = result3 * 10 + value3.charCodeAt(at6++) - 48;
    if (result3 > limit)
      return null;
  } while (digit2(value3.charCodeAt(at6)));
  while (white(value3.charCodeAt(at6)))
    at6++;
  while (at6 < value3.length)
    if (value3.charCodeAt(at6++) !== 0)
      return null;
  return result3 === 0 ? 0 : negative ? -result3 : result3;
}

// dist/core/native-json-node-int32.js
var authored = /* @__PURE__ */ new WeakMap();
var NativeAuthoredJsonValue = class {
  constructor(binding3) {
    authored.set(this, Object.freeze({ ...binding3, serializationType: Object.freeze({ ...binding3.serializationType }) }));
    Object.freeze(this);
  }
};
function parsedInt32(value3) {
  if (value3.valueKind !== "Number")
    return void 0;
  try {
    return deserializeNativeJson(value3.getRawText(), { kind: "int32" });
  } catch (error2) {
    if (error2 instanceof NativeJsonSerializerError && error2.exceptionType === "JsonException")
      return void 0;
    throw error2;
  }
}
function property2(value3, name, options) {
  const object35 = value3 instanceof NativeJsonElement ? nativeNodeObject(value3) : value3;
  if (!options.propertyNameCaseInsensitive)
    return object35.get(name);
  const keys = /* @__PURE__ */ new Set(), query = ordinalIgnoreCaseKey(name);
  let result3;
  for (const [key2, item3] of object35) {
    const identity2 = ordinalIgnoreCaseKey(key2);
    if (keys.has(identity2))
      throw new NativeJsonValueError("ArgumentException", `An item with the same key has already been added. Key: ${key2} (Parameter 'key')`);
    keys.add(identity2);
    if (identity2 === query)
      result3 = item3;
  }
  return result3;
}
var authoredPrimitiveTypes = /* @__PURE__ */ new Set([
  "System.Byte",
  "System.SByte",
  "System.Int16",
  "System.UInt16",
  "System.Int32",
  "System.UInt32",
  "System.Int64",
  "System.UInt64",
  "System.Int128",
  "System.UInt128",
  "System.Double",
  "System.String",
  "System.Char",
  "System.Boolean"
]);
function authoredText(binding3) {
  if (binding3.serializationType.kind === "enum")
    throw new ProtocolError("DependencyIncomplete", `NativeJsonValueSerializer.Enum.${binding3.serializationType.name}`);
  if (!authoredPrimitiveTypes.has(binding3.underlyingClrType))
    throw new ProtocolError("DependencyIncomplete", `NativeJsonValueSerializer.${binding3.underlyingClrType}`);
  return serializeNativeJson(binding3.value, binding3.serializationType);
}
function tryGetNativeJsonNodeInt32(value3, name, culture, options = {}) {
  if (value3 === null) {
    const error2 = new Error("Object reference not set to an instance of an object.");
    Object.assign(error2, { exceptionType: "NullReferenceException" });
    throw error2;
  }
  if (name === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'propertyName')");
  const node3 = property2(value3, name, options);
  if (node3 === void 0 || node3 === null || node3 instanceof NativeJsonElement && node3.valueKind === "Null")
    return null;
  let text58;
  if (node3 instanceof NativeAuthoredJsonValue) {
    const binding3 = authored.get(node3);
    if (binding3.value === null)
      return null;
    if (binding3.underlyingClrType === "System.Int32")
      return binding3.value;
    if (binding3.underlyingClrType === "System.Text.Json.JsonElement" && binding3.value instanceof NativeJsonElement) {
      if (binding3.value.valueKind === "Null")
        return null;
      const direct2 = parsedInt32(binding3.value);
      if (direct2 !== void 0)
        return direct2;
      text58 = writeNativeJsonNode(binding3.value);
    } else
      text58 = authoredText(binding3);
  } else {
    if (node3 instanceof NativeJsonElement) {
      const direct2 = parsedInt32(node3);
      if (direct2 !== void 0)
        return direct2;
    }
    text58 = writeNativeJsonNode(node3);
  }
  let start = 0, end = text58.length;
  while (text58.charCodeAt(start) === 34)
    start++;
  while (end > start && text58.charCodeAt(end - 1) === 34)
    end--;
  if (!culture)
    throw new ProtocolError("DependencyIncomplete", "SourceHost.CurrentCulture.NumberFormatInfo");
  return tryParseNativeCurrentCultureInt32(text58.slice(start, end), culture);
}

// dist/core/native-application-scope.js
var appIdContextKey = "appID";
var listSetIdContextKey = "listSetID";
var currentListIdContextKey = "currentListId";
var NativeApplicationScopeValidationError = class extends Error {
  name = "AIBuilderValidationException";
  exceptionType = "AIBuilderValidationException";
  code = "AI_INVALID_REQUEST";
  isTransient = false;
};
var NativeApplicationScopeArgumentNullError = class extends Error {
  paramName;
  name = "ArgumentNullException";
  exceptionType = "ArgumentNullException";
  constructor(paramName) {
    super(`Value cannot be null. (Parameter '${paramName}')`);
    this.paramName = paramName;
  }
};
var decodedString = (value3) => materializeProviderJson(value3);
function nonNegativeInvariantInt32(value3) {
  let index3 = 0, result3 = 0;
  while (index3 < value3.length && value3.charCodeAt(index3) >= 48 && value3.charCodeAt(index3) <= 57) {
    result3 = result3 * 10 + value3.charCodeAt(index3++) - 48;
    if (result3 > 2147483647)
      return void 0;
  }
  if (index3 === 0)
    return void 0;
  while (index3 < value3.length)
    if (value3.charCodeAt(index3++) !== 0)
      return void 0;
  return result3;
}
function readNumberInt32(token2) {
  if (token2 === "-0")
    return 0;
  if (!/^(0|[1-9][0-9]*)$/.test(token2))
    return void 0;
  return nonNegativeInvariantInt32(token2);
}
function readNonNegativeInt32(value3) {
  if (value3 instanceof NativeJsonElement) {
    const kind3 = value3.valueKind;
    if (kind3 === "Number")
      return readNumberInt32(value3.getRawText());
    return kind3 === "String" ? nonNegativeInvariantInt32(value3.getString() ?? "") : void 0;
  }
  if (typeof value3 === "string")
    return nonNegativeInvariantInt32(decodedString(value3));
  return value3 !== null && typeof value3 === "object" && !Array.isArray(value3) && "number" in value3 ? readNumberInt32(value3.number) : void 0;
}
function readIdentifier(value3) {
  let result3 = "";
  if (value3 instanceof NativeJsonElement) {
    const kind3 = value3.valueKind;
    if (kind3 === "String")
      result3 = trimBuilderWhitespace(value3.getString() ?? "");
    else if (kind3 === "Number")
      result3 = value3.getRawText();
  } else if (typeof value3 === "string")
    result3 = trimBuilderWhitespace(decodedString(value3));
  else if (value3 !== null && typeof value3 === "object" && !Array.isArray(value3) && "number" in value3)
    result3 = value3.number;
  return isBuilderWhitespace(result3) ? void 0 : result3;
}
function canonicalOrLegacy(context3, canonical, legacy) {
  return context3.has(canonical) ? context3.get(canonical) : context3.get(legacy);
}
function getRequiredApplicationScope(runContext) {
  if (runContext == null)
    throw new NativeApplicationScopeArgumentNullError("runContext");
  const AppId = readNonNegativeInt32(canonicalOrLegacy(runContext, appIdContextKey, "appId"));
  if (AppId === void 0)
    throw new NativeApplicationScopeValidationError("Run Context.appID must be a non-negative integer.");
  const ListSetId = readIdentifier(canonicalOrLegacy(runContext, listSetIdContextKey, "listSetId"));
  if (ListSetId === void 0)
    throw new NativeApplicationScopeValidationError("Run Context.listSetID must be a non-empty string or integer.");
  return Object.freeze({ AppId, ListSetId, AppCategory: `${AppId}_${ListSetId}` });
}
function getRequiredCurrentListId(runContext) {
  if (runContext == null)
    throw new NativeApplicationScopeArgumentNullError("runContext");
  const listId = readIdentifier(runContext.get(currentListIdContextKey));
  if (listId === void 0)
    throw new NativeApplicationScopeValidationError("Run Context.currentListId must be a non-empty string or integer. The host must provide the selected List ID (Document maps request.Context.listInfo.listID).");
  return listId;
}
function getRequiredApplicationScopeFromToolContext(context3) {
  if (context3 == null)
    throw new NativeApplicationScopeArgumentNullError("context");
  return getRequiredApplicationScope(context3.RunContext);
}
function getRequiredCurrentListIdFromToolContext(context3) {
  if (context3 == null)
    throw new NativeApplicationScopeArgumentNullError("context");
  return getRequiredCurrentListId(context3.RunContext);
}

// dist/core/domains/agent-copilot/native-selected-source.js
function invalid7(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
var text10 = (value3) => new NativeJsonElement(serializeProviderJsonNode(value3));
var array9 = (value3) => Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : [];
function prepareCompleteNativeAkAgentSelectedSource(input2) {
  const settings3 = new Map([...input2].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)]));
  const data2 = nativeNodeObject(settings3.get("Data") ?? null);
  if (!data2)
    invalid7("Run Agent requires Settings.Data from the selected Agent.");
  settings3.set("Data", data2);
  return { settings: settings3, data: data2, id: requiredCompleteNativeAkAgentSourceId(data2, "Run Agent") };
}
function readCompleteNativeRequestedAgentScope(data2, culture) {
  return { appId: tryGetNativeJsonNodeInt32(data2, "AppID", culture), listSetId: readCompleteNativeAkAgentSourceString(data2, "ListSetID") };
}
function completeNativeAkAgentSelectedSourceBindings(prepared, source3, requested, runContext) {
  const { settings: settings3, data: data2, id: id11 } = prepared;
  if (source3 === null || source3.ID.toString() !== id11)
    invalid7(`Selected Agent '${id11}' was not found or is not accessible.`);
  let current;
  try {
    current = getRequiredApplicationScope(runContext);
  } catch (error2) {
    if (error2 instanceof NativeApplicationScopeValidationError)
      current = null;
    else
      throw error2;
  }
  const appId = source3.AppId ?? requested.appId ?? current?.AppId, listSetId = source3.ListSetId ?? requested.listSetId ?? current?.ListSetId;
  if (appId != null)
    data2.set("AppID", new NativeJsonElement(String(appId)));
  if (listSetId != null)
    data2.set("ListSetID", text10(listSetId));
  validateCompleteNativeAkAgentSourceIdentity(data2, { appId: source3.AppId, listSetId: source3.ListSetId }, "Run Agent");
  let inputs = readCompleteNativeSelectedAkAgentVariables(source3, "InputVariables");
  const outputs = readCompleteNativeSelectedAkAgentVariables(source3, "OutputVariables"), requestedInputs = array9(settings3.get("Inputs"));
  if (!inputs.length) {
    inputs = [{ id: "usermessage", type: "text", description: "User message" }];
    if (!requestedInputs.length)
      requestedInputs.push(/* @__PURE__ */ new Map([["Id", text10("usermessage")], ["Name", text10("User message")]]));
  }
  settings3.set("Inputs", buildCompleteNativeRunAgentInputs(requestedInputs, inputs));
  settings3.set("Outputs", validateCompleteNativeAkAgentSourceVariables(array9(settings3.get("Outputs")), outputs, "Run Agent Outputs"));
  return settings3;
}

// dist/core/domains/agent-copilot/workflow-source-json.js
var form3 = { kind: "object", name: "Akmii.AIBuilder.Engine.HostServices.WorkflowFormMetadata", constructorParameters: true, members: [
  { name: "Id", type: { kind: "string" } },
  { name: "Name", type: { kind: "string" } },
  { name: "Type", type: { kind: "int32" } }
] };
var metadata3 = { kind: "object", name: "Akmii.AIBuilder.Engine.HostServices.WorkflowMetadata", constructorParameters: true, members: [
  { name: "AppId", type: { kind: "int32" } },
  { name: "ListSetId", type: { kind: "string" } },
  { name: "Key", type: { kind: "string" } },
  { name: "Name", type: { kind: "string" } },
  { name: "WorkflowType", type: { kind: "int32" } },
  { name: "WorkflowTypeName", type: { kind: "string" } },
  { name: "ListId", type: { kind: "string" } },
  { name: "Variables", type: { kind: "json-element" } },
  { name: "ProcessModelID", type: { kind: "string" }, constructorParameter: false },
  { name: "Published", type: { kind: "boolean" }, constructorParameter: false },
  { name: "Forms", type: { kind: "array", element: form3 }, defaultValue: [], constructorParameter: false }
] };
var nativeWorkflowSourceJsonTypes = { WorkflowMetadata: metadata3, WorkflowFormMetadata: form3 };
function deserializeNativeWorkflowSourceJson(text58, type3, options = "context") {
  return deserializeNativeJson(text58, nativeWorkflowSourceJsonTypes[type3], options);
}
function serializeNativeWorkflowSourceJson(value3, type3, options = "context") {
  return serializeNativeJson(value3, nativeWorkflowSourceJsonTypes[type3], options);
}
function readNativeWorkflowMetadata(text58, options = "context") {
  return deserializeNativeWorkflowSourceJson(text58, "WorkflowMetadata", options);
}
function writeNativeWorkflowMetadata(value3, options = "context") {
  return serializeNativeWorkflowSourceJson(value3, "WorkflowMetadata", options);
}

// dist/core/domains/agent-copilot/native-workflow-source.js
function invalid8(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
function prepareCompleteNativeAkAgentWorkflowSource(input2) {
  const settings3 = new Map([...input2].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)]));
  const data2 = nativeNodeObject(settings3.get("Data") ?? null);
  if (!data2)
    invalid8("Start Workflow requires Settings.Data from the selected Workflow.");
  settings3.set("Data", data2);
  return { settings: settings3, data: data2, key: requiredCompleteNativeAkAgentSourceId(data2, "Start Workflow") };
}
function completeNativeAkAgentWorkflowSourceBindings(prepared, workflow4) {
  const { settings: settings3, data: data2, key: key2 } = prepared;
  if (workflow4 === null || workflow4.Key !== key2)
    invalid8(`Selected Workflow '${key2}' was not found or is not accessible.`);
  if (workflow4.WorkflowType !== 2)
    invalid8("Start Workflow only supports Approval Workflow type 2.");
  if (workflow4.AppId <= 0 || workflow4.ListSetId === null || isBuilderWhitespace(workflow4.ListSetId))
    invalid8("Selected Workflow metadata does not contain a valid AppID and ListSetID.");
  validateCompleteNativeAkAgentSourceIdentity(data2, { appId: workflow4.AppId, listSetId: workflow4.ListSetId }, "Start Workflow");
  data2.set("AppID", new NativeJsonElement(String(workflow4.AppId)));
  data2.set("ListSetID", new NativeJsonElement(serializeProviderJsonNode(workflow4.ListSetId)));
  const variables6 = readCompleteNativeWorkflowBasicVariables(workflow4.Variables);
  for (const name of ["Inputs", "Outputs"]) {
    const value3 = settings3.get(name), entries2 = Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : null;
    const bound = validateCompleteNativeAkAgentSourceVariables(entries2 ?? [], variables6, `Start Workflow ${name}`);
    if (entries2 !== null)
      settings3.set(name, bound);
  }
  return settings3;
}

// dist/core/domains/agent-copilot/api-connection-json.js
var config2 = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.ApiConnectionConfig",
  members: [
    { name: "AuthorizationMode", type: { kind: "string" } },
    { name: "AllowedMethods", type: { kind: "array", element: { kind: "string" } }, defaultValue: [] }
  ]
};
var connection = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.HostServices.CallApiConnectionDetails",
  members: [
    { name: "Id", type: { kind: "string" }, defaultValue: "" },
    { name: "Type", type: { kind: "string" }, defaultValue: "" },
    { name: "Scope", type: { kind: "string" } },
    { name: "Status", type: { kind: "string" } },
    { name: "UserConnectionID", type: { kind: "string" } },
    { name: "Config", type: config2 }
  ]
};
function readNativeApiConnectionConfig(text58, options = "context") {
  return deserializeNativeJson(text58, config2, options);
}
function writeNativeApiConnectionConfig(value3, options = "context") {
  return serializeNativeJson(value3, config2, options);
}
function readNativeCallApiConnectionDetails(text58, options = "context") {
  return deserializeNativeJson(text58, connection, options);
}
function readNativeCallApiConnectionDetailsArray(text58, options = "context") {
  return deserializeNativeJson(text58, { kind: "array", element: connection }, options);
}
function writeNativeCallApiConnectionDetails(value3, options = "context") {
  return serializeNativeJson(value3, connection, options);
}
function invalid9(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
function positiveConnectionId(value3) {
  if (value3 == null)
    return false;
  const digits2 = value3.replace(/\0+$/, "");
  if (!digits2.length || /[^0-9]/.test(digits2))
    return false;
  try {
    return deserializeNativeJson(serializeProviderJsonNode(digits2), { kind: "int64", longString: true }) > 0n;
  } catch (error2) {
    if (error2 instanceof NativeJsonSerializerError)
      return false;
    throw error2;
  }
}
function validateNativeApiConnectionConfig(value3) {
  if (!value3.AllowedMethods?.length || value3.AllowedMethods.some((method) => method == null || isBuilderWhitespace(method)))
    invalid9("Selected Connection details must include Config.AllowedMethods.");
}
function validateNativeCallApiConnectionDetails(value3) {
  if (!positiveConnectionId(value3.Id))
    invalid9("ConnectionDetails.Id must be a positive connection ID.");
  if (value3.Status == null || ordinalIgnoreCaseKey(value3.Status) !== ordinalIgnoreCaseKey("Connected"))
    invalid9("Selected connection requires a Connected ConnectionDetails.Status.");
  if (!["HTTPAPI", "OAuth", "OAUTH", "OAuth2_0_API"].includes(value3.Type ?? ""))
    invalid9("Selected connection must be HTTPAPI or OAuth (Type 10 or 11).");
}
function getValidatedNativeCallApiConnectionConfig(value3) {
  validateNativeCallApiConnectionDetails(value3);
  if (value3.Config == null)
    invalid9("Selected Connection details must include Config.AllowedMethods.");
  validateNativeApiConnectionConfig(value3.Config);
  return value3.Config;
}

// dist/core/domains/agent-copilot/call-api-settings.js
function invalid10(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
var nil6 = (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null";
var string11 = (value3) => value3 instanceof NativeJsonElement && value3.valueKind === "String" ? value3.getString() : void 0;
var textNode2 = (value3) => new NativeJsonElement(serializeProviderJsonNode(value3));
function object23(parent, key2) {
  const value3 = nativeNodeObject(parent.get(key2) ?? null);
  if (value3)
    parent.set(key2, value3);
  return value3;
}
function required4(parent, key2, path) {
  const value3 = string11(parent?.get(key2));
  if (value3 === void 0 || isBuilderWhitespace(value3))
    invalid10(`Call API requires a non-empty string ${path}.`);
  return value3;
}
var array10 = (value3) => Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : void 0;
function prepareCompleteNativeAkAgentCallApiSettings(input2) {
  const settings3 = new Map([...input2].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)]));
  return { settings: settings3, connectionId: required4(object23(settings3, "Data"), "Value", "Settings.Data.Value") };
}
function initializeCompleteNativeAkAgentCallApiBindings(prepared, connections, baseline = null, refreshConnection = false) {
  const settings3 = prepared.settings, connectionId = prepared.connectionId;
  const changed3 = (...keys) => baseline === null || keys.some((key2) => !nativeJsonNodeDeepEquals(baseline.get(key2) ?? null, settings3.get(key2) ?? null));
  if (!connections.has(connectionId))
    invalid10(`Connection '${connectionId}' requires the get_connections result in component ConnectionDetails.`);
  const details = connections.get(connectionId);
  if (details === null)
    throw Object.assign(new Error("Object reference not set to an instance of an object."), { exceptionType: "NullReferenceException" });
  if (details.Id !== connectionId)
    invalid10("ConnectionDetails.Id must match Settings.Data.Value.");
  const config4 = getValidatedNativeCallApiConnectionConfig(details), method = string11(settings3.get("method"));
  if ((changed3("method") || refreshConnection) && (method === void 0 || !config4.AllowedMethods.includes(method)))
    invalid10("Call API Settings.method must be one of the selected Connection's Config.AllowedMethods.");
  if (changed3("address", "Inputs")) {
    const address = required4(settings3, "address", "Settings.address"), ids = /* @__PURE__ */ new Set();
    for (const input2 of array10(settings3.get("Inputs")) ?? []) {
      if (nil6(input2)) {
        ids.add("");
        continue;
      }
      const entry = nativeNodeObject(input2);
      if (!entry)
        throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonObject'.");
      ids.add(nativeJsonNodeToString(entry.get("Id")) ?? "");
    }
    for (const placeholder of address.matchAll(/\{\{([^{}]+)\}\}/g))
      if (!ids.has(placeholder[1]))
        invalid10(`Call API address references undeclared tool input '${placeholder[1]}'.`);
  }
  if ((baseline === null || refreshConnection) && details.Scope != null && !isBuilderWhitespace(details.Scope))
    object23(settings3, "Data").set("Scope", textNode2(details.Scope));
  if (changed3("credentialstype") || refreshConnection) {
    if (config4.AuthorizationMode === "On-Demand") {
      if (baseline === null && nil6(settings3.get("credentialstype")))
        settings3.set("credentialstype", textNode2("1"));
      const type3 = required4(settings3, "credentialstype", "Settings.credentialstype");
      if (type3 === "1") {
        if (details.UserConnectionID == null || isBuilderWhitespace(details.UserConnectionID))
          invalid10("Configured credentials require UserConnectionID from the selected Connection details.");
        settings3.set("userConnectionID", textNode2(details.UserConnectionID));
      } else if (type3 === "2")
        settings3.delete("userConnectionID");
      else
        invalid10("Call API Settings.credentialstype must be '1' or '2'.");
    } else {
      settings3.delete("credentialstype");
      settings3.delete("userConnectionID");
    }
  }
  if (baseline === null && method !== "GET" && nil6(settings3.get("contentType")))
    settings3.set("contentType", textNode2("application/json"));
  if (!changed3("contentType", "body"))
    return settings3;
  const content = settings3.get("contentType");
  let contentType;
  if (!nil6(content)) {
    contentType = string11(content);
    if (contentType === void 0) {
      if (!(content instanceof NativeJsonElement) || ["Object", "Array"].includes(content.valueKind))
        throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonValue'.");
      throw new NativeJsonValueError("InvalidOperationException", `An element of type '${content.valueKind}' cannot be converted to a 'System.String'.`);
    }
  }
  if (contentType !== void 0 && !["multipart/form-data", "application/x-www-form-urlencoded", "application/json", "application/octet-stream", "text/plain"].includes(contentType))
    invalid10("Call API Settings.contentType is unsupported.");
  const body2 = settings3.get("body");
  if (nil6(body2))
    return settings3;
  if (contentType === "multipart/form-data" || contentType === "application/x-www-form-urlencoded") {
    const fields2 = array10(body2);
    if (!fields2)
      invalid10("Call API form body must be an array of key/value/type entries.");
    for (const field3 of fields2) {
      const entry = nativeNodeObject(field3);
      if (!entry || !entry.has("value"))
        invalid10("Call API form body entries require key, value and type.");
      required4(entry, "key", "Settings.body.key");
      const type3 = required4(entry, "type", "Settings.body.type");
      if (!["text", "number", "boolean", "file"].includes(type3) || type3 === "file" && contentType === "application/x-www-form-urlencoded")
        invalid10("Call API form body type must be text, number, boolean, or file; URL encoded bodies do not support file.");
    }
  } else if (string11(body2) === void 0)
    invalid10("Call API raw body must be a string.");
  return settings3;
}

// dist/core/domains/agent-copilot/native-service-settings.js
function invalid11(message2) {
  throw new AkAgentInitializationError("agent_definition_invalid", message2);
}
function clrError(exceptionType, message2) {
  throw Object.assign(new Error(message2), { exceptionType });
}
var nil7 = (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null";
var node2 = (value3) => value3 === null ? null : new NativeJsonElement(serializeProviderJsonNode(value3));
var array11 = (value3) => Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : void 0;
function object24(value3) {
  return nativeNodeObject(value3 ?? null);
}
function required5(value3, key2) {
  const item3 = value3?.get(key2);
  if (item3 instanceof NativeJsonElement && !["Null", "Object", "Array"].includes(item3.valueKind)) {
    const text58 = nativeJsonNodeToString(item3);
    if (!isBuilderWhitespace(text58))
      return text58;
  }
  invalid11(`Missing '${key2}' in tool source settings.`);
}
function cloneCompleteNativeAkAgentServiceSettings(input2) {
  return new Map([...input2].map(([key2, value3]) => [key2, cloneNativeJsonNode(value3)]));
}
function requiredCompleteNativeAkAgentServiceId(settings3) {
  return required5(object24(settings3.get("Data")), "Value");
}
function initializeVariables(settings3, key2, source3, fillType) {
  const original = settings3.get(key2), current = array11(original);
  if (!nil7(original) && !current)
    invalid11(`Service ${key2} must be an array.`);
  const selected = /* @__PURE__ */ new Map();
  for (const value3 of current ?? []) {
    const entry = object24(value3);
    if (!entry)
      invalid11(`Service ${key2} entries must be objects.`);
    const id11 = required5(entry, "Id");
    if (selected.has(id11))
      invalid11(`Service ${key2} contains duplicate IDs.`);
    selected.set(id11, entry);
  }
  if (source3 === null)
    clrError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
  const parameters2 = source3.map((parameter) => {
    if (parameter === null)
      clrError("NullReferenceException", "Object reference not set to an instance of an object.");
    return parameter;
  });
  const ids = parameters2.map((parameter) => parameter.Id);
  if ([...selected.keys()].some((id11) => !ids.includes(id11)))
    invalid11(`Service ${key2} contains a parameter absent from the selected service.`);
  const initialized = [];
  for (const parameter of parameters2) {
    if (parameter.Id === null)
      clrError("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
    const entry = selected.has(parameter.Id) ? cloneNativeJsonNode(selected.get(parameter.Id)) : /* @__PURE__ */ new Map();
    const type3 = entry.get("Type");
    if (!nil7(type3) && nativeJsonNodeToString(type3) !== parameter.Type)
      invalid11(`Service ${key2} parameter '${parameter.Id}' has a mismatched Type.`);
    entry.set("Id", node2(parameter.Id));
    for (const name of ["Name", "Label"])
      if (nil7(entry.get(name)))
        entry.set(name, node2(parameter.Id));
    if (nil7(entry.get("Desc")))
      entry.set("Desc", node2(parameter.Description ?? parameter.Id));
    entry.set("Type", node2(parameter.Type));
    if (nil7(entry.get("FillType")))
      entry.set("FillType", node2(fillType));
    initialized.push(entry);
  }
  settings3.set(key2, initialized);
}
function validateVariables(settings3, key2, source3) {
  const entries2 = array11(settings3.get(key2));
  if (!entries2)
    invalid11(`Service ${key2} must match the selected service parameters.`);
  if (source3 === null)
    clrError("NullReferenceException", "Object reference not set to an instance of an object.");
  if (entries2.length !== source3.length)
    invalid11(`Service ${key2} must match the selected service parameters.`);
  const ids = /* @__PURE__ */ new Set();
  for (const value3 of entries2) {
    const entry = object24(value3);
    if (!entry)
      invalid11(`Service ${key2} entries must be objects.`);
    const id11 = required5(entry, "Id");
    if (ids.has(id11))
      invalid11(`Service ${key2} contains an unknown, duplicate or mismatched parameter.`);
    ids.add(id11);
    let match2;
    for (const parameter of source3) {
      if (parameter === null)
        clrError("NullReferenceException", "Object reference not set to an instance of an object.");
      if (parameter.Id === id11) {
        if (match2)
          clrError("InvalidOperationException", "Sequence contains more than one matching element");
        match2 = parameter;
      }
    }
    if (!match2 || required5(entry, "Type") !== match2.Type)
      invalid11(`Service ${key2} contains an unknown, duplicate or mismatched parameter.`);
  }
}
function* initializeCompleteNativeAkAgentServiceBindings(settings3, config4, connections) {
  initializeVariables(settings3, "Inputs", config4.Params, "1");
  if (nativeJsonNodeToString(settings3.get("runType") ?? null) !== "2")
    initializeVariables(settings3, "Outputs", config4.Outputs, "1");
  initializeVariables(settings3, "Connections", config4.Connections, "2");
  for (const value3 of array11(settings3.get("Connections"))) {
    const entry = object24(value3);
    const binding3 = object24(entry.get("Value"));
    if (!binding3 || nil7(binding3.get("connectionid")))
      invalid11(`Service Connection '${nativeJsonNodeToString(entry.get("Id") ?? null) ?? ""}' requires Value.connectionid from a selected HTTP/OAuth connection query.`);
    const id11 = required5(binding3, "connectionid");
    yield;
    if (!connections.has(id11))
      invalid11(`Connection '${id11}' requires the get_connections result in component ConnectionDetails. Do not query the application connection list for global bindings.`);
    const connection2 = connections.get(id11);
    if (connection2 === null)
      clrError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (connection2.Id !== id11)
      invalid11("ConnectionDetails.Id must match the selected Service connection binding.");
    validateNativeCallApiConnectionDetails(connection2);
    entry.set("FillType", node2("2"));
    if (nil7(entry.get("credentialstype")))
      entry.set("credentialstype", node2("1"));
    if (!["1", "2"].includes(required5(entry, "credentialstype")))
      invalid11("Service Connection credentialstype must be '1' or '2'.");
    entry.set("Value", /* @__PURE__ */ new Map([["connectionid", node2(connection2.Id)], ["userconnectionid", node2(connection2.UserConnectionID === null || isBuilderWhitespace(connection2.UserConnectionID) ? "0" : connection2.UserConnectionID)]]));
  }
  return settings3;
}
function* validateCompleteNativeAkAgentServiceBindings(settings3, config4, connections, baseline = null, refreshConnections = false) {
  const changed3 = (key2) => baseline === null || !nativeJsonNodeDeepEquals(baseline.get(key2) ?? null, settings3.get(key2) ?? null);
  if (changed3("Inputs"))
    validateVariables(settings3, "Inputs", config4.Params);
  if (changed3("Outputs") && nativeJsonNodeToString(settings3.get("runType") ?? null) !== "2")
    validateVariables(settings3, "Outputs", config4.Outputs);
  if (!changed3("Connections") && !refreshConnections)
    return settings3;
  validateVariables(settings3, "Connections", config4.Connections);
  for (const value3 of array11(settings3.get("Connections"))) {
    const entry = object24(value3);
    yield;
    const id11 = required5(object24(entry.get("Value")), "connectionid");
    if (!connections.has(id11))
      invalid11("Service connection requires matching queried ConnectionDetails.");
    const connection2 = connections.get(id11);
    if (connection2 === null)
      clrError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (connection2.Id !== id11)
      invalid11("Service connection requires matching queried ConnectionDetails.");
    validateNativeCallApiConnectionDetails(connection2);
    if (!["1", "2"].includes(required5(entry, "credentialstype")))
      invalid11("Service Connection credentialstype must be '1' or '2'.");
  }
  return settings3;
}

// dist/core/domains/agent-copilot/list-source-bindings.js
function invalid12(message2) {
  throw new AkAgentInitializationError("agent_component_source_binding_invalid", message2);
}
var scalarText = (value3) => typeof value3 === "string" ? value3 : typeof value3 === "boolean" ? String(value3) : value3 != null && !Array.isArray(value3) && !(value3 instanceof Map) ? value3.number : void 0;
var providerNodes3 = {
  clone: (value3) => structuredClone(value3),
  object: (value3) => value3 instanceof Map ? value3 : void 0,
  array: (value3) => Array.isArray(value3) ? value3 : void 0,
  objectValue: (value3) => value3,
  arrayValue: (value3) => value3,
  fromProvider: (value3) => value3,
  nil: (value3) => value3 == null,
  string: (value3) => typeof value3 === "string" ? value3 : void 0,
  text: scalarText,
  boolean: (value3) => typeof value3 === "boolean",
  validateFilters: validateCompleteAkAgentQueryItemsFilters
};
var nativeNodes3 = {
  clone: cloneNativeJsonNode,
  object: (value3) => nativeNodeObject(value3 ?? null),
  array: (value3) => Array.isArray(value3) ? value3 : value3 instanceof NativeJsonElement && value3.valueKind === "Array" ? [...value3.enumerateArray()] : void 0,
  objectValue: (value3) => value3,
  arrayValue: (value3) => value3,
  fromProvider: (value3) => value3 === null ? null : new NativeJsonElement(serializeProviderJsonNode(value3)),
  nil: (value3) => value3 == null || value3 instanceof NativeJsonElement && value3.valueKind === "Null",
  string: (value3) => value3 instanceof NativeJsonElement && value3.valueKind === "String" ? value3.getString() : void 0,
  text: (value3) => nativeJsonNodeToString(value3) ?? void 0,
  boolean: (value3) => value3 instanceof NativeJsonElement && (value3.valueKind === "True" || value3.valueKind === "False"),
  validateFilters: validateCompleteNativeAkAgentQueryItemsFilters
};
var AkAgentListNullReferenceError = class extends Error {
  exceptionType = "NullReferenceException";
  constructor() {
    super("Object reference not set to an instance of an object.");
  }
};
function fieldsByName(metadata5) {
  if (metadata5.Fields == null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'source')");
  const fields2 = /* @__PURE__ */ new Map();
  for (const field3 of metadata5.Fields) {
    if (field3 == null)
      throw new AkAgentListNullReferenceError();
    if (field3.FieldName == null)
      throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
    if (fields2.has(field3.FieldName))
      throw new NativeJsonValueError("ArgumentException", `An item with the same key has already been added. Key: ${field3.FieldName}`);
    fields2.set(field3.FieldName, field3);
  }
  return fields2;
}
function initializeCompleteAkAgentListBindings(input2, metadata5, subType) {
  return initializeListBindings(input2, metadata5, subType, providerNodes3);
}
function initializeCompleteNativeAkAgentListBindings(input2, metadata5, subType) {
  return initializeListBindings(input2, metadata5, subType, nativeNodes3);
}
function initializeListBindings(input2, metadata5, subType, nodes2) {
  const settings3 = new Map([...input2].map(([key2, value3]) => [key2, nodes2.clone(value3)])), fields2 = fieldsByName(metadata5);
  const inputs = nodes2.array(settings3.get("Inputs"));
  if (!inputs)
    invalid12("Settings.Inputs must be an array.");
  settings3.set("Inputs", nodes2.arrayValue(inputs));
  const optional6 = (node3, key2) => {
    const value3 = nodes2.string(node3.get(key2));
    return value3 !== void 0 && !isBuilderWhitespace(value3) ? value3 : void 0;
  };
  const defaultObjects = () => completeAkAgentDefaultInputs(3).map((value3) => nodes2.object(nodes2.fromProvider(value3)));
  if (subType === 3) {
    const defaults2 = defaultObjects(), selected = /* @__PURE__ */ new Map();
    for (const item3 of inputs) {
      const node3 = nodes2.object(item3), id11 = node3 ? optional6(node3, "Id") : void 0;
      if (!node3 || id11 === void 0 || !defaults2.some((entry) => nodes2.string(entry.get("Id")) === id11) || selected.has(id11))
        invalid12("Query Items Inputs must use unique fixed IDs: Filters, Fields, Sorts, PageNumber, PageSize.");
      selected.set(id11, node3);
    }
    for (const entry of defaults2)
      for (const [key2, value3] of selected.get(nodes2.string(entry.get("Id"))) ?? [])
        entry.set(key2, nodes2.clone(value3));
    settings3.set("Inputs", nodes2.arrayValue(defaults2.map((entry) => nodes2.objectValue(entry))));
    for (const entry of defaults2) {
      if (nodes2.text(entry.get("FillType")) !== "2")
        continue;
      const id11 = nodes2.string(entry.get("Id"));
      if (!["Filters", "Fields", "Sorts"].includes(id11))
        continue;
      const values3 = nodes2.array(entry.get("Value"));
      if (!values3)
        invalid12(`Settings.Inputs.${id11}.Value must be an editor array.`);
      if (id11 === "Filters") {
        nodes2.validateFilters(values3, new Set(fields2.keys()));
        continue;
      }
      entry.set("Value", nodes2.arrayValue(values3));
      if (id11 === "Sorts" && values3.length > 2)
        invalid12("Query Items supports at most two Sorts: primary, then secondary.");
      const used = /* @__PURE__ */ new Set();
      for (let index3 = 0; index3 < values3.length; index3++) {
        const value3 = nodes2.object(values3[index3]);
        if (!value3)
          invalid12(`Settings.Inputs.${id11}.Value entries must be objects.`);
        values3[index3] = nodes2.objectValue(value3);
        const name = optional6(value3, id11 === "Fields" ? "Id" : "SortName");
        if (name === void 0)
          invalid12(`Settings.Inputs.${id11} entries must identify a FieldName.`);
        const field3 = fields2.get(name);
        if (!field3)
          invalid12(`'${name}' is not a FieldName in the selected list.`);
        if (used.has(name))
          invalid12(`Settings.Inputs.${id11} contains duplicate field '${name}'.`);
        used.add(name);
        if (id11 === "Fields") {
          value3.set("Name", nodes2.fromProvider(field3.DisplayName));
          if (nodes2.nil(value3.get("Label")))
            value3.set("Label", nodes2.fromProvider(field3.DisplayName));
          if (optional6(value3, "Label") === void 0)
            invalid12("Query Items field Label must be a non-empty string.");
        } else {
          if (nodes2.nil(value3.get("SortByDesc")))
            value3.set("SortByDesc", nodes2.fromProvider(false));
          if (!nodes2.boolean(value3.get("SortByDesc")))
            invalid12("SortByDesc must be a boolean.");
        }
      }
    }
    return settings3;
  }
  const ids = /* @__PURE__ */ new Set();
  for (let index3 = 0; index3 < inputs.length; index3++) {
    const node3 = nodes2.object(inputs[index3]);
    if (!node3)
      invalid12("List tool Inputs entries must be objects.");
    inputs[index3] = nodes2.objectValue(node3);
    const id11 = optional6(node3, "Id");
    if (id11 === void 0)
      invalid12("List tool Inputs entries must include an Id.");
    if (ids.has(id11))
      invalid12(`List tool Inputs contains duplicate Id '${id11}'.`);
    ids.add(id11);
    if ((subType === 5 || subType === 6) && id11 === "ListDataID") {
      if (nodes2.nil(node3.get("Name")))
        node3.set("Name", nodes2.fromProvider("Record ID"));
      if (nodes2.nil(node3.get("Label")))
        node3.set("Label", nodes2.fromProvider("Record ID"));
      node3.set("Type", nodes2.fromProvider("input"));
    } else {
      const field3 = fields2.get(id11);
      if (subType === 6 || !field3)
        invalid12(`'${id11}' is not a writable FieldName in the selected list.`);
      if (field3.ReadOnly)
        invalid12(`Selected field '${id11}' is read-only.`);
      const type3 = node3.get("Type");
      if (!nodes2.nil(type3) && akAgentListFieldValueType(nodes2.text(type3) ?? "") !== akAgentListFieldValueType(field3.Type))
        invalid12(`Settings.Inputs field '${id11}' Type does not match the selected list field.`);
      if (nodes2.nil(type3))
        node3.set("Type", nodes2.fromProvider(field3.Type));
      for (const key2 of ["Name", "Label", "Desc"])
        if (nodes2.nil(node3.get(key2)))
          node3.set(key2, nodes2.fromProvider(field3.DisplayName));
    }
    if (nodes2.nil(node3.get("FillType")))
      node3.set("FillType", nodes2.fromProvider("1"));
  }
  if (subType === 5 || subType === 6) {
    if (!ids.has("ListDataID"))
      inputs.unshift(nodes2.fromProvider(/* @__PURE__ */ new Map([["Id", "ListDataID"], ["Name", "Record ID"], ["Label", "Record ID"], ["Type", "input"], ["FillType", "1"]])));
    else if (nodes2.text(nodes2.object(inputs[0])?.get("Id")) !== "ListDataID")
      invalid12("ListDataID must be the first input.");
  }
  if (subType === 5 && inputs.length < 2)
    invalid12("Edit Item requires at least one selected field in addition to ListDataID.");
  return settings3;
}

// dist/core/domains/workflow/formula-submit.js
function evaluateWorkflowFormulaSubmission(expressionJson, validator3, frames2, state2) {
  const normalized = normalizeTypedWorkflowFormula(expressionJson, frames2);
  if (!normalized.accepted)
    return normalized;
  const issues = validator3.validate(normalized.definition, frames2, state2);
  return issues.length ? { accepted: false, issues } : normalized;
}

// dist/core/native-uri-rune.js
var incomplete = (consumed) => ({ status: "NeedMoreData", scalar: 65533, consumed });
var invalid13 = (consumed) => ({ status: "InvalidData", scalar: 65533, consumed });
var decoded2 = (scalar6, consumed) => ({ status: "Done", scalar: scalar6, consumed });
function decodeNativeUriUtf8(bytes) {
  if (bytes.length === 0)
    return incomplete(0);
  const first2 = bytes[0];
  if (first2 <= 127)
    return decoded2(first2, 1);
  if (first2 < 194 || first2 > 244)
    return invalid13(1);
  if (bytes.length === 1)
    return incomplete(1);
  const second = bytes[1];
  if (second < 128 || second > 191 || first2 === 224 && second < 160 || first2 === 237 && second >= 160 || first2 === 240 && second < 144 || first2 === 244 && second > 143)
    return invalid13(1);
  if (first2 <= 223)
    return decoded2((first2 - 192) * 64 + second - 128, 2);
  if (bytes.length === 2)
    return incomplete(2);
  const third = bytes[2];
  if (third < 128 || third > 191)
    return invalid13(2);
  if (first2 <= 239)
    return decoded2((first2 - 224) * 4096 + (second - 128) * 64 + third - 128, 3);
  if (bytes.length === 3)
    return incomplete(3);
  const fourth = bytes[3];
  if (fourth < 128 || fourth > 191)
    return invalid13(3);
  return decoded2((first2 - 240) * 262144 + (second - 128) * 4096 + (third - 128) * 64 + fourth - 128, 4);
}
function decodeNativeUriUtf16(input2, offset = 0, end = input2.length) {
  if (offset >= end)
    return incomplete(0);
  const first2 = input2.charCodeAt(offset);
  if (first2 < 55296 || first2 > 57343)
    return decoded2(first2, 1);
  if (first2 > 56319)
    return invalid13(1);
  if (offset + 1 >= end)
    return incomplete(1);
  const second = input2.charCodeAt(offset + 1);
  if (second < 56320 || second > 57343)
    return invalid13(1);
  return decoded2(65536 + (first2 - 55296) * 1024 + second - 56320, 2);
}
function encodeNativeUriRune(scalar6) {
  if (scalar6 <= 127)
    return [scalar6];
  if (scalar6 <= 2047)
    return [192 | scalar6 >> 6, 128 | scalar6 & 63];
  if (scalar6 <= 65535)
    return [224 | scalar6 >> 12, 128 | scalar6 >> 6 & 63, 128 | scalar6 & 63];
  return [240 | scalar6 >> 18, 128 | scalar6 >> 12 & 63, 128 | scalar6 >> 6 & 63, 128 | scalar6 & 63];
}

// dist/core/native-uri-unescape.js
var NativeUriError = class extends Error {
  exceptionType;
  parameterName;
  nativeMessage;
  constructor(exceptionType, message2, parameterName) {
    super(message2);
    this.exceptionType = exceptionType;
    this.parameterName = parameterName;
    this.nativeMessage = message2;
  }
};
function hexDigit(value3) {
  if (value3 >= 48 && value3 <= 57)
    return value3 - 48;
  const lower2 = value3 | 32;
  return lower2 >= 97 && lower2 <= 102 ? lower2 - 87 : -1;
}
function escapedByte(input2, offset) {
  if (input2.charCodeAt(offset) !== 37 || offset + 2 >= input2.length)
    return -1;
  const high2 = hexDigit(input2.charCodeAt(offset + 1)), low2 = hexDigit(input2.charCodeAt(offset + 2));
  return high2 < 0 || low2 < 0 ? -1 : high2 * 16 + low2;
}
function unescapeNativeUriDataString(value3) {
  if (value3 == null)
    throw new NativeUriError("ArgumentNullException", "Value cannot be null. (Parameter 'stringToUnescape')", "stringToUnescape");
  let next = value3.indexOf("%");
  if (next < 0)
    return value3;
  const result3 = [];
  let copied = 0;
  while (next < value3.length) {
    const byte = escapedByte(value3, next);
    if (byte < 0) {
      next++;
      continue;
    }
    result3.push(value3.slice(copied, next));
    if (byte <= 127) {
      result3.push(String.fromCharCode(byte));
      next += 3;
    } else {
      const bytes = [byte];
      for (let offset = next + 3; bytes.length < 4; offset += 3) {
        const following = escapedByte(value3, offset);
        if (following < 128)
          break;
        bytes.push(following);
      }
      const decoded3 = decodeNativeUriUtf8(bytes), end = next + decoded3.consumed * 3;
      result3.push(decoded3.status === "Done" ? String.fromCodePoint(decoded3.scalar) : value3.slice(next, end));
      next = end;
    }
    copied = next;
  }
  result3.push(value3.slice(copied));
  return result3.join("");
}

// dist/core/native-uri-types.js
var NativeUriKind = { RelativeOrAbsolute: 0, Absolute: 1, Relative: 2 };
var NativeUriComponents = {
  Scheme: 1,
  UserInfo: 2,
  Host: 4,
  Port: 8,
  Path: 16,
  Query: 32,
  Fragment: 64,
  StrongPort: 128,
  NormalizedHost: 256,
  KeepDelimiter: 1073741824,
  SerializationInfoString: -2147483648,
  AbsoluteUri: 127,
  HostAndPort: 132,
  StrongAuthority: 134,
  SchemeAndServer: 13,
  HttpRequestUrl: 61,
  PathAndQuery: 48
};
var NativeUriFormat = { UriEscaped: 1, Unescaped: 2, SafeUnescaped: 3, V1ToStringUnescape: 32767 };
var NativeUriUnescapeMode = {
  CopyOnly: 0,
  Escape: 1,
  Unescape: 2,
  EscapeUnescape: 3,
  V1ToStringFlag: 4,
  UnescapeAll: 8,
  UnescapeAllOrThrow: 24
};
var NativeUriParsingError = {
  None: 0,
  BadFormat: 1,
  BadScheme: 2,
  BadAuthority: 3,
  EmptyUriString: 4,
  LastRelativeUriOkErrIndex: 4,
  SchemeLimit: 5,
  SizeLimit: 6,
  MustRootedPath: 7,
  BadHostName: 8,
  NonEmptyHost: 9,
  BadPort: 10,
  BadAuthorityTerminator: 11,
  CannotCreateRelative: 12
};

// dist/core/native-uri-errors.js
var NativeUriFormatError = class extends Error {
  exceptionType = "UriFormatException";
  parameterName = null;
  nativeMessage;
  constructor(message2) {
    super(message2);
    this.nativeMessage = message2;
  }
};

// dist/core/native-uri-characters.js
var nativeUriDummyChar = 65535;
var nativeUriReservedMarks = ";/?:@&=+$,#[]!'()*";
var nativeUriUnreserved = "-.0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz~";
var nativeUriUnreservedReserved = "!#$&'()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]_abcdefghijklmnopqrstuvwxyz~";
var nativeUriUnreservedReservedExceptHash = "!$&'()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]_abcdefghijklmnopqrstuvwxyz~";
var nativeUriUnreservedReservedExceptQueryHash = "!$&'()*+,-./0123456789:;=@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]_abcdefghijklmnopqrstuvwxyz~";
function hexDigit2(value3) {
  if (value3 >= 48 && value3 <= 57)
    return value3 - 48;
  const lower2 = value3 | 32;
  return lower2 >= 97 && lower2 <= 102 ? lower2 - 87 : -1;
}
function decodeNativeUriHex(first2, second) {
  const a = hexDigit2(first2), b = hexDigit2(second);
  return a < 0 || b < 0 ? nativeUriDummyChar : a * 16 + b;
}
function percentEncodeNativeUriByte(byte) {
  const digits2 = "0123456789ABCDEF";
  return "%" + digits2[(byte & 255) >> 4] + digits2[byte & 15];
}
function isNativeUriGenDelimiter(code) {
  return ":/?#[]@".includes(String.fromCharCode(code));
}
function isNativeUriUnsafeToUnescape(code) {
  return code <= 31 || code >= 127 && code <= 159 || (nativeUriReservedMarks + "%\\#").includes(String.fromCharCode(code));
}
function isNativeUriLws(code) {
  return code === 32 || code === 10 || code === 13 || code === 9;
}
function isNativeUriBidiControl(code) {
  return code >= 8206 && code <= 8238 && !(code >= 8208 && code <= 8233);
}
function stripNativeUriBidiControls(value3) {
  return value3.replace(/[\u200e\u200f\u202a-\u202e]/g, "");
}

// dist/core/native-uri-iri-range.js
function isNativeUriIriUnicodeRange(value3, isQuery) {
  if (value3 <= 65535)
    return value3 >= 160 && value3 <= 55295 || value3 >= 63744 && value3 <= 64975 || value3 >= 65008 && value3 <= 65519 || isQuery && value3 >= 57344 && value3 <= 63743;
  return (value3 & 65535) < 65534 && !(value3 >= 917504 && value3 <= 921599) && (isQuery || value3 < 983040);
}
function isNativeUriIriReserved(code, component3) {
  return (NativeUriComponents.AbsoluteUri & component3) === 0 ? component3 === 0 && isNativeUriGenDelimiter(code) : nativeUriReservedMarks.includes(String.fromCharCode(code));
}

// dist/core/native-uri-percent.js
function unescapeNativeUriPercentUtf8(input2, start, end, iriParsing, isQuery) {
  const result3 = [];
  let next = start;
  while (next < end) {
    const bytes = [];
    for (let position = next; position + 2 < end && input2.charCodeAt(position) === 37 && bytes.length < 4; position += 3) {
      const byte = decodeNativeUriHex(input2.charCodeAt(position + 1), input2.charCodeAt(position + 2));
      if (byte < 128 || byte === nativeUriDummyChar)
        break;
      bytes.push(byte);
    }
    if (!bytes.length)
      break;
    const rune = decodeNativeUriUtf8(bytes), stop = next + rune.consumed * 3;
    result3.push(rune.status === "Done" && (!iriParsing || isNativeUriIriUnicodeRange(rune.scalar, isQuery)) ? String.fromCodePoint(rune.scalar) : input2.slice(next, stop));
    next = stop;
  }
  return { text: result3.join(""), consumed: next - start };
}

// dist/core/native-uri-iri.js
function escapeUnescapeNativeUriIri(value3, start, end, component3) {
  const output2 = [];
  for (let i = start; i < end; i++) {
    const code = value3.charCodeAt(i);
    if (code === 37) {
      if (end - i <= 2) {
        output2.push(value3[i]);
        continue;
      }
      const escaped = decodeNativeUriHex(value3.charCodeAt(i + 1), value3.charCodeAt(i + 2));
      if (escaped === nativeUriDummyChar || escaped === 37 || isNativeUriIriReserved(escaped, component3) || isNativeUriUnsafeToUnescape(escaped)) {
        output2.push(value3.slice(i, i + 3));
        i += 2;
      } else if (escaped <= 127) {
        output2.push(String.fromCharCode(escaped));
        i += 2;
      } else {
        const unicode = unescapeNativeUriPercentUtf8(value3, i, end, true, component3 === NativeUriComponents.Query);
        output2.push(unicode.text);
        i += unicode.consumed - 1;
      }
    } else if (code > 127) {
      const rune = decodeNativeUriUtf16(value3, i, end), pair = rune.status === "Done" && rune.consumed === 2;
      if (isNativeUriIriUnicodeRange(pair ? rune.scalar : code, component3 === NativeUriComponents.Query))
        output2.push(value3.slice(i, i + rune.consumed));
      else
        for (const byte of encodeNativeUriRune(rune.scalar))
          output2.push(percentEncodeNativeUriByte(byte));
      i += rune.consumed - 1;
    } else
      output2.push(value3[i]);
  }
  return output2.join("");
}

// dist/core/native-uri-helper.js
var invalidSequenceMessage = "Invalid URI: There is an invalid sequence in the string.";
function escapeNativeUriString(value3, checkExistingEscaped, noEscape) {
  if (value3 == null)
    throw new NativeUriError("ArgumentNullException", "Value cannot be null. (Parameter 'stringToEscape')", "stringToEscape");
  let index3 = 0;
  while (index3 < value3.length && noEscape.includes(value3[index3]))
    index3++;
  if (index3 === value3.length)
    return value3;
  const output2 = [value3.slice(0, index3)];
  while (index3 < value3.length) {
    const code = value3.charCodeAt(index3);
    if (code > 127) {
      const rune = decodeNativeUriUtf16(value3, index3);
      for (const byte of encodeNativeUriRune(rune.scalar))
        output2.push(percentEncodeNativeUriByte(byte));
      index3 += rune.consumed;
    } else if (!noEscape.includes(value3[index3])) {
      if (code === 37 && checkExistingEscaped && index3 + 2 < value3.length && decodeNativeUriHex(value3.charCodeAt(index3 + 1), value3.charCodeAt(index3 + 2)) !== nativeUriDummyChar) {
        output2.push(value3.slice(index3, index3 + 3));
        index3 += 3;
      } else {
        output2.push(percentEncodeNativeUriByte(code));
        index3++;
      }
    } else {
      const start = index3++;
      while (index3 < value3.length && noEscape.includes(value3[index3]))
        index3++;
      output2.push(value3.slice(start, index3));
    }
  }
  return output2.join("");
}
function unescapeNativeUriString(value3, start, end, reserved, mode, iriSyntax, isQuery) {
  if ((mode & NativeUriUnescapeMode.EscapeUnescape) === NativeUriUnescapeMode.CopyOnly)
    return value3.slice(start, end);
  const iriParsing = iriSyntax && (mode & NativeUriUnescapeMode.EscapeUnescape) === NativeUriUnescapeMode.EscapeUnescape;
  const output2 = [];
  let copied = start, next = start;
  while (next < end) {
    let code = 0, escape6 = false;
    for (; next < end; next++) {
      code = value3.charCodeAt(next);
      if (code === 37) {
        if ((mode & NativeUriUnescapeMode.Unescape) === 0)
          escape6 = true;
        else if (next + 2 < end) {
          code = decodeNativeUriHex(value3.charCodeAt(next + 1), value3.charCodeAt(next + 2));
          if (mode >= NativeUriUnescapeMode.UnescapeAll) {
            if (code === nativeUriDummyChar) {
              if (mode >= NativeUriUnescapeMode.UnescapeAllOrThrow)
                throw new NativeUriFormatError(invalidSequenceMessage);
              continue;
            }
          } else if (code === nativeUriDummyChar) {
            if ((mode & NativeUriUnescapeMode.Escape) !== 0)
              escape6 = true;
            else
              continue;
          } else if (code === 37 || reserved.includes(code) || (mode & NativeUriUnescapeMode.V1ToStringFlag) === 0 && isNativeUriUnsafeToUnescape(code) || iriParsing && (code <= 159 && isNativeUriUnsafeToUnescape(code) || code > 159 && !isNativeUriIriUnicodeRange(code, isQuery))) {
            next += 2;
            continue;
          }
        } else if (mode >= NativeUriUnescapeMode.UnescapeAll) {
          if (mode >= NativeUriUnescapeMode.UnescapeAllOrThrow)
            throw new NativeUriFormatError(invalidSequenceMessage);
          continue;
        } else
          escape6 = true;
        break;
      } else if ((mode & (NativeUriUnescapeMode.Unescape | NativeUriUnescapeMode.UnescapeAll)) === (NativeUriUnescapeMode.Unescape | NativeUriUnescapeMode.UnescapeAll))
        continue;
      else if ((mode & NativeUriUnescapeMode.Escape) !== 0 && (reserved.includes(code) || (mode & NativeUriUnescapeMode.V1ToStringFlag) === 0 && (code <= 31 || code >= 127 && code <= 159))) {
        escape6 = true;
        break;
      }
    }
    output2.push(value3.slice(copied, next));
    if (next < end) {
      if (escape6) {
        output2.push(percentEncodeNativeUriByte(value3.charCodeAt(next)));
        next++;
      } else if (code <= 127) {
        output2.push(String.fromCharCode(code));
        next += 3;
      } else {
        const unicode = unescapeNativeUriPercentUtf8(value3, next, end, iriParsing, isQuery);
        output2.push(unicode.text);
        next += unicode.consumed;
      }
      copied = next;
    }
  }
  return output2.join("");
}

// dist/core/native-uri-syntax.js
var NativeUriSyntaxFlags = {
  None: 0,
  MustHaveAuthority: 1,
  OptionalAuthority: 2,
  MayHaveUserInfo: 4,
  MayHavePort: 8,
  MayHavePath: 16,
  MayHaveQuery: 32,
  MayHaveFragment: 64,
  AllowEmptyHost: 128,
  AllowUncHost: 256,
  AllowDnsHost: 512,
  AllowIPv4Host: 1024,
  AllowIPv6Host: 2048,
  AllowAnInternetHost: 3584,
  AllowAnyOtherHost: 4096,
  FileLikeUri: 8192,
  MailToLikeUri: 16384,
  V1UnknownUri: 65536,
  SimpleUserSyntax: 131072,
  BuiltInSyntax: 262144,
  ParserSchemeOnly: 524288,
  AllowDOSPath: 1048576,
  PathIsRooted: 2097152,
  ConvertPathSlashes: 4194304,
  CompressPath: 8388608,
  CanonicalizeAsFilePath: 16777216,
  UnEscapeDotsAndSlashes: 33554432,
  AllowIdn: 67108864,
  AllowIriParsing: 268435456
};
var NativeUriGenericParserOptions = {
  Default: 0,
  GenericAuthority: 1,
  AllowEmptyAuthority: 2,
  NoUserInfo: 4,
  NoPort: 8,
  NoQuery: 16,
  NoFragment: 32,
  DontConvertPathBackslashes: 64,
  DontCompressPath: 128,
  DontUnescapePathDotsAndSlashes: 256,
  Idn: 512,
  IriParsing: 1024
};
var F = NativeUriSyntaxFlags;
var parts = F.MayHaveUserInfo | F.MayHavePort | F.MayHavePath | F.MayHaveQuery | F.MayHaveFragment;
var internet = F.AllowUncHost | F.AllowAnInternetHost;
var iri = F.AllowIdn | F.AllowIriParsing;
var compressed = F.ConvertPathSlashes | F.CompressPath | F.CanonicalizeAsFilePath;
var http = F.MustHaveAuthority | parts | internet | F.PathIsRooted | compressed | iri;
var ftp = http & ~F.MayHaveQuery;
var file = F.MustHaveAuthority | F.AllowEmptyHost | internet | F.MayHavePath | F.MayHaveFragment | F.MayHaveQuery | F.FileLikeUri | F.PathIsRooted | F.AllowDOSPath | compressed | F.UnEscapeDotsAndSlashes | iri;
var gopher = F.MustHaveAuthority | parts & ~F.MayHaveQuery | internet | F.PathIsRooted | iri;
var news = F.MayHavePath | F.MayHaveFragment | F.AllowIriParsing;
var ldap = F.MustHaveAuthority | parts | F.AllowEmptyHost | internet | F.PathIsRooted | iri;
var mailto = parts | F.AllowEmptyHost | internet | F.MailToLikeUri | iri;
var netPipe = F.MustHaveAuthority | F.MayHavePath | F.MayHaveQuery | F.MayHaveFragment | F.AllowAnInternetHost | F.PathIsRooted | compressed | F.UnEscapeDotsAndSlashes | iri;
var vsmacros = F.MustHaveAuthority | F.AllowEmptyHost | internet | F.MayHavePath | F.MayHaveFragment | F.FileLikeUri | F.AllowDOSPath | compressed | F.UnEscapeDotsAndSlashes | iri;
var unknown = F.V1UnknownUri | F.OptionalAuthority | parts | F.AllowEmptyHost | internet | F.PathIsRooted | F.AllowDOSPath | F.ConvertPathSlashes | F.CompressPath | iri;
function mapNativeUriGenericParserOptions(options) {
  const O = NativeUriGenericParserOptions;
  let flags = F.MustHaveAuthority | parts | internet | F.PathIsRooted | compressed | F.UnEscapeDotsAndSlashes;
  if ((options & O.GenericAuthority) !== 0) {
    flags &= ~(F.MayHaveUserInfo | F.MayHavePort | F.AllowUncHost | F.AllowAnInternetHost);
    flags |= F.AllowAnyOtherHost;
  }
  if ((options & O.AllowEmptyAuthority) !== 0)
    flags |= F.AllowEmptyHost;
  if ((options & O.NoUserInfo) !== 0)
    flags &= ~F.MayHaveUserInfo;
  if ((options & O.NoPort) !== 0)
    flags &= ~F.MayHavePort;
  if ((options & O.NoQuery) !== 0)
    flags &= ~F.MayHaveQuery;
  if ((options & O.NoFragment) !== 0)
    flags &= ~F.MayHaveFragment;
  if ((options & O.DontConvertPathBackslashes) !== 0)
    flags &= ~F.ConvertPathSlashes;
  if ((options & O.DontCompressPath) !== 0)
    flags &= ~(F.CompressPath | F.CanonicalizeAsFilePath);
  if ((options & O.DontUnescapePathDotsAndSlashes) !== 0)
    flags &= ~F.UnEscapeDotsAndSlashes;
  if ((options & O.Idn) !== 0)
    flags |= F.AllowIdn;
  if ((options & O.IriParsing) !== 0)
    flags |= F.AllowIriParsing;
  return flags;
}
var builtin = (scheme, defaultPort, flags) => Object.freeze({ scheme, defaultPort, flags: flags | F.SimpleUserSyntax | F.BuiltInSyntax });
var nativeUriBuiltinSyntax = Object.freeze({
  http: builtin("http", 80, http),
  https: builtin("https", 443, http),
  ws: builtin("ws", 80, http),
  wss: builtin("wss", 443, http),
  ftp: builtin("ftp", 21, ftp),
  file: builtin("file", -1, file),
  unixFile: builtin("file", -1, file & ~F.ConvertPathSlashes),
  gopher: builtin("gopher", 70, gopher),
  nntp: builtin("nntp", 119, gopher),
  news: builtin("news", -1, news),
  uuid: builtin("uuid", -1, news),
  mailto: builtin("mailto", 25, mailto),
  telnet: builtin("telnet", 23, gopher),
  ldap: builtin("ldap", 389, ldap),
  netTcp: builtin("net.tcp", 808, netPipe | F.MayHavePort),
  netPipe: builtin("net.pipe", -1, netPipe),
  vsmacros: builtin("vsmacros", -1, vsmacros)
});
var permanent = new Map(Object.values(nativeUriBuiltinSyntax).filter((value3) => value3 !== nativeUriBuiltinSyntax.unixFile).map((value3) => [value3.scheme, value3]));

// dist/core/native-uri-path.js
function compressNativeUriPath(value3, syntaxFlags) {
  const span = value3.split("");
  let length2 = span.length, slashCount = 0, lastSlash = 0, dotCount = 0, removeSegments = 0;
  const remove2 = (source3, target6) => {
    const removed = source3 - target6;
    for (let position = source3; position < length2; position++)
      span[target6++] = span[position];
    length2 -= removed;
  };
  for (let i = length2 - 1; i >= 0; i--) {
    let ch = span[i];
    if (ch === "\\" && (syntaxFlags & NativeUriSyntaxFlags.ConvertPathSlashes) !== 0)
      span[i] = ch = "/";
    if (ch === "/")
      slashCount++;
    else {
      if (slashCount > 1)
        lastSlash = i + 1;
      slashCount = 0;
    }
    if (ch === ".") {
      dotCount++;
      continue;
    }
    if (dotCount !== 0) {
      const skipSegment = (syntaxFlags & NativeUriSyntaxFlags.CanonicalizeAsFilePath) === 0 && (dotCount > 2 || ch !== "/");
      if (!skipSegment && ch === "/" && (lastSlash === i + dotCount + 1 || lastSlash === 0 && i + dotCount + 1 === length2) && dotCount <= 2) {
        lastSlash = i + 1 + dotCount + (lastSlash === 0 ? 0 : 1);
        remove2(lastSlash, i + 1);
        lastSlash = i;
        if (dotCount === 2)
          removeSegments++;
        dotCount = 0;
        continue;
      }
      dotCount = 0;
    }
    if (ch === "/") {
      if (removeSegments !== 0) {
        removeSegments--;
        remove2(lastSlash + 1, i + 1);
      }
      lastSlash = i;
    }
  }
  if (length2 !== 0 && (syntaxFlags & NativeUriSyntaxFlags.CanonicalizeAsFilePath) !== 0 && slashCount <= 1) {
    if (removeSegments !== 0 && span[0] !== "/") {
      remove2(lastSlash + 1, 0);
    } else if (dotCount !== 0 && (lastSlash === dotCount || lastSlash === 0 && dotCount === length2)) {
      remove2(dotCount + (lastSlash === 0 ? 0 : 1), 0);
    }
  }
  return span.slice(0, length2).join("");
}

// dist/core/permission-json.js
var hostServicesNamespace = "Akmii.AIBuilder.Engine.HostServices.";
var context = "Akmii.AIBuilder.Engine.Context.";
var plans = "Akmii.AIBuilder.Engine.DesignPlans.";
var tools = "Akmii.AIBuilder.Engine.Tools.BuiltIn.App.";
var string12 = { kind: "string" };
var boolean3 = { kind: "boolean" };
var int324 = { kind: "int32" };
var nullableBoolean = { kind: "boolean", nullable: true };
function enumeration(name, values3, nullable = false) {
  return { kind: "enum", name: hostServicesNamespace + name, values: values3, nullable };
}
function array12(element18) {
  return { kind: "array", element: element18 };
}
function member4(name, type3, required12 = false, extra = {}) {
  return { name, type: type3, required: required12, ...extra };
}
function object25(name, members2, disallow = false, tag) {
  return { kind: "object", name, members: members2, ...disallow ? { disallow: true } : {}, ...tag === void 0 ? {} : { tag } };
}
var component2 = enumeration("ComponentPermissionKind", ["ApprovalForm", "DataList", "DocumentLibrary", "DataReport", "FormReport", "Dashboard", "View", "CopilotDeployment", "Application"]);
var principalKind = enumeration("PrincipalKind", ["User", "Organization", "Group", "Everyone"]);
var role = enumeration("PermissionRole", ["Read", "Write", "Manage"]);
var audienceMode = enumeration("PermissionAudienceMode", ["Unrestricted", "Selected"]);
var exportMode = enumeration("ReportExportMode", ["Disabled", "AllViewers", "Selected"]);
var accessMode = enumeration("DeploymentAccessMode", ["Application", "Custom"]);
var application3 = object25(hostServicesNamespace + "ApplicationRef", [member4("AppID", int324, true), member4("ListSetID", string12, true)]);
var target3 = object25(hostServicesNamespace + "ComponentPermissionTarget", [member4("Component", component2, true), member4("AppID", int324, true), member4("ListSetID", string12, true), member4("ID", string12, true), member4("ParentListID", string12)]);
var principal2 = object25(hostServicesNamespace + "PermissionPrincipal", [member4("Kind", principalKind, true), member4("ID", string12), member4("Ref", string12, false, { ignore: "null" }), member4("GroupScope", enumeration("GroupScopeKind", ["Application", "Global"], true)), member4("GroupApplication", application3), member4("Name", string12)]);
var grant = object25(hostServicesNamespace + "PermissionGrant", [member4("Role", role, true), member4("Principal", principal2, true)]);
var audience = object25(hostServicesNamespace + "PermissionAudience", [member4("Mode", audienceMode, true), member4("Members", array12(principal2), true)]);
var reportExport = object25(hostServicesNamespace + "ReportExportPermission", [member4("Mode", exportMode, true), member4("Members", array12(principal2), true)]);
var listRoles = object25(hostServicesNamespace + "ListRolePermissionConfiguration", [member4("BreakInherit", boolean3, true), member4("DirectGrants", array12(grant))], true, "ListRoles");
var reportRoles = object25(hostServicesNamespace + "ReportRolePermissionConfiguration", [member4("BreakInherit", boolean3, true), member4("DirectGrants", array12(grant), true), member4("Export", reportExport, true)], true, "ReportRoles");
var layoutRoles = object25(hostServicesNamespace + "LayoutRolePermissionConfiguration", [member4("IsRestricted", boolean3, true), member4("DirectGrants", array12(grant), true)], true, "LayoutRoles");
var workflowActions = object25(hostServicesNamespace + "WorkflowActionPermissionConfiguration", [member4("Submit", audience, true), member4("ViewApplication", audience, true)], true, "WorkflowActions");
var deploymentAccess = object25(hostServicesNamespace + "DeploymentAccessPermissionConfiguration", [member4("Mode", accessMode, true), member4("Read", array12(principal2), true)], true, "DeploymentAccess");
var applicationRoles = object25(hostServicesNamespace + "ApplicationRolePermissionConfiguration", [member4("DirectGrants", array12(grant), true)], true, "ApplicationRoles");
var configuration = { kind: "object", name: hostServicesNamespace + "PermissionConfiguration", members: [], disallow: true, discriminator: { name: "Type", types: { ListRoles: listRoles, ReportRoles: reportRoles, LayoutRoles: layoutRoles, WorkflowActions: workflowActions, DeploymentAccess: deploymentAccess, ApplicationRoles: applicationRoles } } };
var operationError = { kind: "object", name: hostServicesNamespace + "OperationError", members: [member4("Code", string12), member4("Message", string12)], constructorParameters: true };
var workflowChanges = [member4("Submit", audience), member4("ViewApplication", audience)];
var groupRefs = member4("GroupRefs", array12(string12), false, { ignore: "always" });
var dataIdentity = object25(context + "DataListPermissionIdentity", [member4("ID", string12, true, { jsonName: "ID" }), member4("Name", string12, true, { jsonName: "Name" }), member4("Type", int324, true, { jsonName: "Type" }), member4("CurrentApplicationGroup", boolean3, false, { jsonName: "currentApplicationGroup", ignore: "default" })], true);
var dataRole = (name, initialArray = false) => member4(name, array12(dataIdentity), false, { jsonName: name, ...initialArray ? { defaultValue: [] } : {} });
var appIdentity = object25(context + "AppPermissionIdentity", [member4("ID", string12, false, { jsonName: "ID", defaultValue: "" }), member4("Name", string12, false, { jsonName: "Name", ignore: "null" }), member4("Type", int324, false, { jsonName: "Type" })]);
var appRole = (name) => member4(name, array12(appIdentity), false, { jsonName: name, ignore: "null" });
var nativePermissionJsonTypes = {
  ApplicationRef: application3,
  ComponentPermissionTarget: target3,
  PermissionPrincipal: principal2,
  PermissionGrant: grant,
  PermissionAudience: audience,
  ReportExportPermission: reportExport,
  PermissionConfiguration: configuration,
  ListRolePermissionConfiguration: listRoles,
  ReportRolePermissionConfiguration: reportRoles,
  LayoutRolePermissionConfiguration: layoutRoles,
  WorkflowActionPermissionConfiguration: workflowActions,
  DeploymentAccessPermissionConfiguration: deploymentAccess,
  ApplicationRolePermissionConfiguration: applicationRoles,
  GetComponentPermissionsRequest: object25(hostServicesNamespace + "GetComponentPermissionsRequest", [member4("Target", target3, true)]),
  ComponentPermissionSnapshot: object25(hostServicesNamespace + "ComponentPermissionSnapshot", [member4("Target", target3, true), member4("Configuration", configuration, true), member4("InheritedFrom", application3), member4("InheritedGrants", array12(grant), true)]),
  ApplyComponentPermissionsRequest: object25(hostServicesNamespace + "ApplyComponentPermissionsRequest", [member4("Target", target3, true), member4("Configuration", configuration, true)]),
  OperationError: operationError,
  ApplyComponentPermissionsResult: { kind: "object", name: hostServicesNamespace + "ApplyComponentPermissionsResult", members: [member4("Status", enumeration("PermissionApplyStatus", ["Applied", "Rejected", "Failed", "Unknown"])), member4("Error", operationError)], constructorParameters: true },
  ComponentPermissionToolTarget: object25(tools + "ComponentPermissionToolTarget", [member4("Component", component2, true), member4("ID", string12), member4("WorkflowKey", string12), member4("ParentListID", string12)], true),
  ComponentPermissionChanges: object25(tools + "ComponentPermissionChanges", [member4("BreakInherit", nullableBoolean), member4("DirectGrants", array12(grant)), member4("IsRestricted", nullableBoolean), member4("Export", reportExport), ...workflowChanges, member4("Mode", enumeration("DeploymentAccessMode", ["Application", "Custom"], true)), member4("Read", array12(principal2))], true),
  ResourcePermissionChanges: object25(plans + "ResourcePermissionChanges", [member4("BreakInherit", nullableBoolean), member4("IsRestricted", nullableBoolean), member4("DirectGrants", array12(grant)), member4("Export", reportExport), groupRefs]),
  WorkflowPermissionChanges: object25(plans + "WorkflowPermissionChanges", [...workflowChanges, groupRefs]),
  DataListPermissionIdentity: dataIdentity,
  DataListPermissionsDefinition: object25(context + "DataListPermissionsDefinition", ["Manage", "Read", "Write"].map((name) => dataRole(name, true)), true),
  DataListPermissionChanges: object25(plans + "DataListPermissionChanges", ["Manage", "Read", "Write"].map((name) => dataRole(name))),
  AppPermissionIdentity: appIdentity,
  AppPermissionsDefinition: object25(context + "AppPermissionsDefinition", [member4("AppID", int324, false, { jsonName: "AppID" }), member4("ListID", string12, false, { jsonName: "ListID", defaultValue: "" }), ...["Manage", "Write", "Read"].map(appRole)]),
  AppPermissionDefinition: object25(hostServicesNamespace + "AppPermissionDefinition", [member4("Perm", int324), member4("PermType", int324), member4("PermObjID", { kind: "int64", longString: true })]),
  CopilotDeploymentOptions: object25(hostServicesNamespace + "CopilotDeploymentOptions", [member4("Category", string12, true, { jsonName: "Category" }), member4("IsItemPerm", boolean3, false, { jsonName: "IsItemPerm" }), appRole("Read")]),
  DeployCopilotRequest: object25(hostServicesNamespace + "DeployCopilotRequest", [member4("SourceAgentID", string12, true), member4("TargetApplication", application3, true), member4("Status", enumeration("CopilotDeploymentStatus", ["Enabled", "Disabled"]), true), member4("Access", deploymentAccess, true)]),
  GetCopilotDeploymentsRequest: object25(hostServicesNamespace + "GetCopilotDeploymentsRequest", [member4("SourceAgentID", string12), member4("TargetApplication", application3)]),
  CopilotDeploymentInfo: object25(hostServicesNamespace + "CopilotDeploymentInfo", [member4("ID", string12, true), member4("SourceAgentID", string12, true), member4("SourceApplication", application3, true), member4("TargetApplication", application3, true), member4("Name", string12, true), member4("Status", enumeration("CopilotDeploymentStatus", ["Enabled", "Disabled"]), true), member4("IconUrl", string12), member4("Description", string12)]),
  DeployCopilotResult: { kind: "object", name: hostServicesNamespace + "DeployCopilotResult", constructorParameters: true, members: [member4("Status", enumeration("CopilotDeployStatus", ["Deployed", "Rejected", "Failed", "Unknown"])), member4("DeploymentID", string12), member4("Error", operationError)] }
};
function deserializePermissionJson(text58, type3, options = "default") {
  return deserializeNativeJson(text58, nativePermissionJsonTypes[type3], options);
}
function serializePermissionJson(value3, type3, options = "default") {
  return serializeNativeJson(value3, nativePermissionJsonTypes[type3], options);
}

// dist/core/domains/app/settings-input.js
var object26 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var APP_SETTINGS_INPUT_REQUIREMENTS = ["settings-batch/shared-changes.schema.json", ...["app-info", "styles", "layout", "menus", "appearance"].map((p) => p + "/schema.json")].map((p) => "schemas/app/" + p);
var APPROVED_APP_SETTINGS_INPUT_REQUIREMENTS = Object.freeze(APP_SETTINGS_INPUT_REQUIREMENTS.filter((path) => path !== "schemas/app/menus/schema.json"));
function visit2(node3, mutate) {
  if (object26(node3)) {
    mutate(node3);
    for (const child2 of Object.values(node3))
      visit2(child2, mutate);
  } else if (Array.isArray(node3))
    for (const child2 of node3)
      visit2(child2, mutate);
}
function rebase(node3, prefix4) {
  visit2(node3, (schema4) => {
    delete schema4.$schema;
    if (typeof schema4.$ref === "string" && schema4.$ref.startsWith("#"))
      schema4.$ref = prefix4 + schema4.$ref.slice(1);
  });
}
var properties = (v) => v.properties;
function menuInput(schema4) {
  visit2(schema4, (node3) => {
    if (object26(node3.properties) && object26(node3.properties.AppID))
      node3.properties.AppID = { oneOf: [structuredClone(node3.properties.AppID), { type: "string", pattern: "^[0-9]+$" }] };
    if (Array.isArray(node3.required))
      node3.required = node3.required.filter((k) => !["ID", "Title", "Path", "Key"].includes(String(k)));
  });
  visit2(schema4, (node3) => {
    if (Array.isArray(node3.required))
      node3.required = node3.required.filter((k) => ["Type", "ListID"].includes(String(k)));
  });
  schema4.minProperties = 1;
  return schema4;
}
function buildCompleteAppSettingsInputSchema(resources3, includeLegacyMenus = true) {
  const document = (section) => JSON.parse(requireFixedResource(resources3, `schemas/app/${section}`, "Schema").content);
  const schema4 = document("settings-batch/shared-changes.schema.json"), definitions = schema4.$defs;
  const addBranch = (section) => schema4.oneOf.push({ properties: { section: { const: section }, data: { $ref: "#/$defs/" + section } } });
  for (const section of ["app-info", "styles"]) {
    const input2 = document(section + "/schema.json");
    delete input2.$schema;
    delete input2.required;
    input2.minProperties = 1;
    if (section === "styles")
      visit2(input2, (node3) => {
        if (node3.type === "object") {
          delete node3.required;
          node3.minProperties = 1;
        }
      });
    if (section === "app-info") {
      delete properties(input2).WorkspaceID;
      input2.description = "Changes to an existing application's basic information. Submit only changed properties; omitted properties retain their current values.";
    }
    rebase(input2, "#/$defs/" + section);
    definitions[section] = input2;
    addBranch(section);
  }
  const layout2 = document("layout/schema.json");
  layout2.additionalProperties = false;
  const menuProperties = ["sort", "sortVer", "closeautoadd"];
  if (includeLegacyMenus) {
    const menus = menuInput(document("menus/schema.json"));
    rebase(menus, "#/$defs/menuInput");
    definitions.menuInput = menus;
    for (const property7 of menuProperties)
      properties(layout2)[property7] = structuredClone(properties(menus)[property7]);
  } else
    for (const property7 of menuProperties)
      delete properties(layout2)[property7];
  const appearance = document("appearance/schema.json"), appearanceDefs = appearance.$defs;
  for (const kind3 of ["color", "font"]) {
    const item3 = appearanceDefs[kind3], id11 = properties(item3).id;
    id11.description = "Only an existing ID returned by get_app_settings. Omit for creation; code generates IDs and missing platform default records.";
    item3.required = [];
    item3.anyOf = [{ required: ["id"], minProperties: 2 }, { not: { required: ["id"] }, required: kind3 === "color" ? ["label", "value"] : ["label"] }];
  }
  const navigationBorder = properties(appearanceDefs.border).type;
  navigationBorder.enum.push("default", "none", "solid", "double", "dotted", "dashed", "groove");
  navigationBorder.description = "Use the requested border name, such as dashed or double. Existing native codes are accepted.";
  appearance.minProperties = 1;
  rebase(appearance, "#/$defs/appearanceInput");
  definitions.appearanceInput = appearance;
  Object.assign(properties(layout2), { attrs: { $ref: "#/$defs/appearanceInput" }, defaultLabels: { $ref: "#/$defs/defaultLabels" } });
  if (includeLegacyMenus)
    Object.assign(properties(layout2), {
      reorderMenus: { type: "boolean" },
      removeEmptyMenuGroupIds: { type: "array", minItems: 1, uniqueItems: true, items: { type: "string", minLength: 1 }, description: "Exact saved IDs of explicitly requested empty navigation menu groups to remove." }
    });
  const layoutChanges = includeLegacyMenus ? ["attrs", ...menuProperties, "customcss", "removeEmptyMenuGroupIds"] : ["attrs", "customcss"];
  layout2.anyOf = layoutChanges.map((property7) => ({ required: [property7] }));
  layout2.if = { required: ["attrs"] };
  layout2.then = { required: ["defaultLabels"] };
  definitions.layout = layout2;
  addBranch("layout");
  return schema4;
}
function records(value3) {
  return Array.isArray(value3) ? value3.length + value3.reduce((n3, v) => n3 + records(v), 0) : object26(value3) ? Object.values(value3).reduce((n3, v) => n3 + records(v), 0) : 0;
}
function encodedStringLength(value3) {
  let bytes = 2;
  for (let index3 = 0; index3 < value3.length; index3++) {
    const code = value3.charCodeAt(index3);
    bytes += [8, 9, 10, 12, 13, 92].includes(code) ? 2 : code < 32 || code >= 127 || [34, 38, 39, 43, 60, 62, 96].includes(code) ? 6 : 1;
  }
  return bytes;
}
function appSettingsInputByteCount(section, data2) {
  const count5 = (value3) => typeof value3 === "string" ? encodedStringLength(value3) : Array.isArray(value3) ? 2 + Math.max(0, value3.length - 1) + value3.reduce((n3, v) => n3 + count5(v), 0) : object26(value3) ? 2 + Math.max(0, Object.keys(value3).length - 1) + Object.entries(value3).reduce((n3, [key2, v]) => n3 + encodedStringLength(key2) + 1 + count5(v), 0) : JSON.stringify(value3).length;
  return count5({ section, data: data2 });
}
function inputLimitFailure(section, data2) {
  if (appSettingsInputByteCount(section, data2) > 256 * 1024)
    return "Settings input must not exceed 262144 UTF-8 bytes.";
  return records(data2) > 200 ? "A settings batch must not contain more than 200 submitted records." : null;
}
function validateCompleteAppSettingsInput(section, data2, resources3) {
  const message2 = inputLimitFailure(section, data2);
  if (message2 != null)
    return { valid: false, message: message2 };
  return compileJsonSchema(buildCompleteAppSettingsInputSchema(resources3)).evaluate({ section, data: data2 });
}
function completeAppSettingsInputFailure(section, data2, resources3, includeLegacyMenus = true) {
  const limited = inputLimitFailure(section, data2);
  if (limited != null)
    return limited;
  const result3 = compileNativeJsonSchema(buildCompleteAppSettingsInputSchema(resources3, includeLegacyMenus)).evaluateList({ section, data: data2 });
  if (result3.valid)
    return null;
  const issues = [...new Set(result3.diagnostics.flatMap((detail) => Object.values(detail.errors).map((message2) => `${detail.path}: ${message2}`)))].slice(0, 8);
  return "Settings input does not match its section schema. " + issues.join("; ");
}
export { APP_SETTINGS_INPUT_REQUIREMENTS, tryParseNativeCurrentCultureInt32, writeNativeAkAgentDefinition, readNativeAkAgentDefinition, serializeCompleteNativeAkAgentNodeValue, withNativeAkAgentDefinition, nativeAkAgentNullReference, updateCompleteNativeAkAgentComponent, initializeCompleteNativeAkAgentComponent, validateCompleteNativeAkAgentArtifact, NativeAkAgentDefinitionError, NativeAkAgentArtifactSchemaError, NativeAkAgentListComponentSettingsError, readNativeCallApiConnectionDetails, readNativeCallApiConnectionDetailsArray, validateNativeCallApiConnectionDetails, getRequiredApplicationScope, nativePermissionJsonTypes, nativeAgentJsonTypes, getRequiredApplicationScopeFromToolContext, validateCompleteNativeAkAgentDefinition, prepareCompleteNativeAkAgentComponentSettings, serializeCompleteNativeAkAgentComponentSettings, isCompleteAkAgentDocumentNameValue, initializeCompleteAkAgentDocumentSettings, isCompleteNativeAkAgentDocumentNameValue, initializeCompleteNativeAkAgentDocumentSettings, NativeAkAgentValidationValueError, nativeAkAgentElementText, sameCompleteNativeAkAgentElements, sameCompleteNativeAkAgentProperty, nativeAkAgentElementInt32, isCompleteNativeAkAgentDocumentNameElement, validateCompleteNativeAkAgentSettingsContract, validateCompleteNativeAkAgentToolSettings, validateCompleteNativeAkAgentComponentValues, nativeAgentDefinitionFields, deserializeNativeAgentJson, serializeNativeAgentJson, sameCompleteNativeAkAgentTypedValue, validateCompleteNativeAkAgentModel, readCompleteSelectedAkAgentVariables, readCompleteNativeSelectedAkAgentVariables, readCompleteWorkflowBasicVariables, readCompleteNativeWorkflowBasicVariables, buildCompleteRunAgentInputs, buildCompleteNativeRunAgentInputs, validateCompleteAkAgentSourceVariables, validateCompleteNativeAkAgentSourceVariables, requiredCompleteAkAgentSourceId, requiredCompleteNativeAkAgentSourceId, readCompleteNativeAkAgentSourceString, validateCompleteAkAgentSourceIdentity, validateCompleteNativeAkAgentSourceIdentity, NativeAuthoredJsonValue, tryGetNativeJsonNodeInt32, appIdContextKey, listSetIdContextKey, currentListIdContextKey, NativeApplicationScopeValidationError, NativeApplicationScopeArgumentNullError, getRequiredCurrentListId, getRequiredCurrentListIdFromToolContext, prepareCompleteNativeAkAgentSelectedSource, readCompleteNativeRequestedAgentScope, completeNativeAkAgentSelectedSourceBindings, nativeWorkflowSourceJsonTypes, deserializeNativeWorkflowSourceJson, serializeNativeWorkflowSourceJson, readNativeWorkflowMetadata, writeNativeWorkflowMetadata, prepareCompleteNativeAkAgentWorkflowSource, completeNativeAkAgentWorkflowSourceBindings, readNativeApiConnectionConfig, writeNativeApiConnectionConfig, writeNativeCallApiConnectionDetails, validateNativeApiConnectionConfig, getValidatedNativeCallApiConnectionConfig, prepareCompleteNativeAkAgentCallApiSettings, initializeCompleteNativeAkAgentCallApiBindings, cloneCompleteNativeAkAgentServiceSettings, requiredCompleteNativeAkAgentServiceId, initializeCompleteNativeAkAgentServiceBindings, validateCompleteNativeAkAgentServiceBindings, AkAgentListNullReferenceError, initializeCompleteAkAgentListBindings, initializeCompleteNativeAkAgentListBindings, evaluateWorkflowFormulaSubmission, decodeNativeUriUtf8, decodeNativeUriUtf16, encodeNativeUriRune, NativeUriError, unescapeNativeUriDataString, NativeUriKind, NativeUriComponents, NativeUriFormat, NativeUriUnescapeMode, NativeUriParsingError, NativeUriFormatError, nativeUriDummyChar, nativeUriReservedMarks, nativeUriUnreserved, nativeUriUnreservedReserved, nativeUriUnreservedReservedExceptHash, nativeUriUnreservedReservedExceptQueryHash, decodeNativeUriHex, percentEncodeNativeUriByte, isNativeUriGenDelimiter, isNativeUriUnsafeToUnescape, isNativeUriLws, isNativeUriBidiControl, stripNativeUriBidiControls, isNativeUriIriUnicodeRange, isNativeUriIriReserved, unescapeNativeUriPercentUtf8, escapeUnescapeNativeUriIri, escapeNativeUriString, unescapeNativeUriString, NativeUriSyntaxFlags, NativeUriGenericParserOptions, mapNativeUriGenericParserOptions, nativeUriBuiltinSyntax, compressNativeUriPath, deserializePermissionJson, serializePermissionJson, APPROVED_APP_SETTINGS_INPUT_REQUIREMENTS, buildCompleteAppSettingsInputSchema, appSettingsInputByteCount, validateCompleteAppSettingsInput, completeAppSettingsInputFailure };
