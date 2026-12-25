import "./chunk-MILB6EIB-part5.js";
import { requireValue, assertJson, exact, validateResourceContents, object, deepFreeze, trimBuilderWhitespace, parseNativeGuidExact, ProtocolError, serializeProviderJsonNode, materializeProviderJson, parseNativeJson, NativeJsonValueError, NativeJsonParseError, NativeSchemaBuildError, isBuilderWhitespace, isNativeGuid, text, nativeUnicodeRanges, serializeNativeJsonString, ordinalIgnoreCaseKey, NativeJsonDateTimeOffsetValue, getNativeJsonString, nativeJsonRethrowableExceptionSource, NativeJsonDecimalValue, NativeJsonElement, validateNativeJsonText, nativeJsonPosition, NativeJsonDocument, scanNativeJson } from "./chunk-MILB6EIB-part0.js";
import { workflowIdentifier, validateWorkflowCondition, workflowGraphElements, nativeObjectSchema, evaluateWorkflowTopology, normalizeNewFormDefinition, validateFormControlStructure } from "./chunk-MILB6EIB-part5.js";
import { validateDirectedAcyclicGraph } from "./chunk-MILB6EIB-part2.js";
import { compileNativeJsonSchema } from "./chunk-MILB6EIB-part3.js";


// dist/core/domains/workflow/graph.js
var APPROVAL_GRAPH_TYPES = ["StartNoneEvent", "MultiAssignmentTask", "EndNoneEvent", "SequenceFlow"];
function prepareWorkflowTerminalGraph(nodeIds, templates) {
  requireValue(Array.isArray(nodeIds) && nodeIds.length === 3 && new Set(nodeIds).size === 3, "DuplicateWorkflowNode", "nodeIds");
  const nodes2 = ["StartNoneEvent", "EndNoneEvent", "SequenceFlow"].map((type3, i) => {
    workflowIdentifier(nodeIds[i], "nodeIds");
    const node3 = structuredClone(templates[type3]);
    requireValue(node3.stencil.id === type3, "WorkflowTemplateTypeMismatch", type3);
    node3.id = nodeIds[i];
    node3.resourceid = node3.id;
    delete node3.incoming;
    delete node3.outgoing;
    delete node3.source;
    delete node3.target;
    return node3;
  });
  const [start, end, route] = nodes2;
  start.position ??= { x: 200, y: 200 };
  if (!end.position || end.position.x === start.position.x && end.position.y === start.position.y)
    end.position = { x: start.position.x + 350, y: start.position.y };
  const ref = (node3) => ({ id: node3.id, resourceid: node3.resourceid });
  start.outgoing = [ref(route)];
  end.incoming = [ref(route)];
  route.source = ref(start);
  route.target = ref(end);
  return nodes2;
}
function validateWorkflowGraph(nodes2, variables6) {
  assertJson(nodes2);
  requireValue(Array.isArray(nodes2) && nodes2.length > 0, "EmptyWorkflowGraph", "childshapes");
  const ids = /* @__PURE__ */ new Map(), resources3 = /* @__PURE__ */ new Set();
  for (const node3 of nodes2) {
    workflowIdentifier(node3.id, "node/id");
    workflowIdentifier(node3.resourceid, "node/resourceid");
    requireValue(!ids.has(node3.id) && !resources3.has(node3.resourceid), "DuplicateWorkflowNode", node3.id);
    requireValue(APPROVAL_GRAPH_TYPES.includes(node3.stencil?.id), "UnmigratedWorkflowNode", node3.id);
    exact(node3.stencil, ["id"], [], "stencil");
    ids.set(node3.id, node3);
    resources3.add(node3.resourceid);
  }
  const ref = (value3, routeOnly) => {
    exact(value3, ["id", "resourceid"], [], "reference");
    const node3 = ids.get(value3.id);
    requireValue(node3 && node3.resourceid === value3.resourceid && node3.stencil.id === "SequenceFlow" === routeOnly, "DanglingWorkflowReference", "reference");
    return node3;
  };
  const routes = nodes2.filter((n3) => n3.stencil.id === "SequenceFlow"), business = nodes2.filter((n3) => n3.stencil.id !== "SequenceFlow");
  const starts = business.filter((n3) => n3.stencil.id === "StartNoneEvent");
  requireValue(starts.length === 1 && business.some((n3) => n3.stencil.id === "EndNoneEvent"), "InvalidWorkflowTerminals", "childshapes");
  const pairs = /* @__PURE__ */ new Set();
  for (const route of routes) {
    const source3 = ref(route.source, false), target6 = ref(route.target, false), pair = JSON.stringify([source3.id, target6.id]);
    requireValue(source3.id !== target6.id && source3.stencil.id !== "EndNoneEvent" && target6.stencil.id !== "StartNoneEvent" && !pairs.has(pair), "IllegalWorkflowRoute", route.id);
    pairs.add(pair);
    requireValue(!route.incoming?.length && !route.outgoing?.length, "IllegalWorkflowRoute", route.id);
    requireValue(Array.isArray(route.properties.conditioninfo), "InvalidWorkflowCondition", route.id);
    const keys = /* @__PURE__ */ new Set();
    for (const condition of route.properties.conditioninfo) {
      validateWorkflowCondition(condition, variables6);
      const key2 = condition.key;
      requireValue(!keys.has(key2), "DuplicateWorkflowCondition", route.id);
      keys.add(key2);
    }
  }
  for (const node3 of business) {
    requireValue(node3.source === void 0 && node3.target === void 0, "IllegalWorkflowRoute", node3.id);
    for (const direction of ["incoming", "outgoing"]) {
      const refs2 = node3[direction] ?? [];
      requireValue(Array.isArray(refs2), "InvalidWorkflowReferences", node3.id);
      const actual = refs2.map((r) => ref(r, true).id), expected2 = routes.filter((r) => (direction === "incoming" ? r.target : r.source).id === node3.id).map((r) => r.id);
      requireValue(new Set(actual).size === actual.length && actual.length === expected2.length && expected2.every((id11) => actual.includes(id11)), "NonReciprocalWorkflowRoute", node3.id);
    }
    const incoming = routes.filter((r) => r.target.id === node3.id), outgoing = routes.filter((r) => r.source.id === node3.id);
    requireValue(node3.stencil.id === "StartNoneEvent" ? !incoming.length && outgoing.length > 0 : node3.stencil.id === "EndNoneEvent" ? incoming.length > 0 && !outgoing.length : incoming.length > 0 && outgoing.length > 0, "DisconnectedWorkflowNode", node3.id);
    if (outgoing.length > 1)
      requireValue(outgoing.every((r) => r.properties.conditioninfo.length > 0), "AmbiguousWorkflowBranch", node3.id);
  }
  validateDirectedAcyclicGraph({
    nodes: business.map((n3) => n3.id),
    roots: [starts[0].id],
    edges: routes.map((r) => ({ source: r.source.id, target: r.target.id }))
  }, { cycle: "UnsupportedWorkflowCycle", unreachable: "UnreachableWorkflowNode", path: "childshapes" });
}

// dist/core/domains/workflow/node-contract.js
var record3 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var WORKFLOW_NODE_TYPES = [
  "AcrobatSign",
  "AddWatermark",
  "AI",
  "AzureOpenAI",
  "CandidateTask",
  "Connector",
  "ContentList",
  "ConvertToPdf",
  "Delay",
  "DocumentRecognition",
  "DocuSign",
  "EndNoneEvent",
  "EndRejectEvent",
  "GenerateDocument",
  "HttpRequest",
  "InclusiveGateway",
  "InvokeCode",
  "Loop",
  "LoopBody",
  "LoopBreak",
  "MailTask",
  "MultiAssignmentTask",
  "PandaDoc",
  "QueryData",
  "ResponseTo",
  "SequenceFlow",
  "SetVariableTask",
  "SignalEvent",
  "StartNoneEvent",
  "StartWorkflowTask"
];
var standard = new Set("$schema $id $ref $defs title description type enum const default examples properties patternProperties additionalProperties required dependentRequired dependentSchemas propertyNames items prefixItems contains minContains maxContains minItems maxItems uniqueItems allOf anyOf oneOf not if then else minimum maximum exclusiveMinimum exclusiveMaximum multipleOf minLength maxLength pattern format minProperties maxProperties contentEncoding contentMediaType contentSchema readOnly writeOnly deprecated unevaluatedItems unevaluatedProperties".split(" "));
function children(node3, visit3) {
  if (record3(node3.properties))
    Object.values(node3.properties).forEach(visit3);
  if (node3.items !== void 0)
    visit3(node3.items);
  for (const key2 of ["prefixItems", "allOf", "anyOf", "oneOf"])
    if (Array.isArray(node3[key2]))
      node3[key2].forEach(visit3);
  for (const key2 of ["not", "if", "then", "else", "contains"])
    if (node3[key2] !== void 0)
      visit3(node3[key2]);
}
function typedCode(code, type3) {
  if (type3 === "number" && code.trim() !== "" && Number.isFinite(Number(code)))
    return Number(code);
  if (type3 === "boolean" && /^(true|false)$/i.test(code))
    return code.toLowerCase() === "true";
  return code;
}
function normalize(node3) {
  if (!record3(node3))
    return;
  if (record3(node3.properties))
    for (const [name, property7] of Object.entries(node3.properties)) {
      if (!record3(property7) || !record3(property7.valueTypeBy))
        continue;
      const discriminator = property7.valueTypeBy.property;
      if (typeof discriminator !== "string" || !record3(node3.properties[discriminator]))
        continue;
      if (!Array.isArray(node3.allOf))
        node3.allOf = [];
      for (const [code, type4] of Object.entries(property7.valueTypeBy))
        if (code !== "property" && typeof type4 === "string" && type4.trim()) {
          node3.allOf.push({
            if: { properties: { [discriminator]: { const: typedCode(code, node3.properties[discriminator].valueType) } }, required: [discriminator] },
            then: { properties: { [name]: { type: type4 === "enum" ? "string" : type4 } } }
          });
        }
    }
  const type3 = node3.valueType;
  if (!record3(node3.valueTypeBy) && type3 === "any")
    delete node3.type;
  else if (!record3(node3.valueTypeBy) && typeof type3 === "string" && type3)
    node3.type = type3 === "enum" ? "string" : type3;
  if (record3(node3.enum))
    node3.enum = Object.keys(node3.enum).map((code) => typedCode(code, type3));
  for (const key2 of ["allowDevice", "valueType", "valueTypeBy", "isGuid"])
    delete node3[key2];
  children(node3, normalize);
}
function workflowMarkedPaths(node3, path, marker2) {
  if (!record3(node3))
    return [];
  const result3 = node3[marker2] === true ? [path] : [];
  if (record3(node3.properties))
    for (const [name, child2] of Object.entries(node3.properties))
      result3.push(...workflowMarkedPaths(child2, `${path}.${name}`, marker2));
  if (node3.items !== void 0)
    result3.push(...workflowMarkedPaths(node3.items, `${path}[]`, marker2));
  if (Array.isArray(node3.oneOf))
    for (const alternative of node3.oneOf)
      result3.push(...workflowMarkedPaths(alternative, path, marker2));
  if (typeof node3.description === "string" && node3.description.trimStart().startsWith("{")) {
    try {
      result3.push(...workflowMarkedPaths(JSON.parse(node3.description), path, marker2));
    } catch (error2) {
      if (!(error2 instanceof SyntaxError))
        throw error2;
    }
  }
  return [...new Set(result3)];
}
function workflowPathValues(value3, path) {
  const result3 = [];
  function visit3(current, segments2, prefix4) {
    if (!segments2.length) {
      result3.push({ path: prefix4, value: current });
      return;
    }
    if (!record3(current))
      return;
    const match2 = /^([A-Za-z_][A-Za-z0-9_-]*)(\[\])?$/.exec(segments2[0]);
    if (!match2)
      return;
    const item3 = current[match2[1]], location = prefix4 ? `${prefix4}.${match2[1]}` : match2[1];
    if (item3 === void 0)
      return;
    if (match2[2]) {
      if (Array.isArray(item3))
        item3.forEach((child2, i) => visit3(child2, segments2.slice(1), `${location}[${i}]`));
    } else if (segments2.length === 1)
      result3.push({ path: location, value: item3 });
    else
      visit3(item3, segments2.slice(1), location);
  }
  visit3(value3, path.split(".").map((s) => s.trim()).filter(Boolean), "");
  return result3;
}
function normalizeWorkflowAgentInputs(nodes2, resources3) {
  let rule2;
  for (const node3 of workflowGraphElements(nodes2)) {
    if (node3?.stencil?.id !== "AI" || node3.properties?.type !== "agent" || !Array.isArray(node3.properties.inputVariables))
      continue;
    rule2 ??= readContract("AI", resources3).properties.inputVariables;
    if (!rule2 || rule2.formulaPaths.includes("inputVariables[].value.type"))
      return;
    for (const input2 of node3.properties.inputVariables) {
      if (!record3(input2) || !record3(input2.value) || input2.value.type !== 1)
        continue;
      const tokens2 = input2.value.value;
      if (!Array.isArray(tokens2) || tokens2.length !== 1)
        continue;
      const token2 = tokens2[0];
      if (!record3(token2) || token2.type !== "expr" || token2.exprType !== "variable" && token2.exprType !== "list_field")
        continue;
      const { name: displayName, ...reference } = token2;
      input2.value.value = reference;
    }
  }
}
function loadWorkflowNodeContract(type3, resources3) {
  validateResourceContents(resources3);
  return readContract(type3, resources3);
}
function readContract(type3, resources3) {
  const path = `schemas/workflow/node/${type3}/schema.json`, matches7 = resources3.filter((r) => r.relativePath.toLowerCase() === path.toLowerCase());
  requireValue(matches7.length === 1 && matches7[0].kind === "Schema", "MissingWorkflowResource", path);
  const schema4 = object(JSON.parse(matches7[0].content), path);
  requireValue(Array.isArray(schema4.control_types) && schema4.control_types.includes(type3), "WorkflowTemplateTypeMismatch", type3);
  const configuration2 = object(object(schema4.configurations, "configurations").properties, "properties"), definitions = object(configuration2.properties, "properties");
  const required12 = Array.isArray(configuration2.required) ? [...new Set(configuration2.required.filter((v) => typeof v === "string" && !!v.trim()).map((v) => v.trim()))] : [];
  const properties3 = {};
  for (const [rawName2, definition2] of Object.entries(definitions)) {
    const name = rawName2.trim();
    if (!record3(definition2) || Object.hasOwn(properties3, name))
      continue;
    const valueType2 = typeof definition2.valueType === "string" ? definition2.valueType : record3(definition2.properties) ? "object" : "any";
    const enumValues = record3(definition2.enum) ? Object.keys(definition2.enum) : [];
    let validation5 = structuredClone(definition2);
    if (type3 === "AI" && ["inputVariables", "outputVariables", "context"].includes(name) && typeof definition2.description === "string" && definition2.description.trimStart().startsWith("{")) {
      try {
        const embedded2 = JSON.parse(definition2.description);
        if (record3(embedded2))
          validation5 = embedded2;
      } catch (error2) {
        if (!(error2 instanceof SyntaxError))
          throw error2;
      }
    }
    if (record3(validation5)) {
      if (valueType2 === "any")
        delete validation5.type;
      else
        validation5.type = valueType2 === "enum" ? "string" : valueType2;
      if (enumValues.length)
        validation5.enum = enumValues;
      normalize(validation5);
    }
    properties3[name] = {
      valueType: valueType2,
      enumValues,
      schema: validation5,
      formulaPaths: workflowMarkedPaths(definition2, name, "isFormula"),
      flowExpressionPaths: workflowMarkedPaths(definition2, name, "isFlowExpr"),
      emailExpressionPaths: workflowMarkedPaths(definition2, name, "isEmailExpr"),
      guidPaths: workflowMarkedPaths(definition2, name, "isGuid")
    };
  }
  requireValue(required12.every((name) => Object.hasOwn(properties3, name)), "InvalidWorkflowNodeContract", path);
  return { type: type3, required: required12, properties: properties3 };
}
function executionSchema(value3, placeholders, draft2) {
  const schema4 = nativeObjectSchema(value3);
  function visit3(node3) {
    if (!record3(node3))
      return;
    if (placeholders && node3.isFormula === true && node3.type === "array")
      node3.minItems = 0;
    for (const key2 of Object.keys(node3))
      if (!standard.has(key2) || draft2 && ["required", "minLength", "minItems", "minProperties"].includes(key2))
        delete node3[key2];
    children(node3, visit3);
  }
  visit3(schema4);
  return schema4;
}
var WorkflowNodeContracts = class {
  resources;
  contracts = /* @__PURE__ */ new Map();
  constructor(resources3) {
    validateResourceContents(resources3);
    this.resources = deepFreeze(structuredClone(resources3));
  }
  get(type3) {
    let contract3 = this.contracts.get(type3);
    if (!contract3) {
      contract3 = deepFreeze(readContract(type3, this.resources));
      this.contracts.set(type3, contract3);
    }
    return contract3;
  }
  evaluate(type3, values3, options = {}) {
    return evaluatePropertyContract(type3, values3, this.get(type3), options);
  }
};
function evaluateWorkflowNodePropertySchemas(type3, values3, resources3, options = {}) {
  return new WorkflowNodeContracts(resources3).evaluate(type3, values3, options);
}
function evaluatePropertyContract(type3, values3, contract3, options) {
  assertJson(values3);
  const properties3 = object(values3, "properties");
  const errors = [];
  const add = (message2, propertyPointer = "") => {
    errors.push(message2);
    options.onIssue?.(message2, propertyPointer);
  };
  const pointer2 = (property7) => "/" + property7.replaceAll("~", "~0").replaceAll("/", "~1");
  if (!options.draft) {
    for (const name of contract3.required)
      if (!Object.hasOwn(properties3, name))
        add(`Workflow node '${type3}' requires property '${name}'.`, pointer2(name));
  }
  if (type3 === "AI" && Object.hasOwn(properties3, "outputVariables") && Object.hasOwn(properties3, "type") && properties3.type !== "agent")
    add("Workflow node 'AI' property 'outputVariables' is valid only when property 'type' is 'agent'.");
  if (type3 === "AzureOpenAI") {
    if (properties3.type === "img") {
      if (!record3(properties3.image))
        add("Workflow node 'AzureOpenAI' image mode requires property 'image'.");
      if (properties3.showImage !== true)
        add("Workflow node 'AzureOpenAI' image mode requires property 'showImage' to be true.");
      if (properties3.showFile !== false)
        add("Workflow node 'AzureOpenAI' image mode requires property 'showFile' to be false.");
    } else if (properties3.type === "chat" && properties3.showImage === true)
      add("Workflow node 'AzureOpenAI' chat mode requires property 'showImage' to be false.");
  }
  for (const [name, value3] of Object.entries(properties3)) {
    const property7 = contract3.properties[name];
    if (!property7)
      continue;
    const result3 = compileNativeJsonSchema(executionSchema(property7.schema, options.allowFormulaPlaceholders === true, options.draft === true)).evaluateList(value3);
    if (!result3.valid)
      add(`Workflow node '${type3}' property '${name}' is invalid: ${[...new Set(result3.diagnostics.flatMap((detail) => Object.values(detail.errors)))].join("; ") || "value does not match its nested Schema."}`, pointer2(name));
  }
  if (type3 === "Loop") {
    const source3 = properties3.loopValue, configured = record3(source3) && (typeof source3.value === "string" ? !!source3.value.trim() : Array.isArray(source3.value) ? !!source3.value.length : source3.value !== null && source3.value !== void 0);
    if (!options.draft || configured) {
      if (properties3.loopType === "list" && !(record3(source3) && source3.prefix === "__variables_" && !Object.hasOwn(source3, "type") && typeof source3.value === "string" && !!source3.value.trim()))
        add("Workflow node 'Loop' with loopType 'list' requires loopValue.prefix '__variables_' and a non-empty Workflow list-variable ID string in loopValue.value; loopValue.type and Formula expressions are not supported.");
      else if (["number", "values"].includes(String(properties3.loopType)) && !(record3(source3) && !Object.hasOwn(source3, "prefix") && source3.type === 2 && Array.isArray(source3.value)))
        add(`Workflow node 'Loop' with loopType '${properties3.loopType}' requires loopValue.type 2 and a Yeeflow Calculation expression array in loopValue.value.`);
    }
  }
  const paths3 = [...new Set(Object.values(contract3.properties).flatMap((p) => p.formulaPaths))];
  for (const path of paths3.filter((p) => p === "variablesetting[].value"))
    if (workflowPathValues(values3, path).some((v) => !Array.isArray(v.value)))
      add(`Workflow node '${type3}' formula path '${path}' must be a Formula token array. Use [] as the temporary placeholder; do not wrap it in {type:2,value:[...]}.`);
  const emptyFormulaPaths = [...new Set(paths3.flatMap((p) => workflowPathValues(values3, p)).filter((v) => Array.isArray(v.value) && !v.value.length).map((v) => v.path))].sort();
  return { valid: errors.length === 0, errors, emptyFormulaPaths };
}

