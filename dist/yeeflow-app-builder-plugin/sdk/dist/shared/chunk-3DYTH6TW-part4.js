import "./chunk-3DYTH6TW-part3.js";
import { deepFreeze, requireValue, listWorkflowInitialLayout, assertJson, canonicalJson, exact, text, sha256, matchesMcpEndpoint, isNativeHost, object, parseMcpBody, int64, decodeNotificationRules, validateListWorkflowBundle, validateWorkflowBundleCarrier, replaceListWorkflowConditions, editListWorkflowTrigger, prepareListWorkflowTrigger, encodeWorkflowTriggerCandidate, rebuildListWorkflowBundleCreate, prepareListWorkflowBundleUpdate, listWorkflowCaseLabel, LIST_WORKFLOW_NAME, pinnedTool, checkedListWorkflowExecutionInput, normalizedScopes, scopeAllows, listWorkflowLogicalTarget, prepareListWorkflowBundle, native_app_generated_default, dashboardStepTypes, dashboardControlTypes, dashboardCollectionStepTypes, ProtocolError, canonicalFormControlType, isNativeGuid, resourcePath, catalogKind, SDK_VERSION, PROTOCOL_VERSION, product, logicalTool, native_form_generated_default, checkedAppExecutionInput, prepareAppCreate, prepareAppSettings, prepareAppResources, encodeAppResources, encodeApp, submittedAppIds } from "./chunk-3DYTH6TW-part0.js";
import { list_workflow_native_codec_generated_default, native_bundle_generated_default, list_workflow_native_submit_generated_default, list_workflow_store_policies_generated_default } from "./chunk-3DYTH6TW-part3.js";
import { WORKFLOW_RESOURCE_MARKER, compressMarkedWorkflowResource, readWorkflowResource, LocalResourceCatalog, readReleaseText, openCurrentResourceAuthority, native_basic_list_generated_default } from "./chunk-3DYTH6TW-part2.js";
import { contentHash, bytesHash, native_agent_copilot_generated_default, resourceDigest, canonicalReleaseJson, productionListObjectWriteHash, productionViewToolHashes } from "./chunk-3DYTH6TW-part1.js";