// dist/core/domains/workflow/node-values.js
function workflowPositiveDecimal(value3) {
  if (typeof value3 !== "string")
    return false;
  let text58 = value3.trim(), negative = false;
  if (/^[+-]/.test(text58)) {
    negative = text58[0] === "-";
    text58 = text58.slice(1);
  } else if (/[+-]$/.test(text58)) {
    negative = text58.endsWith("-");
    text58 = text58.slice(0, -1).trimEnd();
  }
  if (negative || !/^(?:[0-9][0-9,]*(?:\.[0-9]*)?|\.[0-9]+)$/.test(text58))
    return false;
  const [whole, fraction = ""] = text58.replaceAll(",", "").split("."), coefficient = BigInt((whole || "0") + fraction);
  const maximum2 = 79228162514264337593543950335n;
  for (let scale = Math.min(28, fraction.length); scale >= 0; scale--) {
    const divisor = 10n ** BigInt(fraction.length - scale), quotient = coefficient / divisor, remainder = coefficient % divisor;
    const rounded = quotient + (remainder * 2n > divisor || remainder * 2n === divisor && quotient % 2n === 1n ? 1n : 0n);
    if (rounded <= maximum2)
      return rounded > 0n;
  }
  return false;
}

// dist/core/domains/workflow/node-semantics.js
var record4 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var str2 = (v) => typeof v === "string" ? v : void 0;
var blank2 = (v) => typeof v !== "string" || !v.trim();
var digits = (v) => typeof v === "string" && /^[0-9]+$/.test(v);
var zeroGuid = "00000000-0000-0000-0000-000000000000";
function taskAssignments(alias2, path, assignments, errors) {
  assignments.forEach((row, i) => {
    const prefix4 = `Element '${alias2}': ${path}[${i}]`;
    if (!record4(row)) {
      errors.push(`${prefix4} must be an object.`);
      return;
    }
    const type3 = str2(row.type), method = str2(row.method);
    if (!["user", "position"].includes(type3 ?? "")) {
      errors.push(`${prefix4}.type must be 'user' or 'position'.`);
      return;
    }
    const methods2 = type3 === "user" ? ["direct", "expression"] : ["position", "positionorg", "positionorgexpr", "positionloc", "positionlocexpr"];
    if (!methods2.includes(method ?? "")) {
      errors.push(`${prefix4} has invalid type/method combination '${type3}/${method ?? "<missing>"}'.`);
      return;
    }
    if (blank2(row.title))
      errors.push(`${prefix4}.title must be populated.`);
    if (type3 === "user" && method === "expression" && blank2(row.value))
      errors.push(`Element '${alias2}': expression assignment path '${path}[${i}].value' must be populated through workflow_nodes_delegate_expression.`);
    else if (type3 === "user" && method === "direct" && !digits(row.value))
      errors.push(`Element '${alias2}': direct assignment path '${path}[${i}].value' must contain a user ID made only of decimal digits.`);
    else if (type3 === "position" && !digits(row.position))
      errors.push(`Element '${alias2}': position assignment path '${path}[${i}].position' must contain a position ID made only of decimal digits.`);
    else if (type3 === "position" && ["positionorg", "positionloc"].includes(method) && !digits(row.value))
      errors.push(`Element '${alias2}': fixed position assignment method '${method}' requires '${path}[${i}].value' to contain a ${method === "positionorg" ? "organization" : "location"} ID made only of decimal digits.`);
    else if (type3 === "position" && ["positionorgexpr", "positionlocexpr"].includes(method) && blank2(row.value))
      errors.push(`Element '${alias2}': position assignment method '${method}' requires '${path}[${i}].value'.`);
  });
}
function workflowTaskFormReferenceErrors(type3, properties3, context3) {
  if (!["StartNoneEvent", "CandidateTask", "MultiAssignmentTask"].includes(type3))
    return [];
  const prefix4 = `Workflow node '${type3}' property 'taskurl'`;
  if (!context3)
    return [`${prefix4} cannot be verified because the workflow Context Frame is missing.`];
  if (type3 === "StartNoneEvent" && context3.workflowType !== 2)
    return Object.hasOwn(properties3, "taskurl") && properties3.taskurl !== "" ? ["Workflow node 'StartNoneEvent' must not define 'taskurl' for a Data List or Scheduled workflow; these workflow types start without a request Form."] : [];
  if (!Object.hasOwn(properties3, "taskurl"))
    return [`${prefix4} is required and must reference an existing Form GUID.`];
  const raw3 = str2(properties3.taskurl), value3 = raw3 === void 0 ? void 0 : trimBuilderWhitespace(raw3);
  if (!value3)
    return [`${prefix4} must not be empty.`];
  const parsed = parseNativeGuidExact(value3, "D");
  if (parsed === null)
    return [`${prefix4} must be a GUID in D format for an existing Workflow Form; a Data List Form LayoutID is not valid here.`];
  if (parsed === zeroGuid)
    return [`${prefix4} must not be the all-zero GUID.`];
  const form4 = context3.pages.find((page2) => parseNativeGuidExact(page2.id, "D") === parsed);
  if (!form4)
    return [`${prefix4} must reference an existing Form GUID from the workflow Context Frame; '${value3}' was not found.`];
  const role2 = type3 === "StartNoneEvent" ? 1 : 2;
  return form4.type === role2 ? [] : [`${prefix4} must reference a ${role2 === 1 ? "request" : "task"} Form (type = ${role2}); '${value3}' has type=${form4.type}.`];
}
function workflowNodeSemanticErrors(node3, contract3, alias2 = node3.id, context3, requiredExpressionTargets = context3?.requiredExpressionTargets ?? []) {
  const type3 = node3.stencil.id, properties3 = node3.properties, errors = workflowTaskFormReferenceErrors(type3, properties3, context3).map((e) => `Element '${alias2}': ${e}`);
  if (type3 === "HttpRequest") {
    if (properties3.requesttype === "url" && blank2(properties3.httpaddress) && !requiredExpressionTargets.includes(`${alias2}:httpaddress`))
      errors.push(`Element '${alias2}': HttpRequest with requesttype 'url' requires a non-empty httpaddress.`);
    if (properties3.requesttype === "connection") {
      for (const name of ["connectionId", "userConnectionId"])
        if (blank2(properties3[name]))
          errors.push(`Element '${alias2}': HttpRequest with requesttype 'connection' requires a non-empty ${name}.`);
    }
  }
  if (type3 === "MailTask") {
    for (const name of ["to", "subject", "html"])
      if (blank2(properties3[name]))
        errors.push(`Element '${alias2}': MailTask property '${name}' must be non-empty.`);
  }
  if (["CandidateTask", "MultiAssignmentTask"].includes(type3)) {
    const assignments = properties3.usertaskassignment;
    if (type3 === "CandidateTask" && (!Array.isArray(assignments) || !assignments.length))
      errors.push(`Element '${alias2}': CandidateTask requires a non-empty eligible candidate pool in 'usertaskassignment'.`);
    else if (Array.isArray(assignments))
      taskAssignments(alias2, "usertaskassignment", assignments, errors);
    if (properties3.duedatetype === "express" && blank2(properties3.duedateexpress))
      errors.push(`Element '${alias2}': duedateexpress must be populated through workflow_nodes_delegate_expression when duedatetype is 'express'.`);
  }
  const seen = /* @__PURE__ */ new Set();
  for (const path of new Set(Object.values(contract3.properties).flatMap((p) => p.guidPaths)))
    for (const item3 of workflowPathValues(properties3, path)) {
      const parsed = typeof item3.value === "string" ? parseNativeGuidExact(item3.value, "D") : null;
      if (parsed === null || parsed === zeroGuid)
        errors.push(`Element '${alias2}': GUID path '${path}' must contain a non-zero GUID.`);
      else if (seen.has(parsed))
        errors.push(`Element '${alias2}': GUID values at Schema-marked paths must be unique; duplicate '${parsed}'.`);
      else
        seen.add(parsed);
    }
  if (type3 === "MultiAssignmentTask" && Array.isArray(properties3.notifyrules))
    properties3.notifyrules.forEach((rule2, i) => {
      if (!record4(rule2))
        return;
      const prefix4 = `Element '${alias2}': notifyrules[${i}]`, action2 = str2(rule2.actiontype), date3 = rule2.actiondate;
      if (!record4(date3) || !["0", "-1", "1"].includes(str2(date3.relative) ?? ""))
        errors.push(`${prefix4}.actiondate.relative must be '0', '-1', or '1'.`);
      else if (date3.relative !== "0" && (!workflowPositiveDecimal(date3.value) || !["day", "hour", "minute"].includes(str2(date3.type) ?? "")))
        errors.push(`${prefix4}.actiondate requires a positive value and day/hour/minute type for relative offsets.`);
      if (action2 === "1") {
        for (const field3 of ["from", "subject", "content"])
          if (blank2(rule2[field3]))
            errors.push(`${prefix4}.${field3} must be populated for a reminder action.`);
        if (!Array.isArray(rule2.to) || !rule2.to.length)
          errors.push(`${prefix4}.to must contain at least one recipient for a reminder action.`);
        else
          taskAssignments(alias2, `notifyrules[${i}].to`, rule2.to, errors);
      } else if (action2 === "0") {
        const allowed2 = properties3.tasktype === "complete" ? ["Completed"] : ["Approved", "Rejected"];
        if (!allowed2.includes(str2(rule2.content) ?? ""))
          errors.push(`${prefix4}.content must be one of ${allowed2.join(", ")} for automatic processing.`);
      } else
        errors.push(`${prefix4}.actiontype must be '0' or '1'.`);
    });
  return errors;
}

// dist/core/domains/workflow/node-references.js
var record5 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
function workflowLoopVariableReferenceErrors(type3, properties3, variables6) {
  const source3 = properties3.loopValue;
  if (type3 !== "Loop" || properties3.loopType !== "list" || !record5(source3) || typeof source3.value !== "string" || !source3.value.trim() || !variables6)
    return [];
  const id11 = source3.value, variable5 = variables6.basic.find((item3) => item3.id === id11);
  if (variable5?.type === "list")
    return [];
  const reference = variables6.listref.find((item3) => item3.id === id11);
  if (reference) {
    const owners = variables6.basic.filter((item3) => item3.type === "list" && item3.value === reference.id).map((item3) => item3.id);
    const hint = owners.length ? `Use its owning basic Workflow list variable ID '${owners.join("' or '")}'.` : "Use the owning basic Workflow list variable ID.";
    return [`Loop.loopValue.value '${id11}' is a listref schema ID, not a runtime Workflow list variable. ${hint}`];
  }
  return [`Loop.loopValue.value '${id11}' does not identify a basic Workflow variable of type 'list'.`];
}
function workflowExplicitLoopSourceErrors(type3, properties3) {
  if (type3 !== "Loop")
    return [];
  const missing2 = ["loopType", "loopValue"].filter((name) => !Object.hasOwn(properties3, name));
  return missing2.length ? [`Workflow node 'Loop' requires explicit ${missing2.join(" and ")} ${missing2.length === 1 ? "property" : "properties"}. Default samples do not provide a runnable iteration source.`] : [];
}
function workflowDocumentReferenceErrors(type3, properties3, approvedRequest) {
  if (type3 !== "GenerateDocument" || !Array.isArray(properties3.templateFiles))
    return [];
  const ids = (labels2) => new Set([...approvedRequest.matchAll(new RegExp(`(?:${labels2.join("|")})[^0-9]{0,40}([1-9][0-9]{5,})`, "gi"))].map((match2) => match2[1]));
  const listSetIds = ids(["(?<![A-Za-z0-9])ListSet\\s*ID(?![A-Za-z0-9])"]);
  const listIds = ids(["(?<![A-Za-z0-9])List\\s*ID(?![A-Za-z0-9])"]);
  const dataIds = ids(["(?<![A-Za-z0-9])ListData\\s*ID(?![A-Za-z0-9])", "文档项\\s*ID", "path\\.selected", "(?<![A-Za-z0-9])selected(?![A-Za-z0-9])"]);
  if (properties3.templateFiles.length && (!listSetIds.size || !listIds.size || !dataIds.size))
    return ["GenerateDocument template references require authoritative ListSetID, ListID and ListDataID in the approved request. Leave templateFiles empty for an incomplete Designer draft; never copy sample references."];
  for (let i = 0; i < properties3.templateFiles.length; i++) {
    const template = properties3.templateFiles[i];
    if (!record5(template))
      continue;
    const checks = [
      [record5(template.list) ? template.list.ListSetID : void 0, listSetIds, `templateFiles[${i}].list.ListSetID`],
      [record5(template.list) ? template.list.ListID : void 0, listIds, `templateFiles[${i}].list.ListID`],
      [record5(template.path) ? template.path.selected : void 0, dataIds, `templateFiles[${i}].path.selected`]
    ];
    for (const [value3, approved, path] of checks)
      if (typeof value3 !== "string" || !approved.has(value3))
        return [`GenerateDocument ${path} must exactly match an authoritative ID from the approved request. Received '${typeof value3 === "string" ? value3 : ""}'; expected one of: ${[...approved].sort().join(", ")}. Copy the ID verbatim; do not insert, remove, shorten, or retype digits.`];
  }
  return [];
}
function workflowDirectFlowReferenceErrors(conditions, variables6, insideLoopBody, workflowType, owningListFields) {
  if (!variables6 || !Array.isArray(conditions))
    return [];
  for (let i = 0; i < conditions.length; i++) {
    const condition = conditions[i];
    if (!record5(condition) || !record5(condition.left) || condition.left.type !== 1 || !record5(condition.left.value) || condition.left.value.exprType !== "list_field")
      continue;
    const reference = condition.left.value, id11 = typeof reference.id === "string" ? reference.id : "", prop = typeof reference.prop === "string" ? reference.prop : "";
    if (variables6.listref.some((item3) => item3.id === id11))
      return [`SequenceFlow conditioninfo[${i}].left uses listref ID '${id11}' as a direct list field. A listref is a schema identity, not a runtime variable or field identity. ${insideLoopBody ? `Use a type 2 Formula placeholder and delegate the current Loop item field 'LoopItem.${prop}' through FormulaAgent.` : "Use the exact context-confirmed field identity or a Formula expression."}`];
    const owner = variables6.listref.find((item3) => item3.fields.some((field3) => field3.id === id11 || field3.id === prop));
    if (insideLoopBody && owner) {
      const field3 = owner.fields.find((field4) => field4.id === id11 || field4.id === prop);
      return [`SequenceFlow conditioninfo[${i}].left references Workflow list field '${field3.id}' inside a LoopBody. Current Loop item fields must use a type 2 Formula placeholder and FormulaAgent with 'LoopItem.${field3.id}', not a type 1 list_field reference.`];
    }
    if (workflowType === 1) {
      if (!owningListFields)
        return [`SequenceFlow conditioninfo[${i}].left requires fields from the owning Data List context.`];
      if (!owningListFields.some((field3) => field3.InternalName === id11 && field3.FieldName === prop))
        return [`SequenceFlow conditioninfo[${i}].left references an unknown Data List field (id '${id11}', prop '${prop}'). Copy id from InternalName and prop from FieldName of the same field.`];
    }
  }
  return [];
}
function workflowScopedSequenceFlows(nodes2, insideLoopBody = false) {
  return nodes2.flatMap((node3) => [
    ...node3.stencil.id === "SequenceFlow" ? [{ node: node3, insideLoopBody }] : [],
    ...workflowScopedSequenceFlows(node3.children ?? [], insideLoopBody || node3.stencil.id === "LoopBody")
  ]);
}

// dist/core/domains/workflow/node-validation.js
var ordinal = (a, b) => a < b ? -1 : a > b ? 1 : 0;
function workflowPositionConflicts(nodes2, aliases4 = {}) {
  const positions = /* @__PURE__ */ new Map();
  for (const node3 of nodes2)
    if (node3.stencil.id !== "SequenceFlow" && node3.position?.x !== void 0 && node3.position.y !== void 0) {
      const { x, y } = node3.position, key2 = JSON.stringify([x, y]);
      if (!positions.has(key2))
        positions.set(key2, { x, y, nodes: [] });
      positions.get(key2).nodes.push({ alias: aliases4[node3.id] ?? node3.id, id: node3.id, type: node3.stencil.id });
    }
  return [...positions.values()].filter((item3) => item3.nodes.length > 1).sort((a, b) => a.x - b.x || a.y - b.y).map((item3) => ({ ...item3, nodes: item3.nodes.sort((a, b) => ordinal(a.alias, b.alias)) }));
}
function evaluateWorkflowNodeFinalStages(elements2, resources3, context3, state2 = {}, onNodeIssue) {
  const aliases4 = state2.aliasesById ?? {}, formulaFailures = state2.formulaFailures ?? {}, expressionFailures = state2.expressionFailures ?? {};
  const warnings = [...Object.entries(formulaFailures), ...Object.entries(expressionFailures)].sort(([a], [b]) => ordinal(a, b)).map(([target6, failure]) => `Delegation for '${target6}' failed with ${failure.code}: ${failure.message}`);
  const topology = evaluateWorkflowTopology(elements2, aliases4, state2.requiredNodeTypes), descendants = workflowGraphElements(elements2);
  if (descendants.some((node3) => !node3.id?.trim() || !node3.resourceid?.trim() || node3.id !== node3.resourceid) || new Set(descendants.map((node3) => node3.id)).size !== descendants.length)
    return { valid: false, errors: topology.errors, warnings, positionConflicts: [] };
  const nodes2 = elements2.filter((node3) => node3.stencil.id !== "SequenceFlow"), flows = elements2.filter((node3) => node3.stencil.id === "SequenceFlow");
  const contracts = new WorkflowNodeContracts(resources3);
  const errors = nodes2.flatMap((node3) => workflowLoopVariableReferenceErrors(node3.stencil.id, node3.properties, context3?.variables));
  for (const flow of workflowScopedSequenceFlows(elements2))
    errors.push(...workflowDirectFlowReferenceErrors(flow.node.properties.conditioninfo ?? [], context3?.variables, flow.insideLoopBody, context3?.workflowType, context3?.owningListFields));
  for (const node3 of nodes2.filter((node4) => node4.stencil.id === "ContentList" && ["edit", "remove"].includes(String(node4.properties.type))))
    if (!Array.isArray(node3.properties.wheres) || !node3.properties.wheres.length)
      errors.push(`ContentList '${aliases4[node3.id] ?? node3.id}' with operation '${node3.properties.type}' requires at least one wheres condition configured through data_filter_configure.`);
  errors.push(...topology.errors);
  for (const [nodeIndex, node3] of elements2.entries()) {
    const addNodeError = (hint, path = "") => {
      errors.push(hint);
      onNodeIssue?.({ nodeIndex, nodeId: node3.id, nodeType: node3.stencil.id, path: `/childshapes/${nodeIndex}${path}`, hint }, errors.length - 1);
    };
    const alias2 = aliases4[node3.id] ?? node3.id;
    let contract3;
    try {
      contract3 = contracts.get(node3.stencil.id);
    } catch (error2) {
      if (!(error2 instanceof ProtocolError) || error2.code !== "MissingWorkflowResource")
        throw error2;
      addNodeError(`Element '${alias2}' could not load Schema '${node3.stencil.id}': Schema for workflow node '${node3.stencil.id}' was not found.`);
      continue;
    }
    const properties3 = Object.fromEntries(Object.entries(node3.properties).filter(([name]) => Object.hasOwn(contract3.properties, name)));
    const result3 = contracts.evaluate(node3.stencil.id, properties3, {
      allowFormulaPlaceholders: Object.keys(formulaFailures).some((target6) => target6.startsWith(alias2 + ":")),
      onIssue: (hint, path) => addNodeError(`Element '${alias2}': ${hint}`, "/properties" + path)
    });
    for (const path of result3.emptyFormulaPaths)
      if (!Object.hasOwn(formulaFailures, `${alias2}:${path}`))
        addNodeError(`Element '${alias2}': formula path '${path.replace(/\[\d+\]/g, "[]")}' must be populated through workflow_nodes_delegate_formula.`, "/properties" + path.replace(/\[(\d+)\]/g, ".$1").split(".").map((segment) => "/" + segment).join(""));
    for (const hint of workflowNodeSemanticErrors(node3, contract3, alias2, context3, state2.requiredExpressionTargets ?? context3?.requiredExpressionTargets ?? []))
      addNodeError(hint);
  }
  for (const run of [...state2.pendingFormulaArtifacts ?? []].sort(ordinal))
    errors.push(`Formula Artifact '${run}' is pending and must be applied through workflow_nodes_apply_formula before validation can succeed.`);
  for (const run of [...state2.pendingExpressionArtifacts ?? []].sort(ordinal))
    errors.push(`Expression Artifact '${run}' for '${state2.pendingExpressionTargets?.[run] ?? "its delegated target"}' is pending and must be applied through workflow_nodes_apply_expression before validation can succeed.`);
  for (const target6 of [...state2.requiredExpressionTargets ?? []].sort(ordinal))
    errors.push(`Workflow expression target '${target6}' is required and must be populated through workflow_nodes_delegate_expression before validation can succeed.`);
  return { valid: errors.length === 0, errors, warnings, positionConflicts: workflowPositionConflicts(elements2, aliases4), metrics: { nodeCount: nodes2.length, sequenceFlowCount: flows.length } };
}