// dist/runtime/list-workflow-native-codec.js
deepFreeze(list_workflow_native_codec_generated_default);
deepFreeze(native_bundle_generated_default);
deepFreeze(list_workflow_native_submit_generated_default);
requireValue(list_workflow_native_codec_generated_default.marker === WORKFLOW_RESOURCE_MARKER, "WorkflowNativeMarker", "facts.marker");
var listWorkflowNativeFactsHash = contentHash({ codec: list_workflow_native_codec_generated_default, submission: list_workflow_native_submit_generated_default, layout: listWorkflowInitialLayout });
var json12 = (value) => {
  assertJson(value);
  return value;
};
var same20 = (a, b) => canonicalJson(json12(a)) === canonicalJson(json12(b));
var nullableSystemFieldProperties = /* @__PURE__ */ new Set(["CreatedBy", "ModifiedBy", "DefaultValue", "Ext1", "Ext2", "Ext3"]);
function appId(publication2) {
  exact(publication2, [
    "kind",
    "formatVersion",
    "environment",
    "endpoint",
    "host",
    "pluginVersion",
    "sdkVersion",
    "protocolVersion",
    "manifestHash",
    "configurationHash",
    "parameters"
  ], [], "publication");
  text(publication2.pluginVersion, "pluginVersion");
  sha256(publication2.manifestHash);
  sha256(publication2.configurationHash);
  exact(publication2.parameters, ["appId"], [], "parameters");
  requireValue(publication2.kind === "AppPluginPublication" && publication2.formatVersion === "1.0" && matchesMcpEndpoint(publication2) && isNativeHost(publication2.host) && publication2.sdkVersion === "0.1.0" && publication2.protocolVersion === "1.0" && Number.isInteger(publication2.parameters.appId) && publication2.parameters.appId > 0 && publication2.parameters.appId <= 999, "BundlePublicationMismatch", "publication");
  return publication2.parameters.appId;
}
function unknownGuard(target2, bundle, definitionResourceId) {
  const blocked = [list_workflow_native_codec_generated_default.unknownCase.mappingId, list_workflow_native_codec_generated_default.unknownCase.workflowId, list_workflow_native_codec_generated_default.unknownCase.definitionResourceId, ...list_workflow_native_codec_generated_default.unknownCase.triggerIds];
  const ids = [target2.objectId, target2.workflowId, definitionResourceId, ...bundle.Triggers.map((t) => t.ID)];
  requireValue(!ids.some((id3) => id3 !== void 0 && blocked.includes(id3)), "BundleUnknownActionLocked", "originalUnknownIdentifiers");
}
function hostContext(reads, target2, fields, publication2) {
  exact(reads, ["metadata", "listInfo"], [], "hostReads");
  const metadata2 = object(parseMcpBody(reads.metadata), "metadata"), info = object(metadata2.Data, "metadata.Data");
  const list = object(parseMcpBody(reads.listInfo), "listInfo"), definition = object(list.Data, "listInfo.Data");
  const configured = appId(publication2);
  requireValue(metadata2.Status === 0 && list.Status === 0 && info.AppId === configured && definition.AppID === configured && info.ListSetId === target2.applicationId && info.ListId === target2.listId && definition.ListID === target2.listId && [1, 16].includes(target2.listType) && info.Type === target2.listType && definition.Type === target2.listType && Array.isArray(info.Fields), "BundleHostContextMismatch", "metadata/listInfo");
  const seen = /* @__PURE__ */ new Set();
  const nativeFields = info.Fields.map((value) => {
    const field = structuredClone(object(object(value, "field").Definition, "field.Definition"));
    if (typeof field.Rules === "string")
      field.Rules = JSON.parse(field.Rules);
    if (field.Rules === null)
      field.Rules = {};
    object(field.Rules, "Rules");
    assertJson(field);
    const system = list_workflow_native_codec_generated_default.systemFieldSentinels.find((value2) => value2.FieldID === field.FieldID);
    const id3 = system ? system.FieldID : int64(field.FieldID, "FieldID");
    requireValue(!seen.has(id3), "BundleHostFieldMismatch", `FieldID=${id3}, duplicate FieldID`);
    if (system) {
      const sentinel = system;
      const differences = [.../* @__PURE__ */ new Set([...Object.keys(field), ...Object.keys(sentinel)])].sort().filter((key2) => {
        if (key2 === "Created" || nullableSystemFieldProperties.has(key2) && field[key2] === null && !Object.hasOwn(sentinel, key2))
          return false;
        return !Object.hasOwn(field, key2) || !Object.hasOwn(sentinel, key2) || !same20(field[key2], sentinel[key2]);
      });
      requireValue(differences.length === 0, "BundleHostFieldMismatch", `FieldID=${id3}, properties=${differences.join(",")}`);
    } else {
      requireValue(field.ListID === target2.listId, "BundleHostFieldMismatch", `FieldID=${id3}, properties=ListID`);
    }
    seen.add(id3);
    return field;
  });
  for (const bound of fields) {
    const matches6 = nativeFields.filter((field) => field.FieldID === bound.field.FieldID);
    requireValue(matches6.length === 1, "BundleHostFieldMismatch", bound.field.FieldID);
    if (bound.proof === "ListMetadata") {
      requireValue(same20(matches6[0], bound.field) && nativeFields.filter((f) => f.InternalName === bound.field.InternalName).length === 1, "BundleHostFieldMismatch", bound.field.FieldID);
      continue;
    }
    for (const key2 of ["ListID", "FieldName", "FieldType", "FieldIndex", "InternalName", "DisplayName", "Type", "Rules", "IsSystem", "IsUnique", "Status"])
      requireValue(same20(matches6[0][key2], bound.field[key2]), "BundleHostFieldMismatch", key2);
    if (Object.hasOwn(matches6[0], "IsFilter"))
      requireValue(typeof matches6[0].IsFilter === "boolean" && matches6[0].IsFilter === bound.field.IsFilter, "BundleHostFieldMismatch", "IsFilter");
    if (Object.hasOwn(matches6[0], "DefaultValue"))
      requireValue(same20(matches6[0].DefaultValue, bound.field.DefaultValue), "BundleHostFieldMismatch", "DefaultValue");
  }
  return { listInfo: json12(definition), listFields: nativeFields, appId: configured };
}
function bindListWorkflowTriggerFields(input2, reads, publication2) {
  const ids = /* @__PURE__ */ new Set();
  function collect(conditions) {
    for (const condition of conditions) {
      if (condition.fieldId)
        ids.add(condition.fieldId);
      if (condition.rightFieldId)
        ids.add(condition.rightFieldId);
      if (condition.conditions)
        collect(condition.conditions);
    }
  }
  for (const trigger of input2.triggers) {
    for (const id3 of trigger.fieldIds ?? [])
      ids.add(id3);
    if (trigger.date)
      ids.add(trigger.date.fieldId);
    collect(trigger.conditions);
  }
  for (const { field } of input2.fields)
    ids.delete(field.FieldID);
  const withForms = input2.definitionJson?.pageurls?.length;
  const initiators = new Set(input2.triggers.map((t) => t.runAsUser).filter((name) => name && !["CreatedBy", "ModifiedBy"].includes(name)));
  if (!ids.size && !withForms && !initiators.size)
    return input2;
  const context = hostContext(reads, input2.target, input2.fields, publication2);
  const fields = [...input2.fields];
  if (withForms || initiators.size) {
    for (const field of context.listFields)
      if ((withForms || initiators.has(field.InternalName)) && field.ListID === input2.target.listId && !fields.some((item) => item.field.FieldID === field.FieldID))
        ids.add(field.FieldID);
  }
  for (const id3 of ids) {
    const field = context.listFields.find((f) => f.FieldID === id3);
    requireValue(field, "BundleTriggerFieldUnresolved", id3);
    fields.push({ proof: "ListMetadata", field });
  }
  return { ...input2, fields };
}
function compressListWorkflowDefinition(definition, signal) {
  signal?.throwIfAborted();
  assertJson(definition);
  requireSubmitRoot(definition);
  requireValue(definition.workflowType === 1 && definition.graphver === 2, "BundleNativeType", "definition");
  return compressMarkedWorkflowResource(JSON.stringify(definition, null, 2) + "\n", signal);
}
function decodeListWorkflowDefinition(encoded, signal) {
  const decoded = readWorkflowResource(encoded, signal), definition = object(JSON.parse(decoded.text), "definition");
  assertJson(definition);
  signal?.throwIfAborted();
  return deepFreeze({ encoding: decoded.encoding, definition });
}
function logicalGraph(definition) {
  requireValue((definition.workflowType === void 0 || definition.workflowType === 1) && (definition.graphver === void 0 || definition.graphver === 2), "BundleNativeType", "workflowType/graphver");
  const variables = object(definition.variables, "variables");
  exact(variables, ["basic", "listref"], ["filter", "tempVars"], "variables");
  return {
    childshapes: structuredClone(definition.childshapes),
    pageurls: structuredClone(definition.pageurls),
    variables: { ...structuredClone(variables), filter: variables.filter ?? [], tempVars: variables.tempVars ?? [] },
    workflowType: 1,
    graphver: 2
  };
}
function projectCarrier(baseline) {
  const w = baseline.Workflow, m = baseline.Mapping;
  const decoded = decodeListWorkflowDefinition(w.DefResource).definition;
  return {
    Workflow: {
      id: w.ProcModelID,
      key: w.Key,
      Name: w.Name,
      Description: w.Description ?? "",
      workflowType: 1,
      definitionJson: logicalGraph(decoded)
    },
    Mapping: { ...structuredClone(m), Description: w.Description ?? "" },
    Triggers: baseline.Triggers.map((value) => {
      const trigger = structuredClone(value);
      if (trigger.Receiver != null)
        requireValue(typeof trigger.Receiver === "string" && same20(JSON.parse(trigger.Receiver), { Identities: [], ListDefs: [] }), "BundleNativeReceiverUnsupported", "Receiver");
      delete trigger.Receiver;
      trigger.From ??= "";
      trigger.Rules = decodeNotificationRules(value.Rules);
      return trigger;
    })
  };
}
function projectNativeListWorkflowBaseline(baseline, target2, fields, hostReads, publication2) {
  assertJson(baseline);
  exact(baseline, ["Workflow", "Mapping", "Triggers"], [], "baseline");
  unknownGuard(target2, baseline, baseline.Workflow.DefResourceID);
  const logical = projectCarrier(baseline), context = hostContext(hostReads, target2, fields, publication2);
  requireValue(baseline.Workflow.AppID === context.appId && baseline.Workflow.WorkflowType === 1 && baseline.Workflow.ListID === target2.listId && baseline.Workflow.ProcModelID === target2.workflowId && baseline.Workflow.Key === target2.key && baseline.Mapping.ID === target2.objectId && baseline.Mapping.ListID === target2.listId && baseline.Mapping.DefKey === target2.key && baseline.Workflow.Deployed === false && [0, 1].includes(baseline.Workflow.Status), "BundleNativeBaselineScope", "Workflow");
  validateNativeEnvelope(decodeListWorkflowDefinition(baseline.Workflow.DefResource).definition, logical, target2, fields, hostReads, publication2);
  return logical;
}
function validateNativeEnvelope(definition, logical, target2, fields, hostReads, publication2) {
  assertJson(definition);
  const context = hostContext(hostReads, target2, fields, publication2);
  exact(definition, ["childshapes", "pageurls", "variables", "ProcModelAppID", "ProcModelListID", "ProcModelListSetID", "AppListSetID"], ["listInfo", "listFields", "workflowType", "graphver", "defkey", "flowPage", "iconURL", "lineType", "graphposition", "graphzoom", "ext"], "definition");
  if (definition.ext !== void 0)
    object(definition.ext, "definition.ext");
  requireValue(definition.ProcModelAppID === context.appId && definition.ProcModelListID === target2.listId && definition.ProcModelListSetID === target2.applicationId && definition.AppListSetID === target2.applicationId && (definition.defkey === void 0 || definition.defkey === target2.key), "BundleNativeIdentity", "root");
  for (const key2 of list_workflow_native_submit_generated_default.prohibitedResourceRootKeys)
    if (Object.hasOwn(definition, key2))
      requireValue(same20(definition[key2], context[key2]), "BundleNativeHostContextMismatch", key2);
  requireValue(same20(logicalGraph(definition), logical.Workflow.definitionJson), "BundleNativeGraphMismatch", "graph");
  for (const key2 of ["flowPage", "iconURL", "lineType", "graphzoom"])
    if (definition[key2] !== void 0)
      requireValue(same20(definition[key2], list_workflow_native_codec_generated_default.rootTemplate[key2]), "BundleNativeEnvelopeUnsupported", key2);
  if (definition.graphposition !== void 0) {
    const position = exact(definition.graphposition, ["x", "y", "width", "height"], [], "graphposition");
    requireValue(Object.values(position).every((value) => typeof value === "number" && Number.isFinite(value)), "BundleNativeEnvelopeUnsupported", "graphposition");
    const { x, y, width, height } = position;
    requireValue(width > 0 && height > 0, "BundleNativeViewportInvalid", "graphposition");
    for (const node of logical.Workflow.definitionJson.childshapes)
      if (node.stencil.id !== "SequenceFlow")
        requireValue(node.position && node.position.x >= x && node.position.y >= y && node.position.x + listWorkflowInitialLayout.eventDiameter <= x + width && node.position.y + listWorkflowInitialLayout.eventDiameter <= y + height, "BundleNativeEventOutsideViewport", node.id);
  }
}
function requireSubmitRoot(definition) {
  for (const key2 of list_workflow_native_submit_generated_default.prohibitedResourceRootKeys)
    requireValue(!Object.hasOwn(definition, key2), "BundleNativeReadContextInRequest", key2);
}
function validateNativeListWorkflowDefinition(definition, logical, target2, fields, hostReads, publication2, resources) {
  requireSubmitRoot(definition);
  validateListWorkflowBundle(logical, target2, fields, resources);
  validateNativeEnvelope(definition, logical, target2, fields, hostReads, publication2);
}
function nativeCandidate(operation4, logical, definition, bundle, baseline, parent) {
  const Mode = operation4 === "Create" ? "Create" : "Update";
  const request = {
    applicationId: logical.target.applicationId,
    listId: logical.target.listId,
    kind: "WorkflowBundle",
    input: { Mode, ObjectId: logical.target.objectId, Definition: { WorkflowBundle: bundle } }
  };
  const schema = Mode === "Create" ? native_bundle_generated_default.createOperation.InputSchema : native_bundle_generated_default.updateOperation.InputSchema;
  const projected = structuredClone(request), b = projected.input.Definition.WorkflowBundle;
  for (const t of b.Triggers) {
    if (t.From == null)
      t.From = "";
    delete t.Receiver;
  }
  validateWorkflowBundleCarrier(projected, logical.target, Mode, schema, baseline ?? void 0);
  requireValue(bundle.Workflow.Deployed === false, "BundleSaveOnlyRequired", "Deployed");
  int64(bundle.Workflow.DefResourceID, "DefResourceID");
  requireValue(![
    logical.target.applicationId,
    logical.target.listId,
    logical.target.objectId,
    logical.target.workflowId,
    ...bundle.Triggers.map((t) => t.ID)
  ].includes(bundle.Workflow.DefResourceID), "BundleNativeIdentity", "DefResourceID");
  if (parent)
    checkListWorkflowSavedParent(parent, logical.target, baseline);
  else
    unknownGuard(logical.target, bundle, bundle.Workflow.DefResourceID);
  return deepFreeze(structuredClone({
    kind: "NativeListWorkflowCandidate",
    operation: operation4,
    logical,
    definition,
    resourceEncoding: decodeListWorkflowDefinition(bundle.Workflow.DefResource).encoding,
    request,
    baseline,
    requestHash: contentHash(json12(request)),
    definitionHash: contentHash(json12(definition)),
    publicationCommand: "SaveOnly",
    formalIdentity: null,
    nativeSubmit: false
  }));
}
function fitListGraph(definition, graph) {
  const positions = graph.childshapes.filter((n) => n.stencil.id !== "SequenceFlow" && n.position).map((n) => n.position);
  if (!positions.length)
    return;
  const viewport = object(definition.graphposition ?? listWorkflowInitialLayout.graphposition, "graphposition");
  const x = Math.min(Number(viewport.x), ...positions.map((p) => p.x));
  const y = Math.min(Number(viewport.y), ...positions.map((p) => p.y));
  const edge = listWorkflowInitialLayout.eventDiameter;
  definition.graphposition = {
    x,
    y,
    width: Math.max(Number(viewport.x) + Number(viewport.width), ...positions.map((p) => p.x + edge)) - x,
    height: Math.max(Number(viewport.y) + Number(viewport.height), ...positions.map((p) => p.y + edge)) - y
  };
}
function prepareListWorkflowDefinitionEdit(target2, edit, resources, reads, publication2, published) {
  const { baseline } = edit;
  const context = hostContext(reads, target2, edit.fields, publication2);
  const fields = [...edit.fields];
  const known = new Set(fields.map((item) => item.field.FieldID));
  for (const field of context.listFields) {
    if (!known.has(field.FieldID) && field.ListID === target2.listId)
      fields.push({ proof: "ListMetadata", field });
  }
  exact(baseline, ["Workflow", "Mapping", "Triggers"], [], "baseline");
  const w = baseline.Workflow;
  if (published)
    int64(w.DeployedDefID, "DeployedDefID");
  requireValue(w.AppID === context.appId && w.WorkflowType === 1 && w.ListID === target2.listId && w.ProcModelID === target2.workflowId && w.Key === target2.key && typeof w.Deployed === "boolean" && (published ? w.Status === 1 : w.Deployed === false && w.Status === 0 && w.DeployedDefID === "0"), "BundleNativeBaselineScope", "Workflow");
  const bundle = structuredClone(baseline);
  const original = projectCarrier(baseline);
  const next = structuredClone(original);
  const graph = next.Workflow.definitionJson;
  const definition = structuredClone(decodeListWorkflowDefinition(w.DefResource).definition);
  const enriched = list_workflow_native_submit_generated_default.prohibitedResourceRootKeys.some((key2) => Object.hasOwn(definition, key2));
  if (definition.listInfo != null)
    requireValue(object(definition.listInfo, "listInfo").ListID === target2.listId, "BundleNativeHostContextMismatch", "listInfo");
  for (const key2 of list_workflow_native_submit_generated_default.prohibitedResourceRootKeys)
    delete definition[key2];
  requireSubmitRoot(definition);
  const diff = [];
  function record4(path2, before, after) {
    requireValue(!same20(before, after), "BundleEditUnchanged", path2);
    diff.push({ path: path2, before: json12(before), after: json12(after) });
  }
  if (edit.nodes !== void 0) {
    record4("/childshapes", graph.childshapes, edit.nodes);
    graph.childshapes = structuredClone(edit.nodes);
    definition.childshapes = json12(graph.childshapes);
    fitListGraph(definition, graph);
  }
  if (edit.variables !== void 0) {
    record4("/variables", graph.variables, edit.variables);
    graph.variables = structuredClone(edit.variables);
    definition.variables = json12(graph.variables);
  }
  if (edit.pageurls !== void 0) {
    record4("/pageurls", graph.pageurls, edit.pageurls);
    graph.pageurls = structuredClone(edit.pageurls);
    definition.pageurls = json12(graph.pageurls);
  }
  if (edit.name !== void 0) {
    const name = text(edit.name, "name").trim();
    record4("/Workflow/Name", next.Workflow.Name, name);
    next.Workflow.Name = bundle.Workflow.Name = name;
    if (next.Mapping.Title !== name)
      record4("/Mapping/Title", next.Mapping.Title, name);
    next.Mapping.Title = bundle.Mapping.Title = name;
  }
  if (edit.description !== void 0) {
    requireValue(typeof edit.description === "string", "InvalidDescription", "description");
    record4("/Workflow/Description", next.Workflow.Description, edit.description);
    next.Workflow.Description = next.Mapping.Description = bundle.Workflow.Description = edit.description;
  }
  const seen = /* @__PURE__ */ new Set();
  requireValue(edit.triggerConditions === void 0 || Array.isArray(edit.triggerConditions), "InvalidBundleConditions", "triggerConditions");
  for (const update of edit.triggerConditions ?? []) {
    exact(update, ["triggerId", "conditions"], [], "triggerConditions");
    const index = next.Triggers.findIndex((t) => t.ID === update.triggerId);
    requireValue(index >= 0 && !seen.has(update.triggerId), "BundleTriggerUpdateUnresolved", "triggerId");
    seen.add(update.triggerId);
    const trigger = next.Triggers[index];
    const conditions = replaceListWorkflowConditions(trigger, target2, fields, update.conditions);
    record4("/Triggers/" + index + "/Rules/Conditions", trigger.Rules.Conditions, conditions);
    trigger.Rules.Conditions = conditions;
    bundle.Triggers[index].Rules = JSON.stringify(trigger.Rules);
  }
  requireValue(edit.triggerEdits === void 0 || Array.isArray(edit.triggerEdits), "InvalidBundleTriggers", "triggerEdits");
  for (const update of edit.triggerEdits ?? []) {
    const { triggerId, ...patch } = update;
    const index = next.Triggers.findIndex((t) => t.ID === triggerId);
    requireValue(index >= 0 && !seen.has(triggerId), "BundleTriggerUpdateUnresolved", "triggerId");
    seen.add(triggerId);
    const prior = next.Triggers[index];
    const revised = editListWorkflowTrigger(prior, fields, patch);
    record4("/Triggers/" + index, prior, revised);
    next.Triggers[index] = revised;
    const native = bundle.Triggers[index];
    native.Title = revised.Title;
    native.Status = revised.Status;
    if (!same20(prior.Rules, revised.Rules)) {
      const raw2 = object(JSON.parse(native.Rules), "Rules");
      for (const key2 of ["Conditions", "RunAsUser", "Rules"])
        if (!same20(prior.Rules[key2] ?? null, revised.Rules[key2] ?? null))
          raw2[key2] = revised.Rules[key2];
      native.Rules = JSON.stringify(raw2);
    }
  }
  requireValue(edit.addTriggers === void 0 || Array.isArray(edit.addTriggers), "InvalidBundleTriggers", "addTriggers");
  for (const spec of edit.addTriggers ?? []) {
    const added = prepareListWorkflowTrigger(spec, target2, fields);
    diff.push({ path: "/Triggers/" + next.Triggers.length, after: json12(added) });
    next.Triggers.push(added);
    bundle.Triggers.push(encodeWorkflowTriggerCandidate(added));
  }
  requireValue(diff.length, "BundleEditUnchanged", "definition");
  validateListWorkflowBundle(next, target2, fields, resources, original);
  validateNativeEnvelope(definition, next, target2, fields, reads, publication2);
  bundle.Workflow.Deployed = false;
  if (enriched || edit.nodes || edit.variables || edit.pageurls)
    bundle.Workflow.DefResource = compressMarkedWorkflowResource(JSON.stringify(definition, null, 2) + "\n");
  const logical = {
    kind: "ListWorkflowBundleCandidate",
    operation: "Update",
    target: target2,
    baseline: original,
    definition: next,
    fields,
    resources,
    diff
  };
  return nativeCandidate("DefinitionEdit", logical, definition, bundle, baseline);
}
function prepareNativeListWorkflowCreate(logical, input2, publication2, signal) {
  signal?.throwIfAborted();
  exact(input2, ["definitionResourceId", "hostReads"], [], "nativeInput");
  int64(input2.definitionResourceId);
  requireValue(logical.operation === "Create" && same20(logical, rebuildListWorkflowBundleCreate(logical)), "BundleNativeCandidateMismatch", "logical");
  unknownGuard(logical.target, logical.definition, input2.definitionResourceId);
  const context = hostContext(input2.hostReads, logical.target, logical.fields, publication2);
  const definition = {
    ...structuredClone(list_workflow_native_codec_generated_default.rootTemplate),
    ...structuredClone(logical.definition.Workflow.definitionJson),
    graphposition: { ...listWorkflowInitialLayout.graphposition },
    ProcModelAppID: context.appId,
    ProcModelListID: logical.target.listId,
    ProcModelListSetID: logical.target.applicationId,
    AppListSetID: logical.target.applicationId,
    defkey: logical.target.key
  };
  if (logical.creation?.definitionJson)
    fitListGraph(definition, logical.definition.Workflow.definitionJson);
  validateNativeListWorkflowDefinition(definition, logical.definition, logical.target, logical.fields, input2.hostReads, publication2, logical.resources);
  const { Description, ...mapping } = logical.definition.Mapping;
  requireValue(Description === logical.definition.Workflow.Description, "BundleDescriptionProjectionMismatch", "Description");
  const bundle = {
    Workflow: {
      AppID: context.appId,
      ListID: logical.target.listId,
      ProcModelID: logical.target.workflowId,
      Key: logical.target.key,
      Name: logical.definition.Workflow.Name,
      Description,
      WorkflowType: 1,
      DefResourceID: input2.definitionResourceId,
      Status: list_workflow_native_codec_generated_default.publicationRule.saveOnlyCommand.Status,
      Deployed: false,
      DefResource: compressListWorkflowDefinition(definition, signal)
    },
    Mapping: { ...mapping, Method: 0 },
    Triggers: logical.definition.Triggers.map((t) => encodeWorkflowTriggerCandidate(t))
  };
  const candidate3 = nativeCandidate("Create", logical, definition, bundle, null);
  signal?.throwIfAborted();
  return candidate3;
}
function prepareNativeListWorkflowTitleUpdate(logical, input2, publication2, signal) {
  signal?.throwIfAborted();
  exact(input2, ["baseline", "hostReads"], [], "nativeInput");
  const projected = projectNativeListWorkflowBaseline(input2.baseline, logical.target, logical.fields, input2.hostReads, publication2);
  requireValue(logical.operation === "Update" && same20(logical.baseline, projected) && logical.diff.length === 1 && /^\/Triggers\/(?:0|[1-9]\d*)\/Title$/.test(logical.diff[0].path), "BundleNativeUpdateOutsideScope", "baseline/diff");
  const index = Number(logical.diff[0].path.split("/")[2]), original = input2.baseline.Triggers[index];
  requireValue(original && Number.isSafeInteger(index) && typeof logical.diff[0].after === "string", "BundleNativeUpdateOutsideScope", "index/Title");
  requireValue(same20(logical, prepareListWorkflowBundleUpdate(logical.target, projected, logical.fields, logical.resources, original.ID, logical.diff[0].after)), "BundleNativeCandidateMismatch", "logical");
  const readDefinition = decodeListWorkflowDefinition(input2.baseline.Workflow.DefResource).definition;
  const definition = structuredClone(readDefinition);
  for (const key2 of list_workflow_native_submit_generated_default.prohibitedResourceRootKeys)
    delete definition[key2];
  validateNativeListWorkflowDefinition(definition, projected, logical.target, logical.fields, input2.hostReads, publication2, logical.resources);
  const bundle = structuredClone(input2.baseline);
  if (list_workflow_native_submit_generated_default.prohibitedResourceRootKeys.some((key2) => Object.hasOwn(readDefinition, key2)))
    bundle.Workflow.DefResource = compressMarkedWorkflowResource(JSON.stringify(definition, null, 2) + "\n", signal);
  bundle.Triggers[index].Title = logical.diff[0].after;
  const candidate3 = nativeCandidate("TriggerTitleUpdate", logical, definition, bundle, input2.baseline);
  signal?.throwIfAborted();
  return candidate3;
}
function checkListWorkflowSavedParent(parent, target2, baseline) {
  exact(parent, ["kind", "request", "response"], parent.kind === "StoreParent" ? ["runId", "stepKey", "attempt", "requestHash", "sourceSchemaHash", "actionRef", "operationId"] : [], "savedParent");
  requireValue(["ExternalManualParent", "StoreParent"].includes(parent.kind), "BundleSavedParentRequired", "parent");
  if (parent.kind === "ExternalManualParent")
    requireValue(contentHash(json12(parent.request)) === "176e99d952eeb044a48f406c4b20ad0f514766c5d8f9db04d7a2314be402ad2b" && contentHash(parent.response) === "b4781946e14b9e0e8070fdcb637d866a62203326ff3b36ab4b2ef008c67d2eac", "BundleManualParentMismatch", "parent");
  else {
    text(parent.runId, "runId");
    text(parent.stepKey, "stepKey");
    text(parent.actionRef, "actionRef");
    text(parent.operationId, "operationId");
    sha256(parent.requestHash);
    sha256(parent.sourceSchemaHash);
    requireValue(Number.isSafeInteger(parent.attempt) && parent.attempt > 0, "BundleSavedParentRequired", "attempt");
  }
  const response2 = object(parent.response, "parent.response"), body = object(parseMcpBody(response2), "body"), receipt = object(body.Receipt, "Receipt");
  requireValue(response2.isError !== true && body.Status === 0 && body.Data === true && receipt.ListId === target2.listId && receipt.Kind === "WorkflowBundle" && same20(receipt.ObjectIds, [target2.objectId]) && receipt.Deleted === false && same20(receipt.DeletedIds, []), "BundleSavedParentReceiptMismatch", "Receipt");
  const request = parent.request;
  requireValue(request.applicationId === target2.applicationId && request.listId === target2.listId && request.kind === "WorkflowBundle" && request.input.ObjectId === target2.objectId && ["Create", "Update"].includes(request.input.Mode), "BundleSavedParentMismatch", "request");
  const submitted = request.input.Definition.WorkflowBundle, observed = structuredClone(baseline);
  for (const [key2, value] of [["IsItemPerm", false], ["DeployedDefID", "0"], ["Perms", []]]) {
    if (!Object.hasOwn(submitted.Workflow, key2) && Object.hasOwn(observed.Workflow, key2)) {
      requireValue(same20(observed.Workflow[key2], value), "BundleSavedParentBaselineMismatch", key2);
      delete observed.Workflow[key2];
    }
  }
  requireValue(same20(observed, submitted), "BundleSavedParentBaselineMismatch", "completeBundle");
}
function prepareSavedNativeListWorkflowUpdate(target2, baseline, fields, resources, reads, publication2, parent, change, signal) {
  signal?.throwIfAborted();
  const fixed = deepFreeze(structuredClone({ target: target2, baseline, fields, resources, reads, publication: publication2, parent, change }));
  checkListWorkflowSavedParent(fixed.parent, fixed.target, fixed.baseline);
  const context = hostContext(fixed.reads, fixed.target, fixed.fields, fixed.publication), w = fixed.baseline.Workflow;
  requireValue(w.AppID === context.appId && w.WorkflowType === 1 && w.Deployed === false && w.Status === 0 && w.DeployedDefID === "0" && w.ProcModelID === fixed.target.workflowId && w.ListID === fixed.target.listId && w.Key === fixed.target.key, "BundleNativeBaselineScope", "Workflow");
  const readDefinition = decodeListWorkflowDefinition(w.DefResource).definition;
  requireSubmitRoot(readDefinition);
  const bundle = structuredClone(fixed.baseline), definition = structuredClone(readDefinition);
  const original = projectCarrier(fixed.baseline);
  let logical;
  if (fixed.change.kind === "LayoutRepair") {
    const policy2 = object(JSON.parse(list_workflow_store_policies_generated_default.find((p) => p.relativePath.endsWith("/layout.json")).content), "layoutPolicy"), broken = object(policy2.knownBroken, "knownBroken"), repair2 = object(policy2.repair, "repair");
    const nodes = definition.childshapes;
    requireValue(Array.isArray(nodes) && nodes.length === 3 && nodes[0].stencil.id === "StartNoneEvent" && nodes[1].stencil.id === "EndNoneEvent" && same20(nodes[0].position, broken.start) && same20(nodes[1].position, broken.end) && same20(definition.graphposition, broken.graphposition), "BundleLayoutRepairBaselineMismatch", "knownBroken");
    nodes[0].position = structuredClone(repair2.start);
    nodes[1].position = structuredClone(repair2.end);
    definition.graphposition = json12(structuredClone(repair2.graphposition));
    bundle.Workflow.DefResource = compressListWorkflowDefinition(definition, signal);
    const projected = projectCarrier(bundle);
    validateNativeListWorkflowDefinition(definition, projected, fixed.target, fixed.fields, fixed.reads, fixed.publication, fixed.resources);
    logical = {
      kind: "ListWorkflowBundleCandidate",
      operation: "Update",
      target: fixed.target,
      definition: projected,
      baseline: original,
      fields: fixed.fields,
      resources: fixed.resources,
      diff: [
        { path: "/childshapes/0/position", before: json12(broken.start), after: json12(repair2.start) },
        { path: "/childshapes/1/position", before: json12(broken.end), after: json12(repair2.end) },
        { path: "/graphposition", before: json12(broken.graphposition), after: json12(repair2.graphposition) }
      ]
    };
  } else {
    exact(fixed.change, ["kind", "triggerId", "title"], [], "change");
    logical = prepareListWorkflowBundleUpdate(fixed.target, original, fixed.fields, fixed.resources, fixed.change.triggerId, fixed.change.title);
    const triggerId = fixed.change.triggerId;
    const index = fixed.baseline.Triggers.findIndex((t) => t.ID === triggerId);
    bundle.Triggers[index].Title = fixed.change.title;
    validateNativeListWorkflowDefinition(definition, original, fixed.target, fixed.fields, fixed.reads, fixed.publication, fixed.resources);
  }
  const prepared2 = nativeCandidate(fixed.change.kind, logical, definition, bundle, fixed.baseline, fixed.parent);
  signal?.throwIfAborted();
  return prepared2;
}