// dist/core/embedded-schema.js
var valueFix = "Update the value at this path so it conforms to the embedded JSON Schema.";
var schemaFix = "The validator resource schema must be corrected; this is not necessarily caused by the generated form value.";
function evaluateEmbeddedSchema(schemaText, value3, options = {}) {
  let parsed;
  try {
    parsed = JSON.parse(serializeProviderJsonNode(materializeProviderJson(parseNativeJson(schemaText))));
  } catch (error2) {
    if (error2 instanceof NativeJsonValueError && error2.exceptionType === "InvalidOperationException")
      return [{
        code: "EMBEDDED_SCHEMA_INVALID",
        instancePointer: "",
        message: "The embedded JSON Schema could not be evaluated: " + error2.nativeMessage,
        schemaPointer: null,
        suggestedFix: schemaFix
      }];
    if (!(error2 instanceof NativeJsonParseError))
      throw error2;
    return [{
      code: "EMBEDDED_SCHEMA_INVALID",
      instancePointer: "",
      message: "The embedded JSON Schema is invalid JSON: " + error2.message,
      schemaPointer: null,
      suggestedFix: schemaFix
    }];
  }
  if (parsed === null)
    return [{
      code: "EMBEDDED_SCHEMA_INVALID",
      instancePointer: "",
      message: "The embedded JSON Schema is invalid JSON: Embedded JSON Schema must be a JSON object.",
      schemaPointer: null,
      suggestedFix: schemaFix
    }];
  try {
    const schema4 = nativeObjectSchema(parsed);
    const legacy = JSON.stringify(schema4).includes("#/definitions/") || schema4 !== null && typeof schema4 === "object" && !Array.isArray(schema4) && Object.hasOwn(schema4, "definitions");
    const result3 = compileNativeJsonSchema(schema4, {
      ...options,
      ...legacy ? { defaultDialect: "http://json-schema.org/draft-07/schema#" } : {}
    }).evaluateList(value3);
    if (result3.valid)
      return [];
    const seen = /* @__PURE__ */ new Set(), diagnostics = [];
    for (const detail of result3.diagnostics) {
      const message2 = [...new Set(Object.values(detail.errors))].join("; ");
      if (!message2.trim())
        continue;
      const diagnostic2 = {
        code: "EMBEDDED_SCHEMA_VALUE_INVALID",
        instancePointer: detail.path,
        message: message2,
        schemaPointer: detail.schemaPath,
        suggestedFix: valueFix
      };
      const identity2 = JSON.stringify(diagnostic2);
      if (seen.has(identity2))
        continue;
      seen.add(identity2);
      diagnostics.push(diagnostic2);
      if (diagnostics.length === 20)
        break;
    }
    return diagnostics.length ? diagnostics : [{
      code: "EMBEDDED_SCHEMA_VALUE_INVALID",
      instancePointer: "",
      message: "Value does not match its embedded JSON Schema.",
      schemaPointer: null,
      suggestedFix: "Update this value so it conforms to the embedded JSON Schema."
    }];
  } catch (error2) {
    let message2;
    if (error2 instanceof NativeSchemaBuildError && ["JsonSchemaException", "RefResolutionException"].includes(error2.exceptionType))
      message2 = "The embedded JSON Schema is invalid: " + error2.nativeMessage;
    else
      throw error2;
    return [{ code: "EMBEDDED_SCHEMA_INVALID", instancePointer: "", message: message2, schemaPointer: null, suggestedFix: schemaFix }];
  }
}

// dist/core/domains/form/legacy.js
var record6 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var truthy = (value3) => value3 !== void 0 && value3 !== null && value3 !== false && value3 !== "" && value3 !== 0;
var nativeText2 = (value3) => typeof value3 === "string" ? value3 : JSON.stringify(value3);
var fallback = (value3, defaultValue2) => structuredClone(truthy(value3) ? value3 : defaultValue2);
var aliases = { select: "radio", file: "file-upload", "file-upload-merge": "file-upload", organization: "organization-picker", number_int: "input_number", table: "table-v2" };
var canonicalFormControlType = (type3) => Object.hasOwn(aliases, type3) ? aliases[type3] : type3;
function trackCount(value3) {
  if (!truthy(value3))
    return 3;
  requireValue(typeof value3 === "number" && Number.isInteger(value3) && value3 > 0 && value3 <= 1e3, "CONTROL_LEGACY_INVALID", "Legacy table row and column counts must be positive integers up to 1000.");
  return value3;
}
function upgradeTable(attrs) {
  if (truthy(attrs.ver))
    return;
  const columns = trackCount(attrs["table-col"]), rows5 = trackCount(attrs["table-row"]);
  const border2 = structuredClone(attrs["table-borders"] ?? 63), noBorder = nativeText2(border2) === "0";
  const width = noBorder ? 0 : fallback(attrs["line-width"], 1), style = noBorder ? "none" : nativeText2(fallback(attrs["line-type"], "solid"));
  const widths = Array.isArray(attrs["table-width"]) ? attrs["table-width"] : void 0, heights = Array.isArray(attrs["table-min-height"]) ? attrs["table-min-height"] : void 0;
  attrs.ver = 1;
  attrs.style = {
    "table-text-align": fallback(attrs["table-text-align"], "left"),
    bgcolor: fallback(attrs["background-color"], "inherit"),
    "border-width": [null, { top: structuredClone(width), right: structuredClone(width), bottom: structuredClone(width), left: structuredClone(width) }],
    border: nativeText2(border2),
    "border-type": { solid: "1", double: "2", dotted: "3", dashed: "4" }[style] ?? "0",
    "border-color": fallback(attrs.sketchpicker, "#000000")
  };
  attrs["table-merges"] = structuredClone(attrs["table-merges"] ?? {});
  attrs.columns = { "1": { list: Array.from({ length: columns }, (_, i) => {
    const value3 = widths === void 0 ? Math.trunc(100 / columns) : widths[i];
    return truthy(value3) ? { value: structuredClone(value3), unit: "%" } : null;
  }) } };
  attrs.rows = { "1": { list: Array.from({ length: rows5 }, (_, i) => ({ value: fallback(heights?.[i], 30), unit: "px" })) } };
}
function prepareLegacyFormControlForEdit(source3) {
  assertJson(source3);
  const control = structuredClone(object(source3, "control"));
  requireValue(control.type === void 0 || control.type === null || typeof control.type === "string", "InvalidControlType", "type");
  const type3 = typeof control.type === "string" ? control.type : "", canonical = canonicalFormControlType(type3);
  if (type3 === canonical)
    return control;
  requireValue(record6(control.attrs), "CONTROL_LEGACY_INVALID", `Legacy control '${type3}' must contain attrs.`);
  const attrs = control.attrs;
  control.type = canonical;
  if (type3 === "select")
    attrs.displayStyle = "dropdown";
  else if (type3 === "file") {
    control.displayLabel = false;
    attrs.file_multiple = true;
    attrs.file_upload_type = "uploadAttachment";
  } else if (type3 === "table")
    upgradeTable(attrs);
  return control;
}
function prepareLegacyFormControlForValidation(source3, configurations) {
  const control = prepareLegacyFormControlForEdit(source3);
  if (control.type === "kanban" && record6(control.attrs) && record6(control.attrs.data) && record6(control.attrs.data.list)) {
    const list8 = control.attrs.data.list, appId = list8.AppID;
    if (typeof appId === "string" && /^\d+$/.test(appId) && BigInt(appId) <= 2147483647n)
      list8.AppID = Number(appId);
  }
  if (control.type === "radio" && record6(control.attrs) && Array.isArray(control.attrs.choices))
    control.attrs.choices = control.attrs.choices.map((choice) => record6(choice) && typeof choice.value === "string" ? choice.value : choice);
  if (control.type === "checkbox" && record6(configurations) && record6(configurations.value) && configurations.value.valueType === "array") {
    if (control.value === false)
      delete control.value;
    else if (typeof control.value === "string" || typeof control.value === "number")
      control.value = [String(control.value)];
  }
  return control;
}