// dist/runtime/list-workflow-create-reads.js
function validateListWorkflowCreateReads(reads, input2, definitionResourceId) {
  exact(reads, ["createContract", "updateContract", "index", "keyCheck"], [], "reads");
  parseMcpBody(reads.createContract);
  parseMcpBody(reads.updateContract);
  const index = object(parseMcpBody(reads.index), "index"), items2 = object(index.Data, "Data").Items;
  requireValue(index.Status === 0 && Array.isArray(items2), "BundleIndexUnavailable", "index");
  requireValue(index.TotalCount === void 0 || index.TotalCount === null || index.TotalCount === 0 || index.TotalCount === items2.length, "BundleIndexUnavailable", "TotalCount");
  const proposed = /* @__PURE__ */ new Set([input2.target.objectId, input2.target.workflowId, ...input2.triggers.map((t) => t.id), ...definitionResourceId ? [int64(definitionResourceId)] : []]);
  const seen = /* @__PURE__ */ new Set(), keys = /* @__PURE__ */ new Set(), mappings = /* @__PURE__ */ new Set(), linkedMappings = [];
  const expectedName = listWorkflowCaseLabel(input2.target.key)?.name ?? LIST_WORKFLOW_NAME;
  for (const item of items2) {
    const value = object(item, "item"), id3 = int64(value.ObjectID, "ObjectID");
    requireValue(text(value.Kind, "Kind").trim().length > 0 && text(value.Title, "Title").trim().length > 0, "BundleIndexAmbiguous", "Kind/Title");
    requireValue(!seen.has(id3), "BundleIndexAmbiguous", "ObjectID");
    seen.add(id3);
    requireValue(!proposed.has(id3), "BundleIdentityAlreadyExists", "ObjectID");
    if (value.MappingID != null) {
      const mapping = int64(value.MappingID, "MappingID");
      requireValue(value.Kind === "WorkflowBundle" && mapping === id3 || value.Kind === "Notification", "BundleIndexAmbiguous", "MappingID");
      if (value.Kind === "Notification")
        linkedMappings.push(mapping);
    }
    if (value.Kind === "WorkflowBundle") {
      mappings.add(id3);
      const workflowId = int64(value.WorkflowID, "WorkflowID"), key3 = text(value.WorkflowKey, "WorkflowKey");
      requireValue(key3.trim() === key3 && !seen.has(workflowId) && !keys.has(key3), "BundleIndexAmbiguous", "WorkflowID/WorkflowKey");
      seen.add(workflowId);
      keys.add(key3);
      requireValue(!proposed.has(workflowId), "BundleIdentityAlreadyExists", "WorkflowID");
      requireValue(value.Title.trim().toLowerCase() !== expectedName.toLowerCase() && key3 !== input2.target.key, "DedicatedBundleAlreadyExists", "index");
    } else
      requireValue(value.WorkflowID == null && value.WorkflowKey == null, "BundleIndexAmbiguous", "WorkflowID/WorkflowKey");
  }
  requireValue(linkedMappings.every((id3) => mappings.has(id3) && !proposed.has(id3)), "BundleIndexAmbiguous", "Notification.MappingID");
  const key2 = exact(parseMcpBody(reads.keyCheck), ["Key", "Exists"], [], "keyCheck");
  requireValue(key2.Key === input2.target.key && key2.Exists === false, "BundleKeyUnavailable", "keyCheck");
}

// dist/runtime/list-workflow-execution.js
var json13 = (v) => {
  assertJson(v);
  return v;
};
var same21 = (a, b) => canonicalJson(json13(a)) === canonicalJson(json13(b));
var LIST_WORKFLOW_EXECUTION_BINDING = "codex-local-list-workflow-t15-v1";
var listWorkflowSaveToolHash = sha256(native_bundle_generated_default.tools[pinnedTool("appbuilder_list_object_write")].declarationHash);
var listWorkflowExecutionFactsHash = contentHash(json13({ original: listWorkflowNativeFactsHash, policies: list_workflow_store_policies_generated_default.map((p) => ({ path: p.relativePath, hash: p.contentHash })) }));
function rebuildListWorkflowExecution(value) {
  const input2 = checkedListWorkflowExecutionInput(value), prep = input2.preparation;
  requireValue(input2.nativeFactsHash === listWorkflowExecutionFactsHash && matchesMcpEndpoint(input2.publication) && isNativeHost(input2.publication.host), "BundleStorePublicationMismatch", "publication/facts");
  const scopes = normalizedScopes(input2.allowedScopes);
  requireValue(input2.resources.every((r) => scopeAllows(r.relativePath, scopes)), "BundleStoreScopeMismatch", "resources");
  const resources = input2.resources.filter((r) => r.kind !== "Default");
  if (prep.kind === "Create") {
    exact(prep, ["kind", "workflow", "nativeInput", "reads"], [], "preparation");
    exact(prep.nativeInput, ["definitionResourceId", "hostReads"], [], "nativeInput");
    requireValue(input2.operation === "Create" && same21(prep.workflow.target, listWorkflowLogicalTarget(input2.target)) && object(object(parseMcpBody(prep.nativeInput.hostReads.listInfo), "listInfo").Data, "listInfo.Data").WorkspaceID === input2.target.workspaceId, "BundleStoreNecessaryReadMismatch", "target/listInfo");
    validateListWorkflowCreateReads(prep.reads, prep.workflow, prep.nativeInput.definitionResourceId);
    const hostReads = { metadata: prep.nativeInput.hostReads.metadata, listInfo: prep.nativeInput.hostReads.listInfo };
    const workflow = bindListWorkflowTriggerFields(prep.workflow, hostReads, input2.publication);
    const logical = prepareListWorkflowBundle({ ...workflow, resources });
    const built2 = prepareNativeListWorkflowCreate(logical, {
      definitionResourceId: prep.nativeInput.definitionResourceId,
      hostReads
    }, input2.publication);
    requireValue(same21(input2.changedPaths, logical.diff.map((d) => d.path)), "BundleStoreChangedPathsMismatch", "changedPaths");
    return built2;
  }
  if (prep.kind === "DefinitionEdit")
    exact(prep, ["kind", "baseline", "reads", "fields"], ["nodes", "variables", "pageurls", "name", "description", "triggerConditions", "triggerEdits", "addTriggers"], "preparation");
  else
    exact(prep, ["kind", "baseline", "reads", "parent", "fields"], prep.kind === "TriggerTitleUpdate" ? ["triggerId", "title"] : [], "preparation");
  exact(prep.reads, ["bundle", "metadata", "listInfo", "workflowMetadata"], [], "reads");
  const baselineRead = object(parseMcpBody(prep.reads.bundle), "bundle"), metadata2 = object(parseMcpBody(prep.reads.workflowMetadata), "workflowMetadata");
  const listInfo = object(parseMcpBody(prep.reads.listInfo), "listInfo");
  requireValue(baselineRead.Status === 0 && same21(object(baselineRead.Data, "bundle.Data").WorkflowBundle, prep.baseline) && object(listInfo.Data, "listInfo.Data").WorkspaceID === input2.target.workspaceId && metadata2.AppId === input2.target.appId && metadata2.ListSetId === input2.target.applicationId && metadata2.ListId === input2.target.listId && metadata2.ProcessModelId === input2.target.workflowId && metadata2.Key === input2.target.key && metadata2.WorkflowType === 1 && (prep.kind === "DefinitionEdit" ? typeof metadata2.Published === "boolean" : metadata2.Published === false), "BundleStoreNecessaryReadMismatch", "reads");
  if (prep.kind === "DefinitionEdit") {
    const built2 = prepareListWorkflowDefinitionEdit(listWorkflowLogicalTarget(input2.target), prep, resources, { metadata: prep.reads.metadata, listInfo: prep.reads.listInfo }, input2.publication, metadata2.Published === true);
    requireValue(same21(input2.changedPaths, built2.logical.diff.map((d) => d.path)), "BundleStoreChangedPathsMismatch", "changedPaths");
    return built2;
  }
  const change = prep.kind === "LayoutRepair" ? { kind: prep.kind } : { kind: prep.kind, triggerId: prep.triggerId, title: prep.title };
  const built = prepareSavedNativeListWorkflowUpdate(listWorkflowLogicalTarget(input2.target), prep.baseline, prep.fields, resources, { metadata: prep.reads.metadata, listInfo: prep.reads.listInfo }, input2.publication, prep.parent, change);
  requireValue(same21(input2.changedPaths, built.logical.diff.map((d) => d.path)), "BundleStoreChangedPathsMismatch", "changedPaths");
  return built;
}
function listWorkflowExecutionArguments(input2) {
  const built = rebuildListWorkflowExecution(input2);
  requireValue(same21(input2.definition, built), "BundleStoreCandidateMismatch", "definition");
  return json13(built.request);
}
function validateListWorkflowResult(input2, result) {
  requireValue(!result.receipt || result.receipt.kind === "McpList", "BundleStoreReceiptKindMismatch", "receipt");
  if (result.receipt)
    requireValue(result.receipt.ListId === input2.target.listId && result.receipt.Kind === "WorkflowBundle" && same21(result.receipt.ObjectIds, [input2.target.objectId]) && result.receipt.Deleted === false && same21(result.receipt.DeletedIds, []), "BundleStoreReceiptTargetMismatch", "receipt");
  requireValue(result.status !== "Succeeded" || result.actualStatus === 0 && result.receipt?.kind === "McpList" && !result.partialReceipts.length, "BundleStoreReceiptRequired", "result");
}
function listWorkflowSaveResponse(input2, rawResponse) {
  const result = { status: "Unknown", partialReceipts: [], error: { code: "BundleSaveNotConfirmed", paths: [], source: "Transport", disposition: "manual" } };
  try {
    const raw2 = object(rawResponse, "response"), body = object(parseMcpBody(raw2), "body"), r = body.Receipt;
    if (typeof body.Status === "number" || typeof body.Status === "string")
      result.actualStatus = body.Status;
    if (raw2.isError !== true && body.Status === 0 && body.Data === true && (body.PartialReceipts === void 0 || Array.isArray(body.PartialReceipts) && body.PartialReceipts.length === 0) && r && typeof r === "object" && !Array.isArray(r)) {
      const receipt = r;
      if (receipt.ListId === input2.target.listId && receipt.Kind === "WorkflowBundle" && same21(receipt.ObjectIds, [input2.target.objectId]) && receipt.Deleted === false && same21(receipt.DeletedIds, [])) {
        result.status = "Succeeded";
        delete result.error;
        result.receipt = { kind: "McpList", ListId: input2.target.listId, Kind: "WorkflowBundle", ObjectIds: [input2.target.objectId], Deleted: false, DeletedIds: [] };
      }
    }
    if (typeof raw2.serverRequestId === "string")
      result.serverRequestId = raw2.serverRequestId;
  } catch {
  }
  const bundleResponse = { kind: "ListWorkflowSaveResponse", rawResponse: structuredClone(rawResponse), responseHash: contentHash(rawResponse) };
  return { result, bundleResponse };
}
function validateListWorkflowSaveResponse(input2, result, response2) {
  requireValue(response2, "BundleStoreResponseRequired", "bundleResponse");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "bundleResponse");
  const rebuilt = listWorkflowSaveResponse(input2, response2.rawResponse);
  requireValue(same21(rebuilt.result, result) && same21(rebuilt.bundleResponse, response2), "BundleStoreResponseMismatch", "bundleResponse/result");
}

// dist/contracts/native-fields.generated.js
var native_fields_generated_default = { "version": "codex-native-fields-v1", "endpoint": "disabled:test-endpoint", "adapterBinding": "codex-native-fields-v1", "descriptorProvenance": "actual registered declaration; not raw tools/list", "operation": { "ToolName": "appbuilder_list_fields_write", "Target": "Fields", "Mode": "Create", "DefinitionMember": "Fields", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update", "Delete"] }, "Fields": { "description": "Explicit Upserts and Deletes. Create only adds; Update allows mixed changes; Delete accepts only Deletes. Upserts contain complete field definitions.", "type": ["object", "null"], "properties": { "Upserts": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ListID": { "type": "string", "format": "int64" }, "FieldID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "FieldName": { "description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.", "type": ["string", "null"] }, "FieldType": { "description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime.", "type": ["string", "null"] }, "FieldIndex": { "description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1.", "type": "integer" }, "DisplayName": { "description": "Unique user-facing field name within the list.", "type": ["string", "null"] }, "InternalName": { "description": "Unique field identifier within the list, used by APIs, queries, and mappings.", "type": ["string", "null"] }, "Type": { "description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.", "type": ["string", "null"] }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } } }, "Deletes": { "type": ["array", "null"], "items": { "type": "string" } } } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "input"] }, "Rules": "input.Fields must contain changes. Upserts are complete fields with matching ListID, FieldID, FieldName, FieldType, FieldIndex, InternalName, DisplayName and Type. Read existing fields first. Unmentioned fields are retained. System fields cannot be edited. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "operationHash": "b98401e5cfe4308f0313e59756ffc9a39b076e7c36216b965e9cbb09f7734cf1", "tools": { "appbuilder_list_fields_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_fields_write", "declarationHash": "1920893fd389bcd48fe13947a3c3662520f975e23ed22554d4b9386cc82b164b", "description": 'Applies explicit field Upserts/Deletes to a Data List, Document Library or application-bound Portal user list. Read lists_fields_get and appbuilder_list_contract (Fields) first. Each Upsert is the complete target field definition; omitted fields remain unchanged. Create only adds, Update permits mixed changes, Delete only removes explicit IDs. System fields, including Portal account fields, cannot be changed.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_fields_write(args: { applicationId: string; input: {\n  // Explicit Upserts and Deletes. Create only adds; Update allows mixed changes; Delete accepts only Deletes. Upserts contain complete field definitions.\n  Fields?: { Deletes?: Array<string> | null; Upserts?: Array<{\n  Category?: number;\n  DefaultValue?: string | null;\n  // Unique user-facing field name within the list.\n  DisplayName?: string | null;\n  Ext1?: string | null;\n  Ext2?: string | null;\n  Ext3?: string | null;\n  // ID generated using the Snowflake algorithm.\n  FieldID?: string;\n  // Storage-type-specific index used with FieldType to form FieldName, such as Text1.\n  FieldIndex?: number;\n  // Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.\n  FieldName?: string | null;\n  // Storage type: Bigint, Text, Bit, Decimal, or Datetime.\n  FieldType?: string | null;\n  // Unique field identifier within the list, used by APIs, queries, and mappings.\n  InternalName?: string | null;\n  IsSort?: boolean;\n  IsSystem?: boolean;\n  IsUnique?: boolean;\n  ListID?: string;\n  Rules?: string | null;\n  Status?: number;\n  // Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.\n  Type?: string | null;\n}> | null; } | null;\n  Mode: "Create" | "Update" | "Delete";\n}; listId: string; }): Promise<CallToolResult<{\n  Data?: boolean;\n  Message?: string | null;\n  // Only populated after a successful save and identity/existence read-back. Does not assert full definition equivalence.\n  Receipt?: { Deleted: boolean; DeletedIds?: Array<string> | null; Kind: string | null; ListId: string | null; ObjectIds: Array<string> | null; } | null;\n  Status?: number;\n  TotalCount?: number | null;\n}>>; };\n```' }, "appbuilder_list_metadata_get": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_metadata_get", "declarationHash": "64ba24483ea1bdf63998bc36218d319ec7f1c6db5d4e4b4c3543ccab847ffcbe", "description": 'Reads Builder metadata, complete field definitions and child object summaries; verifies the list belongs to applicationId. ReadOnly describes definition mutability, not the user\'s effective permission. Does not load child definition bodies.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_metadata_get(args: { applicationId: string; listId: string; }): Promise<CallToolResult<{ Data?: {\n  AppId?: number;\n  Fields?: Array<{ Definition?: { Category?: number; Created?: string; CreatedBy?: string | null; DefaultValue?: string | null; DisplayName?: string | null; Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; FieldID?: string; FieldIndex?: number; FieldName?: string | null; FieldType?: string | null; InternalName?: string | null; IsIndex?: boolean; IsSort?: boolean; IsSystem?: boolean; IsUnique?: boolean; ListID?: string; Modified?: string; ModifiedBy?: string | null; Rules?: string | null; Status?: number; Type?: string | null; } | null; ReadOnly?: boolean; }> | null;\n  IsVerRecord?: boolean;\n  LayoutView?: string | null;\n  ListId?: string | null;\n  ListSetId?: string | null;\n  ObjectIndex?: { Items?: Array<{ IsDefault?: boolean; Kind?: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; MappingID?: string | null; ObjectID?: string; Title?: string | null; Type?: number; Url?: string | null; WorkflowID?: string | null; WorkflowKey?: string | null; }> | null; } | null;\n  // Definition mutability, matching Builder HostService; not a substitute for user permission checks.\n  ReadOnly?: boolean;\n  Title?: string | null;\n  Type?: number;\n  TypeName?: string | null;\n} | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```' }, "appbuilder_list_contract": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_contract", "declarationHash": "8c7f56f19919d8d68b1bb26c1dbb07e4e5ef2e6395ab9a8eb098f593337a81f8", "description": 'Returns the actual write-tool input schema and target/mode rules for List, Fields, View, Form, Notification, WorkflowBundle, PublicForm or SampleRecords. Available before objects exist. IDs are positive numeric strings; use utils_generate_ids for new IDs. List supports Create/Update only; SampleRecords supports Create only.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_list_contract(args: { mode: "Create" | "Update" | "Delete"; target: "List" | "Fields" | "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm" | "SampleRecords"; }): Promise<CallToolResult<{ DefinitionMember: string | null; InputSchema: unknown; Mode: "Create" | "Update" | "Delete"; Rules: string | null; Target: "List" | "Fields" | "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm" | "SampleRecords"; ToolName: string | null; }>>; };\n```' }, "lists_fields_get": { "registeredName": "mcp__yeeflow_mcp__lists_fields_get", "declarationHash": "f0a9f257ad3a132cd7ed5df0827da3e7f66384171f7966d11e4c536b2dd652f7", "description": 'Gets field definitions for a list.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__lists_fields_get(args: {\n  // 64-bit list ID encoded as a string.\n  listID: string;\n  // List hosting scope: settings=30, flowcraft=41.\n  listScope: "Settings" | "Flowcraft";\n}): Promise<CallToolResult<{ Data?: Array<{ Category?: number; Created?: string; CreatedBy?: string | null; DefaultValue?: string | null; DisplayName?: string | null; Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; FieldID?: string; FieldIndex?: number; FieldName?: string | null; FieldType?: string | null; InternalName?: string | null; IsIndex?: boolean; IsSort?: boolean; IsSystem?: boolean; IsUnique?: boolean; ListID?: string; Modified?: string; ModifiedBy?: string | null; Rules?: string | null; Status?: number; Type?: string | null; }> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```' }, "utils_generate_ids": { "registeredName": "mcp__yeeflow_mcp__utils_generate_ids", "declarationHash": "48acedf10dae5193018556ed85f0408335f36a3f94e3cbcb7d48e061c94d3c5f", "description": "Generates 1–1000 unique numeric-string IDs using the Snowflake algorithm.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__utils_generate_ids(args: { count?: number; }): Promise<CallToolResult<{ result: Array<string>; }>>; };\n```" } }, "sources": { "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/DataListFieldIdentity.cs": "06c529351e1555545258d45b2d3b4b95082608bcc59dcac2d27942f06f87b7c4", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/DataListFieldConfigureTool.cs": "26e264b743a9c129d331f5c815fc958d4ca413b60655e133d1a3ec157017a144", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/DataListFieldRulesValidator.cs": "56ba2da14f892978b8eaa5c7b930f39ea05249dc4d34f272988f6c2ef1aa0303", "resources/samples/datalist/field/input/default.json": "e7e6e75dff5082c2fb3f91e584755af3440079e8ab202c056874f4f0a03b8066", "resources/samples/datalist/field/input_number/default.json": "867cc975e48489d22c3ed7d27aea358c7b7592a690ab01548bcb75afb0e51fa7", "resources/schemas/datalist/field/input/schema.json": "b9790b2a97c2ef94b0d7c5ffd3342fc6d906333416fe1e82af99369eea62192e", "resources/schemas/datalist/field/input_number/schema.json": "c523250842f66cc7f5b6676831c8877f9dd131e3732afcbdd743b1e2d5b23aac" } };