// dist/core/domains/form/compact.js
var record7 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var nonblank2 = (value3) => typeof value3 === "string" && !!value3.trim();
var jsonPath = (path, key2) => `${path}['${key2.replace(/'/g, "\\'")}']`;
var error = (code, path, message2, fragment = void 0, schemaPath2 = null, suggestedFix = null) => ({ code, path, message: message2, fragment: fragment === void 0 ? null : structuredClone(fragment), schemaPath: schemaPath2, suggestedFix });
function stringValue2(value3) {
  requireValue(value3 === void 0 || value3 === null || typeof value3 === "string", "InvalidCompactSchemaString", "schema");
  return typeof value3 === "string" ? value3 : void 0;
}
function flag(value3) {
  requireValue(value3 === void 0 || value3 === null || typeof value3 === "boolean", "InvalidCompactSchemaBoolean", "schema");
  return value3 === true;
}
function matches2(value3, type3) {
  switch (type3.toLowerCase()) {
    case "string":
      return typeof value3 === "string" || typeof value3 === "number";
    case "number":
      return typeof value3 === "number";
    case "boolean":
      return typeof value3 === "boolean";
    case "array":
      return Array.isArray(value3);
    case "object":
      return record7(value3);
    case "enum":
      return typeof value3 === "string" || typeof value3 === "number";
    default:
      return false;
  }
}
function at2(value3, pointer2) {
  let current = value3;
  for (const key2 of pointer2.split("/").slice(1).map((part3) => part3.replace(/~1/g, "/").replace(/~0/g, "~"))) {
    if (!record7(current) && !Array.isArray(current))
      return void 0;
    current = Array.isArray(current) ? current[Number(key2)] : current[key2];
  }
  return current;
}
function appendPointer(path, pointer2) {
  const segments2 = pointer2.replace(/^#/, "").split("/").slice(1).filter(Boolean).map((part3) => part3.replace(/~1/g, "/").replace(/~0/g, "~"));
  return path + segments2.map((key2) => /^[+-]?\d+$/.test(key2.trim()) && Number(key2) >= -2147483648 && Number(key2) <= 2147483647 ? `[${key2}]` : jsonPath("", key2)).join("");
}
function embedded(schemaText, value3, path) {
  return evaluateEmbeddedSchema(schemaText, value3).map((issue4) => error(issue4.code, appendPointer(path, issue4.instancePointer), issue4.message, at2(value3, issue4.instancePointer) ?? value3, issue4.schemaPointer, issue4.suggestedFix));
}
function scalar(value3, type3, definition2, path, issues) {
  if (flag(definition2.isFormulaVars) && record7(value3)) {
    const valid2 = ["exprType", "valueType", "id", "type", "name"].every((key2) => nonblank2(value3[key2])) && value3.type === "expr" && ["variable", "list_field", "application", "simple"].includes(String(value3.exprType));
    if (!valid2) {
      issues.push(error("FORMULA_VARIABLE_INVALID", path, "Expected a complete variable, List field, context, instance, or static reference object.", value3));
      return;
    }
    if (type3 === "string")
      return;
  }
  const alternatives = definition2.acceptedValueTypes;
  const valid = Array.isArray(alternatives) ? alternatives.some((name) => typeof name === "string" && (name === "string" ? typeof value3 === "string" : matches2(value3, name))) : matches2(value3, type3);
  if (!valid) {
    const kind3 = Array.isArray(value3) ? "array" : record7(value3) ? "object" : typeof value3 === "boolean" ? String(value3) : typeof value3;
    issues.push(error("VALUE_TYPE_INVALID", path, `Expected '${type3}' but found '${kind3}'.`, value3));
    return;
  }
  if (type3.toLowerCase() === "enum" && record7(definition2.enum)) {
    const actual = JSON.stringify(value3).replace(/^"+|"+$/g, "");
    if (!Object.hasOwn(definition2.enum, actual) && !(Object.hasOwn(definition2.enum, "{LayoutID}") && /^[0-9]+$/.test(actual)))
      issues.push(error("ENUM_VALUE_INVALID", path, `Value '${actual}' is not one of the documented enum values.`, value3));
  }
  const schemaText = definition2.validationSchema !== void 0 && definition2.validationSchema !== null ? JSON.stringify(definition2.validationSchema) : stringValue2(definition2.description);
  if (schemaText?.trimStart().startsWith("{"))
    issues.push(...embedded(schemaText, value3, path));
}
function documentProperties(value3, definitions, path, issues) {
  for (const [key2, item3] of Object.entries(value3)) {
    const definition2 = definitions[key2];
    if (record7(definition2) && item3 !== null)
      validateDefinition(item3, definition2, jsonPath(path, key2), issues);
  }
}
function validateDefinition(value3, definition2, path, issues) {
  if (flag(definition2.validateDeviceSlots)) {
    let slots;
    if (Array.isArray(value3) && value3.length >= 2 && value3.length <= 4 && value3[0] === null)
      slots = value3.slice(1).map((item3, index3) => [`[${index3 + 1}]`, item3]);
    else if (record7(value3) && Object.keys(value3).length > 0 && Object.keys(value3).every((key2) => ["1", "2", "3"].includes(key2)))
      slots = Object.entries(value3).map(([key2, item3]) => [`['${key2}']`, item3]);
    else {
      issues.push(error("DEVICE_VALUE_INVALID", path, "Expected [null, desktopValue, tabletValue, mobileValue] or a device map keyed by 1, 2, 3.", value3));
      return;
    }
    for (const [slot, item3] of slots) {
      if (item3 === null)
        continue;
      if (record7(definition2.responsiveValueSchema))
        issues.push(...embedded(JSON.stringify(definition2.responsiveValueSchema), item3, path + slot));
      else
        scalar(item3, stringValue2(definition2.valueType), definition2, path + slot, issues);
    }
    return;
  }
  if (record7(definition2.properties)) {
    if (!record7(value3)) {
      issues.push(error("VALUE_TYPE_INVALID", path, "Expected an object.", value3));
      return;
    }
    if (Array.isArray(definition2.required)) {
      for (const key2 of definition2.required)
        if (typeof key2 === "string" && (value3[key2] === void 0 || value3[key2] === null))
          issues.push(error("PROPERTY_REQUIRED", jsonPath(path, key2), "Required setting is missing.", value3));
    }
    documentProperties(value3, definition2.properties, path, issues);
    return;
  }
  const type3 = stringValue2(definition2.valueType);
  if (!nonblank2(type3)) {
    issues.push(error("SCHEMA_PROPERTY_INVALID", path, "A property definition must specify properties or valueType.", value3));
    return;
  }
  if (flag(definition2.allowDevice) && Array.isArray(value3)) {
    if (type3.toLowerCase() !== "array")
      value3.forEach((item3, index3) => {
        if (item3 !== null)
          scalar(item3, type3, definition2, `${path}[${index3}]`, issues);
      });
    return;
  }
  scalar(value3, type3, definition2, path, issues);
  if (flag(definition2.validateItems) && record7(definition2.items) && Array.isArray(value3)) {
    const itemDefinition = definition2.items;
    value3.forEach((item3, index3) => item3 !== null ? validateDefinition(item3, itemDefinition, `${path}[${index3}]`, issues) : issues.push(error("VALUE_TYPE_INVALID", `${path}[${index3}]`, "Expected a setting object.")));
  }
}
function schemaReader(source3) {
  const resources3 = structuredClone(source3.resources);
  validateResourceContents(resources3);
  const index3 = new Map(resources3.map((resource8) => [resource8.relativePath.toLowerCase(), resource8]));
  requireValue(index3.size === resources3.length, "AmbiguousControlResourcePath", "resources");
  function read7(path) {
    const resource8 = index3.get(path.toLowerCase());
    if (!resource8)
      return void 0;
    requireValue(resource8.kind === "Schema", "FixedResourceKindMismatch", resource8.relativePath);
    return JSON.parse(resource8.content);
  }
  function resolve3(node3) {
    if (Array.isArray(node3)) {
      node3.forEach(resolve3);
      return;
    }
    if (!record7(node3))
      return;
    if (node3.schemaRef !== void 0 && node3.schemaRef !== null && !record7(node3.schemaRef) && !Array.isArray(node3.schemaRef)) {
      const path = stringValue2(node3.schemaRef);
      requireValue(path.startsWith("schemas/control/shared/") && !path.includes("..") && !path.includes("\\"), "InvalidSharedControlSchemaReference", path);
      const schema4 = read7(path);
      requireValue(record7(schema4), "UnavailableSharedControlSchema", path);
      node3.validationSchema = schema4;
    }
    for (const [key2, child2] of Object.entries(node3))
      if (key2 !== "validationSchema" && child2 !== null)
        resolve3(child2);
  }
  return { read: read7, resolve: resolve3 };
}
function controls(nodes2, path, issues, reader, signal) {
  nodes2.forEach((node3, index3) => {
    signal?.throwIfAborted();
    const location = `${path}[${index3}]`;
    if (!record7(node3)) {
      issues.push(error("CONTROL_MUST_BE_OBJECT", location, "A Form control must be a JSON object.", node3));
      return;
    }
    const type3 = node3.type;
    if (!nonblank2(type3))
      issues.push(error("CONTROL_TYPE_REQUIRED", jsonPath(location, "type"), "A Form control must contain a non-empty type.", node3));
    else {
      const canonical = canonicalFormControlType(type3), schemaPath2 = `schemas/control/${canonical}/schema.json`;
      let schema4;
      try {
        schema4 = reader.read(schemaPath2);
      } catch (exception) {
        if (!(exception instanceof SyntaxError))
          throw exception;
        issues.push(error("CONTROL_SCHEMA_INVALID", location, exception.message, node3));
      }
      if (schema4 !== void 0) {
        if (!record7(schema4))
          issues.push(error("CONTROL_SCHEMA_INVALID", location, "The control schema must be a JSON object.", node3));
        else {
          reader.resolve(schema4);
          if (Array.isArray(schema4.control_types) && !schema4.control_types.some((item3) => stringValue2(item3)?.toLowerCase() === canonical.toLowerCase()))
            issues.push(error("CONTROL_TYPE_MISMATCH", jsonPath(location, "type"), `Control type '${type3}' is not supported by schema '${schemaPath2}'.`, type3));
          if (record7(schema4.configurations)) {
            let compatible2 = true;
            try {
              documentProperties(prepareLegacyFormControlForValidation(node3, schema4.configurations), schema4.configurations, location, issues);
            } catch (exception) {
              if (!(exception instanceof ProtocolError) || exception.code !== "CONTROL_LEGACY_INVALID")
                throw exception;
              issues.push(error("CONTROL_LEGACY_INVALID", location, exception.path, node3));
              compatible2 = false;
            }
            if (compatible2 && Array.isArray(node3.children) && node3.children.length > 0 && schema4.configurations.children == null)
              issues.push(error("CONTROL_CHILDREN_UNSUPPORTED", jsonPath(location, "children"), `Control type '${type3}' does not support children.`));
          }
        }
      }
    }
    if (Array.isArray(node3.children))
      controls(node3.children, jsonPath(location, "children"), issues, reader, signal);
    else if (node3.children !== void 0 && node3.children !== null)
      issues.push(error("CONTROL_CHILDREN_MUST_BE_ARRAY", jsonPath(location, "children"), "A control children property must be an array.", node3.children));
  });
}
function validateCompactWorkflowForm(value3, source3, isNew = false, signal) {
  signal?.throwIfAborted();
  assertJson(value3);
  const issues = [];
  if (!record7(value3))
    return { valid: false, issues: [error("FORM_MUST_BE_OBJECT", "$", "The Form definition must be a JSON object.")] };
  const form4 = normalizeNewFormDefinition(value3, isNew), reader = schemaReader(source3);
  let schema4;
  try {
    schema4 = reader.read("schemas/workflow/form/schema.json");
  } catch (exception) {
    if (!(exception instanceof SyntaxError))
      throw exception;
    return { valid: false, issues: [error("FORM_SCHEMA_INVALID", "$", exception.message)] };
  }
  if (schema4 === void 0)
    return { valid: false, issues: [error("FORM_SCHEMA_NOT_FOUND", "$", "Workflow Form schema 'schemas/workflow/form/schema.json' was not found.")] };
  if (!record7(schema4) || !record7(schema4.configurations))
    return { valid: false, issues: [error("FORM_SCHEMA_INVALID", "$", !record7(schema4) ? "The Form schema must be a JSON object." : "The Form schema must contain a configurations object.")] };
  documentProperties(form4, schema4.configurations, "$", issues);
  if (record7(form4.formdef)) {
    if (Array.isArray(form4.formdef.children))
      controls(form4.formdef.children, "$.formdef.children", issues, reader, signal);
    else if (form4.formdef.children !== void 0 && form4.formdef.children !== null)
      issues.push(error("FORM_CHILDREN_MUST_BE_ARRAY", "$.formdef.children", "The Form definition children property must be an array.", form4.formdef.children));
  }
  signal?.throwIfAborted();
  return { valid: issues.length === 0, issues };
}
function validateCompactFormProperty(value3, definition2, path) {
  assertJson(value3);
  assertJson(definition2);
  const issues = [];
  if (value3 !== null)
    validateDefinition(value3, object(definition2, "definition"), path, issues);
  return { valid: issues.length === 0, issues };
}
function validateCompactControlSubtree(value3, source3, signal) {
  signal?.throwIfAborted();
  assertJson(value3);
  const issues = validateFormControlStructure([value3], "$", true).map((message2) => error("CONTROL_STRUCTURE_INVALID", "$", message2));
  controls([structuredClone(value3)], "$", issues, schemaReader(source3), signal);
  return { valid: issues.length === 0, issues };
}

// dist/core/domains/form/native-text.js
var trimNativeFormText = trimBuilderWhitespace;
var hasNativeFormText = (value3) => typeof value3 === "string" && !isBuilderWhitespace(value3);

// dist/core/domains/form/mutation-primitives.js
var record8 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var FormMutationError = class extends Error {
  code;
  details;
  constructor(message2, code, details, detailsRaw) {
    super(message2);
    this.code = code;
    this.details = details;
    if (detailsRaw !== void 0)
      Object.defineProperty(this, "detailsRaw", { value: detailsRaw, enumerable: false });
  }
};
function requireFormMutation(condition, message2) {
  if (!condition)
    throw new FormMutationError(message2);
}
function formPointerSegments(pointer2) {
  requireFormMutation(hasNativeFormText(pointer2) && pointer2.startsWith("/") && !pointer2.split("/").slice(1).some((key2) => !key2), `'${pointer2}' is not a valid non-root JSON Pointer. (Parameter 'pointer')`);
  return pointer2.slice(1).split("/").map((key2) => key2.replace(/~1/g, "/").replace(/~0/g, "~"));
}
function formPointerParent(value3, parts2) {
  let current = value3;
  for (const key2 of parts2.slice(0, -1)) {
    current[key2] ??= {};
    if (!record8(current[key2]))
      throw new Error("The node must be of type 'JsonObject'.");
    current = current[key2];
  }
  return { parent: current, key: parts2.at(-1) };
}
function formPointerSet(value3, pointer2, replacement) {
  const parts2 = formPointerSegments(pointer2);
  requireFormMutation(replacement !== null, "JSON Pointer value must be valid JSON.");
  const { parent, key: key2 } = formPointerParent(value3, parts2);
  parent[key2] = structuredClone(replacement);
}
function formPointerSetNode(value3, pointer2, replacement) {
  const { parent, key: key2 } = formPointerParent(value3, formPointerSegments(pointer2));
  requireFormMutation(replacement !== null, "Object reference not set to an instance of an object.");
  parent[key2] = structuredClone(replacement);
}

// dist/core/domains/form/actions.js
var record9 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var requireAction = (condition, message2) => {
  if (!condition)
    throw new FormMutationError(message2);
};
function readForm(value3) {
  assertJson(value3);
  requireAction(record9(value3), "Form definition must contain a JSON object.");
  const definition2 = structuredClone(value3);
  const root2 = record9(definition2.formDef) ? definition2.formDef : record9(definition2.formdef) ? definition2.formdef : Array.isArray(definition2.children) ? definition2 : void 0;
  requireAction(root2, "Form definition must contain a formDef/formdef object or a root children array.");
  return { definition: definition2, root: root2 };
}
function requiredString(value3, property7, description) {
  const text58 = value3[property7];
  requireAction(hasNativeFormText(text58), `${description} must contain a non-empty ${property7}.`);
  return text58;
}
function nodeString(value3) {
  if (value3 == null)
    return null;
  if (typeof value3 === "string")
    return value3;
  if (record9(value3) || Array.isArray(value3))
    throw new FormMutationError("The node must be of type 'JsonValue'.");
  const kind3 = typeof value3 === "number" ? "Number" : value3 ? "True" : "False";
  throw new FormMutationError(`An element of type '${kind3}' cannot be converted to a 'System.String'.`);
}
function nodeInt(value3) {
  if (value3 == null)
    return null;
  if (typeof value3 === "number" && Number.isInteger(value3) && value3 >= -2147483648 && value3 <= 2147483647)
    return value3;
  if (record9(value3) || Array.isArray(value3))
    throw new FormMutationError("The node must be of type 'JsonValue'.");
  const kind3 = typeof value3 === "string" ? "String" : typeof value3 === "number" ? "Number" : value3 ? "True" : "False";
  throw new FormMutationError(`An element of type '${kind3}' cannot be converted to a 'System.Int32'.`);
}
function findControl(root2, id11) {
  if (root2.children == null)
    throw new FormMutationError("Form definition must contain a children array.");
  if (!Array.isArray(root2.children))
    throw new FormMutationError("The node must be of type 'JsonArray'.");
  const visit3 = (node3) => {
    if (Array.isArray(node3)) {
      for (const child2 of node3) {
        const found = visit3(child2);
        if (found)
          return found;
      }
    } else if (record9(node3)) {
      if (node3.id === id11)
        return node3;
      if (Array.isArray(node3.children))
        return visit3(node3.children);
    }
  };
  return visit3(root2.children);
}
function findAction(root2, id11) {
  if (root2.actions == null)
    return void 0;
  if (!Array.isArray(root2.actions))
    throw new FormMutationError("The node must be of type 'JsonArray'.");
  return root2.actions.find((action2) => record9(action2) && nodeString(action2.id) === id11);
}
function validateUsages(definition2, root2, usages) {
  const formType = nodeInt(definition2.type), seen = /* @__PURE__ */ new Set();
  for (const usage of usages) {
    const key2 = `${usage.type}:${usage.objectId}:${usage.attrPath}`;
    requireAction(!seen.has(key2), "Duplicate Action usage target.");
    seen.add(key2);
    if (usage.type === "form") {
      requireAction(!(nodeInt(definition2.pagetype) === 3 && usage.attrPath.endsWith("/onReject")), "Public Form Action usage path '/formAction/onReject' is not supported.");
      const prefix4 = record9(definition2.formdef) || record9(definition2.formDef) ? "/formdef" : "";
      requireAction(["onLoad", "onSubmit", "onReject"].some((event) => usage.attrPath === `${prefix4}/formAction/${event}`), `Form Action usage path '${usage.attrPath}' is not supported.`);
      if (record9(definition2.formdef)) {
        if (usage.attrPath.endsWith("/onReject"))
          requireAction(formType === 2, "Form onReject Action usage is supported only for Approval forms (type 2).");
        else
          requireAction(formType != null && [1, 2, 3].includes(formType), "Form onLoad and onSubmit Action usages are supported only for request, approval, or public forms.");
      }
    } else {
      requireAction(findControl(root2, usage.objectId), `Form control '${usage.objectId}' was not found.`);
      const property7 = usage.attrPath.split("/").filter(Boolean).at(-1);
      requireAction(property7, "Control Action usage attrPath must be a JSON Pointer.");
      requireAction(usage.attrPath.startsWith("/attrs/") && ["control_event_rule", "input_change_action", "control_action"].includes(property7), `Control Action usage path '${usage.attrPath}' is not a supported Action-reference property.`);
    }
  }
}
function parseUsages(value3) {
  if (value3 === void 0)
    return [];
  requireAction(Array.isArray(value3), "usages must be an array.");
  const usages = value3;
  requireAction(usages.length <= 20, "usages cannot contain more than 20 references.");
  return usages.map((item3) => {
    requireAction(record9(item3) && (item3.type === "form" || item3.type === "control") && hasNativeFormText(item3.attrPath), "Each usage must contain type and attrPath; control usages must also contain objectId.");
    const usage = item3;
    if (usage.type === "control")
      requireAction(hasNativeFormText(usage.objectId), "Control usage must contain a non-empty objectId.");
    return {
      type: usage.type,
      objectId: usage.type === "control" ? trimNativeFormText(usage.objectId) : "",
      attrPath: trimNativeFormText(usage.attrPath)
    };
  });
}
function prepareFormAction(value3, operation, requirement, actionId, usages) {
  requireAction(["create", "update", "delete"].includes(operation), "request must contain operation ('create', 'update', or 'delete').");
  const id11 = hasNativeFormText(actionId) ? trimNativeFormText(actionId) : null;
  if (operation !== "create")
    requireAction(id11 !== null, `actionId is required for ${operation}.`);
  if (operation === "update")
    requireAction(isNativeGuid(id11), "actionId must be a GUID for update.");
  if (operation === "create")
    requireAction(id11 === null, "actionId must be omitted for create.");
  if (operation !== "delete")
    requireAction(hasNativeFormText(requirement) && requirement.length <= 2e4, "requirement must be non-empty and no longer than 20000 characters.");
  const resolved = parseUsages(usages), { definition: definition2, root: root2 } = readForm(value3), existing = id11 === null ? void 0 : findAction(root2, id11);
  if (operation !== "create" && !existing)
    throw new FormMutationError(`Form Action '${id11}' was not found.`, "action_not_found", { actionId: id11 });
  if (operation === "delete") {
    root2.actions.splice(root2.actions.indexOf(existing), 1);
    return { definition: definition2, content: { deleted: true, actionId: id11 } };
  }
  validateUsages(definition2, root2, resolved);
  const update2 = operation === "update";
  return { definition: definition2, state: { Operation: operation, ActionId: id11, Usages: resolved.map((usage) => ({ Type: usage.type, ObjectId: usage.objectId, AttrPath: usage.attrPath })) }, requests: [{
    agentType: "ActionAgent",
    userMessage: { operation: update2 ? "edit" : "create", requirement: trimNativeFormText(requirement), ...update2 ? { targetAction: structuredClone(existing) } : {} },
    displayTitle: update2 ? "Update Form Action" : "Create Form Action",
    targetObjectKey: id11,
    initialDefinition: update2 ? structuredClone(existing) : null
  }] };
}
function applyCompletedFormAction(value3, action2, usages, expectedId = null) {
  requireAction(record9(action2), "ActionAgent artifact must contain a JSON object.");
  const replacement = structuredClone(action2), id11 = requiredString(replacement, "id", "Action");
  if (expectedId !== null && expectedId !== id11)
    throw new FormMutationError("ActionAgent changed the immutable Action ID during update.", "action_id_changed", { expectedActionId: expectedId, actualActionId: id11 });
  const { definition: definition2, root: root2 } = readForm(value3);
  validateUsages(definition2, root2, usages);
  root2.actions ??= [];
  requireAction(Array.isArray(root2.actions), "Form definition property 'actions' must be an array.");
  const actions2 = root2.actions, index3 = actions2.findIndex((existing) => record9(existing) && nodeString(existing.id) === id11);
  if (index3 < 0)
    actions2.push(replacement);
  else
    actions2[index3] = replacement;
  for (const usage of usages)
    formPointerSet(usage.type === "form" ? definition2 : findControl(root2, usage.objectId), usage.attrPath, id11);
  if (replacement.steps != null && !Array.isArray(replacement.steps))
    throw new FormMutationError("The node must be of type 'JsonArray'.");
  const stepTypes = (replacement.steps ?? []).map((step) => {
    if (step == null)
      return null;
    if (!record9(step))
      throw new FormMutationError("The node must be of type 'JsonObject'.");
    return nodeString(step.type);
  }).filter(hasNativeFormText);
  const name = requiredString(replacement, "name", "Action");
  return { definition: definition2, content: { action: { id: id11, name, stepTypes }, usagesUpdated: usages.length } };
}
function applyFormActionArtifact(value3, action2, usages = [], expectedId) {
  return applyCompletedFormAction(value3, action2, parseUsages(usages.map((usage) => ({ ...usage }))), expectedId ?? null);
}
function resumeFormAction(value3, state2, children3) {
  if (children3.length !== 1)
    throw new FormMutationError("Action upsert expected exactly one ActionAgent result.", "action_child_result_invalid");
  const child2 = children3[0];
  if (!child2.isSuccessful || !child2.artifact)
    throw new FormMutationError(child2.errorMessage ?? "ActionAgent did not produce a completed Action.", "action_agent_failed", { childRunId: child2.runId, ErrorCode: child2.errorCode ?? null });
  parseNativeJson(child2.artifact.content);
  return applyCompletedFormAction(value3, JSON.parse(child2.artifact.content), state2.Usages.map((usage) => ({ type: usage.Type, objectId: usage.ObjectId, attrPath: usage.AttrPath })), state2.ActionId);
}
function getFormActions(value3) {
  const { root: root2 } = readForm(value3);
  if (!Array.isArray(root2.actions))
    return [];
  return root2.actions.map((action2) => {
    requireAction(record9(action2), "Each form action must be a JSON object.");
    const item3 = action2;
    requireAction(hasNativeFormText(item3.id) && hasNativeFormText(item3.name) && Array.isArray(item3.steps), "Each form action must contain non-empty id and name strings and a steps array.");
    return { id: item3.id, name: item3.name, stepTypes: item3.steps.map((step) => {
      requireAction(record9(step) && hasNativeFormText(step.type), "Each form action step must contain a non-empty type string.");
      return step.type;
    }) };
  });
}

// dist/core/domains/form/mutations.js
var record10 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
function formRoot(definition2) {
  const root2 = record10(definition2.formDef) ? definition2.formDef : record10(definition2.formdef) ? definition2.formdef : Array.isArray(definition2.children) ? definition2 : void 0;
  requireValue(root2 && Array.isArray(root2.children), "InvalidFormRoot", "Form definition must contain a formDef/formdef object or a root children array.");
  return root2;
}
function findFormControl(children3, id11, parent) {
  const normalized = trimNativeFormText(text(id11, "controlId"));
  for (const [index3, value3] of children3.entries()) {
    if (!record10(value3))
      continue;
    if (value3.id === normalized)
      return { control: value3, parent, siblings: children3, index: index3 };
    if (Array.isArray(value3.children)) {
      const found = findFormControl(value3.children, normalized, value3);
      if (found)
        return found;
    }
  }
}
var parentId = (parent, root2) => hasNativeFormText(parent?.id) ? parent.id : hasNativeFormText(root2.id) ? root2.id : "formdef";
function read2(value3) {
  assertJson(value3);
  const definition2 = structuredClone(object(value3, "form")), root2 = formRoot(definition2);
  return { definition: definition2, root: root2, children: root2.children };
}
function formControlReferences(definition2, target6, id11) {
  const paths3 = [];
  function visit3(value3, path) {
    if (value3 === target6)
      return;
    if (Array.isArray(value3))
      value3.forEach((child2, index3) => visit3(child2, `${path}/${index3}`));
    else if (record10(value3))
      for (const [key2, child2] of Object.entries(value3)) {
        if (key2 !== "id" && child2 === id11)
          paths3.push(`${path}/${key2}`);
        visit3(child2, `${path}/${key2}`);
      }
  }
  visit3(definition2, "$");
  return [...new Set(paths3)];
}
function deleteFormControl(value3, controlId) {
  requireFormMutation(hasNativeFormText(controlId), "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'controlId')");
  const { definition: definition2, root: root2, children: children3 } = read2(value3), id11 = trimNativeFormText(controlId), location = findFormControl(children3, id11, root2);
  requireFormMutation(location, `Form control '${id11}' was not found.`);
  const references2 = formControlReferences(definition2, location.control, id11);
  if (references2.length)
    throw new FormMutationError(`Control '${id11}' is referenced by other form properties and cannot be deleted.`, "control_has_references", { controlId: id11, references: references2 });
  location.siblings.splice(location.index, 1);
  return { definition: definition2, content: { deleted: true, id: id11, parentId: parentId(location.parent, root2), index: location.index } };
}
function moveFormControl(value3, controlId, destinationId, beforeControlId, afterControlId) {
  requireFormMutation(hasNativeFormText(controlId), "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'controlId')");
  requireFormMutation(hasNativeFormText(destinationId), "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'parentId')");
  requireFormMutation(!hasNativeFormText(beforeControlId) || !hasNativeFormText(afterControlId), "Provide at most one of beforeControlId or afterControlId.");
  const { definition: definition2, root: root2, children: children3 } = read2(value3), id11 = trimNativeFormText(controlId), parent = trimNativeFormText(destinationId);
  const reference = hasNativeFormText(beforeControlId) ? trimNativeFormText(beforeControlId) : hasNativeFormText(afterControlId) ? trimNativeFormText(afterControlId) : null, after = reference !== null && hasNativeFormText(afterControlId);
  const source3 = findFormControl(children3, id11, root2);
  requireFormMutation(source3, `Form control '${id11}' was not found.`);
  const destination = parent === "formdef" || parent === parentId(root2, root2) ? root2 : findFormControl(children3, parent, root2)?.control ?? (reference ? findFormControl(children3, reference, root2)?.parent : void 0);
  requireFormMutation(destination, `Destination parent '${parent}' was not found.`);
  requireFormMutation(Array.isArray(destination.children), `Destination parent '${parent}' does not contain a children array.`);
  requireFormMutation(source3.control !== destination && !findFormControl(Array.isArray(source3.control.children) ? source3.control.children : [], parent, source3.control), "A control cannot be moved into itself or one of its descendants.");
  const from = { parentId: parentId(source3.parent, root2), index: source3.index };
  source3.siblings.splice(source3.index, 1);
  const target6 = destination.children;
  let index3 = target6.length;
  if (reference) {
    index3 = target6.findIndex((child2) => record10(child2) && child2.id === reference);
    requireFormMutation(index3 >= 0, `Reference control '${reference}' is not a direct child of destination parent '${parent}'.`);
    if (after)
      index3++;
  }
  target6.splice(index3, 0, source3.control);
  return { definition: definition2, content: { id: id11, from, to: { parentId: parentId(destination, root2), index: index3, referenceId: reference, position: reference ? after ? "after" : "before" : "append" } } };
}
function formPointerGet(value3, pointer2) {
  if (["", "#", "$", "/"].includes(pointer2))
    return value3;
  const normalized = pointer2.startsWith("#") ? pointer2.slice(1) : pointer2;
  requireValue(normalized.startsWith("/"), "InvalidFormPointer", pointer2);
  let current = value3;
  for (const part3 of normalized.split("/").filter(Boolean).map((key2) => key2.replace(/~1/g, "/").replace(/~0/g, "~"))) {
    if (record10(current))
      current = current[part3];
    else if (Array.isArray(current) && /^\s*[+-]?\d+\s*$/.test(part3))
      current = current[Number(part3)];
    else
      return void 0;
  }
  return current;
}
function formPointerRemove(value3, pointer2) {
  requireFormMutation(hasNativeFormText(pointer2) && pointer2.startsWith("/") && !pointer2.split("/").slice(1).some((key2) => !key2), `'${pointer2}' is not a valid non-root JSON Pointer. (Parameter 'pointer')`);
  const parts2 = pointer2.slice(1).split("/").map((key2) => key2.replace(/~1/g, "/").replace(/~0/g, "~"));
  let current = value3;
  for (const key2 of parts2.slice(0, -1)) {
    current = record10(current) ? current[key2] : void 0;
    if (current == null)
      return;
  }
  if (record10(current))
    delete current[parts2.at(-1)];
}

// dist/core/native-json-naming.js
function isUpper(code) {
  return nativeUnicodeRanges.Lu.some(([first2, last4]) => code >= first2 && code <= last4);
}
function nativeCamelCaseName(name) {
  if (!name.length || !isUpper(name.charCodeAt(0)))
    return name;
  const chars = name.split("");
  const lower2 = (index3) => {
    const code = chars[index3].charCodeAt(0);
    if (code > 127)
      throw new TypeError("SourceHost invariant character casing is required for non-ASCII JSON naming.");
    if (code >= 65 && code <= 90)
      chars[index3] = String.fromCharCode(code + 32);
  };
  for (let i = 0; i < chars.length; i++) {
    if (i === 1 && !isUpper(chars[i].charCodeAt(0)))
      break;
    if (i > 0 && i + 1 < chars.length && !isUpper(chars[i + 1].charCodeAt(0))) {
      if (chars[i + 1] === " ")
        lower2(i);
      break;
    }
    lower2(i);
  }
  return chars.join("");
}

// dist/core/native-json-enum.js
var integerTypes = { sbyte: { bits: 8, signed: true }, byte: { bits: 8, signed: false }, int16: { bits: 16, signed: true }, uint16: { bits: 16, signed: false }, int32: { bits: 32, signed: true }, uint32: { bits: 32, signed: false }, int64: { bits: 64, signed: true }, uint64: { bits: 64, signed: false } };
var converters = /* @__PURE__ */ new WeakMap();
function prepareNativeJsonEnumConverter(type3, encoder) {
  let byEncoder = converters.get(type3);
  if (!byEncoder) {
    byEncoder = /* @__PURE__ */ new Map();
    converters.set(type3, byEncoder);
  }
  let converter = byEncoder.get(encoder);
  if (!converter) {
    converter = new NativeJsonEnumConverter(type3, encoder);
    byEncoder.set(encoder, converter);
  }
  return converter;
}
function populationCount(value3) {
  let count5 = 0;
  while (value3) {
    value3 &= value3 - 1n;
    count5++;
  }
  return count5;
}
function convertedName(name, policy) {
  return policy === "none" ? name : policy === "camel-case" ? nativeCamelCaseName(name) : policy(name);
}
function trimStart(value3) {
  let at6 = 0;
  while (at6 < value3.length && isBuilderWhitespace(value3[at6]))
    at6++;
  return value3.slice(at6);
}
function trimEnd(value3) {
  let at6 = value3.length;
  while (at6 > 0 && isBuilderWhitespace(value3[at6 - 1]))
    at6--;
  return value3.slice(0, at6);
}
var NativeJsonEnumConverter = class {
  supported;
  #enumName;
  #flags;
  #encoder;
  #range;
  #fields = [];
  #index = /* @__PURE__ */ new Map();
  #writeCache = /* @__PURE__ */ new Map();
  #readCache = /* @__PURE__ */ new Map();
  #allowStrings;
  #allowNumbers;
  #namingPolicy;
  constructor(type3, encoder) {
    this.#enumName = type3.enumName;
    this.#flags = type3.flags;
    this.#encoder = encoder;
    this.#range = typeof type3.underlying === "string" ? integerTypes[type3.underlying] : void 0;
    this.supported = this.#range !== void 0;
    this.#allowStrings = type3.converter.allowStrings;
    this.#allowNumbers = type3.converter.allowNumbers;
    this.#namingPolicy = type3.converter.namingPolicy;
    if (!this.supported)
      return;
    const fields2 = type3.fields.map((field3) => {
      if (typeof field3.value !== "bigint" || !this.#inRange(field3.value))
        throw new TypeError("Actual CLR enum underlying values are required.");
      const attribute = Object.prototype.hasOwnProperty.call(field3, "attributeName");
      const kind3 = attribute ? "attribute" : this.#namingPolicy === "none" ? "default" : "policy";
      const originalName = attribute ? field3.attributeName : field3.name;
      const jsonName = this.#resolveName(originalName, this.#namingPolicy, kind3);
      return { key: BigInt.asUintN(64, field3.value), kind: kind3, originalName, jsonName };
    });
    if (type3.flags)
      fields2.sort((left, right) => populationCount(right.key) - populationCount(left.key));
    this.#fields.push(...fields2);
    for (const field3 of fields2) {
      this.#addField(field3);
      if (!this.#writeCache.has(field3.key))
        this.#writeCache.set(field3.key, serializeNativeJsonString(field3.jsonName, encoder));
      if (!this.#readCache.has(field3.jsonName))
        this.#readCache.set(field3.jsonName, field3.key);
    }
    if (this.#namingPolicy !== "none") {
      for (const field3 of fields2)
        if (field3.kind === "policy")
          this.#addField({ ...field3, kind: "default", jsonName: field3.originalName });
    }
  }
  #resolveName(name, policy, kind3) {
    const jsonName = kind3 === "attribute" ? name : name == null ? name : convertedName(name, policy);
    if (jsonName != null && typeof jsonName !== "string")
      throw new TypeError("A code-side enum naming policy must return a CLR string or null.");
    if (!jsonName || isBuilderWhitespace(jsonName[0]) || isBuilderWhitespace(jsonName.at(-1)) || this.#flags && jsonName.includes(","))
      throw new NativeJsonValueError("InvalidOperationException", `Enum type '${this.#enumName}' uses unsupported identifier '${jsonName ?? ""}'. It must not be null, empty, or containing leading or trailing whitespace. Flags enums must additionally not contain commas.`);
    return jsonName;
  }
  #addField(field3) {
    const key2 = ordinalIgnoreCaseKey(field3.jsonName), first2 = this.#index.get(key2);
    if (!first2) {
      this.#index.set(key2, field3);
      return;
    }
    const conflicts = (current) => current.kind === "default" || field3.kind !== "default" && current.jsonName === field3.jsonName;
    if (conflicts(first2) || first2.conflicts?.some(conflicts))
      return;
    (first2.conflicts ??= []).push(field3);
  }
  #inRange(value3) {
    const range = this.#range;
    return range.signed ? value3 >= -(1n << BigInt(range.bits - 1)) && value3 < 1n << BigInt(range.bits - 1) : value3 >= 0n && value3 < 1n << BigInt(range.bits);
  }
  #value(key2) {
    return this.#range.signed ? BigInt.asIntN(this.#range.bits, key2) : BigInt.asUintN(this.#range.bits, key2);
  }
  readNumber(text58) {
    if (!this.supported || !this.#allowNumbers || !/^(-?[0-9]+)$/.test(text58) || !this.#range.signed && text58.startsWith("-"))
      return void 0;
    const value3 = BigInt(text58);
    return this.#inRange(value3) ? value3 : void 0;
  }
  readString(text58) {
    return this.#allowStrings ? this.readPropertyName(text58) : void 0;
  }
  /** ReadAsPropertyNameCore ignores DictionaryKeyPolicy and does not require AllowStrings. */
  readPropertyName(text58) {
    if (!this.supported)
      return void 0;
    const source3 = trimBuilderWhitespace(text58), cached = this.#readCache.get(source3);
    if (cached !== void 0)
      return this.#value(cached);
    let value3;
    if (/^[+-]?[0-9]+$/.test(source3)) {
      if (this.#allowNumbers) {
        const number3 = BigInt(source3);
        if (this.#inRange(number3))
          value3 = number3;
      }
    } else {
      let rest = source3, key2 = 0n;
      do {
        const comma = rest.indexOf(","), next = comma < 0 ? rest : trimEnd(rest.slice(0, comma));
        rest = comma < 0 ? "" : trimStart(rest.slice(comma + 1));
        const first2 = this.#index.get(ordinalIgnoreCaseKey(next));
        const match2 = first2 && (first2.kind === "default" || first2.jsonName === next ? first2 : first2.conflicts?.find((field3) => field3.kind === "default" || field3.jsonName === next));
        if (!match2)
          return void 0;
        key2 |= match2.key;
        if (!rest) {
          value3 = this.#value(key2);
          break;
        }
      } while (rest);
    }
    if (value3 !== void 0 && this.#readCache.size < 64)
      this.#readCache.set(source3, BigInt.asUintN(64, value3));
    return value3;
  }
  #defined(key2) {
    if (!this.#flags)
      return this.#fields.some((field3) => field3.key === key2);
    let remaining = key2;
    for (const field3 of this.#fields)
      if (field3.key === 0n ? key2 === 0n : (remaining & field3.key) === field3.key) {
        remaining &= ~field3.key;
        if (remaining === 0n)
          return true;
      }
    return false;
  }
  #format(key2, policy) {
    if (!this.#flags) {
      const field3 = this.#fields.find((field4) => field4.key === key2);
      return this.#resolveName(field3.originalName, policy, field3.kind);
    }
    let remaining = key2;
    const names3 = [];
    for (const field3 of this.#fields)
      if (field3.key === 0n ? key2 === 0n : (remaining & field3.key) === field3.key) {
        remaining &= ~field3.key;
        names3.push(policy === "none" ? field3.jsonName : this.#resolveName(field3.originalName, policy, field3.kind));
        if (remaining === 0n)
          break;
      }
    return names3.join(", ");
  }
  #checkedValue(value3) {
    if (typeof value3 !== "bigint" || !this.#inRange(value3))
      throw new TypeError("A CLR enum value with its declared underlying range is required.");
    return BigInt.asUintN(64, value3);
  }
  writeValue(value3) {
    if (!this.supported)
      return void 0;
    const key2 = this.#checkedValue(value3);
    if (this.#allowStrings) {
      const cached = this.#writeCache.get(key2);
      if (cached !== void 0)
        return cached;
      if (this.#defined(key2)) {
        const encoded = serializeNativeJsonString(this.#format(key2, "none"), this.#encoder);
        if (this.#writeCache.size < 64)
          this.#writeCache.set(key2, encoded);
        return encoded;
      }
    }
    return this.#allowNumbers ? value3.toString() : void 0;
  }
  /** Encoded JSON property name, including quotes; undefined enum keys remain numeric property names. */
  writePropertyName(value3, dictionaryKeyPolicy = "none") {
    if (!this.supported)
      return void 0;
    const key2 = this.#checkedValue(value3), policy = dictionaryKeyPolicy === this.#namingPolicy ? "none" : dictionaryKeyPolicy;
    if (policy === "none") {
      const cached = this.#writeCache.get(key2);
      if (cached !== void 0)
        return cached;
    }
    if (this.#defined(key2)) {
      const encoded = serializeNativeJsonString(this.#format(key2, policy), this.#encoder);
      if (policy === "none" && this.#writeCache.size < 64)
        this.#writeCache.set(key2, encoded);
      return encoded;
    }
    return serializeNativeJsonString(value3.toString(), this.#encoder);
  }
  /** BCL GetSchema ignores number handling and the integer component when strings are enabled. */
  getSchema(_numberHandling = 0) {
    if (!this.supported)
      return void 0;
    if (!this.#allowStrings)
      return { type: "integer" };
    return this.#flags ? { type: "string" } : { enum: this.#fields.map((field3) => field3.jsonName) };
  }
};

// dist/core/native-json-strict-enum.js
var limits2 = { sbyte: [-128n, 127n], byte: [0n, 255n], int16: [-32768n, 32767n], uint16: [0n, 65535n], int32: [-2147483648n, 2147483647n], uint32: [0n, 4294967295n], int64: [-9223372036854775808n, 9223372036854775807n], uint64: [0n, 18446744073709551615n] };
function createNativeStrictEnumConverter(type3) {
  const range = limits2[type3.underlying];
  if (!range || !type3.name || !type3.enumName)
    throw new TypeError("Complete actual StrictStringEnumConverter CLR metadata is required.");
  const fieldNames = /* @__PURE__ */ new Map();
  for (const field3 of type3.fields) {
    if (typeof field3.name !== "string" || typeof field3.value !== "bigint" || field3.value < range[0] || field3.value > range[1])
      throw new TypeError("The complete actual Enum.GetNames/GetValues metadata is required.");
    let values3 = fieldNames.get(field3.name);
    if (!values3) {
      values3 = /* @__PURE__ */ new Set();
      fieldNames.set(field3.name, values3);
    }
    values3.add(field3.value);
  }
  const writes = /* @__PURE__ */ new Map(), reads = /* @__PURE__ */ new Map();
  const readable = /* @__PURE__ */ new Map();
  for (const field3 of type3.fields) {
    if (typeof field3.canonicalName !== "string" || typeof field3.canonicalReadable !== "boolean" || !fieldNames.get(field3.canonicalName)?.has(field3.value) || field3.canonicalParsedValue !== null && (typeof field3.canonicalParsedValue !== "bigint" || field3.canonicalParsedValue < range[0] || field3.canonicalParsedValue > range[1]))
      throw new TypeError("Actual Enum.GetName and canonical TryParse metadata is required.");
    if (writes.has(field3.value) && (writes.get(field3.value) !== field3.canonicalName || readable.get(field3.value) !== field3.canonicalReadable))
      throw new TypeError("Aliases must retain the same actual Enum.GetName result.");
    writes.set(field3.value, field3.canonicalName);
    readable.set(field3.value, field3.canonicalReadable);
    if (field3.canonicalReadable) {
      if (field3.canonicalParsedValue === null || reads.has(field3.canonicalName) && reads.get(field3.canonicalName) !== field3.canonicalParsedValue)
        throw new TypeError("Canonical names must retain their same actual TryParse result.");
      reads.set(field3.canonicalName, field3.canonicalParsedValue);
    }
  }
  for (const [name, value3] of reads)
    if (writes.get(value3) !== name)
      throw new TypeError("An accepted canonical name requires its actual IsDefined and GetName result.");
  return Object.freeze({
    readName: (name) => reads.get(name),
    writeName: (value3) => {
      if (typeof value3 !== "bigint" || value3 < range[0] || value3 > range[1])
        throw new TypeError("An actual CLR enum underlying value is required.");
      return writes.get(value3);
    }
  });
}

// dist/core/native-json-date-time-offset.js
var ticksPerSecond2 = 10000000n;
var ticksPerMinute = 600000000n;
var ticksPerDay2 = 864000000000n;
var maxTicks2 = 3155378975999999999n;
var days365 = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365];
var days366 = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335, 366];
var leap = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
var daysBeforeYear2 = (year) => {
  const y = year - 1;
  return y * 365 + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400);
};
var utf8 = new TextEncoder();
function two(source3, at6) {
  const a = source3[at6], b = source3[at6 + 1];
  return a !== void 0 && b !== void 0 && a >= 48 && a <= 57 && b >= 48 && b <= 57 ? (a - 48) * 10 + b - 48 : void 0;
}
function parseOffset(source3, at6, data2) {
  const hours = two(source3, at6);
  if (hours === void 0)
    return false;
  data2.offsetHours = hours;
  if (source3.length - at6 === 2)
    return true;
  if (source3.length - at6 !== 5 || source3[at6 + 2] !== 58)
    return false;
  const minutes = two(source3, at6 + 3);
  if (minutes === void 0)
    return false;
  data2.offsetMinutes = minutes;
  return true;
}
function parseParts(source3) {
  if (source3.length < 10 || source3.length > 42)
    return void 0;
  const data2 = { year: 0, month: 0, day: 0, hour: 0, minute: 0, second: 0, fraction: 0, offsetHours: 0, offsetMinutes: 0, offsetToken: 0 };
  for (let at7 = 0; at7 < 4; at7++) {
    const b = source3[at7];
    if (b < 48 || b > 57)
      return void 0;
    data2.year = data2.year * 10 + b - 48;
  }
  const month = two(source3, 5), day = two(source3, 8);
  if (source3[4] !== 45 || source3[7] !== 45 || month === void 0 || day === void 0)
    return void 0;
  data2.month = month;
  data2.day = day;
  if (source3.length === 10)
    return data2;
  if (source3.length < 16 || source3[10] !== 84 || source3[13] !== 58)
    return void 0;
  const hour = two(source3, 11), minute = two(source3, 14);
  if (hour === void 0 || minute === void 0)
    return void 0;
  data2.hour = hour;
  data2.minute = minute;
  if (source3.length === 16)
    return data2;
  let token2 = source3[16], at6 = 17;
  if (token2 === 90) {
    data2.offsetToken = token2;
    return at6 === source3.length ? data2 : void 0;
  }
  if (token2 === 43 || token2 === 45) {
    data2.offsetToken = token2;
    return parseOffset(source3, at6, data2) ? data2 : void 0;
  }
  if (token2 !== 58 || source3.length < 19)
    return void 0;
  const second = two(source3, 17);
  if (second === void 0)
    return void 0;
  data2.second = second;
  if (source3.length === 19)
    return data2;
  token2 = source3[19];
  at6 = 20;
  if (token2 === 90) {
    data2.offsetToken = token2;
    return at6 === source3.length ? data2 : void 0;
  }
  if (token2 === 43 || token2 === 45) {
    data2.offsetToken = token2;
    return parseOffset(source3, at6, data2) ? data2 : void 0;
  }
  if (token2 !== 46 || source3.length < 21)
    return void 0;
  let digits2 = 0;
  const fractionEnd = Math.min(at6 + 16, source3.length);
  while (at6 < fractionEnd && source3[at6] >= 48 && source3[at6] <= 57) {
    if (digits2 < 7) {
      data2.fraction = data2.fraction * 10 + source3[at6] - 48;
      digits2++;
    }
    at6++;
  }
  if (data2.fraction !== 0)
    while (digits2 < 7) {
      data2.fraction *= 10;
      digits2++;
    }
  if (at6 === source3.length)
    return data2;
  token2 = source3[at6++];
  if (token2 === 90) {
    data2.offsetToken = token2;
    return at6 === source3.length ? data2 : void 0;
  }
  if (token2 === 43 || token2 === 45) {
    data2.offsetToken = token2;
    return parseOffset(source3, at6, data2) ? data2 : void 0;
  }
  return void 0;
}
function dateTicks2(data2) {
  if (data2.year === 0 || data2.month < 1 || data2.month > 12 || data2.day < 1 || data2.hour > 23 || data2.minute > 59 || data2.second > 59)
    return void 0;
  const months2 = leap(data2.year) ? days366 : days365;
  if (data2.day > months2[data2.month] - months2[data2.month - 1])
    return void 0;
  return BigInt(daysBeforeYear2(data2.year) + months2[data2.month - 1] + data2.day - 1) * ticksPerDay2 + BigInt(data2.hour * 3600 + data2.minute * 60 + data2.second) * ticksPerSecond2 + BigInt(data2.fraction);
}
function valueWithOffset(ticks, offset) {
  if (ticks - offset < 0n || ticks - offset > maxTicks2)
    return void 0;
  return new NativeJsonDateTimeOffsetValue(ticks, offset);
}
function tryParseNativeJsonDateTimeOffsetBytes(source3, resolveLocalOffset) {
  const data2 = parseParts(source3);
  if (!data2)
    return void 0;
  const ticks = dateTicks2(data2);
  if (ticks === void 0)
    return void 0;
  if (data2.offsetToken !== 0) {
    if (data2.offsetHours > 14 || data2.offsetMinutes > 59 || data2.offsetHours === 14 && data2.offsetMinutes !== 0)
      return void 0;
    let offset = BigInt(data2.offsetHours * 60 + data2.offsetMinutes) * ticksPerMinute;
    if (data2.offsetToken === 45)
      offset = -offset;
    return valueWithOffset(ticks, offset);
  }
  if (!resolveLocalOffset)
    throw new TypeError("SourceHost local DateTimeOffset offset resolution is required.");
  const resolved = resolveLocalOffset({ kind: "local", ticks: ticks.toString(), source: "parsed" });
  if (typeof resolved.offsetTicks !== "string" || !/^[-]?[0-9]+$/.test(resolved.offsetTicks))
    throw new TypeError("Actual SourceHost TimeZoneInfo offset ticks are required.");
  return valueWithOffset(ticks, BigInt(resolved.offsetTicks));
}
function readNativeJsonDateTimeOffsetToken(rawLiteral, resolveLocalOffset) {
  const bytes = utf8.encode(rawLiteral.slice(1, -1));
  if (bytes.length < 10 || bytes.length > 252)
    return void 0;
  return tryParseNativeJsonDateTimeOffsetBytes(utf8.encode(getNativeJsonString(rawLiteral)), resolveLocalOffset);
}
function tryGetNativeJsonElementDateTimeOffset(element18, resolveLocalOffset) {
  const raw3 = element18.getRawText(), kind3 = element18.valueKind;
  if (kind3 !== "String")
    throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'String', but the target element has type '${kind3}'.`, nativeJsonRethrowableExceptionSource);
  const value3 = readNativeJsonDateTimeOffsetToken(raw3, resolveLocalOffset);
  return { success: value3 !== void 0, value: value3 ?? new NativeJsonDateTimeOffsetValue(0n) };
}
function getNativeJsonElementDateTimeOffset(element18, resolveLocalOffset) {
  const result3 = tryGetNativeJsonElementDateTimeOffset(element18, resolveLocalOffset);
  if (!result3.success)
    throw new NativeJsonValueError("FormatException", "One of the identified items was in an invalid format.", nativeJsonRethrowableExceptionSource);
  return result3.value;
}
function writeNativeJsonDateTimeOffset(value3) {
  if (!(value3 instanceof NativeJsonDateTimeOffsetValue))
    throw new TypeError("A code-side actual CLR DateTimeOffset value is required.");
  const totalDays = Number(value3.ticks / ticksPerDay2);
  let low2 = 1, high2 = 1e4;
  while (low2 + 1 < high2) {
    const mid = Math.floor((low2 + high2) / 2);
    if (daysBeforeYear2(mid) <= totalDays)
      low2 = mid;
    else
      high2 = mid;
  }
  const dayOfYear = totalDays - daysBeforeYear2(low2), months2 = leap(low2) ? days366 : days365;
  let month = 1;
  while (dayOfYear >= months2[month])
    month++;
  const day = dayOfYear - months2[month - 1] + 1, seconds = Number(value3.ticks % ticksPerDay2 / ticksPerSecond2);
  const pad = (n3, width = 2) => n3.toString().padStart(width, "0");
  let fraction = (value3.ticks % ticksPerSecond2).toString().padStart(7, "0");
  while (fraction.endsWith("0"))
    fraction = fraction.slice(0, -1);
  const offsetMinutes = Number((value3.offsetTicks < 0n ? -value3.offsetTicks : value3.offsetTicks) / ticksPerMinute);
  return '"' + pad(low2, 4) + "-" + pad(month) + "-" + pad(day) + "T" + pad(Math.floor(seconds / 3600)) + ":" + pad(Math.floor(seconds / 60) % 60) + ":" + pad(seconds % 60) + (fraction ? "." + fraction : "") + (value3.offsetTicks < 0n ? "-" : "+") + pad(Math.floor(offsetMinutes / 60)) + ":" + pad(offsetMinutes % 60) + '"';
}
function readNativeJsonDateTimeOffsetPropertyName(rawLiteral, resolveLocalOffset) {
  const value3 = readNativeJsonDateTimeOffsetToken(rawLiteral, resolveLocalOffset);
  if (value3 === void 0)
    throw new NativeJsonValueError("FormatException", "The JSON value is not in a supported DateTimeOffset format.", nativeJsonRethrowableExceptionSource);
  return value3;
}
var writeNativeJsonDateTimeOffsetPropertyName = writeNativeJsonDateTimeOffset;
function getNativeJsonDateTimeOffsetSchema(_numberHandling = 0) {
  return { type: "string", format: "date-time" };
}

// dist/core/native-json-decimal.js
var utf82 = new TextEncoder();
var max64 = (1n << 64n) - 1n;
var max96 = (1n << 96n) - 1n;
var highLimit = 429496729n;
var lowLimit = 0x9999999999999999n;
var digit = (b) => b !== void 0 && b >= 48 && b <= 57;
function parseNumber(source3, allowExponent) {
  if (source3.length === 0)
    return void 0;
  const number3 = { digits: new Uint8Array(31), scale: 0, negative: false, hasNonZeroTail: false };
  let at6 = 0, out = 0, count5 = 0, tail = 0;
  if (source3[at6] === 45 || source3[at6] === 43) {
    number3.negative = source3[at6] === 45;
    if (++at6 >= source3.length)
      return void 0;
  }
  const beforeStart = at6;
  while (source3[at6] === 48)
    at6++;
  if (at6 === source3.length)
    return { number: number3, bytesConsumed: at6, usedExponent: false };
  const significantStart = at6;
  while (digit(source3[at6])) {
    const b = source3[at6++];
    count5++;
    if (count5 >= 30)
      tail |= b - 48;
  }
  number3.hasNonZeroTail = tail !== 0;
  const beforeCount = at6 - beforeStart, significantCount = at6 - significantStart;
  out = Math.min(significantCount, 30);
  number3.digits.set(source3.subarray(significantStart, significantStart + out));
  number3.scale = significantCount;
  if (at6 === source3.length)
    return { number: number3, bytesConsumed: at6, usedExponent: false };
  let afterCount = 0;
  if (source3[at6] === 46) {
    const afterStart = ++at6;
    while (digit(source3[at6])) {
      const b = source3[at6++];
      count5++;
      if (count5 >= 30)
        tail |= b - 48;
    }
    number3.hasNonZeroTail = tail !== 0;
    afterCount = at6 - afterStart;
    let copyStart = afterStart;
    if (out === 0)
      while (copyStart < at6 && source3[copyStart] === 48) {
        number3.scale--;
        copyStart++;
      }
    const copied = Math.min(at6 - copyStart, 30 - out);
    number3.digits.set(source3.subarray(copyStart, copyStart + copied), out);
    out += copied;
    if (at6 === source3.length)
      return beforeCount === 0 && afterCount === 0 ? void 0 : { number: number3, bytesConsumed: at6, usedExponent: false };
  }
  if (beforeCount === 0 && afterCount === 0)
    return void 0;
  if ((source3[at6] & ~32) !== 69)
    return { number: number3, bytesConsumed: at6, usedExponent: false };
  if (!allowExponent || ++at6 === source3.length)
    return void 0;
  let negativeExponent = false;
  if (source3[at6] === 45 || source3[at6] === 43) {
    negativeExponent = source3[at6] === 45;
    if (++at6 === source3.length)
      return void 0;
  }
  if (!digit(source3[at6]))
    return void 0;
  let exponent = 0;
  while (digit(source3[at6])) {
    exponent = Math.min(4294967295, exponent * 10 + source3[at6++] - 48);
  }
  number3.scale = negativeExponent ? Math.max(-2147483648, number3.scale - exponent) : Math.min(2147483647, number3.scale + exponent);
  return { number: number3, bytesConsumed: at6, usedExponent: true };
}
function numberToDecimal(number3) {
  const { digits: digits2, negative } = number3;
  let at6 = 0, c = digits2[at6], e = number3.scale;
  if (c === 0) {
    const negated = Number(BigInt.asIntN(32, -BigInt(e)));
    return new NativeJsonDecimalValue(0n, Math.min(28, Math.max(0, negated)), negative);
  }
  if (e > 29)
    return void 0;
  let low2 = 0n, high2 = 0n;
  while (e > -28) {
    e--;
    low2 = BigInt.asUintN(64, low2 * 10n + BigInt(c - 48));
    c = digits2[++at6];
    if (low2 >= max64 / 10n)
      break;
    if (c === 0) {
      while (e > 0) {
        e--;
        low2 = BigInt.asUintN(64, low2 * 10n);
        if (low2 >= max64 / 10n)
          break;
      }
      break;
    }
  }
  while ((e > 0 || c !== 0 && e > -28) && (high2 < highLimit || high2 === highLimit && (low2 < lowLimit || low2 === lowLimit && c <= 53))) {
    let coefficient = (high2 << 64n | low2) * 10n;
    if (c !== 0) {
      coefficient += BigInt(c - 48);
      c = digits2[++at6];
    }
    low2 = BigInt.asUintN(64, coefficient);
    high2 = BigInt.asUintN(32, coefficient >> 64n);
    e--;
  }
  if (c >= 53) {
    let round = true;
    if (c === 53 && (low2 & 1n) === 0n) {
      c = digits2[++at6];
      let zeroTail = !number3.hasNonZeroTail;
      while (c !== 0 && zeroTail) {
        zeroTail = c === 48;
        c = digits2[++at6];
      }
      if (zeroTail)
        round = false;
    }
    if (round) {
      low2 = BigInt.asUintN(64, low2 + 1n);
      if (low2 === 0n) {
        high2 = BigInt.asUintN(32, high2 + 1n);
        if (high2 === 0n) {
          low2 = 0x999999999999999an;
          high2 = highLimit;
          e++;
        }
      }
    }
  }
  if (e > 0)
    return void 0;
  return e <= -29 ? new NativeJsonDecimalValue(0n, 28, negative) : new NativeJsonDecimalValue(high2 << 64n | low2, -e, negative);
}
function tryParseNativeJsonDecimalUtf8(source3, standardFormat = "") {
  if (!["", "\0", "G", "g", "E", "e", "F", "f"].includes(standardFormat))
    throw new NativeJsonValueError("FormatException", "Format specifier was invalid.");
  const parsed = parseNumber(source3, standardFormat !== "F" && standardFormat !== "f");
  if (!parsed || (standardFormat === "E" || standardFormat === "e") && !parsed.usedExponent)
    return void 0;
  const value3 = numberToDecimal(parsed.number);
  return value3 ? { value: value3, bytesConsumed: parsed.bytesConsumed } : void 0;
}
function tryReadNativeJsonDecimal(text58) {
  const bytes = utf82.encode(text58), parsed = tryParseNativeJsonDecimalUtf8(bytes);
  return parsed?.bytesConsumed === bytes.length ? parsed.value : void 0;
}
function tryGetNativeJsonElementDecimal(element18) {
  const raw3 = element18.getRawText(), kind3 = element18.valueKind;
  if (kind3 !== "Number")
    throw new NativeJsonValueError("InvalidOperationException", `The requested operation requires an element of type 'Number', but the target element has type '${kind3}'.`, nativeJsonRethrowableExceptionSource);
  const value3 = tryReadNativeJsonDecimal(raw3);
  return { success: value3 !== void 0, value: value3 ?? new NativeJsonDecimalValue(0n) };
}
function getNativeJsonElementDecimal(element18) {
  const result3 = tryGetNativeJsonElementDecimal(element18);
  if (!result3.success)
    throw new NativeJsonValueError("FormatException", "One of the identified items was in an invalid format.", nativeJsonRethrowableExceptionSource);
  return result3.value;
}
function readNativeJsonDecimalPropertyName(rawLiteral) {
  const value3 = tryReadNativeJsonDecimal(getNativeJsonString(rawLiteral));
  if (!value3)
    throw new NativeJsonValueError("FormatException", "The JSON value is either too large or too small for a Decimal.", nativeJsonRethrowableExceptionSource);
  return value3;
}
function formatNativeJsonDecimal(value3) {
  if (!(value3 instanceof NativeJsonDecimalValue))
    throw new TypeError("A code-side actual CLR Decimal value is required.");
  const digits2 = value3.coefficient.toString().padStart(value3.scale + 1, "0");
  return (value3.negative && value3.coefficient !== 0n ? "-" : "") + (value3.scale === 0 ? digits2 : digits2.slice(0, -value3.scale) + "." + digits2.slice(-value3.scale));
}
function writeNativeJsonDecimal(value3, numberHandling = 0) {
  const text58 = formatNativeJsonDecimal(value3);
  return numberHandling & 2 ? '"' + text58 + '"' : text58;
}
function writeNativeJsonDecimalPropertyName(value3) {
  return '"' + formatNativeJsonDecimal(value3) + '"';
}
function compareNativeJsonDecimal(left, right) {
  if (right.coefficient === 0n)
    return left.coefficient === 0n ? 0 : left.negative ? -1 : 1;
  if (left.coefficient === 0n)
    return right.negative ? 1 : -1;
  if (left.negative !== right.negative)
    return left.negative ? -1 : 1;
  let a = left.coefficient, b = right.coefficient, scale = right.scale - left.scale, sign = right.negative ? -1 : 1;
  if (scale < 0) {
    [a, b] = [b, a];
    scale = -scale;
    sign = sign === 1 ? -1 : 1;
  }
  while (scale > 0) {
    a *= 10n ** BigInt(Math.min(9, scale));
    if (a > max96)
      return sign;
    scale -= 9;
  }
  return a === b ? 0 : a > b ? sign : sign === 1 ? -1 : 1;
}
function getNativeJsonDecimalSchema(numberHandling = 0, nullable = false) {
  return numberHandling & 3 ? { type: nullable ? ["string", "number", "null"] : ["string", "number"], pattern: "^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?$" } : { type: nullable ? ["number", "null"] : "number" };
}

// dist/core/native-json-serializer.js
var profilePolicies = Object.freeze(Object.fromEntries(["default", "web", "tool", "wire", "context"].map((profile) => [profile, Object.freeze({
  propertyNamingPolicy: profile === "web" || profile === "tool" ? "camel-case" : "none",
  propertyNameCaseInsensitive: profile === "web" || profile === "tool",
  numberHandling: profile === "web" || profile === "tool" ? 1 : 0,
  defaultIgnoreCondition: ["tool", "wire", "context"].includes(profile) ? "when-writing-null" : "never",
  encoder: profile === "context" ? "storage" : "basic-latin",
  maxDepth: profile === "context" ? 224 : 64,
  unmappedMemberHandling: profile === "tool" ? "disallow" : "skip"
})])));
function resolveNativeJsonSerializerPolicy(options = "default") {
  if (typeof options === "string") {
    const policy2 = Object.hasOwn(profilePolicies, options) ? profilePolicies[options] : void 0;
    if (!policy2)
      throw new TypeError(`Unsupported native JSON serializer profile: ${options}.`);
    return policy2;
  }
  if (!options || typeof options !== "object")
    throw new TypeError("Native JSON serializer policy is required.");
  const fields2 = ["propertyNamingPolicy", "propertyNameCaseInsensitive", "numberHandling", "defaultIgnoreCondition", "encoder", "maxDepth", "unmappedMemberHandling", "dictionaryKeyPolicy"];
  if (Reflect.ownKeys(options).some((key2) => typeof key2 !== "string" || !fields2.includes(key2)))
    throw new TypeError("Unsupported native JSON serializer policy option.");
  const policy = { ...options };
  if (!["none", "camel-case"].includes(policy.propertyNamingPolicy) || typeof policy.propertyNameCaseInsensitive !== "boolean" || !Number.isInteger(policy.numberHandling) || policy.numberHandling < 0 || policy.numberHandling > 7 || !["never", "when-writing-null", "when-writing-default"].includes(policy.defaultIgnoreCondition) || !["basic-latin", "storage", "unsafe-relaxed"].includes(policy.encoder) || !Number.isInteger(policy.maxDepth) || policy.maxDepth < 0 || policy.maxDepth > 2147483647 || !["skip", "disallow"].includes(policy.unmappedMemberHandling) || policy.dictionaryKeyPolicy !== void 0 && !["none", "camel-case"].includes(policy.dictionaryKeyPolicy))
    throw new TypeError("Invalid native JSON serializer policy.");
  return Object.freeze({ ...policy, maxDepth: policy.maxDepth || 64 });
}
var NativeJsonSerializerError = class extends Error {
  exceptionType;
  path;
  lineNumber;
  bytePositionInLine;
  nativeMessage;
  constructor(exceptionType, message2, path, lineNumber, bytePositionInLine) {
    super(message2);
    this.exceptionType = exceptionType;
    this.path = path;
    this.lineNumber = lineNumber;
    this.bytePositionInLine = bytePositionInLine;
    this.nativeMessage = message2;
  }
};
var dictionaryPrimes = [3, 7, 11, 17, 23, 29, 37, 47, 59, 71, 89, 107, 131, 163, 197, 239, 293, 353, 431, 521, 631, 761, 919, 1103, 1327, 1597, 1931, 2333, 2801, 3371, 4049, 4861, 5839, 7013, 8419, 10103, 12143, 14591, 17519, 21023, 25229, 30293, 36353, 43627, 52361, 62851, 75431, 90523, 108631, 130363, 156437, 187751, 225307, 270371, 324449, 389357, 467237, 560689, 672827, 807403, 968897, 1162687, 1395263, 1674319, 2009191, 2411033, 2893249, 3471899, 4166287, 4999559, 5999471, 7199369];
function dictionaryPrime(min) {
  for (const prime2 of dictionaryPrimes)
    if (prime2 >= min)
      return prime2;
  for (let candidate2 = min | 1; candidate2 < 2147483647; candidate2 += 2) {
    let prime2 = true;
    for (let divisor = 3, limit = Math.floor(Math.sqrt(candidate2)); divisor <= limit; divisor += 2)
      if (candidate2 % divisor === 0) {
        prime2 = false;
        break;
      }
    if (prime2 && (candidate2 - 1) % 101 !== 0)
      return candidate2;
  }
  return min;
}
function checkDictionaryType(type3) {
  if (type3.keyType !== void 0 && type3.keyType !== "string")
    throw new TypeError("Only CLR String dictionary keys are supported.");
  if (type3.comparer !== void 0 && type3.comparer !== "ordinal")
    throw new TypeError("A custom dictionary comparer requires its original Source implementation.");
  if (type3.collection !== void 0 && type3.collection !== "System.Collections.Generic.Dictionary`2" && type3.collection !== "System.Collections.Generic.IReadOnlyDictionary`2")
    throw new TypeError("The declared dictionary collection requires its original Source converter.");
}
function dictionaryFailure(type3, message2) {
  throw new NativeJsonSerializerError(type3, message2, null, null, null);
}
function dictionaryKey(key2) {
  if (key2 === null)
    dictionaryFailure("ArgumentNullException", "Value cannot be null. (Parameter 'key')");
  if (typeof key2 !== "string")
    throw new TypeError("Native Dictionary requires a CLR String key.");
}
function dictionaryCapacity(capacity, minimum = 0) {
  if (!Number.isInteger(capacity) || capacity > 2147483647)
    throw new TypeError("Native Dictionary capacity requires a CLR Int32.");
  if (capacity < minimum)
    dictionaryFailure("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values. (Parameter 'capacity')");
}
var NativeJsonDictionary = class extends Map {
  valueType;
  #slots = [];
  #indices = /* @__PURE__ */ new Map();
  #free = [];
  #version = 0;
  #capacity = 0;
  #default;
  constructor(valueType2, entries2 = [], capacity = 0) {
    super();
    if (arguments.length > 3)
      throw new TypeError("Unsupported native Dictionary constructor option.");
    if (!valueType2 || typeof valueType2 !== "object" || !valueType2.kind)
      throw new TypeError("The original CLR TValue descriptor is required.");
    if (valueType2.kind === "enum" && !valueType2.nullable && valueType2.zeroValue === void 0)
      throw new TypeError("The original CLR enum zero-value metadata is required for Dictionary TValue.");
    this.valueType = valueType2;
    this.#default = defaultValue(valueType2);
    dictionaryCapacity(capacity);
    if (capacity > 0)
      this.#capacity = dictionaryPrime(capacity);
    for (const [key2, value3] of entries2)
      this.add(key2, value3);
  }
  get size() {
    return this.#indices.size;
  }
  has(key2) {
    dictionaryKey(key2);
    return this.#indices.has(key2);
  }
  get(key2) {
    dictionaryKey(key2);
    const index3 = this.#indices.get(key2);
    return index3 === void 0 ? void 0 : this.#slots[index3].value;
  }
  getItem(key2) {
    dictionaryKey(key2);
    const index3 = this.#indices.get(key2);
    if (index3 === void 0)
      dictionaryFailure("KeyNotFoundException", `The given key '${key2}' was not present in the dictionary.`);
    return this.#slots[index3].value;
  }
  tryGetValue(key2) {
    dictionaryKey(key2);
    const index3 = this.#indices.get(key2);
    return { found: index3 !== void 0, value: index3 === void 0 ? cloneDefault(this.#default) : this.#slots[index3].value };
  }
  #insert(key2, value3, behavior2) {
    dictionaryKey(key2);
    const old = this.#indices.get(key2);
    if (old !== void 0) {
      if (behavior2 === "overwrite") {
        this.#slots[old].value = value3;
        return true;
      }
      if (behavior2 === "throw")
        dictionaryFailure("ArgumentException", `An item with the same key has already been added. Key: ${key2}`);
      return false;
    }
    if (this.#capacity === 0)
      this.#capacity = dictionaryPrime(0);
    const free = this.#free.pop();
    const index3 = free ?? this.#slots.length;
    if (index3 === this.#capacity) {
      const twice = this.#capacity * 2;
      this.#capacity = twice > 2147483587 && this.#capacity < 2147483587 ? 2147483587 : dictionaryPrime(twice | 0);
    }
    this.#slots[index3] = { key: key2, value: value3 };
    this.#indices.set(key2, index3);
    this.#version++;
    return true;
  }
  set(key2, value3) {
    this.#insert(key2, value3, "overwrite");
    return this;
  }
  add(key2, value3) {
    this.#insert(key2, value3, "throw");
  }
  tryAdd(key2, value3) {
    return this.#insert(key2, value3, "skip");
  }
  delete(key2) {
    dictionaryKey(key2);
    const index3 = this.#indices.get(key2);
    if (index3 === void 0)
      return false;
    this.#slots[index3] = void 0;
    this.#indices.delete(key2);
    this.#free.push(index3);
    return true;
  }
  remove(key2) {
    const found = this.tryGetValue(key2);
    if (found.found)
      this.delete(key2);
    return { removed: found.found, value: found.value };
  }
  clear() {
    this.#slots = [];
    this.#indices.clear();
    this.#free = [];
  }
  ensureCapacity(capacity) {
    dictionaryCapacity(capacity);
    if (this.#capacity >= capacity)
      return this.#capacity;
    this.#capacity = dictionaryPrime(capacity);
    this.#version++;
    return this.#capacity;
  }
  trimExcess(capacity = this.size) {
    dictionaryCapacity(capacity, this.size);
    const size = dictionaryPrime(capacity);
    if (size >= this.#capacity)
      return;
    this.#slots = this.#slots.filter((entry) => entry !== void 0);
    this.#indices.clear();
    this.#slots.forEach((entry, index3) => this.#indices.set(entry.key, index3));
    this.#free = [];
    this.#capacity = size;
    this.#version++;
  }
  getEnumerator() {
    const dictionary5 = this, version2 = this.#version;
    let index3 = 0, current = Object.freeze([null, cloneDefault(this.#default)]);
    const checkVersion = () => {
      if (version2 !== dictionary5.#version)
        dictionaryFailure("InvalidOperationException", "Collection was modified; enumeration operation may not execute.");
    };
    return {
      moveNext() {
        checkVersion();
        while (index3 < dictionary5.#slots.length) {
          const entry = dictionary5.#slots[index3++];
          if (entry) {
            current = Object.freeze([entry.key, entry.value]);
            return true;
          }
        }
        index3 = dictionary5.#slots.length + 1;
        current = Object.freeze([null, cloneDefault(dictionary5.#default)]);
        return false;
      },
      get current() {
        return current;
      },
      get checkedCurrent() {
        if (index3 === 0 || index3 === dictionary5.#slots.length + 1)
          dictionaryFailure("InvalidOperationException", "Enumeration has either not started or has already finished.");
        return current;
      },
      reset() {
        checkVersion();
        index3 = 0;
        current = Object.freeze([null, cloneDefault(dictionary5.#default)]);
      },
      dispose() {
      }
    };
  }
  entries() {
    const enumerator = this.getEnumerator();
    return (function* () {
      while (enumerator.moveNext())
        yield [...enumerator.current];
      return void 0;
    })();
  }
  keys() {
    const iterator = this.entries();
    return (function* () {
      for (const [key2] of iterator)
        yield key2;
      return void 0;
    })();
  }
  values() {
    const iterator = this.entries();
    return (function* () {
      for (const [, value3] of iterator)
        yield value3;
      return void 0;
    })();
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  forEach(callback, thisArg) {
    for (const [key2, value3] of this)
      callback.call(thisArg, value3, key2, this);
  }
};
function memberName(member8, options) {
  return member8.jsonName ?? (options.propertyNamingPolicy === "camel-case" ? nativeCamelCaseName(member8.name) : member8.name);
}
function clrType(type3) {
  if (type3.kind === "object" || type3.kind === "parse-value-converter")
    return type3.name;
  if (type3.kind === "dictionary")
    return `${type3.collection ?? "System.Collections.Generic.Dictionary`2"}[System.String,${clrType(type3.value)}]`;
  if (type3.kind === "array")
    return type3.clrArray ? `${clrType(type3.element)}[]` : `${type3.collection ?? "System.Collections.Generic.IReadOnlyList`1"}[${clrType(type3.element)}]`;
  const name = type3.kind === "enum" || type3.kind === "clr-enum" || type3.kind === "strict-enum" ? type3.name : `System.${{ string: "String", boolean: "Boolean", int32: "Int32", int64: "Int64", double: "Double", decimal: "Decimal", "json-element": "Text.Json.JsonElement", "date-time-offset": "DateTimeOffset" }[type3.kind]}`;
  return type3.nullable && type3.kind !== "string" ? `System.Nullable\`1[${name}]` : name;
}
function missingPropertyNames(members2, options) {
  let names3 = "";
  for (const member8 of members2) {
    names3 += (names3 ? ", " : "") + `'${memberName(member8, options)}'`;
    if (names3.length >= 60)
      break;
  }
  return names3;
}
function defaultValue(type3) {
  if (type3.kind === "object" || type3.kind === "array" || type3.kind === "dictionary" || type3.kind === "string" || type3.kind === "parse-value-converter" || type3.nullable)
    return null;
  if (type3.kind === "enum")
    return type3.zeroValue ?? type3.values[0];
  if (type3.kind === "clr-enum" || type3.kind === "strict-enum")
    return 0n;
  if (type3.kind === "date-time-offset")
    return new NativeJsonDateTimeOffsetValue(0n);
  if (type3.kind === "decimal")
    return new NativeJsonDecimalValue(0n);
  if (type3.kind === "json-element")
    return new NativeJsonElement();
  return type3.kind === "boolean" ? false : type3.kind === "int64" ? 0n : 0;
}
function cloneDefault(value3) {
  if (value3 instanceof NativeJsonDateTimeOffsetValue || value3 instanceof NativeJsonDecimalValue)
    return value3;
  if (value3 instanceof NativeJsonElement)
    return value3.clone();
  if (value3 instanceof NativeJsonDictionary)
    return new NativeJsonDictionary(value3.valueType, [...value3].map(([name, item3]) => [name, cloneDefault(item3)]));
  if (value3 instanceof Map)
    return new Map([...value3].map(([name, item3]) => [name, cloneDefault(item3)]));
  if (Array.isArray(value3))
    return value3.map(cloneDefault);
  if (value3 && typeof value3 === "object")
    return Object.fromEntries(Object.entries(value3).map(([key2, item3]) => [key2, cloneDefault(item3)]));
  return value3;
}
function objectDefaults(type3) {
  const value3 = {};
  for (const member8 of type3.members) {
    if (member8.ignore === "always")
      continue;
    const initial = member8.defaultValue ?? defaultValue(member8.type);
    value3[member8.name] = cloneDefault(initial);
  }
  if (type3.extensionData)
    value3[type3.extensionData] = cloneDefault(type3.extensionDataDefault ?? null);
  if (type3.tag)
    value3.Type = type3.tag;
  return value3;
}
var pathSpecialCharacters = /* @__PURE__ */ new Set([8, 9, 10, 12, 13, 32, 34, 39, 40, 41, 46, 47, 91, 92, 93, 133, 8232, 8233]);
function propertyPath(path, name) {
  for (let i = 0; i < name.length; i++)
    if (pathSpecialCharacters.has(name.charCodeAt(i)))
      return `${path}['${name}']`;
  return `${path}.${name}`;
}
function integer(text58, bits, quoted, longString3) {
  if (quoted && longString3)
    text58 = text58.replace(/\0+$/, "").replace(/^[\t\n\v\f\r ]+|[\t\n\v\f\r ]+$/g, "");
  if (!(quoted ? /^[+-]?\d+$/ : /^-?\d+$/).test(text58))
    return void 0;
  const n3 = BigInt(text58), limit = 1n << BigInt(bits - 1);
  return n3 >= -limit && n3 < limit ? n3 : void 0;
}
function prepareConverters(type3, encoder) {
  const enums = /* @__PURE__ */ new Map(), strictEnums = /* @__PURE__ */ new Map(), visited = /* @__PURE__ */ new Set();
  function visit3(type4) {
    if (visited.has(type4))
      return;
    visited.add(type4);
    if (type4.kind === "clr-enum")
      enums.set(type4, prepareNativeJsonEnumConverter(type4, encoder));
    else if (type4.kind === "strict-enum")
      strictEnums.set(type4, createNativeStrictEnumConverter(type4));
    else if (type4.kind === "parse-value-converter") {
      if (type4.valueType !== "reference" || type4.handleNull !== false || typeof type4.name !== "string" || !type4.name || typeof type4.converter?.Read !== "function" || typeof type4.converter?.Write !== "function" || !Array.isArray(type4.writerOperations?.serializeMembers) || !Array.isArray(type4.writerOperations?.directMembers) || [...type4.writerOperations.serializeMembers, ...type4.writerOperations.directMembers].some((name) => typeof name !== "string"))
        throw new TypeError("The original reference-type ParseValue custom converter implementation is required.");
    } else if (type4.kind === "array") {
      if (type4.clrArray !== void 0 && type4.clrArray !== true)
        throw new TypeError("A CLR SZArray descriptor requires actual Type.IsSZArray metadata.");
      if (type4.clrArray && type4.collection !== void 0)
        throw new TypeError("A CLR SZArray descriptor cannot also declare a generic collection.");
      visit3(type4.element);
    } else if (type4.kind === "dictionary")
      visit3(type4.value);
    else if (type4.kind === "object") {
      for (const member8 of type4.members)
        if (member8.ignore !== "always")
          visit3(member8.type);
    }
  }
  visit3(type3);
  return { enums, strictEnums };
}
function deserializeNativeJson(text58, type3, options = "default") {
  const policy = resolveNativeJsonSerializerPolicy(options);
  const { enums, strictEnums } = prepareConverters(type3, policy.encoder);
  validateNativeJsonText(text58);
  const stack = [];
  let result3 = null, skipDepth, errorPath = "$";
  let capture;
  function error2(message2, path, token2, append2 = false, unsupported = false) {
    const position = nativeJsonPosition(text58, token2.end);
    if (append2)
      message2 += ` Path: ${path} | LineNumber: ${position.lineNumber} | BytePositionInLine: ${position.bytePositionInLine}.`;
    throw new NativeJsonSerializerError(unsupported ? "NotSupportedException" : "JsonException", message2, unsupported ? null : path, unsupported ? null : position.lineNumber, unsupported ? null : position.bytePositionInLine);
  }
  function conversion(type4, path, token2) {
    const frame3 = stack.at(-1);
    const errorType2 = frame3?.type.kind === "object" && frame3.type.constructorParameters && type4.kind !== "object" && type4.kind !== "array" && type4.kind !== "dictionary" ? frame3.type : type4;
    return error2(`The JSON value could not be converted to ${clrType(errorType2)}.`, path, token2, true);
  }
  function readString5(token2, target6, path) {
    try {
      return materializeProviderJson(token2.value);
    } catch {
      return conversion(target6, path, token2);
    }
  }
  function missingDiscriminator(frame3, token2) {
    return error2(`The JSON payload for polymorphic interface or abstract type '${clrType(frame3.type)}' must specify a type discriminator.`, frame3.path, token2, true, true);
  }
  function finishMetadata(frame3, token2) {
    if (frame3.metadataPending === void 0)
      return;
    const base = frame3.type;
    if (base.kind !== "object" || !base.discriminator)
      return;
    const derived2 = base.discriminator.types[String(frame3.metadataPending)];
    if (!derived2)
      error2(`Read unrecognized type discriminator id '${frame3.metadataPending}'.`, frame3.path, token2, true);
    frame3.type = derived2;
    frame3.value = objectDefaults(derived2);
    delete frame3.metadataPending;
  }
  function consume(token2) {
    if (capture) {
      if ((token2.type === "EndObject" || token2.type === "EndArray") && token2.depth === capture.depth) {
        capture.complete(text58.slice(capture.start, token2.end), token2);
        capture = void 0;
      }
      return;
    }
    if (skipDepth !== void 0) {
      if ((token2.type === "EndObject" || token2.type === "EndArray") && token2.depth === skipDepth) {
        skipDepth = void 0;
        errorPath = stack.at(-1)?.path ?? "$";
      }
      return;
    }
    const frame3 = stack.at(-1);
    if (token2.type === "PropertyName") {
      if (!frame3 || frame3.type.kind !== "object" && frame3.type.kind !== "dictionary")
        throw new Error("JSON property without an object frame.");
      finishMetadata(frame3, token2);
      const keyPath = frame3.type.kind === "dictionary" ? frame3.dictionaryPath ?? frame3.path : frame3.path;
      const name = readString5(token2, frame3.type.kind === "dictionary" ? { kind: "string" } : frame3.type, keyPath), path2 = propertyPath(frame3.path, name);
      errorPath = path2;
      if (frame3.type.kind === "dictionary") {
        frame3.dictionaryPath = path2;
        frame3.pending = { type: frame3.type.value, dictionaryKey: name, path: path2 };
        return;
      }
      const discriminator = frame3.type.discriminator;
      if (frame3.metadataName && (name === "$id" || name === "$ref" || name === frame3.metadataName && frame3.ordinaryMemberSeen))
        error2("The metadata property is either not supported by the type or is not the first property in the deserialized JSON object.", path2, token2, true);
      if (name === frame3.metadataName) {
        if (frame3.metadataSeen)
          error2(`Deserialized object contains a duplicate '${name}' metadata property.`, path2, token2, true);
        frame3.metadataSeen = true;
        frame3.pending = { path: path2, metadata: true };
        return;
      }
      if (discriminator)
        missingDiscriminator(frame3, token2);
      frame3.ordinaryMemberSeen = true;
      const normalized = policy.propertyNameCaseInsensitive ? ordinalIgnoreCaseKey(name) : name;
      const member8 = frame3.type.members.find((member9) => {
        const candidate2 = memberName(member9, policy);
        return (policy.propertyNameCaseInsensitive ? ordinalIgnoreCaseKey(candidate2) : candidate2) === normalized;
      });
      if (!member8 && !frame3.type.extensionData && (frame3.type.disallow ?? policy.unmappedMemberHandling === "disallow"))
        error2(`The JSON property '${name}' could not be mapped to any .NET member contained in type '${frame3.type.name}'.`, path2, token2);
      frame3.pending = member8 && member8.ignore !== "always" && member8.readOnly !== true ? { type: member8.type, member: member8, path: path2 } : !member8 && frame3.type.extensionData ? { type: { kind: "json-element" }, extensionKey: name, path: path2 } : { path: path2 };
      return;
    }
    if (token2.type === "EndObject" || token2.type === "EndArray") {
      if (!frame3)
        throw new Error("JSON end without a frame.");
      errorPath = frame3.type.kind === "dictionary" ? frame3.dictionaryPath ?? frame3.path : frame3.path;
      const completedPath = errorPath;
      finishMetadata(frame3, token2);
      if (frame3.type.kind === "object") {
        if (frame3.type.discriminator)
          missingDiscriminator(frame3, token2);
        const missing2 = frame3.type.members.filter((member8) => member8.required && !frame3.seen.has(member8.name));
        if (missing2.length)
          error2(`JSON deserialization for type '${frame3.type.name}' was missing required properties including: ${missingPropertyNames(missing2, policy)}.`, frame3.path, token2);
        for (const property7 of frame3.buffered) {
          try {
            frame3.value[property7.member.name] = deserializeNativeJson(property7.value.getRawText(), property7.member.type, { ...policy, numberHandling: property7.member.numberHandling ?? frame3.numberHandling });
          } catch (failure) {
            if (!(failure instanceof NativeJsonSerializerError) || failure.path === null)
              throw failure;
            const path2 = property7.path + failure.path.slice(1);
            const position = nativeJsonPosition(text58, token2.end);
            const message2 = failure.nativeMessage.replace(/ Path: .*? \| LineNumber: \d+ \| BytePositionInLine: \d+\.$/s, ` Path: ${path2} | LineNumber: ${position.lineNumber} | BytePositionInLine: ${position.bytePositionInLine}.`);
            throw new NativeJsonSerializerError(failure.exceptionType, message2, path2, position.lineNumber, position.bytePositionInLine);
          }
        }
      }
      stack.pop();
      frame3.assign(frame3.value);
      if (!stack.length && frame3.type.kind === "dictionary")
        errorPath = completedPath;
      return;
    }
    if (frame3?.pending?.metadata) {
      const { path: path2 } = frame3.pending;
      delete frame3.pending;
      if (token2.type !== "String" && token2.type !== "Number")
        error2(`The '$id', '$ref' or '$type' metadata properties must be JSON strings. Current token type is '${token2.type}'.`, path2, token2, true);
      if (token2.type === "String")
        frame3.metadataPending = readString5(token2, frame3.type, path2);
      else {
        const value3 = integer(token2.value.number, 32, false, false);
        if (value3 === void 0)
          conversion(frame3.type, path2, token2);
        frame3.metadataPending = Number(value3);
      }
      errorPath = frame3.path;
      return;
    }
    let numberHandling = policy.numberHandling;
    let target6 = type3, path = "$", assign3 = (value3) => {
      result3 = value3;
    };
    if (frame3) {
      if (frame3.type.kind === "array") {
        target6 = frame3.type.element;
        numberHandling = frame3.numberHandling;
        const values3 = frame3.value;
        path = `${frame3.path}[${values3.length}]`;
        assign3 = (value3) => {
          values3.push(value3);
        };
      } else {
        const pending = frame3.pending;
        delete frame3.pending;
        if (!pending?.type) {
          if (token2.type === "StartObject" || token2.type === "StartArray")
            skipDepth = token2.depth;
          else
            errorPath = frame3.path;
          return;
        }
        target6 = pending.type;
        numberHandling = frame3.type.kind === "dictionary" ? frame3.numberHandling : pending.member?.numberHandling ?? (frame3.type.kind === "object" ? frame3.type.numberHandling : void 0) ?? policy.numberHandling;
        path = pending.path;
        if (frame3.type.kind === "object" && frame3.type.constructorParameters && pending.member?.constructorParameter === false) {
          target6 = { kind: "json-element" };
          assign3 = (value3) => {
            frame3.buffered.push({ member: pending.member, path, value: value3 });
            frame3.seen.add(pending.member.name);
          };
        } else {
          assign3 = (value3) => {
            if (pending.dictionaryKey !== void 0) {
              frame3.value.set(pending.dictionaryKey, value3);
              return;
            }
            const record51 = frame3.value;
            if (pending.extensionKey !== void 0 && frame3.type.kind === "object") {
              const extras = record51[frame3.type.extensionData] ??= /* @__PURE__ */ new Map();
              extras.set(pending.extensionKey, value3);
            } else {
              record51[pending.member.name] = value3;
              frame3.seen.add(pending.member.name);
            }
          };
        }
      }
    }
    const completed = assign3;
    assign3 = (value3) => {
      completed(value3);
      errorPath = frame3?.type.kind === "array" ? `${frame3.path}[${frame3.value.length}]` : frame3?.type.kind === "dictionary" ? frame3.dictionaryPath ?? frame3.path : frame3?.path ?? "$";
    };
    errorPath = path;
    if (target6.kind === "dictionary")
      checkDictionaryType(target6);
    if (token2.type === "Null" && (target6.kind === "object" || target6.kind === "array" || target6.kind === "dictionary" || target6.kind === "string" || target6.kind === "parse-value-converter" || target6.nullable)) {
      assign3(null);
      return;
    }
    if (target6.kind === "json-element") {
      if (token2.type === "StartObject" || token2.type === "StartArray")
        capture = { depth: token2.depth, start: token2.start, complete: (raw3) => assign3(new NativeJsonElement(raw3, { maxDepth: policy.maxDepth })) };
      else
        assign3(new NativeJsonElement(text58.slice(token2.start, token2.end), { maxDepth: policy.maxDepth }));
      return;
    }
    if (target6.kind === "parse-value-converter") {
      const converterType = target6;
      const read7 = (raw3, endToken) => {
        const document = new NativeJsonDocument(raw3, { maxDepth: policy.maxDepth });
        try {
          assign3(converterType.converter.Read(document.rootElement, policy));
        } catch (failure) {
          if (failure instanceof NativeJsonSerializerError && failure.exceptionType === "JsonException") {
            const position = nativeJsonPosition(text58, endToken.end);
            if (failure.path === null)
              Object.defineProperty(failure, "path", { value: path });
            if (failure.lineNumber === null)
              Object.defineProperty(failure, "lineNumber", { value: position.lineNumber });
            if (failure.bytePositionInLine === null)
              Object.defineProperty(failure, "bytePositionInLine", { value: position.bytePositionInLine });
          }
          if (failure instanceof NativeJsonValueError && failure.source === nativeJsonRethrowableExceptionSource && (failure.exceptionType === "InvalidOperationException" || failure.exceptionType === "FormatException"))
            conversion(converterType, path, endToken);
          throw failure;
        } finally {
          document.dispose();
        }
      };
      if (token2.type === "StartObject" || token2.type === "StartArray")
        capture = { depth: token2.depth, start: token2.start, complete: read7 };
      else
        read7(text58.slice(token2.start, token2.end), token2);
      return;
    }
    if (target6.kind === "object" || target6.kind === "array" || target6.kind === "dictionary") {
      if (token2.type !== (target6.kind === "array" ? "StartArray" : "StartObject"))
        conversion(target6, path, token2);
      stack.push({ type: target6, path, value: target6.kind === "object" ? objectDefaults(target6) : target6.kind === "dictionary" ? new NativeJsonDictionary(target6.value) : [], seen: /* @__PURE__ */ new Set(), numberHandling: target6.kind === "object" ? target6.numberHandling ?? policy.numberHandling : numberHandling, buffered: [], metadataSeen: false, ordinaryMemberSeen: false, ...target6.kind === "object" && target6.discriminator ? { metadataName: target6.discriminator.name } : {}, assign: assign3 });
      if (target6.kind === "array")
        errorPath = `${path}[0]`;
      return;
    }
    if (target6.kind === "clr-enum") {
      const converter = enums.get(target6);
      if (!converter.supported)
        error2(`The type '${target6.name}' is not supported.`, path, token2, true, true);
      const value3 = token2.type === "String" ? converter.readString(readString5(token2, target6, path)) : token2.type === "Number" ? converter.readNumber(token2.value.number) : void 0;
      if (value3 === void 0)
        conversion(target6, path, token2);
      assign3(value3);
      return;
    }
    if (target6.kind === "strict-enum") {
      if (token2.type !== "String")
        error2(`Expected a supported ${target6.enumName} name.`, path, token2);
      let name;
      try {
        name = getNativeJsonString(text58.slice(token2.start, token2.stringEnd ?? token2.end));
      } catch (failure) {
        if (failure instanceof NativeJsonValueError && failure.exceptionType === "InvalidOperationException" && failure.source === nativeJsonRethrowableExceptionSource)
          conversion(target6, path, token2);
        throw failure;
      }
      const value3 = strictEnums.get(target6).readName(name);
      if (value3 === void 0)
        error2(`Expected a supported ${target6.enumName} name.`, path, token2);
      assign3(value3);
      return;
    }
    if (target6.kind === "date-time-offset") {
      if (token2.type !== "String")
        conversion(target6, path, token2);
      let value3;
      try {
        value3 = readNativeJsonDateTimeOffsetToken(text58.slice(token2.start, token2.stringEnd ?? token2.end), target6.resolveLocalOffset);
      } catch (failure) {
        if (failure instanceof NativeJsonValueError && failure.source === nativeJsonRethrowableExceptionSource)
          conversion(target6, path, token2);
        throw failure;
      }
      if (value3 === void 0)
        conversion(target6, path, token2);
      assign3(value3);
      return;
    }
    if (target6.kind === "enum") {
      if (token2.type !== "String")
        error2(`Expected a supported ${target6.name.split(".").at(-1)} name.`, path, token2);
      const value3 = readString5(token2, target6, path);
      if (!target6.values.includes(value3))
        error2(`Expected a supported ${target6.name.split(".").at(-1)} name.`, path, token2);
      assign3(value3);
      return;
    }
    if (target6.kind === "string") {
      if (token2.type !== "String")
        conversion(target6, path, token2);
      assign3(readString5(token2, target6, path));
      return;
    }
    if (target6.kind === "boolean") {
      if (token2.type !== "True" && token2.type !== "False")
        conversion(target6, path, token2);
      assign3(token2.type === "True");
      return;
    }
    if (target6.kind === "decimal") {
      if (token2.type !== "Number" && !(token2.type === "String" && numberHandling & 1))
        conversion(target6, path, token2);
      const literal4 = token2.type === "String" ? readString5(token2, target6, path) : token2.value.number;
      const value3 = tryReadNativeJsonDecimal(literal4);
      if (value3 === void 0)
        conversion(target6, path, token2);
      assign3(value3);
      return;
    }
    if (target6.kind === "double") {
      const quoted2 = token2.type === "String";
      if (token2.type !== "Number" && !(quoted2 && numberHandling & 5))
        conversion(target6, path, token2);
      const literal4 = quoted2 ? readString5(token2, target6, path) : token2.value.number;
      const number4 = quoted2 && !(numberHandling & 1) && !["NaN", "Infinity", "-Infinity"].includes(literal4) ? void 0 : readNativeDouble(literal4, quoted2);
      if (number4 === void 0)
        conversion(target6, path, token2);
      assign3(number4);
      return;
    }
    const quoted = token2.type === "String", bits = target6.kind === "int64" ? 64 : 32;
    const numberText = quoted ? readString5(token2, target6, path) : token2.type === "Number" ? token2.value.number : "";
    if (token2.type !== "Number" && !(quoted && (numberHandling & 1 || target6.longString))) {
      if (target6.longString)
        error2("Expected an Int64 number or string.", path, token2);
      conversion(target6, path, token2);
    }
    const number3 = integer(numberText, bits, quoted, target6.longString ?? false);
    if (number3 === void 0) {
      if (quoted && target6.longString)
        error2("Expected an Int64 number or string.", path, token2);
      conversion(target6, path, token2);
    }
    assign3(target6.kind === "int64" ? number3 : Number(number3));
  }
  try {
    scanNativeJson(text58, consume, { maxDepth: policy.maxDepth });
  } catch (error3) {
    if (!(error3 instanceof NativeJsonParseError))
      throw error3;
    const message2 = error3.message.replace(" LineNumber:", ` Path: ${errorPath} | LineNumber:`);
    throw new NativeJsonSerializerError("JsonException", message2, errorPath, error3.lineNumber, error3.bytePositionInLine);
  }
  return result3;
}
function directCollectionWrite(type3, numberHandling) {
  if (type3.kind === "json-element" || type3.kind === "string" || type3.kind === "boolean" || type3.kind === "clr-enum" || type3.kind === "date-time-offset")
    return true;
  return (type3.kind === "int32" || type3.kind === "int64" || type3.kind === "double" || type3.kind === "decimal") && !type3.longString && numberHandling === 0;
}
var parseValueConverterWriterContexts = [];
function serializeNativeJson(value3, type3, options = "default") {
  const policy = resolveNativeJsonSerializerPolicy(options);
  const { enums, strictEnums } = prepareConverters(type3, policy.encoder);
  const encoder = policy.encoder;
  const quote = (text58) => serializeNativeJsonString(text58, encoder);
  function encode5(value4, type4, path, depth = 0, numberHandling = policy.numberHandling, throughConverter = true) {
    if (type4.kind === "dictionary")
      checkDictionaryType(type4);
    if (throughConverter && depth >= policy.maxDepth)
      throw new NativeJsonSerializerError("JsonException", `A possible object cycle was detected. This can either be due to a cycle or if the object depth is larger than the maximum allowed depth of ${policy.maxDepth}. Consider using ReferenceHandler.Preserve on JsonSerializerOptions to support cycles. Path: ${path}.`, path, null, null);
    if (value4 === null)
      return "null";
    if (type4.kind === "parse-value-converter") {
      parseValueConverterWriterContexts.push({ path, depth, operations: type4.writerOperations });
      try {
        return type4.converter.Write(value4, policy);
      } finally {
        parseValueConverterWriterContexts.pop();
      }
    }
    if (type4.kind === "date-time-offset")
      return writeNativeJsonDateTimeOffset(value4);
    if (type4.kind === "decimal")
      return writeNativeJsonDecimal(value4, numberHandling);
    if (type4.kind === "clr-enum") {
      const converter = enums.get(type4);
      if (!converter.supported)
        throw new NativeJsonSerializerError("NotSupportedException", `The type '${type4.name}' is not supported. Path: ${path}.`, path, null, null);
      const encoded = converter.writeValue(value4);
      if (encoded === void 0)
        throw new NativeJsonSerializerError("JsonException", `The object or value could not be serialized. Path: ${path}.`, path, null, null);
      return encoded;
    }
    if (type4.kind === "strict-enum") {
      const name = strictEnums.get(type4).writeName(value4);
      if (name === void 0)
        throw new NativeJsonSerializerError("JsonException", `Unsupported ${type4.enumName} value.`, path, null, null);
      return quote(name);
    }
    if (type4.kind === "json-element") {
      try {
        return value4.write(encoder, { maxDepth: policy.maxDepth, initialDepth: depth });
      } catch (failure) {
        if (!(failure instanceof NativeJsonValueError) || failure.exceptionType !== "InvalidOperationException" || failure.source !== nativeJsonRethrowableExceptionSource)
          throw failure;
        throw new NativeJsonSerializerError("JsonException", `The object or value could not be serialized. Path: ${path}.`, path, null, null);
      }
    }
    if (type4.kind === "dictionary") {
      const fields2 = [];
      for (const [key2, item3] of value4) {
        dictionaryKey(key2);
        const name = policy.dictionaryKeyPolicy === "camel-case" ? nativeCamelCaseName(key2) : key2;
        const directWrite = type4.collection !== "System.Collections.Generic.IReadOnlyDictionary`2" && directCollectionWrite(type4.value, numberHandling);
        fields2.push(quote(name) + ":" + encode5(item3, type4.value, path, depth + 1, numberHandling, !directWrite));
      }
      return "{" + fields2.join(",") + "}";
    }
    if (type4.kind === "object") {
      const record51 = value4;
      let concrete = type4;
      const fields2 = [];
      if (type4.discriminator) {
        const derived2 = type4.discriminator.types[String(record51.Type)];
        if (!derived2)
          throw new TypeError("Unknown DTO discriminator.");
        concrete = derived2;
        fields2.push(quote(type4.discriminator.name) + ":" + quote(String(record51.Type)));
      }
      numberHandling = concrete.numberHandling ?? policy.numberHandling;
      for (const member8 of concrete.members) {
        if (member8.ignore === "always")
          continue;
        const item3 = record51[member8.name] === void 0 ? member8.defaultValue ?? defaultValue(member8.type) : record51[member8.name];
        const ignore = member8.ignore ?? (policy.defaultIgnoreCondition === "when-writing-null" ? "null" : policy.defaultIgnoreCondition === "when-writing-default" ? "default" : "never");
        if (item3 === null && (ignore === "null" || ignore === "default"))
          continue;
        if (ignore === "default" && member8.type.kind === "enum" && !member8.type.nullable && member8.type.zeroValue === void 0)
          throw new TypeError("Native enum CLR zero-value metadata is required for ignoring defaults.");
        if (ignore === "default" && (item3 === defaultValue(member8.type) || member8.type.kind === "json-element" && !member8.type.nullable && item3 instanceof NativeJsonElement && item3.isDefaultValue() || member8.type.kind === "date-time-offset" && !member8.type.nullable && item3 instanceof NativeJsonDateTimeOffsetValue && item3.isDefaultValue() || member8.type.kind === "decimal" && !member8.type.nullable && item3 instanceof NativeJsonDecimalValue && item3.isDefaultValue()))
          continue;
        const writer2 = parseValueConverterWriterContexts.at(-1), operations = writer2?.depth === depth ? writer2.operations : void 0;
        const serializeMember = operations?.serializeMembers.includes(member8.name) ?? false;
        const directMember = operations?.directMembers.includes(member8.name) ?? false;
        const text58 = item3 === null && !serializeMember ? "null" : encode5(item3, member8.type, propertyPath(path, member8.name), depth + 1, member8.numberHandling ?? numberHandling, !directMember);
        fields2.push(quote(memberName(member8, policy)) + ":" + text58);
      }
      if (concrete.extensionData && record51[concrete.extensionData] != null)
        for (const [name, item3] of record51[concrete.extensionData])
          fields2.push(quote(name) + ":" + encode5(item3, { kind: "json-element" }, propertyPath(path, concrete.extensionData), depth + 1, policy.numberHandling, false));
      return "{" + fields2.join(",") + "}";
    }
    if (type4.kind === "array")
      return "[" + value4.map((item3) => encode5(item3, type4.element, path, depth + 1, numberHandling, !directCollectionWrite(type4.element, numberHandling))).join(",") + "]";
    if (type4.kind === "int32" || type4.kind === "int64")
      return type4.longString ? quote(String(value4)) : numberHandling & 2 ? '"' + String(value4) + '"' : String(value4);
    if (type4.kind === "double") {
      const number3 = value4;
      if (!Number.isFinite(number3) && numberHandling & 6)
        return '"' + (Number.isNaN(number3) ? "NaN" : number3 < 0 ? "-Infinity" : "Infinity") + '"';
      const text58 = writeNativeDouble(number3);
      return numberHandling & 2 ? '"' + text58 + '"' : text58;
    }
    if (type4.kind === "enum" && !type4.values.includes(value4))
      throw new NativeJsonSerializerError("JsonException", `Unsupported ${type4.name.split(".").at(-1)} value.`, path, null, null);
    return typeof value4 === "string" ? quote(value4) : String(value4);
  }
  const writer = parseValueConverterWriterContexts.at(-1);
  return encode5(value3, type3, writer?.path ?? "$", writer?.depth ?? 0);
}
function readNativeDouble(text58, quoted) {
  if (quoted && ["NaN", "Infinity", "-Infinity"].includes(text58))
    return text58 === "NaN" ? NaN : text58 === "Infinity" ? Infinity : -Infinity;
  if (!/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/.test(text58))
    return void 0;
  const value3 = Number(text58);
  return quoted && !Number.isFinite(value3) ? void 0 : value3;
}
function writeNativeDouble(value3) {
  if (!Number.isFinite(value3))
    throw new NativeJsonSerializerError("ArgumentException", ".NET number values such as positive and negative infinity cannot be written as valid JSON. To make it work when using 'JsonSerializer', consider specifying 'JsonNumberHandling.AllowNamedFloatingPointLiterals' (see https://learn.microsoft.com/dotnet/api/system.text.json.serialization.jsonnumberhandling).", null, null, null);
  if (Object.is(value3, -0))
    return "-0";
  const sign = value3 < 0 ? "-" : "", parts2 = Math.abs(value3).toString().split(/[eE]/), mantissa = parts2[0];
  const point = mantissa.indexOf("."), raw3 = mantissa.replace(".", ""), first2 = raw3.search(/[1-9]/);
  if (first2 < 0)
    return "0";
  const exponent = (point < 0 ? raw3.length : point) - first2 - 1 + Number(parts2[1] ?? 0), digits2 = raw3.slice(first2).replace(/0+$/, "");
  if (exponent < -4 || exponent >= 17)
    return sign + digits2[0] + (digits2.length > 1 ? "." + digits2.slice(1) : "") + "E" + (exponent < 0 ? "-" : "+") + Math.abs(exponent).toString().padStart(2, "0");
  const decimal2 = exponent + 1;
  return sign + (decimal2 <= 0 ? "0." + "0".repeat(-decimal2) + digits2 : decimal2 >= digits2.length ? digits2 + "0".repeat(decimal2 - digits2.length) : digits2.slice(0, decimal2) + "." + digits2.slice(decimal2));
}
export { resolveNativeJsonSerializerPolicy, serializeNativeJson, NativeJsonSerializerError, compareNativeJsonDecimal, tryGetNativeJsonElementDecimal, tryGetNativeJsonElementDateTimeOffset, deserializeNativeJson, hasNativeFormText, trimNativeFormText, requireFormMutation, FormMutationError, formControlReferences, validateCompactControlSubtree, canonicalFormControlType, validateCompactWorkflowForm, evaluateWorkflowNodeFinalStages, prepareWorkflowTerminalGraph, readNativeJsonDateTimeOffsetToken, writeNativeJsonDateTimeOffset, formRoot, findFormControl, prepareLegacyFormControlForEdit, formPointerSet, formPointerGet, formPointerSetNode, normalizeWorkflowAgentInputs, NativeJsonDictionary, formPointerRemove, validateCompactFormProperty, APPROVAL_GRAPH_TYPES, validateWorkflowGraph, WORKFLOW_NODE_TYPES, workflowMarkedPaths, workflowPathValues, loadWorkflowNodeContract, WorkflowNodeContracts, evaluateWorkflowNodePropertySchemas, workflowPositiveDecimal, workflowTaskFormReferenceErrors, workflowNodeSemanticErrors, workflowLoopVariableReferenceErrors, workflowExplicitLoopSourceErrors, workflowDocumentReferenceErrors, workflowDirectFlowReferenceErrors, workflowScopedSequenceFlows, workflowPositionConflicts, evaluateEmbeddedSchema, prepareFormAction, applyCompletedFormAction, applyFormActionArtifact, resumeFormAction, getFormActions, deleteFormControl, moveFormControl, nativeCamelCaseName, prepareNativeJsonEnumConverter, NativeJsonEnumConverter, createNativeStrictEnumConverter, tryParseNativeJsonDateTimeOffsetBytes, getNativeJsonElementDateTimeOffset, readNativeJsonDateTimeOffsetPropertyName, writeNativeJsonDateTimeOffsetPropertyName, getNativeJsonDateTimeOffsetSchema, tryParseNativeJsonDecimalUtf8, tryReadNativeJsonDecimal, getNativeJsonElementDecimal, readNativeJsonDecimalPropertyName, formatNativeJsonDecimal, writeNativeJsonDecimal, writeNativeJsonDecimalPropertyName, getNativeJsonDecimalSchema };