// dist/contracts/native-view.generated.js
var native_view_generated_default = { "version": "codex-native-view-v1", "endpoint": "disabled:test-endpoint", "operationSnapshotHash": "90e0a0e2ac0123ec21dc119ad4beccc8dab05609b6c5847d2a7c3bae0da87fc6", "snapshotHash": "2727c2faeb09fe2338dcf65a764315f42bf4a49dc3172b283f3c01da3f014a6e", "adapterBinding": "codex-native-view:2727c2faeb09fe2338dcf65a764315f42bf4a49dc3172b283f3c01da3f014a6e", "descriptorProvenance": "actual Codex registered tool declarations; not raw MCP tools/list JSON", "tools": { "appbuilder_list_contract": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_contract", "declarationHash": "b4da2e0d0a2ba47626dc8a06a8fabee82eeb2fd31f6afd68460c774d9694c1d3" }, "appbuilder_list_metadata_get": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_metadata_get", "declarationHash": "0a56a50e532f9da2a61220cbee26ee90ba60b522fb9982acd038ed10827cb514" }, "appbuilder_list_object_get": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_object_get", "declarationHash": "918d6849e5bc28fee3fd31873a297647a72196bbfd16f9cb7d5abc85304f2933" }, "appbuilder_list_object_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_object_write", "declarationHash": "82872762bddb4b8e660387c6a138249595ecf2f4a2f9bb67ef51cc97a4237455" } }, "status": { "success": 0, "failed": [], "source": "direct human clarification: Status 0 represents success; other codes not classified" }, "cancellation": { "scope": "stop current task", "rollback": false, "remoteCancelMethodRequired": false } };
var nativeViewReadTools = { "appbuilder_list_objects_list": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_objects_list", "declarationHash": "c28705a9cf68cf003fcf08320eb82c2c245e2366d7b2b23b72d8bd9d301bc4e5" } };

// dist/runtime/mcp-tool-revisions.js
var applicationSaveContract = "appbuilder_application_save({workspaceId,application}): omit application.ID to create, supply it to update; LayoutView is serialized JSON; Status=0 returns Data as the application ID";
var applicationSaveToolHash = bytesHash(applicationSaveContract);
var copilotDeployment = native_agent_copilot_generated_default.tools[pinnedTool("appbuilder_copilot_deploy")];
var copilotDeploymentSaveToolHash = bytesHash(copilotDeployment.declaration.replaceAll(pinnedTool("appbuilder_copilot_deploy"), pinnedTool("appbuilder_copilot_deployment_save")));
var appResourceListToolHash = bytesHash(native_app_generated_default.tools.find((tool2) => tool2.name === pinnedTool("appbuilder_resource_get")).description.replaceAll("appbuilder_resource_get", "appbuilder_resource_list"));

// dist/runtime/form-compose.js
var profiles = {
  "workflow.form": { agent: "WorkflowFormAgent", key: "formdef" },
  "datalist.form": { agent: "ListFormAgent", key: "LayoutView" },
  publicform: { agent: "PublicFormFormAgent", key: "Resource" }
};
var normal = [...dashboardStepTypes, "submit"];
var publicSteps = ["setvar", "script", "confirm", "redirect", "submit", "otheraction", "barcode", "nfc"];
var listSteps = ["list_new", "list_update", "list_del", "list_dup", "list_move", "list_import"];
var formAuthoring = {
  command: "builder form-compose",
  input: "formDesign",
  requiresBuilderFormContext: false,
  controlTypes: dashboardControlTypes,
  normalSteps: { "workflow.form": normal, "datalist.form": normal, publicform: publicSteps },
  listSteps,
  collectionSteps: dashboardCollectionStepTypes,
  edits: ["AppendControl", "PatchControl", "UpsertAction", "BindAction"]
};
var record2 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
function child(node, key2) {
  node[key2] ??= {};
  return object(node[key2], key2);
}
function array(node, key2) {
  node[key2] ??= [];
  const items2 = node[key2];
  requireValue(Array.isArray(items2), "InvalidFormArray", key2);
  return items2;
}
function merge(node, patch) {
  for (const [key2, value] of Object.entries(patch)) {
    const prior = node[key2];
    if (record2(prior) && record2(value))
      merge(prior, value);
    else
      node[key2] = value;
  }
}
var category = (control) => control?.type === "list" ? "list" : control?.type === "collection" || control?.type === "kanban" ? "coll" : void 0;
async function composeForm(design, catalog, signal) {
  assertJson(design);
  exact(design, ["host", "definition", "edits"], [], "formDesign");
  const { host, definition, edits } = structuredClone(design);
  requireValue(Object.hasOwn(profiles, host) && Array.isArray(edits) && edits.length, "InvalidFormDesign", "host/edits");
  const { key: key2, agent: agent2 } = profiles[host];
  const root = object(object(definition, "definition")[key2], key2);
  const controls = /* @__PURE__ */ new Map(), parents = /* @__PURE__ */ new Map();
  const schemas = /* @__PURE__ */ new Set(), stepChanges = /* @__PURE__ */ new Map();
  const events = [];
  const changedBindings = /* @__PURE__ */ new Set(), changedRootActions = /* @__PURE__ */ new Set();
  const ambiguous = /* @__PURE__ */ new Set();
  const register = (node, parent, added) => {
    const id3 = added ? text(node.id, "control.id") : node.id;
    if (typeof id3 === "string" && id3) {
      if (controls.has(id3)) {
        requireValue(!added, "DuplicateControlId", id3);
        ambiguous.add(id3);
      }
      controls.set(id3, node);
    }
    parents.set(node, parent);
    if (added) {
      changedBindings.add(node);
      const type3 = text(node.type, "control.type");
      requireValue(dashboardControlTypes.includes(type3), "UnsupportedFormControl", type3);
      schemas.add(type3);
      if (record2(node.attrs) && node.attrs.actions != null) {
        requireValue(Array.isArray(node.attrs.actions) && !node.attrs.actions.length, "UseUpsertAction", String(id3));
      }
    }
    if (added && node.children != null)
      requireValue(Array.isArray(node.children), "InvalidFormArray", "children");
    if (Array.isArray(node.children))
      for (const item of node.children) {
        if (added || record2(item))
          register(object(item, "control"), node, added);
      }
  };
  for (const item of array(root, "children"))
    if (record2(item))
      register(item, root, false);
  function find2(id3) {
    const control = controls.get(text(id3, "controlId"));
    requireValue(!ambiguous.has(String(id3)), "DuplicateControlId", String(id3));
    requireValue(control, "UnknownFormControl", String(id3));
    return control;
  }
  function lookup(owner, id3) {
    const actions3 = owner === root ? root.actions : record2(owner.attrs) ? owner.attrs.actions : null;
    if (!Array.isArray(actions3))
      return;
    const matches6 = actions3.filter(record2).filter((a) => a.id === id3);
    requireValue(matches6.length <= 1, "DuplicateFormAction", id3);
    return matches6[0];
  }
  function resolve9(owner, id3) {
    for (let node = owner; node; node = parents.get(node)) {
      const action = lookup(node, id3);
      if (action)
        return action;
    }
    throw new ProtocolError("UnknownFormAction", id3);
  }
  const references = [];
  function checkSubmit(action, event) {
    if (event !== "onLoad")
      requireValue(Array.isArray(action.steps) && action.steps.some((step) => record2(step) && step.type === "submit" && record2(step.attrs) && step.attrs.submitType === (event === "onSubmit" ? "1" : "2")), "MissingSubmitStep", event);
  }
  for (const edit of edits) {
    signal?.throwIfAborted();
    if (edit.kind === "AppendControl") {
      exact(edit, ["kind", "control"], ["parentId"], "edit");
      const parent = edit.parentId === void 0 ? root : find2(edit.parentId);
      register(edit.control, parent, true);
      array(parent, "children").push(edit.control);
    } else if (edit.kind === "PatchControl") {
      exact(edit, ["kind", "controlId", "patch"], [], "edit");
      const control = find2(edit.controlId), patch = edit.patch;
      object(patch, "patch");
      requireValue(!["id", "type", "children"].some((k) => Object.hasOwn(patch, k)) && (patch.attrs === void 0 || record2(patch.attrs) && !Object.hasOwn(patch.attrs, "actions")), "FormControlIdentityOrScopeChanged", edit.controlId);
      const type3 = canonicalFormControlType(text(control.type, "control.type"));
      requireValue(dashboardControlTypes.includes(type3), "UnsupportedFormControl", type3);
      schemas.add(type3);
      if (record2(patch.attrs) && ["control_action", "control_event_rule", "input_change_action"].some((k) => Object.hasOwn(patch.attrs, k)))
        changedBindings.add(control);
      merge(control, patch);
    } else if (edit.kind === "UpsertAction") {
      exact(edit, ["kind", "action"], ["ownerControlId"], "edit");
      const owner = edit.ownerControlId === void 0 ? root : find2(edit.ownerControlId);
      const kind2 = owner === root ? void 0 : category(owner);
      requireValue(owner === root || kind2, "InvalidActionOwner", "ownerControlId");
      if (owner === root && host === "workflow.form")
        requireValue([1, 2, 3].includes(Number(definition.type)), "InvalidFormActionHost", "type");
      const action = edit.action;
      exact(action, ["id"], ["type", "name", "steps"], "action");
      const id3 = text(action.id, "action.id"), previous = lookup(owner, id3);
      requireValue(previous || isNativeGuid(id3), "InvalidActionId", id3);
      requireValue(action.type === void 0 || action.type === kind2, "InvalidActionCategory", id3);
      if (owner === root && action.steps !== void 0)
        changedRootActions.add(id3);
      const next = { ...previous, ...action };
      if (kind2)
        next.type = kind2;
      else
        delete next.type;
      text(next.name, "action.name");
      requireValue(Array.isArray(next.steps) && next.steps.length, "MissingActionSteps", id3);
      for (const step of next.steps) {
        const s = exact(step, ["type"], ["attrs", "condition", "continue", "name"], "step");
        const type3 = text(s.type, "step.type");
        requireValue(formAuthoring.normalSteps[host].includes(type3) || kind2 === "list" && listSteps.includes(type3) || kind2 === "coll" && dashboardCollectionStepTypes.some((t) => t === type3), "UnsupportedFormStep", type3);
        requireValue((s.condition === void 0 || Array.isArray(s.condition)) && (s.continue === void 0 || typeof s.continue === "boolean"), "InvalidFormStep", type3);
        if (s.name !== void 0)
          text(s.name, "step.name");
        if (s.attrs !== void 0)
          object(s.attrs, "step.attrs");
        if (type3 === "otheraction")
          references.push({ owner, id: text(object(s.attrs, "attrs").control_action, "control_action") });
        if (action.steps !== void 0) {
          const changes = stepChanges.get(type3) ?? [];
          changes.push(s);
          stepChanges.set(type3, changes);
        }
      }
      const actions3 = array(owner === root ? root : child(owner, "attrs"), "actions");
      if (previous)
        actions3[actions3.indexOf(previous)] = next;
      else
        actions3.push(next);
    } else
      requireValue(edit.kind === "BindAction", "UnknownFormEdit", "kind");
  }
  for (const { owner, id: id3 } of references)
    resolve9(owner, id3);
  for (const edit of edits)
    if (edit.kind === "BindAction") {
      exact(edit, ["kind", "actionId", "event"], ["controlId"], "edit");
      const { event, controlId } = edit, id3 = text(edit.actionId, "actionId");
      if (controlId !== void 0) {
        const control = find2(controlId);
        resolve9(control, id3);
        const type3 = canonicalFormControlType(text(control.type, "control.type"));
        requireValue(dashboardControlTypes.includes(type3), "UnsupportedFormControl", type3);
        schemas.add(type3);
        events.push({ type: type3, event });
        const attrs = child(control, "attrs");
        requireValue(["control_action", "input_change_action", "control_event_rule"].includes(event), "InvalidControlEvent", event);
        if (control.type === "timer" && event === "control_action")
          Object.assign(child(attrs, "gen"), { afterexp: "4", control_action: id3 });
        else {
          attrs[event] = id3;
          if (event === "control_action" && ["action_button", "container"].includes(String(control.type)))
            attrs["action-type"] = "1";
        }
      } else {
        const action = resolve9(root, id3);
        requireValue(["onLoad", "onSubmit", "onReject"].includes(event) && (host !== "workflow.form" || [1, 2, 3].includes(Number(definition.type))) && (event !== "onReject" || host === "datalist.form" || host === "workflow.form" && definition.type === 2), "InvalidFormEvent", event);
        checkSubmit(action, event);
        child(root, "formAction")[event] = id3;
      }
    }
  if (record2(root.formAction))
    for (const event of ["onSubmit", "onReject"]) {
      const id3 = root.formAction[event];
      if (typeof id3 === "string" && changedRootActions.has(id3))
        checkSubmit(resolve9(root, id3), event);
    }
  for (const control of changedBindings) {
    if (!record2(control.attrs))
      continue;
    for (const key3 of ["control_action", "control_event_rule", "input_change_action"]) {
      const value = control.attrs[key3];
      if (typeof value === "string" && value.trim())
        resolve9(control, value);
    }
  }
  if (catalog) {
    async function load(profile, prefix2, types2) {
      const names = [...types2];
      const result = /* @__PURE__ */ new Map();
      if (!names.length)
        return result;
      const { allowedScopes } = await catalog.resolveInstruction(profile, signal);
      await Promise.all(names.map(async (type3) => {
        const path2 = prefix2 + type3 + "/schema.json";
        const resource = await catalog.get(path2, allowedScopes, signal);
        const attrs = JSON.parse(resource.content).configurations?.attrs?.properties;
        result.set(type3, attrs ?? {});
      }));
      return result;
    }
    const controls2 = await load(agent2, "schemas/control/", schemas);
    for (const { type: type3, event } of events) {
      requireValue(type3 === "timer" && event === "control_action" || Object.hasOwn(controls2.get(type3), event), "InvalidControlEvent", type3 + "/" + event);
    }
    const actions3 = await load("ActionAgent", "schemas/action/step/", stepChanges.keys());
    for (const [type3, changes] of stepChanges)
      for (const step of changes) {
        if (record2(step.attrs))
          for (const name of Object.keys(step.attrs))
            requireValue(Object.hasOwn(actions3.get(type3), name), "InvalidFormStepProperty", type3 + "/" + name);
      }
  }
  return { status: "Draft", remoteWrite: false, definition, changedPaths: ["/" + key2] };
}

// dist/runtime/public-mcp-catalog.generated.js
var public_mcp_catalog_generated_default = { "tools": ["agents_get", "agents_list", "agents_run", "ai_runs_get", "app_install", "app_package_export", "app_package_manage", "app_template_import", "app_upgrade", "appbuilder_application_delete", "appbuilder_application_get", "appbuilder_application_move_workspace", "appbuilder_application_save", "appbuilder_component_contract", "appbuilder_component_delete", "appbuilder_component_get", "appbuilder_component_list", "appbuilder_component_permissions_apply", "appbuilder_component_permissions_get", "appbuilder_component_publish", "appbuilder_component_save", "appbuilder_component_types", "appbuilder_copilot_deployment_save", "appbuilder_copilot_deployments_list", "appbuilder_group_members_manage", "appbuilder_list_contract", "appbuilder_list_fields_write", "appbuilder_list_metadata_get", "appbuilder_list_object_get", "appbuilder_list_object_write", "appbuilder_list_objects_list", "appbuilder_list_sample_records_create", "appbuilder_list_write", "appbuilder_portal_create", "appbuilder_portal_definition_save", "appbuilder_portal_delete", "appbuilder_portal_domain_check", "appbuilder_portal_get", "appbuilder_portal_section_get", "appbuilder_portal_section_write", "appbuilder_portal_summary_get", "appbuilder_resource_contract", "appbuilder_resource_delete", "appbuilder_resource_list", "appbuilder_resource_save", "appbuilder_resource_types", "appbuilder_workflow_key_check", "appbuilder_workflow_manage", "appbuilder_workflow_metadata_get", "appbuilder_workspace_application_list", "copilots_get_sharing", "copilots_list_shared", "copilots_run", "copilots_set_sharing", "current_user_get", "data_export", "data_fields_get", "data_import", "departments_create", "departments_delete", "departments_list", "departments_update", "files_content_get", "files_upload", "get_profile", "lists_advanced_permissions_change", "lists_advanced_permissions_get", "lists_get", "lists_item_create", "lists_item_delete", "lists_item_file_add", "lists_item_get", "lists_item_update", "lists_item_versions_query", "lists_items_batch_create", "lists_items_batch_delete", "lists_items_batch_update", "lists_items_query", "lists_library_file_add", "lists_library_file_content_get", "lists_library_file_copy", "locations_create", "locations_delete", "locations_get", "locations_list", "locations_update", "metadata_manage", "organization_object_get", "positions_create", "positions_delete", "positions_list", "positions_update", "positions_users_add", "positions_users_list", "positions_users_remove", "public_form_manage", "scheduled_work_manage", "scheduled_work_query", "service_portal_group_create", "service_portal_group_delete", "service_portal_group_update", "service_portal_group_users_add", "service_portal_group_users_list", "service_portal_group_users_remove", "service_portal_groups_list", "service_portal_user_groups_list", "service_portal_users_manage", "service_portal_users_search", "service_portals_search", "tags_manage", "tenant_groups_create", "tenant_groups_delete", "tenant_groups_list", "tenant_groups_update", "tenant_groups_users_add", "tenant_groups_users_list", "tenant_groups_users_remove", "tenant_users_account_key_get", "tenant_users_create", "tenant_users_delete", "tenant_users_disable", "tenant_users_enable", "tenant_users_get", "tenant_users_manage", "tenant_users_search", "tenant_users_update", "utils_apppackage_set_sign", "utils_apppackage_verify_sign", "utils_compress_resource", "utils_decompress_resource", "utils_generate_guid", "utils_generate_ids", "webhooks_create", "webhooks_delete", "webhooks_get", "workflow_application_get", "workflow_applications_list", "workflow_delegations_manage", "workflow_delegations_query", "workflow_drafts_manage", "workflow_drafts_query", "workflow_form_start", "workflow_form_variables_get", "workflow_form_variables_update", "workflow_instance_tasks_list", "workflow_list_instances_list", "workflow_my_requests_list", "workflow_my_requests_manage", "workflow_runtime_manage", "workflow_runtime_query", "workflow_task_handle", "workflow_task_variables_get", "workflow_tasks_manage", "workflow_tasks_query", "workspace_create", "workspace_list"], "renamedTools": { "appbuilder_copilot_deploy": "appbuilder_copilot_deployment_save", "appbuilder_resource_get": "appbuilder_resource_list", "appbuilder_portal_save": "appbuilder_portal_definition_save", "app_import": "app_template_import", "groups_list": "tenant_groups_list", "groups_create": "tenant_groups_create", "groups_update": "tenant_groups_update", "groups_delete": "tenant_groups_delete", "groups_users_add": "tenant_groups_users_add", "groups_users_remove": "tenant_groups_users_remove", "groups_users_list": "tenant_groups_users_list", "users_account_key_get": "tenant_users_account_key_get", "users_search": "tenant_users_search", "users_get": "tenant_users_get", "users_create": "tenant_users_create", "users_update": "tenant_users_update", "users_enable": "tenant_users_enable", "users_disable": "tenant_users_disable", "users_delete": "tenant_users_delete", "workflow_instance_get": "workflow_application_get", "appbuilder_workspace_application_create": "appbuilder_application_save" }, "replacedTools": { "lists_fields_get": "data_fields_get", "service_portal_group_users_count": "service_portal_group_users_list", "service_portal_user_id_delete": "service_portal_users_manage", "workflow_tasks_todo": "workflow_tasks_query", "workflow_delegate_update": "workflow_delegations_manage", "workflow_delegate_enable": "workflow_delegations_manage", "workflow_delegate_disable": "workflow_delegations_manage", "workflow_delegate_get": "workflow_delegations_query", "workflow_delegate_create": "workflow_delegations_manage", "workflow_delegate_delete": "workflow_delegations_manage", "workflow_delegates_list": "workflow_delegations_query" }, "sourceHash": "42ffcb03c3b55ecc0ec8616dde09e0a7f94d7127f136ed419109bf3166505217" };

// dist/runtime/cli-release.js
import { readFile as readFile2, lstat as lstat3 } from "node:fs/promises";
import { join as join2, resolve as resolve2 } from "node:path";

// dist/runtime/compact-profiles.js
var prefix = "<!-- builder-catalog-profile-v1 ";
function profileReference(agentType, resourceVersion, profile) {
  return `${prefix}${agentType} ${resourceVersion} ${profile.contentHash} ${profile.length} -->
Read this profile via \`builder profile\` with builderAgentType \`${agentType}\`.
`;
}
async function readProfile(catalog, agentType, root, relativePath, signal, expected) {
  const file = await catalog.fileCache.read({
    root,
    relativePath,
    namespace: expected ? "profile:" + expected.contentHash : "profile-new-run",
    authorize: () => resourcePath(relativePath),
    ...signal ? { signal } : {}
  });
  let document = { content: file.content, contentHash: file.contentHash, length: file.length };
  if (file.content.startsWith(prefix)) {
    const host = relativePath.split("/")[1];
    requireValue(isNativeHost(host) && relativePath === `host-profiles/${host}/current/${agentType}.md`, "CurrentResourceProfileMismatch", relativePath);
    const { instructions: content } = await catalog.resolveBuilderInstructions(agentType, signal);
    document = { content, contentHash: resourceDigest(content), length: Buffer.byteLength(content) };
    requireValue(file.content === profileReference(agentType, catalog.lock.resourceVersion, document), "CurrentResourceProfileMismatch", relativePath);
  }
  if (expected) {
    requireValue(document.contentHash === expected.contentHash, "FileHashMismatch", relativePath);
    requireValue(document.length === expected.length, "FileLengthMismatch", relativePath);
  }
  return document;
}

// dist/runtime/resource-snapshot.js
async function bindingRefs(catalog, agentType, signal) {
  const instruction2 = await catalog.resolveInstruction(agentType, signal);
  const paths2 = new Map(instruction2.preloads.map((entry) => [entry.relativePath, entry]));
  for (const fragment of instruction2.fragments)
    paths2.set(fragment.document.relativePath, fragment.document);
  const resources = [...paths2.values()].sort((a, b) => a.relativePath < b.relativePath ? -1 : 1).map((entry) => ({ relativePath: entry.relativePath, contentHash: entry.contentHash, length: entry.length }));
  return { resources, scopes: instruction2.allowedScopes };
}
function fixedReader(catalog, ref, profileContent, scopes) {
  return Object.freeze({
    ref,
    profileContent,
    get: (path2, signal) => catalog.get(path2, scopes, signal),
    resolveSchema: (request, signal) => {
      requireValue(request.usage === "original" || request.agentType === ref.agentType, "SnapshotAgentMismatch", "schema");
      return catalog.resolveSchema(request, scopes, signal);
    },
    resolveInstruction: (signal) => catalog.resolveInstruction(ref.agentType, signal)
  });
}
async function createResourceSnapshot(catalog, agentType, profile, signal) {
  const source2 = { root: profile.root, relativePath: resourcePath(profile.relativePath) };
  const binding2 = await bindingRefs(catalog, agentType, signal);
  const document = await readProfile(catalog, agentType, source2.root, source2.relativePath, signal);
  requireValue(document.content.trim(), "EmptyProfile", source2.relativePath);
  const material2 = {
    formatVersion: "1.0",
    sdkVersion: "0.1.0",
    protocolVersion: "1.0",
    release: catalog.lock,
    agentType,
    profile: { relativePath: source2.relativePath, contentHash: document.contentHash, length: document.length },
    resources: binding2.resources
  };
  const ref = deepFreeze({ ...material2, snapshotHash: resourceDigest(canonicalReleaseJson(material2)) });
  return fixedReader(catalog, ref, document.content, binding2.scopes);
}
function validateRef(ref) {
  exact(ref, ["formatVersion", "sdkVersion", "protocolVersion", "release", "agentType", "profile", "resources", "snapshotHash"], [], "snapshot");
  exact(ref.profile, ["relativePath", "contentHash", "length"], [], "snapshot.profile");
  requireValue(ref.formatVersion === "1.0" && ref.sdkVersion === "0.1.0" && ref.protocolVersion === "1.0", "SnapshotVersionMismatch", "snapshot");
  resourcePath(ref.profile.relativePath);
  sha256(ref.profile.contentHash);
  requireValue(Number.isSafeInteger(ref.profile.length) && ref.profile.length > 0, "InvalidProfileLength", "snapshot");
  for (const resource of ref.resources) {
    exact(resource, ["relativePath", "contentHash", "length"], [], "snapshot.resources");
    resourcePath(resource.relativePath);
    sha256(resource.contentHash);
  }
  const { snapshotHash, ...material2 } = ref;
  requireValue(sha256(snapshotHash) === resourceDigest(canonicalReleaseJson(material2)), "SnapshotHashMismatch", "snapshot");
  return snapshotHash;
}
async function restoreResourceSnapshot(ref, options, profileRoot, signal) {
  validateRef(ref);
  const fixed = deepFreeze(structuredClone(ref)), catalog = new LocalResourceCatalog({ ...options, lock: fixed.release });
  const binding2 = await bindingRefs(catalog, fixed.agentType, signal);
  requireValue(canonicalReleaseJson(binding2.resources) === canonicalReleaseJson(fixed.resources), "SnapshotResourceMismatch", "snapshot");
  const profile = await readProfile(catalog, fixed.agentType, profileRoot, fixed.profile.relativePath, signal, fixed.profile);
  return fixedReader(catalog, fixed, profile.content, binding2.scopes);
}
async function createCatalogSnapshot(catalog, paths2, allowedScopes, signal) {
  signal?.throwIfAborted();
  const scopes = deepFreeze([...allowedScopes]), fixedPaths = deepFreeze([...paths2]), normalized = normalizedScopes(scopes);
  const lock = catalog.lock, get = catalog.get, verify = catalog.verifyRelease, releaseDirectory = catalog.releaseDirectory;
  exact(lock, ["formatVersion", "resourceVersion", "packageSha256", "manifestSha256", "sourceRevision", "sdkVersion", "protocolVersion"], [], "catalog.lock");
  const lockBytes = canonicalReleaseJson(lock), release = deepFreeze(structuredClone(lock));
  const check2 = () => {
    signal?.throwIfAborted();
    requireValue(catalog.lock === lock && catalog.get === get && catalog.verifyRelease === verify && catalog.releaseDirectory === releaseDirectory && canonicalReleaseJson(lock) === lockBytes, "CatalogSourceChanged", "catalog");
  };
  requireValue(typeof get === "function" && typeof verify === "function" && new Set(fixedPaths).size === fixedPaths.length, "InvalidCatalogSnapshotSource", "catalog/paths");
  check2();
  await verify.call(catalog, signal);
  check2();
  const resources = [];
  for (const path2 of fixedPaths) {
    resourcePath(path2);
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
    check2();
    const document = await get.call(catalog, path2, scopes, signal);
    check2();
    requireValue(document.relativePath === path2 && document.kind === catalogKind(path2) && typeof document.content === "string" && document.contentHash === resourceDigest(document.content) && document.length === Buffer.byteLength(document.content), "CatalogDocumentMismatch", path2);
    resources.push({ relativePath: path2, contentHash: document.contentHash, length: document.length });
  }
  check2();
  const material2 = {
    kind: "Catalog",
    formatVersion: "1.0",
    sdkVersion: "0.1.0",
    protocolVersion: "1.0",
    release,
    allowedScopes: scopes,
    resources
  };
  check2();
  return deepFreeze({ ...material2, snapshotHash: resourceDigest(canonicalReleaseJson(material2)) });
}
async function restoreCatalogSnapshot(ref, options, signal) {
  exact(ref, ["kind", "formatVersion", "sdkVersion", "protocolVersion", "release", "allowedScopes", "resources", "snapshotHash"], [], "snapshot");
  const { snapshotHash, ...material2 } = ref;
  requireValue(ref.kind === "Catalog" && ref.formatVersion === "1.0" && ref.sdkVersion === "0.1.0" && ref.protocolVersion === "1.0" && sha256(snapshotHash) === resourceDigest(canonicalReleaseJson(material2)), "CatalogSnapshotMismatch", "snapshot");
  const fixed = deepFreeze(structuredClone(ref)), catalog = new LocalResourceCatalog({ ...options, lock: fixed.release });
  const actual = await createCatalogSnapshot(catalog, fixed.resources.map((r) => r.relativePath), fixed.allowedScopes, signal);
  requireValue(canonicalReleaseJson(actual) === canonicalReleaseJson(fixed), "CatalogSnapshotMismatch", "resources");
  return { ref: fixed, catalog };
}

// dist/runtime/builder-design-plan-host.js
var settingsPlanPath = "/_api/ver(3.0)/ai/agents/builder/chats/{chatId}/plans/{revisionId}";
function builderDesignPlanCapabilities(transport) {
  return {
    formalPlanning: {
      available: false,
      owner: "BuilderCSharp",
      reason: "TrustedBuilderChatTransportUnavailable"
    },
    planQuery: {
      sdk: true,
      transportBound: typeof transport?.get === "function",
      method: "GET",
      pathTemplate: settingsPlanPath,
      permission: "SettingsEndpoint"
    }
  };
}
var BuilderDesignPlanQueryRejected = class extends ProtocolError {
  settingsStatus;
  constructor(settingsStatus) {
    super("BuilderDesignPlanQueryRejected", "response.Status");
    this.settingsStatus = settingsStatus;
  }
};
function opaqueId(value, path2) {
  const id3 = text(value, path2);
  requireValue(id3.trim().length > 0 && !/[\uD800-\uDFFF]/u.test(id3), "InvalidString", path2);
  return id3;
}
function stringField(record4, field) {
  const value = record4[field];
  requireValue(typeof value === "string", "InvalidBuilderDesignPlanResponse", field);
  return value;
}
function nodeSummary(node) {
  return {
    nodeId: opaqueId(node.nodeId, "nodeId"),
    kind: text(node.kind, "kind"),
    title: stringField(node, "title"),
    summary: stringField(node, "summary"),
    contentHash: stringField(node, "contentHash")
  };
}
function directoryNode(value, seen) {
  const node = object(value, "directoryNode");
  const summary = nodeSummary(node);
  requireValue(Array.isArray(node.children), "InvalidBuilderDesignPlanResponse", "children");
  requireValue(seen.size < 100 && !seen.has(summary.nodeId), "InvalidBuilderDesignPlanResponse", "nodeId");
  seen.add(summary.nodeId);
  return { ...summary, children: node.children.map((child3) => directoryNode(child3, seen)) };
}
async function queryBuilderDesignPlan(transport, input2, signal) {
  exact(input2, ["chatId", "revisionId"], ["nodeId"], "query");
  const chatId = int64(input2.chatId, "chatId");
  const revisionId = opaqueId(input2.revisionId, "revisionId");
  const nodeId = Object.hasOwn(input2, "nodeId") ? opaqueId(input2.nodeId, "nodeId") : void 0;
  requireValue(revisionId !== "." && revisionId !== "..", "InvalidString", "revisionId");
  const path2 = settingsPlanPath.replace("{chatId}", chatId).replace("{revisionId}", encodeURIComponent(revisionId));
  const query = nodeId === void 0 ? "" : `?${new URLSearchParams({ nodeId })}`;
  requireValue(typeof transport?.get === "function", "TrustedHostUnavailable", "builderDesignPlan");
  signal?.throwIfAborted();
  const raw2 = await transport.get(path2 + query, signal);
  signal?.throwIfAborted();
  const response2 = object(raw2, "response");
  const status = response2.Status;
  requireValue(typeof status === "number" && Number.isSafeInteger(status), "InvalidBuilderDesignPlanResponse", "response.Status");
  if (status !== 0)
    throw new BuilderDesignPlanQueryRejected(status);
  const data3 = object(response2.Data, "response.Data");
  requireValue(data3.revisionId === revisionId, "BuilderDesignPlanIdentityMismatch", "revisionId");
  const treeHash = stringField(data3, "treeHash");
  if (nodeId === void 0) {
    requireValue(data3.node === null, "InvalidBuilderDesignPlanResponse", "node");
    return deepFreeze({ revisionId, treeHash, rootNode: directoryNode(data3.rootNode, /* @__PURE__ */ new Set()), node: null });
  }
  requireValue(data3.rootNode === null, "InvalidBuilderDesignPlanResponse", "rootNode");
  const node = object(data3.node, "node");
  requireValue(node.revisionId === revisionId && node.nodeId === nodeId && node.treeHash === treeHash, "BuilderDesignPlanIdentityMismatch", "node");
  return deepFreeze({
    revisionId,
    treeHash,
    rootNode: null,
    node: { ...nodeSummary(node), revisionId, treeHash, markdown: stringField(node, "markdown") }
  });
}

// dist/runtime/object-routes-release.js
import { lstat as lstat2, readFile } from "node:fs/promises";
import { join } from "node:path";
var OBJECT_ROUTES_PATH = "object-routes.json";
async function verifyPublishedObjectRoutes(sdkRoot, component, environment, resourceVersion) {
  if (component === void 0)
    return;
  const { path: path2, length, sha256: sha2562 } = exact(component, ["path", "length", "sha256"], [], "objectRoutes");
  requireValue(path2 === OBJECT_ROUTES_PATH, "ObjectRoutesPublicationMismatch", "path");
  const file = join(sdkRoot, path2);
  requireValue((await lstat2(file)).isFile(), "ObjectRoutesPublicationMismatch", path2);
  const bytes = await readFile(file);
  requireValue(bytes.length === length && resourceDigest(bytes) === sha2562, "ObjectRoutesPublicationMismatch", path2);
  const index = JSON.parse(bytes.toString("utf8"));
  requireValue(index.formatVersion === "builder-object-routes-1.0" && index.environment === environment && index.resourceVersion === resourceVersion, "ObjectRoutesPublicationMismatch", path2);
  return index;
}

// dist/runtime/cli-release.js
var verifiedReleases = /* @__PURE__ */ new WeakMap();
var verifiedPackageRoots = /* @__PURE__ */ new WeakMap();
var currentCatalogs = /* @__PURE__ */ new WeakMap();
var publishedObjectRoutes = /* @__PURE__ */ new WeakMap();
function cliObjectPlanPublication(release) {
  if (!release?.commands.includes("plan create"))
    return;
  const routes2 = publishedObjectRoutes.get(release), manifestHash = verifiedReleases.get(release);
  requireValue(routes2 && manifestHash, "ObjectPlanPublicationRequired", "objectRoutes");
  return { routes: routes2, manifestHash };
}
function cliReleaseRoot(release) {
  const root = verifiedPackageRoots.get(release);
  requireValue(root, "VerifiedPluginPublicationRequired", "release");
  return root;
}
function selectAppEnvironment(configuration2, environment) {
  requireValue(["uat", "production"].includes(environment), "AppPublicationConfigurationMismatch", "environment");
  const root = exact(configuration2, ["formatVersion", "environments"], [], "appEnvironment");
  requireValue(root.formatVersion === "T18-AppEnvironment-1.0", "AppPublicationConfigurationMismatch", "formatVersion");
  const environments = exact(root.environments, [], ["uat", "production"], "environments");
  for (const value of Object.values(environments)) {
    const parameters2 = exact(value, ["appId"], [], "parameters");
    requireValue(typeof parameters2.appId === "number" && Number.isInteger(parameters2.appId) && parameters2.appId > 0 && parameters2.appId <= 999, "AppPublicationConfigurationMismatch", "appId");
  }
  return environments[environment] === void 0 ? void 0 : deepFreeze(structuredClone(environments[environment]));
}
function captureAppPluginPublication(release) {
  const manifestHash = verifiedReleases.get(release);
  requireValue(manifestHash && release.appEnvironment, "AppPublicationRequired", "verifiedPluginRelease/appEnvironment");
  text(release.pluginVersion, "pluginVersion");
  return deepFreeze({
    kind: "AppPluginPublication",
    formatVersion: "1.0",
    environment: release.environment,
    endpoint: release.endpoint,
    host: release.host,
    pluginVersion: release.pluginVersion,
    sdkVersion: release.sdkVersion,
    protocolVersion: release.protocolVersion,
    manifestHash,
    configurationHash: release.appEnvironment.sourceHash,
    parameters: structuredClone(release.appEnvironment.parameters)
  });
}
async function loadCliRelease(packageRoot) {
  const metadata2 = JSON.parse(await readFile2(join2(packageRoot, "package.json"), "utf8"));
  if (metadata2.sharedBuilderRelease !== true)
    return void 0;
  const bytes = await readReleaseText(join2(packageRoot, "release.manifest.json"), async (path2) => {
    requireValue((await lstat3(path2)).isFile(), "InvalidReleaseFile", "release");
    return readFile2(path2, "utf8");
  });
  const lock = JSON.parse(await readFile2(join2(packageRoot, "release.lock.json"), "utf8"));
  requireValue(lock.formatVersion === "plugin-release-1.0" && resourceDigest(bytes) === lock.manifestSha256, "ReleaseManifestMismatch", "release");
  const manifest = JSON.parse(bytes);
  requireValue(manifest.formatVersion === "plugin-release-1.0" && manifest.sdkVersion === SDK_VERSION && manifest.protocolVersion === PROTOCOL_VERSION && isNativeHost(manifest.host) && (manifest.product === void 0 ? "yeeflow" : manifest.product) === product.id && manifest.connector === product.connector, "ReleaseVersionMismatch", "release");
  requireValue(["production", "uat"].includes(manifest.environment) && manifest.endpoint === product.endpoints[manifest.environment], "ReleaseEnvironmentMismatch", "release");
  requireValue(Array.isArray(manifest.commands) && Array.isArray(manifest.contractHashes), "InvalidReleasePolicy", "release");
  requireValue(metadata2.version === manifest.sdkVersion && canonicalReleaseJson(manifest) === bytes, "ReleaseVersionMismatch", "release");
  if (manifest.appEnvironment !== void 0) {
    const declaration = exact(manifest.appEnvironment, ["sourcePath", "sourceHash", "parameters"], [], "appEnvironment");
    requireValue(declaration.sourcePath === "config/app-environment.json", "AppPublicationConfigurationMismatch", "sourcePath");
    const configuration2 = await readFile2(join2(packageRoot, declaration.sourcePath), "utf8");
    const parameters2 = selectAppEnvironment(JSON.parse(configuration2), manifest.environment);
    requireValue(resourceDigest(configuration2) === declaration.sourceHash && parameters2 && canonicalReleaseJson(parameters2) === canonicalReleaseJson(declaration.parameters), "AppPublicationConfigurationMismatch", "parameters/sourceHash");
  }
  const release = deepFreeze(manifest);
  const resources = release.components?.resources;
  requireValue(resources && !Object.hasOwn(resources, "catalogBundles") && Array.isArray(resources.bundles), "CurrentResourcePublicationRequired", "resources");
  const catalog = new LocalResourceCatalog(currentResourceSource(release, resolve2(packageRoot)));
  const authority = await openCurrentResourceAuthority(catalog);
  const inventory = authority.manifest.sourceInventory;
  const current = resources.current;
  requireValue(inventory.files === current.files && inventory.agents === current.agents && authority.manifest.source.selectedContentSha256 === current.selectedContentSha256, "CurrentResourcePublicationMismatch", "resources");
  const agentTypes = new Set(authority.manifest.agents.map((agent2) => agent2.agentType));
  const currentLock = canonicalReleaseJson(authority.release);
  for (const bundle of resources.bundles) {
    requireValue(agentTypes.delete(bundle.agentType) && /^[A-Za-z][A-Za-z0-9_-]*$/.test(bundle.agentType) && canonicalReleaseJson(bundle.release) === currentLock && bundle.profile.relativePath === `host-profiles/${release.host}/current/${bundle.agentType}.md` && Number.isSafeInteger(bundle.profile.length) && bundle.profile.length > 0, "CurrentResourceProfileMismatch", "resources");
    sha256(bundle.profile.contentHash, bundle.profile.relativePath);
  }
  requireValue(agentTypes.size === 0, "CurrentResourceProfileMismatch", "resources");
  const routes2 = await verifyPublishedObjectRoutes(packageRoot, release.components.objectRoutes, release.environment, current.release.resourceVersion);
  if (routes2)
    publishedObjectRoutes.set(release, deepFreeze(routes2));
  currentCatalogs.set(release, catalog);
  verifiedReleases.set(release, resourceDigest(bytes));
  verifiedPackageRoots.set(release, resolve2(packageRoot));
  return release;
}
function currentResourceSource(release, root) {
  const current = release.components?.resources?.current;
  requireValue(current?.source === "resources", "CurrentResourcePublicationRequired", "resources");
  requireValue(/^(?:uat|production)-[a-f0-9]{64}$/.test(current.release?.resourceVersion), "ReleaseVersionMismatch", "resources");
  requireValue(current.release.resourceVersion.startsWith(release.environment + "-") && (release.environment !== "production" || release.components.resources.productionBinding === true), "ReleaseEnvironmentMismatch", "resources");
  return { releaseDirectory: join2(root, "resources", current.release.resourceVersion), lock: current.release };
}
function currentCliResourceSource(release) {
  return currentResourceSource(release, cliReleaseRoot(release));
}
function currentCliResourceCatalog(release) {
  const catalog = currentCatalogs.get(release);
  requireValue(catalog, "VerifiedPluginPublicationRequired", "release");
  return catalog;
}
async function currentCliResourceSnapshot(release, agentType, signal) {
  const catalog = currentCliResourceCatalog(release), profileRoot = cliReleaseRoot(release);
  const { releaseDirectory } = currentCliResourceSource(release);
  const bundle = release.components.resources.bundles.find((entry) => entry.agentType === agentType);
  requireValue(bundle, "CurrentResourceProfileMismatch", agentType);
  const { ref } = await createResourceSnapshot(catalog, agentType, { root: profileRoot, relativePath: bundle.profile.relativePath }, signal);
  requireValue(canonicalReleaseJson(ref.profile) === canonicalReleaseJson(bundle.profile), "CurrentResourceProfileMismatch", agentType);
  return { ref, releaseDirectory, profileRoot };
}
function isNewResourcePreparation(command) {
  if (["resources", "resources snapshot-create", "list write prepare", "list write claim", "service-portal host-prepare", "service-portal host-claim"].includes(command))
    return true;
  const [domain, action] = command.split(" ");
  if (domain === "builder")
    return action === "profile" || action === "validate-custom-code" || action === "control-styles";
  if (/^(?:store-)?prepare(?:-|$)/.test(action ?? "") || action === "bind-reads" || action === "baseline-prepare")
    return true;
  return [
    "run init",
    "list init",
    "list attach-defaults",
    "list initialize-children",
    "list fields",
    "list form",
    "workflow store-lifecycle-initialize",
    "workflow initialize-definition",
    "workflow validate-formula",
    "workflow compile-expression"
  ].includes(command);
}
function resourceSources(input2) {
  const found = [];
  for (const [name, value] of Object.entries(input2))
    if (name.endsWith("Source") && value && typeof value === "object") {
      const source2 = value;
      if (source2.releaseDirectory !== void 0 && source2.lock !== void 0)
        found.push({ releaseDirectory: source2.releaseDirectory, lock: source2.lock });
    }
  const snapshots = input2.snapshots ?? (input2.snapshot ? [input2.snapshot] : []);
  if (Array.isArray(snapshots))
    for (const value of snapshots) {
      const source2 = value;
      if (source2?.ref?.release)
        found.push({ ...source2.releaseDirectory ? { releaseDirectory: source2.releaseDirectory } : {}, lock: source2.ref.release });
    }
  return found;
}
async function verifyCliPreparationResources(release, command, input2, projectRoot, signal) {
  if (!isNewResourcePreparation(command))
    return;
  const sources = resourceSources(input2);
  let catalog;
  if (release) {
    catalog = currentCliResourceCatalog(release);
    const current = release.components.resources.current;
    for (const source2 of sources)
      requireValue(canonicalReleaseJson(source2.lock) === canonicalReleaseJson(current.release), "ResourcePublicationOutOfDate", "new preparation");
    await openCurrentResourceAuthority(catalog, signal);
  }
  const resourceRoot = join2(projectRoot, "resources");
  try {
    requireValue((await lstat3(resourceRoot)).isDirectory(), "InvalidResourceSourceRoot", "resources");
  } catch (error2) {
    if (error2.code === "ENOENT")
      return;
    throw error2;
  }
  if (catalog)
    await catalog.verifyCurrentSource(resourceRoot, signal);
  else
    for (const source2 of sources) {
      requireValue(source2.releaseDirectory, "ResourceReleaseDirectoryRequired", "resources");
      await new LocalResourceCatalog({ releaseDirectory: source2.releaseDirectory, lock: source2.lock }).verifyCurrentSource(resourceRoot, signal);
    }
}
function assertCliRelease(release, command, input2) {
  if (release.product !== void 0) {
    requireValue(release.product === product.id && release.connector === product.connector && release.endpoint === product.endpoints[release.environment], "ReleaseConnectionMismatch", "product");
  }
  requireValue(release.commands.includes(command), "ReleaseCapabilityUnavailable", "command");
  const connections = [input2.identity, ...Object.entries(input2).filter(([key2]) => key2.endsWith("Connection")).map(([, value]) => value)];
  const host = input2.host === void 0 ? void 0 : object(input2.host, "host");
  if (host) {
    requireValue(host.connector === release.connector && host.pluginIdentity === product.plugins[release.host], "ReleaseConnectionMismatch", "host");
    connections.push(host.connection);
  }
  requireValue(input2.environment === void 0 || input2.environment === release.environment, "ReleaseEnvironmentMismatch", "input");
  for (const value of connections)
    if (value !== void 0) {
      const connection3 = object(value, "connection");
      requireValue(connection3.environment === release.environment && connection3.endpoint === release.endpoint && connection3.host === release.host && typeof connection3.connectionIdentity === "string" && connection3.connectionIdentity.length > 0, "ReleaseConnectionMismatch", "connection");
    }
  for (const value of [host?.binding, input2.fixedRequest === void 0 ? void 0 : object(input2.fixedRequest, "fixedRequest").binding])
    if (value !== void 0) {
      const binding2 = object(value, "binding");
      requireValue(binding2.environment === release.environment && binding2.host === release.host && release.contractHashes.includes(String(binding2.contractHash)), "ReleaseContractMismatch", "binding");
    }
  for (const key2 of ["snapshot", "snapshots"])
    if (input2[key2] !== void 0) {
      const values = key2 === "snapshots" ? input2[key2] : [input2[key2]];
      requireValue(Array.isArray(values), "InvalidReleaseSnapshot", key2);
      for (const value of values) {
        const ref = object(object(value, key2).ref, "ref");
        const resource = object(ref.release, "release");
        const publication2 = release.components.resources;
        requireValue((release.environment === "uat" || publication2.productionBinding === true) && String(resource.resourceVersion).startsWith(release.environment + "-"), "ReleaseEnvironmentMismatch", key2);
        requireValue(canonicalReleaseJson(publication2.current.release) === canonicalReleaseJson(resource) && publication2.bundles.some((bundle) => bundle.agentType === ref.agentType && canonicalReleaseJson(bundle.profile) === canonicalReleaseJson(ref.profile)), "ReleaseSnapshotMismatch", key2);
      }
    }
}
function cliReleaseStatus(release, designPlanTransport, availableHostTools) {
  if (!release)
    return {
      status: "Unsupported",
      error: { code: "UnboundDevelopmentPackage" },
      builderPlanning: builderDesignPlanCapabilities(designPlanTransport)
    };
  const customServiceRoute = publishedObjectRoutes.get(release)?.routes.find((route2) => route2.object === "Custom Service");
  const permissionRoute = publishedObjectRoutes.get(release)?.routes.find((route2) => route2.object === "Component permissions")?.operations.update;
  const available = availableHostTools && new Set(availableHostTools.map(logicalTool));
  const catalog = new Set(public_mcp_catalog_generated_default.tools);
  const missingCatalogTools = available ? public_mcp_catalog_generated_default.tools.filter((name) => !available.has(name)) : [];
  const obsoleteTools = available ? Object.entries(public_mcp_catalog_generated_default.renamedTools).filter(([previous]) => available.has(previous)).map(([previous, current]) => ({ previous, current, currentAvailable: available.has(current) })) : [];
  const replacedTools = available ? Object.entries(public_mcp_catalog_generated_default.replacedTools).filter(([previous]) => available.has(previous)).map(([previous, current]) => ({ previous, current, currentAvailable: available.has(current), requiresNewArguments: true })) : [];
  const unrecognizedTools = available ? [...available].filter((name) => !catalog.has(name) && !name.startsWith("mcp__") && !Object.hasOwn(public_mcp_catalog_generated_default.renamedTools, name) && !Object.hasOwn(public_mcp_catalog_generated_default.replacedTools, name)).sort() : [];
  const missingHostActions = available ? (release.hostActions ?? []).filter((action) => !available.has(action.toolName)).map((action) => ({ actionId: action.id, toolName: action.toolName })) : [];
  const planning = cliObjectPlanPublication(release);
  const permissionTools = permissionRoute?.requiredHostTools;
  const designerTools = ["form_get_actions", "form_upsert_action"];
  const formDefinitionSave = release.hostActions?.find((action) => action.id === "Form/Update");
  const canCompose = release.commands.includes(formAuthoring.command);
  const formActionAuthoring = {
    compose: canCompose ? formAuthoring : null,
    designerProfile: "ListFormAgent",
    requiresBuilderFormContext: !canCompose,
    designerTools,
    submitConfirmation: formDefinitionSave?.path.prepare.includes("form prepare-update") && release.commands.includes("form prepare-update") ? {
      command: "form prepare-update",
      input: "formUpdateInput.submitConfirmation",
      fields: ["actionId", "question"],
      listType: 1,
      requiresBuilderFormContext: false,
      requiresUnboundOnSubmit: true
    } : null,
    registeredSdkCommands: [...designerTools, formAuthoring.command].filter((name) => release.commands.includes(name)),
    hostToolInventory: available ? "Reported" : "NotProvided",
    ...available ? { missingHostTools: designerTools.filter((name) => !available.has(name)) } : {},
    definitionSave: formDefinitionSave ? {
      actionId: formDefinitionSave.id,
      toolName: formDefinitionSave.toolName,
      prepareCommands: formDefinitionSave.path.prepare
    } : null,
    recordSubmissionVerified: false
  };
  const directMcpOperations = Object.fromEntries([
    ["publicFormShareLink", "public_form_manage", ["Get", "CreateLink"]],
    ["applicationGroupMemberImport", "data_import", ["Template", "Preview", "Submit"]],
    ["applicationGroupMembers", "appbuilder_group_members_manage", ["Query", "Add", "Remove", "Update"]],
    ["servicePortalUsers", "service_portal_users_manage", ["Create", "Update", "Invite", "SendInvitation", "DeleteBatch"]],
    ["scheduledWorkflowManagement", "appbuilder_workflow_manage", ["GetStatus", "Enable", "Disable"]],
    ["approvalWorkflowManagement", "appbuilder_workflow_manage", ["ExportTemplate", "GetStatus", "Enable", "Disable"]],
    ["workflowApplications", "workflow_applications_list", ["List"]],
    ["workflowDelegationQuery", "workflow_delegations_query", ["List", "Get"]],
    ["workflowDelegationManagement", "workflow_delegations_manage", ["Create", "Update", "Delete", "Enable", "Disable"]],
    ["workflowTaskQuery", "workflow_tasks_query", ["List", "Get", "Claimable", "Active"]],
    ["workflowTaskManagement", "workflow_tasks_manage", ["Claim", "CancelClaim", "Recall", "Transfer", "AdminTransfer", "Endorse", "Remind"]],
    ["workflowMyRequests", "workflow_my_requests_list", ["List"]],
    ["workflowMyRequestManagement", "workflow_my_requests_manage", ["Withdraw", "Cancel"]],
    ["workflowDraftQuery", "workflow_drafts_query", ["List", "Get", "Fields"]],
    ["workflowDraftManagement", "workflow_drafts_manage", ["Create", "Update", "Delete", "Submit"]]
  ].map(([operation4, toolName, actions3]) => [operation4, {
    toolName,
    actions: actions3,
    ...operation4 === "applicationGroupMemberImport" ? { targetType: "ApplicationGroupMembers" } : {},
    ...available ? { toolAvailable: available.has(toolName) } : {}
  }]));
  const customServiceOperations = {};
  for (const [operation4, { requiredHostTools, hostDependency }] of Object.entries(customServiceRoute?.operations ?? {})) {
    if (requiredHostTools)
      customServiceOperations[operation4] = {
        requiredHostTools,
        ...available ? { missingHostTools: requiredHostTools.filter((name) => !available.has(name)) } : {}
      };
    else if (hostDependency)
      customServiceOperations[operation4] = { hostDependency };
  }
  return {
    status: "Ready",
    release,
    ...available ? { mcpToolInventory: {
      expectedToolCount: catalog.size,
      status: obsoleteTools.length || replacedTools.length || missingCatalogTools.length || unrecognizedTools.length || missingHostActions.length ? "Mismatch" : "NamesMatch",
      missingCatalogTools,
      obsoleteTools,
      replacedTools,
      unrecognizedTools,
      missingHostActions,
      evidence: "ReportedToolNamesOnly"
    } } : {},
    ...release.formatVersion === "plugin-release-1.0" ? { formActionAuthoring, directMcpOperations } : {},
    ...Object.keys(customServiceOperations).length ? { customService: { operations: customServiceOperations } } : {},
    ...permissionTools && planning ? { componentPermissions: {
      authorizationSource: "ApprovedObjectPlan",
      requiredHostTools: permissionTools,
      ...available ? { missingHostTools: permissionTools.filter((name) => !available.has(name)) } : {}
    } } : permissionRoute ? { componentPermissions: { hostDependency: permissionRoute.hostDependency ?? "Approved object-plan publication" } } : {},
    ...planning ? { objectPlanning: {
      approval: ["reviewed", "direct"],
      commands: ["plan execute", "plan create", "plan show", "plan approve", "plan start", "plan next", "plan prepare", "plan prepare-list-next"].filter((command) => release.commands.includes(command))
    } } : {},
    ...verifiedReleases.has(release) ? { builderPlanning: builderDesignPlanCapabilities(designPlanTransport) } : {}
  };
}

// dist/runtime/atomic-native-policy.js
function atomicNativeEndpoint(environment) {
  return product.endpoints[environment];
}
function isAtomicNativeConnection(connection3) {
  return matchesMcpEndpoint(connection3);
}
var productionAtomicContractHashes = Object.freeze([.../* @__PURE__ */ new Set([
  applicationSaveToolHash,
  productionListObjectWriteHash,
  ...Object.values(productionViewToolHashes),
  ...Object.values(native_basic_list_generated_default.tools).map((t) => t.declarationHash),
  ...Object.values(native_fields_generated_default.tools).map((t) => t.declarationHash),
  ...Object.values(native_form_generated_default.tools).map((t) => t.declarationHash),
  ...Object.values(native_view_generated_default.tools).map((t) => t.declarationHash)
])].sort());
function isProductionAtomicSnapshotBound(binding2, release, publication2) {
  requireValue(binding2.environment === "production" && isNativeHost(binding2.host), "ContractMismatch", "binding");
  return publication2?.environment === "production" && publication2.host === binding2.host && publication2.components.resources.productionBinding === true && canonicalReleaseJson(release) === canonicalReleaseJson(currentCliResourceSource(publication2).lock);
}

// dist/runtime/app-execution.js
import { createHash as createHash4 } from "node:crypto";
var APP_EXECUTION_BINDING = native_app_generated_default.adapterBinding;
function validateMenuUpdate(before, after, settings) {
  const reorder = settings.reorderMenus === true;
  const removed = /* @__PURE__ */ new Set([...settings.removeMenuItemIds ?? [], ...settings.removeEmptyMenuGroupIds ?? []]);
  function entries(nodes, parent = "") {
    return nodes.flatMap((raw2) => {
      const node = object(raw2, "menu");
      const id3 = text(node.ListID ?? node.ID, "menu/identity");
      const fixed = { ...node };
      delete fixed.Icon;
      if (node.Type !== "link")
        delete fixed.IsHidden;
      if (node.Type === "classes") {
        delete fixed.Title;
        delete fixed.list;
      } else
        delete fixed.DisplayName;
      return [
        { id: id3, type: node.Type, fixed: canonicalJson([reorder ? "" : parent, fixed]) },
        ...entries(Array.isArray(node.list) ? node.list : [], id3)
      ];
    });
  }
  const remaining = entries(after);
  for (const old of entries(before)) {
    if (removed.has(old.id)) {
      requireValue(!remaining.some((item) => item.id === old.id), "AppMenuRemovalConflict", old.id);
      continue;
    }
    const index = remaining.findIndex((item) => item.fixed === old.fixed);
    requireValue(index >= 0, "AppMenuProtectedFields", old.id);
    remaining.splice(index, 1);
  }
  requireValue(remaining.every((item) => item.type === "classes" || item.type === "process" || typeof item.type === "number"), "AppMenuUnsupportedAddition", "sort");
  requireValue(canonicalJson(before) !== canonicalJson(after), "AppMenuUnchanged", "sort");
}
function validateAppAppearanceGuidSource(input2) {
  const allocation = input2.appearanceAssembly?.guidAllocation;
  if (allocation)
    requireValue(allocation.toolName === "utils_generate_guid", "AppAppearanceGuidSource", "guidAllocation/toolName");
}
function appToolHash(toolName, environment = "uat") {
  requireValue(["production", "uat"].includes(environment), "InvalidEnvironment", "environment");
  requireValue(!Object.hasOwn(public_mcp_catalog_generated_default.renamedTools, toolName), "AppToolOutsideScope", "toolName");
  if (toolName === "appbuilder_application_save")
    return applicationSaveToolHash;
  if (toolName === "appbuilder_resource_list")
    return sha256(appResourceListToolHash);
  const tool2 = native_app_generated_default.tools.find((t) => t.name === pinnedTool(toolName));
  requireValue(tool2, "AppToolOutsideScope", "toolName");
  return sha256(createHash4("sha256").update(tool2.description).digest("hex"));
}
function appExecutionArguments(input2) {
  const fixed = checkedAppExecutionInput(input2);
  const pub = exact(input2.publication, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  text(pub.pluginVersion, "pluginVersion");
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isAtomicNativeConnection(input2.publication) && isNativeHost(pub.host) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && input2.publication.parameters.appId === input2.target.appId, "AppPublicationBindingMismatch", "publication");
  let prepared2;
  if (input2.preparation.kind === "Create") {
    exact(input2.preparation, ["kind", "input"], [], "preparation");
    requireValue(input2.operation === "Create" && input2.objectKind === "AppRoot", "AppOperationMismatch", "preparation");
    prepared2 = prepareAppCreate({ ...input2.preparation.input, resources: input2.resources });
    requireValue(input2.preparation.input.info.Title === input2.target.title, "AppTargetMismatch", "title");
  } else if (input2.preparation.kind === "Settings") {
    exact(input2.preparation, ["kind", "input"], [], "preparation");
    requireValue(input2.operation === "Update" && input2.objectKind === "AppRoot", "AppOperationMismatch", "preparation");
    validateAppAppearanceGuidSource(input2.preparation.input);
    const settings = input2.preparation.input;
    prepared2 = prepareAppSettings({ ...settings, resources: input2.resources });
    if (settings.category === "Menus") {
      const patch = exact(settings.patch, [], ["sort"], "patch");
      const before = object(settings.baseline.definition.LayoutView ?? {}, "LayoutView").sort ?? [];
      const after = object(object(prepared2.definition, "application").LayoutView, "LayoutView").sort;
      requireValue((!!settings.removeMenuItemIds?.length || !!settings.removeEmptyMenuGroupIds?.length || Array.isArray(patch.sort) && patch.sort.length > 0) && Array.isArray(before) && Array.isArray(after), "AppMenuPatchInvalid", "sort");
      validateMenuUpdate(before, after, settings);
    }
  } else {
    exact(input2.preparation, ["kind", "input", "baseline"], [], "preparation");
    requireValue(input2.preparation.kind === "Resources" && input2.objectKind === "AppResource" && input2.operation === "Update", "AppOperationMismatch", "preparation");
    prepared2 = prepareAppResources({ ...input2.preparation.input, resources: input2.resources });
  }
  assertJson(prepared2);
  assertJson(input2.definition);
  requireValue(canonicalJson(prepared2) === canonicalJson(input2.definition), "AppCandidateMismatch", "definition");
  return fixed.preparation.kind === "Resources" ? encodeAppResources(fixed.definition, fixed.preparation.baseline, "ChangedOnly") : encodeApp(fixed.definition, fixed.preparation.kind === "Settings" ? fixed.preparation.input.baseline : void 0);
}
function validateAppResult(input2, requestHash, result) {
  requireValue(result.partialReceipts.length === 0 && (!result.receipt || result.receipt.kind === "AppAcknowledgement"), "ReceiptKindMismatch", "app.receipt");
  if (result.status !== "Succeeded")
    return;
  const r = result.receipt;
  requireValue(r?.kind === "AppAcknowledgement" && result.actualStatus === 0 && r.workspaceId === input2.target.workspaceId && r.appId === input2.target.appId && r.category === input2.target.category && r.requestHash === requestHash && JSON.stringify(r.submittedIds) === JSON.stringify(submittedAppIds(input2)) && (input2.operation === "Create" ? r.data === r.applicationId : r.applicationId === input2.target.applicationId && (input2.objectKind === "AppRoot" ? r.data === r.applicationId : r.data === true)), "ReceiptTargetMismatch", "app.receipt");
}
export { LIST_WORKFLOW_EXECUTION_BINDING, listWorkflowSaveToolHash, APP_EXECUTION_BINDING, appToolHash, native_fields_generated_default, native_view_generated_default, listWorkflowExecutionArguments, appExecutionArguments, validateAppResult, validateListWorkflowResult, validateListWorkflowSaveResponse, restoreCatalogSnapshot, restoreResourceSnapshot, isProductionAtomicSnapshotBound, isAtomicNativeConnection, nativeViewReadTools, currentCliResourceSource, captureAppPluginPublication, bindListWorkflowTriggerFields, prepareNativeListWorkflowCreate, projectNativeListWorkflowBaseline, prepareNativeListWorkflowTitleUpdate, listWorkflowNativeFactsHash, validateListWorkflowCreateReads, currentCliResourceCatalog, currentCliResourceSnapshot, validateAppAppearanceGuidSource, cliReleaseRoot, createResourceSnapshot, createCatalogSnapshot, decodeListWorkflowDefinition, assertCliRelease, cliObjectPlanPublication, verifyCliPreparationResources, listWorkflowExecutionFactsHash, rebuildListWorkflowExecution, listWorkflowSaveResponse, copilotDeploymentSaveToolHash, compressListWorkflowDefinition, validateNativeListWorkflowDefinition, prepareListWorkflowDefinitionEdit, checkListWorkflowSavedParent, prepareSavedNativeListWorkflowUpdate, formAuthoring, composeForm, builderDesignPlanCapabilities, BuilderDesignPlanQueryRejected, queryBuilderDesignPlan, selectAppEnvironment, loadCliRelease, isNewResourcePreparation, cliReleaseStatus, atomicNativeEndpoint, productionAtomicContractHashes };
