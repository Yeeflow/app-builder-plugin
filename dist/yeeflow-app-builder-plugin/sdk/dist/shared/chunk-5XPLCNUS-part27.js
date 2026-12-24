import "./chunk-5XPLCNUS-part26.js";
import { nativeListEnumerable, nativeListObject, filterSequence, mapNativeListSequence, allNativeListSequence, anyNativeListSequence, concatNativeListSequence } from "./chunk-5XPLCNUS-part11.js";
import { NativeJsonDomObject, nativeJsonDomTypes, NativeJsonDomArray, NativeJsonDomValue, NativeJsonDomNode } from "./chunk-5XPLCNUS-part7.js";
import { isBuilderWhitespace, trimBuilderWhitespace, NativeChildRuntimeError, NativeTaskStatus, NativeJsonElement } from "./chunk-5XPLCNUS-part0.js";
import { NativeWorkflowNodeLayoutGeometry, nativeWorkflowLayoutAliasOf, NativeWorkflowStructuredGatewayBranch, NativeWorkflowStructuredGatewayRegion, NativeWorkflowStructuredGatewayMergeRegion, NativeWorkflowNodeLayoutFlowTopology, NativeWorkflowWrappedLevelSlot, nativeDesignerClientToolBridgeMaxResultBytes, NativeWorkflowRoutePoint, NativeWorkflowOccupiedRoute, NativeWorkflowAlignedFlowRoute, NativeWorkflowAlignedRouteOrientation, NativeWorkflowRouteSegment, NativeWorkflowNodePositionAdjustment, NativeWorkflowTerminalRoute } from "./chunk-5XPLCNUS-part26.js";
import { nativeWorkflowNodeCenterY, readNativeWorkflowNodeStencil, nativeWorkflowNodeHeight, nativeWorkflowDefaultNodeWidth, nativeWorkflowNodeCenterX, nativeWorkflowNodeLeft, nativeWorkflowNodeRight, nativeWorkflowNodeWidth, nativeWorkflowNodeTop, nativeWorkflowNodeBottom, nativeWorkflowDefaultNodeHeight, requireNativeSublistObject, removeNativeWorkflowGraphReference, addNativeWorkflowGraphReference, createNativeWorkflowGraphReference } from "./chunk-5XPLCNUS-part24.js";
import { resolveNativeJsonSerializerPolicy, serializeNativeJson } from "./chunk-5XPLCNUS-part6.js";
import { NATIVE_AI_JSON_DEFAULT_MAX_DEPTH } from "./chunk-5XPLCNUS-part15.js";
import { tryGetNativeTableCellIndex } from "./chunk-5XPLCNUS-part25.js";
import { visitNativeControlToolTree, throwNativeSublistArgument, readNativeSublistString, readRequiredNativeSublistNodeString } from "./chunk-5XPLCNUS-part12.js";


// dist/core/domains/dashboard-page/native-form-add-analytics-support.js
var NativeFormAnalyticsContinuationState = class {
  ParentControlId;
  BeforeControlId;
  AfterControlId;
  ControlType;
  Operation;
  TargetControlId;
  constructor(ParentControlId, BeforeControlId, AfterControlId, ControlType, Operation, TargetControlId) {
    this.ParentControlId = ParentControlId;
    this.BeforeControlId = BeforeControlId;
    this.AfterControlId = AfterControlId;
    this.ControlType = ControlType;
    this.Operation = Operation;
    this.TargetControlId = TargetControlId;
  }
};
var nativeFormAnalyticsContinuationJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Form.FormAddAnalyticsControlTool+ContinuationState",
  constructorParameters: true,
  members: ["ParentControlId", "BeforeControlId", "AfterControlId", "ControlType", "Operation", "TargetControlId"].map((name) => ({ name, type: { kind: "string" } }))
};
function containsNativeFormAnalyticsControlId(controls3, id11) {
  for (const control of nativeListEnumerable(controls3))
    if (control instanceof NativeJsonDomObject) {
      if ((control.get("id")?.getValue(nativeJsonDomTypes.string) ?? null) === id11)
        return true;
      const children3 = control.get("children");
      if (children3 instanceof NativeJsonDomArray && containsNativeFormAnalyticsControlId(children3, id11))
        return true;
    }
  return false;
}
function readRequiredNativeFormAnalyticsString(source3, property7, owner) {
  const value3 = nativeListObject(source3).get(property7);
  if (value3 instanceof NativeJsonDomValue) {
    const parsed = value3.tryGetValue(nativeJsonDomTypes.string);
    if (parsed.success && parsed.value !== null && !isBuilderWhitespace(parsed.value))
      return trimBuilderWhitespace(parsed.value);
  }
  throw new NativeChildRuntimeError("InvalidDataException", `${owner}.${property7} must be a non-empty string.`);
}
function normalizeNativeFormAnalyticsOptionalId(value3) {
  return value3 === null || isBuilderWhitespace(value3) ? null : trimBuilderWhitespace(value3);
}

// dist/core/domains/workflow/native-workflow-node-layout-gateways.js
var text47 = (v) => v?.getValue(nativeJsonDomTypes.string) ?? null;
var id5 = (v) => nativeListObject(nativeListObject(v).get("id")).getValue(nativeJsonDomTypes.string);
var sourceId = (v) => nativeListObject(nativeListObject(nativeListObject(v).get("source")).get("id")).getValue(nativeJsonDomTypes.string);
var targetId = (v) => nativeListObject(nativeListObject(nativeListObject(v).get("target")).get("id")).getValue(nativeJsonDomTypes.string);
var setNativeWorkflowNodeLayoutCoordinate = (node3, coordinate, value3) => {
  const position = nativeListObject(node3).get("position");
  const stored = NativeJsonDomValue.create(value3(), nativeJsonDomTypes.double, void 0, node3.hashContext);
  nativeListObject(position).set(coordinate, stored);
};
var NativeWorkflowNodeLayoutGateways = class {
  Primitives;
  Geometry;
  constructor(Primitives) {
    this.Primitives = Primitives;
    this.Geometry = new NativeWorkflowNodeLayoutGeometry(Primitives);
  }
  ApplyFanOutLaneAnchors(flows, feedbackFlows, nodesById, levels, retryTargets, context3, laneSpacing) {
    const p = this.Primitives, forwardFlows = [...filterSequence(flows, (flow) => !p.ContainsNode(feedbackFlows, flow) && !nativeListObject(retryTargets).ContainsKey(targetId(flow)))];
    const incomingCount = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, () => 0, p.Types.Int32), outgoing = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, () => [], p.Types.NodeList);
    for (const flow of forwardFlows) {
      const source3 = sourceId(flow), target6 = targetId(flow);
      if (!outgoing.ContainsKey(source3) || !incomingCount.ContainsKey(target6))
        continue;
      outgoing.Get(source3).push(flow);
      incomingCount.Set(target6, incomingCount.Get(target6) + 1);
    }
    const sources2 = filterSequence(nativeListObject(nodesById).Values, (node3) => [...p.DistinctOrdinalString(mapNativeListSequence(outgoing.Get(id5(node3)), targetId))].length >= 2);
    for (const source3 of p.ThenBy(p.OrderBy(sources2, (node3) => nativeListObject(levels).Get(id5(node3)), "int32"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string")) {
      const identity2 = id5(source3), routes = [...p.ThenBy(p.OrderBy(p.DistinctByOrdinalString(outgoing.Get(identity2), targetId), (flow) => nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(targetId(flow)), p), "double"), (flow) => nativeWorkflowLayoutAliasOf(context3, flow), "ordinal-string")];
      const sourceCenterY = nativeWorkflowNodeCenterY(source3, p), symmetric = readNativeWorkflowNodeStencil(source3) === "InclusiveGateway";
      const primary = routes.length === 2 && !symmetric ? p.First(p.ThenBy(p.OrderBy(p.Range(0, routes.length), (index3) => Math.abs(nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(targetId(routes[index3])), p) - sourceCenterY), "double"), (index3) => nativeWorkflowLayoutAliasOf(context3, routes[index3]), "ordinal-string")) : -1;
      for (let index3 = 0; index3 < routes.length; index3++) {
        const target6 = targetId(routes[index3]);
        let desired;
        if (routes.length === 2 && !symmetric) {
          if (index3 === primary)
            desired = sourceCenterY;
          else {
            const targetCenterY = nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(target6), p), direction = targetCenterY < sourceCenterY ? -1 : targetCenterY > sourceCenterY ? 1 : index3 < primary ? -1 : 1;
            desired = sourceCenterY + direction * laneSpacing;
          }
        } else
          desired = sourceCenterY + (index3 - (routes.length - 1) / 2) * laneSpacing;
        moveRoutePrefix(target6, desired);
      }
    }
    function moveRoutePrefix(firstTargetId, laneCenterY) {
      let current = firstTargetId;
      const visited = p.CreateOrdinalStringSet();
      while (visited.Add(current)) {
        const read7 = nativeListObject(nodesById).TryGetValue(current);
        if (!read7.found)
          break;
        const node3 = read7.value;
        setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => laneCenterY - nativeWorkflowNodeHeight(node3, p) / 2);
        const next = [...outgoing.Get(current)];
        if (next.length !== 1)
          break;
        const nextId = targetId(next[0]);
        if (incomingCount.GetValueOrDefault(nextId) > 1)
          break;
        current = nextId;
      }
    }
  }
  GetStructuredGatewayRegions(flows, feedbackFlows, nodesById, levels, retryTargets, context3) {
    const p = this.Primitives, forward = [...filterSequence(flows, (flow) => !p.ContainsNode(feedbackFlows, flow) && !nativeListObject(retryTargets).ContainsKey(targetId(flow)))];
    const outgoing = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => [...p.DistinctOrdinalString(mapNativeListSequence(filterSequence(forward, (flow) => sourceId(flow) === identity2), targetId))], p.Types.StringArray);
    const regions = [];
    for (const gateway of p.ThenBy(p.OrderBy(filterSequence(nativeListObject(nodesById).Values, (node3) => readNativeWorkflowNodeStencil(node3) === "InclusiveGateway"), (node3) => nativeListObject(levels).Get(id5(node3)), "int32"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string")) {
      const gatewayId = id5(gateway), starts = outgoing.Get(gatewayId);
      if (starts.length < 2)
        continue;
      const distances = [...mapNativeListSequence(starts, reachableDistances)];
      const candidates2 = filterSequence(distances[0].Keys, (candidate2) => candidate2 !== gatewayId && nativeListObject(levels).GetValueOrDefault(candidate2) > nativeListObject(levels).Get(gatewayId) && outgoing.GetValueOrDefault(candidate2, []).length > 0 && allNativeListSequence(p.Skip(distances, 1), (reachable2) => reachable2.ContainsKey(candidate2)));
      const joins = p.ThenBy(p.ThenBy(p.OrderBy(candidates2, (candidate2) => nativeListObject(levels).Get(candidate2), "int32"), (candidate2) => p.MaxInt32(distances, (reachable2) => reachable2.Get(candidate2)), "int32"), (candidate2) => nativeWorkflowLayoutAliasOf(context3, nativeListObject(nodesById).Get(candidate2)), "ordinal-string");
      const join = p.FirstOrDefault(joins, null);
      if (join === null)
        continue;
      const branches = [], claimed = p.CreateOrdinalStringSet();
      let valid = true;
      for (const start of starts) {
        const path = [];
        let current = start;
        const visited = p.CreateOrdinalStringSet();
        while (current !== join && visited.Add(current)) {
          path.push(current);
          const next = [...filterSequence(outgoing.Get(current), (candidate2) => candidate2 === join || reachableDistances(candidate2).ContainsKey(join))];
          if (next.length !== 1) {
            valid = false;
            break;
          }
          current = next[0];
        }
        if (!valid || current !== join || anyNativeListSequence(path, (nodeId) => !claimed.Add(nodeId))) {
          valid = false;
          break;
        }
        branches.push(new NativeWorkflowStructuredGatewayBranch(start, [...path]));
      }
      if (valid)
        regions.push(new NativeWorkflowStructuredGatewayRegion(gatewayId, join, [...branches]));
    }
    return [...regions];
    function reachableDistances(start) {
      const result3 = p.CreateOrdinalDictionary(p.Types.Int32);
      result3.Set(start, 0);
      const pending = p.CreateStringQueue([start]);
      for (; ; ) {
        const read7 = pending.TryDequeue();
        if (!read7.found)
          break;
        const source3 = read7.value;
        for (const target6 of outgoing.GetValueOrDefault(source3, [])) {
          const distance = result3.Get(source3) + 1, previous = result3.TryGetValue(target6);
          if (previous.found && previous.value <= distance)
            continue;
          result3.Set(target6, distance);
          pending.Enqueue(target6);
        }
      }
      return result3;
    }
  }
  IsStructuredGatewayRegionEligibleAfterWrapping(region, levels, slots) {
    const p = this.Primitives, rowOf = (identity2) => nativeListObject(slots).Get(nativeListObject(levels).Get(identity2)).Row;
    const gatewayRow = rowOf(nativeListObject(region).GatewayId), joinRow = rowOf(region.JoinId), participating = [];
    for (const branch of nativeListEnumerable(region.Branches))
      for (const nodeId of nativeListEnumerable(nativeListObject(branch).Path))
        participating.push(rowOf(nodeId));
    participating.push(rowOf(region.JoinId));
    if (allNativeListSequence(participating, (row) => row === gatewayRow))
      return true;
    if (anyNativeListSequence(region.Branches, (branch) => nativeListObject(nativeListObject(branch).Path).length === 0))
      return false;
    const rowShapes = [...mapNativeListSequence(region.Branches, (branch) => [...mapNativeListSequence(nativeListObject(branch).Path, rowOf)])], levelShapes = [...mapNativeListSequence(region.Branches, (branch) => [...mapNativeListSequence(nativeListObject(branch).Path, (nodeId) => nativeListObject(levels).Get(nodeId) - nativeListObject(levels).Get(region.GatewayId))])];
    if (rowShapes.length < 2 || anyNativeListSequence(rowShapes, (shape2) => !p.SequenceEqualInt32(shape2, rowShapes[0])) || anyNativeListSequence(levelShapes, (shape2) => !p.SequenceEqualInt32(shape2, levelShapes[0])))
      return false;
    const firstRow = Math.min(gatewayRow, joinRow), lastRow = Math.max(gatewayRow, joinRow);
    return allNativeListSequence(selectManyRows(), (row) => row >= firstRow && row <= lastRow);
    function* selectManyRows() {
      for (const shape2 of rowShapes)
        yield* shape2;
    }
  }
  GetStructuredGatewayMergeRegions(flows, feedbackFlows, nodesById, levels, slots, retryTargets, structured) {
    const p = this.Primitives, rowOf = (identity2) => nativeListObject(slots).Get(nativeListObject(levels).Get(identity2)).Row;
    const forward = [...filterSequence(flows, (flow) => !p.ContainsNode(feedbackFlows, flow) && !nativeListObject(retryTargets).ContainsKey(targetId(flow)))];
    const outgoing = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => [...p.DistinctOrdinalString(filterSequence(mapNativeListSequence(filterSequence(forward, (flow) => sourceId(flow) === identity2), targetId), (target6) => nativeListObject(nodesById).ContainsKey(target6)))], p.Types.StringArray);
    const incoming = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => [...p.DistinctOrdinalString(filterSequence(mapNativeListSequence(filterSequence(forward, (flow) => targetId(flow) === identity2), sourceId), (source3) => nativeListObject(nodesById).ContainsKey(source3)))], p.Types.StringArray);
    const existingJoins = p.CreateOrdinalStringSet(mapNativeListSequence(structured, (region) => nativeListObject(region).JoinId)), reachability = p.CreateStringPairDictionary(p.Types.Boolean), regions = [];
    for (const gateway of p.ThenBy(p.OrderBy(filterSequence(nativeListObject(nodesById).Values, (node3) => ["InclusiveGateway", "Connector"].includes(readNativeWorkflowNodeStencil(node3))), (node3) => nativeListObject(levels).Get(id5(node3)), "int32"), id5, "ordinal-string")) {
      const gatewayId = id5(gateway), sources2 = incoming.Get(gatewayId);
      if (sources2.length < 2 || outgoing.Get(gatewayId).length !== 1 || existingJoins.Contains(gatewayId))
        continue;
      const gatewayRow = rowOf(gatewayId);
      if (anyNativeListSequence(sources2, (source3) => rowOf(source3) !== gatewayRow))
        continue;
      const ancestors = [...mapNativeListSequence(sources2, ancestorsOf)];
      const candidates2 = filterSequence(ancestors[0], (candidate2) => allNativeListSequence(sources2, (source3) => candidate2 !== source3) && allNativeListSequence(p.Skip(ancestors, 1), (values3) => values3.Contains(candidate2)) && nativeListObject(levels).Get(candidate2) < p.MinInt32(sources2, (source3) => nativeListObject(levels).Get(source3)) && rowOf(candidate2) === gatewayRow && formsDistinctBranches(candidate2, sources2));
      const split = p.FirstOrDefault(p.ThenBy(p.OrderBy(candidates2, (candidate2) => nativeListObject(levels).Get(candidate2), "int32", true), (candidate2) => candidate2, "ordinal-string"), null);
      if (split !== null)
        regions.push(new NativeWorkflowStructuredGatewayMergeRegion(split, gatewayId, sources2));
    }
    return [...regions];
    function ancestorsOf(identity2) {
      const ancestors = p.CreateOrdinalStringSet(), pending = p.CreateStringQueue(incoming.Get(identity2));
      for (; ; ) {
        const read7 = pending.TryDequeue();
        if (!read7.found)
          break;
        const candidate2 = read7.value;
        if (!ancestors.Add(candidate2))
          continue;
        for (const parent of incoming.Get(candidate2))
          pending.Enqueue(parent);
      }
      return ancestors;
    }
    function formsDistinctBranches(split, sources2) {
      const starts = outgoing.Get(split);
      if (starts.length !== sources2.length)
        return false;
      const claimed = p.CreateOrdinalStringSet();
      for (const source3 of sources2) {
        const matches7 = [...filterSequence(starts, (branch) => branch === source3 || canReach(branch, source3))];
        if (matches7.length !== 1 || !claimed.Add(matches7[0]))
          return false;
      }
      return claimed.Count === starts.length;
    }
    function canReach(start, target6) {
      const cached = reachability.TryGetValue([start, target6]);
      if (cached.found)
        return cached.value;
      const visited = p.CreateOrdinalStringSet(), pending = p.CreateStringQueue([start]);
      for (; ; ) {
        const read7 = pending.TryDequeue();
        if (!read7.found)
          break;
        const current = read7.value;
        if (!visited.Add(current))
          continue;
        if (current === target6) {
          reachability.Set([start, target6], true);
          return true;
        }
        for (const next of outgoing.Get(current))
          pending.Enqueue(next);
      }
      reachability.Set([start, target6], false);
      return false;
    }
  }
  ApplyStructuredGatewayMergeAnchors(regions, flows, feedbackFlows, nodesById, levels, slots, retryTargets) {
    const p = this.Primitives, rowOf = (identity2) => nativeListObject(slots).Get(nativeListObject(levels).Get(identity2)).Row;
    const forward = [...filterSequence(flows, (flow) => !p.ContainsNode(feedbackFlows, flow) && !nativeListObject(retryTargets).ContainsKey(targetId(flow)))];
    const outgoing = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => [...filterSequence(forward, (flow) => sourceId(flow) === identity2)], p.Types.NodeArray), incoming = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => p.Count(forward, (flow) => targetId(flow) === identity2), p.Types.Int32);
    for (const region of nativeListEnumerable(regions)) {
      const mergeCenterY = (p.MinDouble(nativeListObject(region).SourceIds, (source3) => nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(source3), p)) + p.MaxDouble(region.SourceIds, (source3) => nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(source3), p))) / 2;
      let current = region.GatewayId;
      const mergeRow = rowOf(current), visited = p.CreateOrdinalStringSet();
      while (visited.Add(current)) {
        const node3 = nativeListObject(nodesById).Get(current);
        setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => mergeCenterY - nativeWorkflowNodeHeight(node3, p) / 2);
        const next = outgoing.Get(current);
        if (next.length !== 1)
          break;
        const nextId = targetId(next[0]);
        if (incoming.Get(nextId) !== 1 || rowOf(nextId) !== mergeRow)
          break;
        current = nextId;
      }
    }
  }
  CompactStructuredGatewayMergeContinuations(regions, nodes2, flows, feedbackFlows, nodesById, levels, slots, retryTargets) {
    const p = this.Primitives, ordinaryGap = 280 - nativeWorkflowDefaultNodeWidth, rowOf = (identity2) => nativeListObject(slots).Get(nativeListObject(levels).Get(identity2)).Row;
    const forward = [...filterSequence(flows, (flow) => !p.ContainsNode(feedbackFlows, flow) && !nativeListObject(retryTargets).ContainsKey(targetId(flow)))];
    const outgoing = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => [...filterSequence(forward, (flow) => sourceId(flow) === identity2)], p.Types.NodeArray), incoming = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => p.Count(forward, (flow) => targetId(flow) === identity2), p.Types.Int32);
    for (const region of nativeListEnumerable(regions)) {
      let current = nativeListObject(region).GatewayId;
      const mergeRow = rowOf(current), visited = p.CreateOrdinalStringSet();
      while (visited.Add(current)) {
        const next = outgoing.Get(current);
        if (next.length !== 1)
          break;
        const flow = next[0], nextId = targetId(flow);
        if (incoming.Get(nextId) !== 1 || rowOf(nextId) !== mergeRow)
          break;
        const source3 = nativeListObject(nodesById).Get(current), target6 = nativeListObject(nodesById).Get(nextId), isRight = nativeWorkflowNodeCenterX(target6, p) > nativeWorkflowNodeCenterX(source3, p), gap = isRight ? nativeWorkflowNodeLeft(target6) - nativeWorkflowNodeRight(source3, p) : nativeWorkflowNodeLeft(source3) - nativeWorkflowNodeRight(target6, p);
        const documentation = text47(flow.get("properties")?.get("documentation") ?? null);
        let label = documentation === null ? "" : trimBuilderWhitespace(documentation);
        if (label.length === 0) {
          const name = text47(flow.get("properties")?.get("name") ?? null);
          label = name === null ? "" : trimBuilderWhitespace(name);
        }
        const labelGap2 = Math.min(266, this.Geometry.EstimateFlowLabelWidth(label) + 24), required12 = Math.max(ordinaryGap, labelGap2);
        if (gap > required12 + 1) {
          const candidateLeft = isRight ? nativeWorkflowNodeRight(source3, p) + required12 : nativeWorkflowNodeLeft(source3) - required12 - nativeWorkflowNodeWidth(target6, p);
          if (this.Geometry.IsNodePositionAvailable(target6, candidateLeft, nativeWorkflowNodeTop(target6), nodes2, 20))
            setNativeWorkflowNodeLayoutCoordinate(target6, "x", () => candidateLeft);
        }
        current = nextId;
      }
    }
  }
  AlignCrossRowGatewayMainPaths(flows, feedbackFlows, nodesById, levels, slots, retryTargets) {
    const p = this.Primitives, rowOf = (identity2) => nativeListObject(slots).Get(nativeListObject(levels).Get(identity2)).Row, forward = [...filterSequence(flows, (flow) => !p.ContainsNode(feedbackFlows, flow) && !nativeListObject(retryTargets).ContainsKey(targetId(flow)))];
    for (const gateway of filterSequence(nativeListObject(nodesById).Values, (node3) => readNativeWorkflowNodeStencil(node3) === "InclusiveGateway")) {
      const gatewayId = id5(gateway), targets = [...p.DistinctOrdinalString(filterSequence(mapNativeListSequence(filterSequence(forward, (flow) => sourceId(flow) === gatewayId), targetId), (target7) => nativeListObject(nodesById).ContainsKey(target7)))];
      if (targets.length < 2)
        continue;
      const gatewayRow = rowOf(gatewayId), sameRow = [...filterSequence(targets, (target7) => rowOf(target7) === gatewayRow)];
      if (sameRow.length !== 1 || allNativeListSequence(targets, (target7) => rowOf(target7) === gatewayRow))
        continue;
      const target6 = nativeListObject(nodesById).Get(sameRow[0]);
      setNativeWorkflowNodeLayoutCoordinate(target6, "y", () => nativeWorkflowNodeCenterY(gateway, p) - nativeWorkflowNodeHeight(target6, p) / 2);
    }
  }
  ApplyStructuredGatewayLaneAnchors(regions, flows, feedbackFlows, nodesById, levels, slots, retryTargets, minimumLaneSpacing, context3) {
    const p = this.Primitives, forward = [...filterSequence(flows, (flow) => !p.ContainsNode(feedbackFlows, flow) && !nativeListObject(retryTargets).ContainsKey(targetId(flow)))];
    const outgoing = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => [...filterSequence(forward, (flow) => sourceId(flow) === identity2)], p.Types.NodeArray), incoming = p.ToOrdinalDictionary(nativeListObject(nodesById).Keys, (identity2) => identity2, (identity2) => p.Count(forward, (flow) => targetId(flow) === identity2), p.Types.Int32);
    const wrappedRow = (identity2) => nativeListObject(slots).Get(nativeListObject(levels).Get(identity2)).Row;
    for (const region of nativeListEnumerable(regions)) {
      const gateway = nativeListObject(nodesById).Get(nativeListObject(region).GatewayId), center = nativeWorkflowNodeCenterY(gateway, p), gatewayRow = wrappedRow(region.GatewayId), directJoin = anyNativeListSequence(region.Branches, (branch) => nativeListObject(nativeListObject(branch).Path).length === 0);
      const orderedBranches = [...p.ThenBy(p.OrderBy(mapNativeListSequence(region.Branches, (branch) => ({ StartId: nativeListObject(branch).StartId, LayoutPath: nativeListObject(branch.Path).length === 0 ? [branch.StartId] : branch.Path })), (branch) => nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(branch.StartId), p), "double"), (branch) => nativeWorkflowLayoutAliasOf(context3, nativeListObject(nodesById).Get(branch.StartId)), "ordinal-string")];
      const paths3 = [...mapNativeListSequence(orderedBranches, (branch) => branch.LayoutPath)], heights = [...mapNativeListSequence(paths3, (path) => p.MaxDouble(path, (nodeId) => nativeWorkflowNodeHeight(nativeListObject(nodesById).Get(nodeId), p)))], laneCenters = new Array(paths3.length).fill(0);
      if (paths3.length > 0) {
        const relative = new Array(paths3.length).fill(0);
        for (let index3 = 1; index3 < relative.length; index3++) {
          const spacing = heights[index3 - 1] / 2 + heights[index3] / 2 + 60;
          relative[index3] = relative[index3 - 1] + Math.max(minimumLaneSpacing, spacing);
        }
        const middle = (relative[0] + relative[relative.length - 1]) / 2;
        for (let index3 = 0; index3 < paths3.length; index3++)
          laneCenters[index3] = center + relative[index3] - middle;
      }
      for (let index3 = 0; index3 < paths3.length; index3++) {
        const laneCenterY = laneCenters[index3];
        for (const segment of p.GroupByInt32(paths3[index3], wrappedRow)) {
          const containsStart = p.ContainsOrdinalString(segment, orderedBranches[index3].StartId), segmentCenter = segment.Key === gatewayRow || containsStart ? laneCenterY : nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(p.First(segment)), p);
          for (const nodeId of segment) {
            const node3 = nativeListObject(nodesById).Get(nodeId);
            setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => segmentCenter - nativeWorkflowNodeHeight(node3, p) / 2);
          }
        }
      }
      if (directJoin) {
        const starts = [...p.DistinctByOrdinalString(mapNativeListSequence(filterSequence(region.Branches, (branch) => nativeListObject(nativeListObject(branch).Path).length > 0), (branch) => nativeListObject(nodesById).Get(nativeListObject(branch).StartId)), id5)];
        if (starts.length > 0) {
          const column2 = p.AverageDouble(starts, (node3) => nativeWorkflowNodeCenterX(node3, p));
          for (const branch of filterSequence(region.Branches, (branch2) => nativeListObject(nativeListObject(branch2).Path).length === 0)) {
            const join = nativeListObject(nodesById).Get(nativeListObject(branch).StartId);
            setNativeWorkflowNodeLayoutCoordinate(join, "x", () => column2 - nativeWorkflowNodeWidth(join, p) / 2);
          }
        }
      }
      if (directJoin)
        continue;
      const continuation = [];
      let current = region.JoinId;
      const visited = p.CreateOrdinalStringSet();
      while (visited.Add(current)) {
        continuation.push(current);
        const next = outgoing.Get(current);
        if (next.length !== 1)
          break;
        const nextId = targetId(next[0]);
        if (incoming.Get(nextId) !== 1)
          break;
        current = nextId;
      }
      for (const segment of p.GroupByInt32(continuation, wrappedRow)) {
        const wrappedCenter = nativeWorkflowNodeCenterY(nativeListObject(nodesById).Get(p.First(segment)), p);
        for (const nodeId of segment) {
          const node3 = nativeListObject(nodesById).Get(nodeId), nodeCenter = segment.Key === gatewayRow ? center : wrappedCenter;
          setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => nodeCenter - nativeWorkflowNodeHeight(node3, p) / 2);
        }
      }
    }
  }
};

// dist/core/domains/workflow/native-workflow-node-layout-wrapping.js
var id6 = (node3) => nativeListObject(nativeListObject(node3).get("id")).getValue(nativeJsonDomTypes.string);
var sourceId2 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("source")).get("id")).getValue(nativeJsonDomTypes.string);
var targetId2 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("target")).get("id")).getValue(nativeJsonDomTypes.string);
var NativeWorkflowNodeLayoutWrapping = class {
  Primitives;
  Topology;
  constructor(Primitives, outcomes) {
    this.Primitives = Primitives;
    this.Topology = new NativeWorkflowNodeLayoutFlowTopology(Primitives, outcomes);
  }
  BuildWrappedLevelSlots(nodes2, flows, levels) {
    const p = this.Primitives, maxLevel = p.MaxInt32(p.DefaultIfEmptyInt32(nativeListObject(levels).Values), (value3) => value3), nodesById = p.ToOrdinalDictionary(nodes2, id6, (node3) => node3, p.Types.Node);
    const edges2 = mapNativeListSequence(flows, (flow) => ({ SourceId: sourceId2(flow), TargetId: targetId2(flow) }));
    const gatewayLevels = p.CreateInt32Set(mapNativeListSequence(filterSequence(edges2, (edge) => {
      const source3 = nodesById.TryGetValue(edge.SourceId);
      return source3.found && nodesById.ContainsKey(edge.TargetId) && readNativeWorkflowNodeStencil(source3.value) === "InclusiveGateway" && nativeListObject(levels).Get(edge.TargetId) === levels.Get(edge.SourceId) + 1;
    }), (edge) => nativeListObject(levels).Get(edge.SourceId)));
    const result3 = p.CreateInt32Dictionary(p.Types.WrappedLevelSlot);
    let row = 0, rowStart = 0;
    while (rowStart <= maxLevel) {
      let rowEnd = Math.min(rowStart + 5 - 1, maxLevel);
      const hardEnd = Math.min(rowStart + 7 - 1, maxLevel);
      while (rowEnd < hardEnd && gatewayLevels.Contains(rowEnd))
        rowEnd++;
      const rowLength = rowEnd - rowStart + 1;
      for (let level = rowStart; level <= rowEnd; level++)
        result3.Set(level, new NativeWorkflowWrappedLevelSlot(row, level - rowStart, rowLength));
      rowStart = rowEnd + 1;
      row++;
    }
    return result3;
  }
  ApplyLayeredWrapping(nodes2, levels, slots) {
    const p = this.Primitives, wrapped = [...nativeListEnumerable(nodes2)];
    if (wrapped.length === 0 || [...p.DistinctInt32(mapNativeListSequence(nativeListObject(slots).Values, (slot) => nativeListObject(slot).Row))].length <= 1)
      return;
    const rowOf = (node3) => nativeListObject(slots).Get(nativeListObject(levels).Get(id6(node3))).Row;
    let previousBottom = null, firstCenter = 100 + nativeWorkflowDefaultNodeWidth / 2;
    for (const row of p.OrderBy(p.GroupByInt32(wrapped, rowOf), (group4) => group4.Key, "int32")) {
      const rowNodes = [...row], minimumTop = p.MinDouble(rowNodes, nativeWorkflowNodeTop), offset = previousBottom === null ? 0 : previousBottom + 180 - minimumTop, leftToRight = row.Key % 2 === 0, rowLength = nativeListObject(slots).Get(nativeListObject(levels).Get(id6(p.ArrayGet(rowNodes, 0)))).RowLength;
      for (const node3 of rowNodes) {
        const level = nativeListObject(levels).Get(id6(node3)), column2 = nativeListObject(slots).Get(level).Column, slotCenter = firstCenter + (leftToRight ? column2 : -column2) * 350;
        const position = new NativeJsonDomObject([], void 0, node3.hashContext);
        position.set("x", NativeJsonDomValue.create(slotCenter - nativeWorkflowNodeWidth(node3, p) / 2, nativeJsonDomTypes.double, void 0, node3.hashContext));
        position.set("y", NativeJsonDomValue.create(nativeWorkflowNodeTop(node3) + offset, nativeJsonDomTypes.double, void 0, node3.hashContext));
        node3.set("position", position);
      }
      previousBottom = p.MaxDouble(rowNodes, (node3) => nativeWorkflowNodeBottom(node3, p));
      firstCenter += (leftToRight ? 1 : -1) * (rowLength - 1) * 350;
    }
  }
  AlignAndSeparateWrappedLanes(nodes2, flows, feedback, levels, slots, retry, rowSpacing, regions, structuredMergeIds, downgradedJoinIds) {
    const p = this.Primitives, clearance2 = Math.max(60, rowSpacing - nativeWorkflowDefaultNodeHeight), gap = rowSpacing, byId = p.ToOrdinalDictionary(nodes2, id6, (node3) => node3, p.Types.Node);
    const forward = [...filterSequence(flows, (flow) => !p.ContainsNode(feedback, flow) && !nativeListObject(retry).ContainsKey(targetId2(flow)))], incoming = p.ToOrdinalDictionary(byId.Keys, (identity2) => identity2, () => 0, p.Types.Int32), outgoing = p.ToOrdinalDictionary(byId.Keys, (identity2) => identity2, () => [], p.Types.NodeList);
    for (const flow of forward) {
      const source3 = sourceId2(flow), target6 = targetId2(flow);
      if (!outgoing.ContainsKey(source3) || !incoming.ContainsKey(target6))
        continue;
      outgoing.Get(source3).push(flow);
      incoming.Set(target6, incoming.Get(target6) + 1);
    }
    const rowOf = (identity2) => nativeListObject(slots).Get(nativeListObject(levels).Get(identity2)).Row, parent = p.ToOrdinalDictionary(byId.Keys, (identity2) => identity2, (identity2) => identity2, p.StringType);
    function find5(identity2) {
      let root2 = identity2;
      while (parent.Get(root2) !== root2)
        root2 = parent.Get(root2);
      while (parent.Get(identity2) !== identity2) {
        const next = parent.Get(identity2);
        parent.Set(identity2, root2);
        identity2 = next;
      }
      return root2;
    }
    function union(first2, second) {
      const firstRoot = find5(first2), secondRoot = find5(second);
      if (firstRoot !== secondRoot)
        parent.Set(secondRoot, firstRoot);
    }
    const fanOutPairs = filterSequence(outgoing, (pair) => [...p.DistinctOrdinalString(mapNativeListSequence(pair[1], targetId2))].length >= 2);
    const fanOutTargets = p.CreateOrdinalStringSet(mapNativeListSequence(flattenPairs(fanOutPairs), targetId2)), structuredJoins = p.CreateOrdinalStringSet(concatNativeListSequence(mapNativeListSequence(regions, (region) => nativeListObject(region).JoinId), structuredMergeIds));
    const twoWayPairs = filterSequence(outgoing, (pair) => [...p.DistinctOrdinalString(mapNativeListSequence(pair[1], targetId2))].length === 2 && readNativeWorkflowNodeStencil(byId.Get(pair[0])) !== "InclusiveGateway");
    const primaryTwoWay = p.CreateObjectSet(mapNativeListSequence(twoWayPairs, (pair) => p.First(p.ThenBy(p.OrderBy(p.DistinctByOrdinalString(pair[1], targetId2), (flow) => Math.abs(nativeWorkflowNodeCenterY(byId.Get(targetId2(flow)), p) - nativeWorkflowNodeCenterY(byId.Get(pair[0]), p)), "double"), id6, "ordinal-string"))));
    const incomingFlows = p.ToOrdinalDictionary(p.GroupByString(forward, targetId2, "ordinal"), (group4) => group4.Key, (group4) => [...group4], p.Types.NodeArray), primaryMerge = p.CreateObjectSet();
    for (const [target6, candidates2] of filterSequence(incomingFlows, (pair) => pair[1].length > 1 && (!fanOutTargets.Contains(pair[0]) || nativeListObject(downgradedJoinIds).Contains(pair[0])) && !structuredJoins.Contains(pair[0]))) {
      const possible = filterSequence(candidates2, (flow) => {
        const source3 = sourceId2(flow);
        return byId.ContainsKey(source3) && rowOf(source3) === rowOf(target6) && outgoing.Get(source3).length === 1;
      });
      const primary = p.FirstOrDefault(p.ThenBy(p.OrderBy(possible, (flow) => Math.abs(nativeWorkflowNodeCenterY(byId.Get(sourceId2(flow)), p) - nativeWorkflowNodeCenterY(byId.Get(target6), p)), "double"), (flow) => nativeWorkflowNodeLeft(byId.Get(sourceId2(flow))), "double"), null);
      if (primary !== null)
        primaryMerge.Add(primary);
    }
    for (const flow of forward) {
      const source3 = sourceId2(flow), target6 = targetId2(flow);
      if (!byId.ContainsKey(source3) || !byId.ContainsKey(target6))
        continue;
      const linear = outgoing.Get(source3).length === 1 && (incoming.Get(target6) === 1 || primaryMerge.Contains(flow)), primary = primaryTwoWay.Contains(flow) && incoming.Get(target6) === 1;
      if (rowOf(source3) !== rowOf(target6) || !linear && !primary)
        continue;
      union(source3, target6);
    }
    const laneGroups = [...mapNativeListSequence(p.GroupByString(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) !== "EndRejectEvent"), (node3) => find5(id6(node3)), "ordinal"), (group4) => [...group4])];
    for (const group4 of filterSequence(laneGroups, (value3) => value3.length > 1)) {
      const anchor2 = p.First(p.ThenBy(p.ThenBy(p.OrderBy(group4, (node3) => fanOutTargets.Contains(id6(node3)), "boolean", true), (node3) => nativeListObject(levels).Get(id6(node3)), "int32"), nativeWorkflowNodeLeft, "double")), laneCenter = nativeWorkflowNodeCenterY(anchor2, p);
      for (const node3 of group4)
        setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => laneCenter - nativeWorkflowNodeHeight(node3, p) / 2);
    }
    for (const row of p.OrderBy(p.GroupByInt32(laneGroups, (group4) => rowOf(id6(p.ArrayGet(group4, 0)))), (group4) => group4.Key, "int32")) {
      const placed = [];
      for (const group4 of p.ThenBy(p.ThenBy(p.OrderBy(row, (value3) => anyNativeListSequence(value3, (node3) => fanOutTargets.Contains(id6(node3))), "boolean", true), (value3) => p.MinDouble(value3, nativeWorkflowNodeTop), "double"), (value3) => p.MinDouble(value3, nativeWorkflowNodeLeft), "double")) {
        for (; ; ) {
          let shift = 0;
          for (const node3 of group4)
            for (const occupied of flattenGroups(placed)) {
              const horizontal = nativeWorkflowNodeLeft(node3) < nativeWorkflowNodeRight(occupied, p) && nativeWorkflowNodeRight(node3, p) > nativeWorkflowNodeLeft(occupied), vertical2 = nativeWorkflowNodeTop(node3) < nativeWorkflowNodeBottom(occupied, p) + clearance2 && nativeWorkflowNodeBottom(node3, p) + clearance2 > nativeWorkflowNodeTop(occupied);
              if (horizontal && vertical2)
                shift = Math.max(shift, nativeWorkflowNodeBottom(occupied, p) + clearance2 - nativeWorkflowNodeTop(node3));
            }
          if (shift <= 0)
            break;
          for (const node3 of group4)
            setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => nativeWorkflowNodeTop(node3) + shift);
        }
        placed.push(group4);
      }
    }
    let previousBottom = null;
    for (const row of p.OrderBy(p.GroupByInt32(nodes2, (node3) => rowOf(id6(node3))), (group4) => group4.Key, "int32")) {
      const rowNodes = [...row], rowTop = p.MinDouble(rowNodes, nativeWorkflowNodeTop), shift = previousBottom === null ? 0 : Math.max(0, previousBottom + gap - rowTop);
      if (shift > 0)
        for (const node3 of rowNodes)
          setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => nativeWorkflowNodeTop(node3) + shift);
      previousBottom = p.MaxDouble(rowNodes, (node3) => nativeWorkflowNodeBottom(node3, p));
    }
    function* flattenPairs(values3) {
      for (const pair of values3)
        yield* pair[1];
    }
    function* flattenGroups(values3) {
      for (const group4 of values3)
        yield* group4;
    }
  }
  CompactWrappedRows(nodes2, levels, slots, rowGap) {
    const p = this.Primitives, rowOf = (node3) => nativeListObject(slots).Get(nativeListObject(levels).Get(id6(node3))).Row;
    let previousBottom = null;
    for (const row of p.OrderBy(p.GroupByInt32(nodes2, rowOf), (group4) => group4.Key, "int32")) {
      const rowNodes = [...row], rowTop = p.MinDouble(rowNodes, nativeWorkflowNodeTop);
      if (previousBottom !== null) {
        const offset = previousBottom + rowGap - rowTop;
        for (const node3 of rowNodes)
          setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => nativeWorkflowNodeTop(node3) + offset);
      }
      previousBottom = p.MaxDouble(rowNodes, (node3) => nativeWorkflowNodeBottom(node3, p));
    }
  }
  TryApplySequentialBackbone(nodes2, layoutFlows, allFlows, feedback, byId, context3) {
    const p = this.Primitives, starts = [...p.OrderBy(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "StartNoneEvent"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string")];
    if (starts.length !== 1)
      return false;
    const outgoing = p.ToOrdinalDictionary(p.GroupByString(filterSequence(layoutFlows, (flow) => !p.ContainsNode(feedback, flow)), sourceId2, "ordinal"), (group4) => group4.Key, (group4) => [...p.OrderBy(group4, (flow) => nativeWorkflowLayoutAliasOf(context3, flow), "ordinal-string")], p.Types.NodeArray);
    const start = p.ArrayGet(starts, 0), path = [start], visited = p.CreateOrdinalStringSet();
    visited.Add(id6(start));
    let current = start;
    while (readNativeWorkflowNodeStencil(current) !== "EndNoneEvent") {
      const currentId = id6(current), candidates2 = outgoing.TryGetValue(currentId);
      if (!candidates2.found || candidates2.value.length !== 1)
        return false;
      const target6 = targetId2(p.ArrayGet(candidates2.value, 0)), read7 = nativeListObject(byId).TryGetValue(target6);
      if (!read7.found || !visited.Add(target6))
        return false;
      path.push(read7.value);
      current = read7.value;
    }
    const pathIds = p.CreateOrdinalStringSet(mapNativeListSequence(path, id6));
    if (anyNativeListSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) !== "EndRejectEvent" && !pathIds.Contains(id6(node3))))
      return false;
    const execution = [...p.SkipLast(p.Skip(path, 1), 1)], rejectGroups = this.GetSequentialRejectEndGroups(execution, allFlows, byId), rows5 = this.PackSequentialRows(path, rejectGroups, 5, 2);
    let previousEndCenter = 100 + nativeWorkflowDefaultNodeWidth / 2;
    for (let rowIndex = 0; rowIndex < rows5.length; rowIndex++) {
      const row = p.ArrayGet(rows5, rowIndex), leftToRight = rowIndex % 2 === 0, direction = leftToRight ? 1 : -1, firstCenter = rowIndex === 0 ? 100 + nativeWorkflowDefaultNodeWidth / 2 : previousEndCenter, rowY = 400 + rowIndex * 215;
      for (let column2 = 0; column2 < row.length; column2++) {
        const node3 = p.ArrayGet(row, column2), slotCenter = firstCenter + direction * column2 * 350, recipient = p.ArrayGet(row, column2), position = new NativeJsonDomObject([], void 0, node3.hashContext);
        position.set("x", NativeJsonDomValue.create(slotCenter - nativeWorkflowNodeWidth(node3, p) / 2, nativeJsonDomTypes.double, void 0, node3.hashContext));
        position.set("y", NativeJsonDomValue.create(rowY, nativeJsonDomTypes.double, void 0, node3.hashContext));
        recipient.set("position", position);
      }
      previousEndCenter = nativeWorkflowNodeCenterX(p.ArrayGet(row, row.length - 1), p);
    }
    const positioned = [...path], minimumX = p.MinDouble(positioned, nativeWorkflowNodeLeft);
    if (minimumX < 100) {
      const offsetX = 100 - minimumX;
      for (const node3 of positioned)
        setNativeWorkflowNodeLayoutCoordinate(node3, "x", () => nativeWorkflowNodeLeft(node3) + offsetX);
    }
    return true;
  }
  GetSequentialRejectEndGroups(executionNodes, flows, byId) {
    const p = this.Primitives, sourceIds = p.CreateOrdinalStringSet(mapNativeListSequence(filterSequence(flows, (flow) => this.Topology.IsRejectEndFlow(flow, byId)), sourceId2)), groups = [], current = [];
    let startIndex = -1;
    for (let index3 = 0; index3 < p.ReadOnlyListCount(executionNodes); index3++) {
      const node3 = p.ReadOnlyListGet(executionNodes, index3);
      if (!sourceIds.Contains(id6(node3)))
        continue;
      const exceeds = current.length > 0 && index3 - startIndex + 1 > 3;
      if (current.length === 3 || exceeds) {
        groups.push([...current]);
        current.length = 0;
      }
      if (current.length === 0)
        startIndex = index3;
      current.push(node3);
    }
    if (current.length > 0)
      groups.push([...current]);
    return [...groups];
  }
  PackSequentialRows(path, rejectGroups, baseNodesPerRow, maximumExtension) {
    const p = this.Primitives;
    if (p.ReadOnlyListCount(path) === 0)
      return [];
    const indexes = p.ToOrdinalDictionary(p.SelectIndexed(path, (node3, index3) => ({ Id: id6(node3), Index: index3 })), (item3) => item3.Id, (item3) => item3.Index, p.Types.Int32);
    const groupIndexes = mapNativeListSequence(rejectGroups, (group4) => [...p.OrderBy(mapNativeListSequence(group4, (node3) => indexes.Get(id6(node3))), (value3) => value3, "int32")]), spans = [...mapNativeListSequence(groupIndexes, (values3) => [p.ArrayGet(values3, 0), p.ArrayGet(values3, values3.length - 1)])], rows5 = [];
    let rowStart = 0;
    while (rowStart < p.ReadOnlyListCount(path)) {
      const nominal = Math.min(rowStart + baseNodesPerRow - 1, p.ReadOnlyListCount(path) - 1);
      let extended = nominal;
      const limit = Math.min(nominal + maximumExtension, p.ReadOnlyListCount(path) - 1);
      for (const [first2, last4] of spans)
        if (first2 <= nominal && last4 > nominal)
          extended = Math.max(extended, Math.min(last4, limit));
      while (extended < limit && readNativeWorkflowNodeStencil(p.ReadOnlyListGet(path, extended)) === "InclusiveGateway")
        extended++;
      const count5 = extended - rowStart + 1;
      rows5.push([...p.Take(p.Skip(path, rowStart), count5)]);
      rowStart = extended + 1;
    }
    return [...rows5];
  }
};

// dist/core/domains/designer/native-designer-client-tool-bridge.js
var nativeDesignerJsonPayloadWireOptions = Object.freeze({
  ...resolveNativeJsonSerializerPolicy("default"),
  encoder: "unsafe-relaxed",
  maxDepth: NATIVE_AI_JSON_DEFAULT_MAX_DEPTH
});
function validation4(message2) {
  throw new NativeChildRuntimeError("AIBuilderValidationException", message2, "AI_INVALID_REQUEST");
}
var NativeDesignerAgentTypes = class {
  static Types = /* @__PURE__ */ new Set(["WorkflowDesignerChatAgent", "ListFormDesignerChatAgent", "PublicFormDesignerChatAgent", "DashboardDesignerChatAgent", "DataReportDesignerChatAgent"]);
  static Contains(agentType) {
    return agentType !== null && this.Types.has(agentType);
  }
};
var NativeDesignerClientToolBridgeCore = class _NativeDesignerClientToolBridgeCore {
  Primitives;
  static MaxActionBytes = 128 * 1024;
  static MaxResultBytes = nativeDesignerClientToolBridgeMaxResultBytes;
  static MaxCalls = 30;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  ValidateInvocation(invocation2) {
    if (nativeListObject(invocation2).RequiredFollowupCalls < 0 || invocation2.RequiredFollowupCalls >= _NativeDesignerClientToolBridgeCore.MaxCalls)
      validation4("INVALID_ARGUMENT: Invalid Designer follow-up call reservation.");
    if (invocation2.ToolName !== "readDesignerObjects" && invocation2.ToolName !== "searchDesignerObjects" && invocation2.ToolName !== "applyDesignerChanges")
      validation4("UNSUPPORTED_OPERATION: Unknown Designer client tool.");
    if (invocation2.Arguments.valueKind !== "Object")
      validation4("INVALID_ARGUMENT: Designer arguments must be an object.");
    const arguments_ = invocation2.Arguments;
    const allowed2 = invocation2.ToolName === "readDesignerObjects" ? ["targets", "detail", "limit", "cursor"] : invocation2.ToolName === "searchDesignerObjects" ? ["kinds", "formIDs", "variableGroups", "keyword", "fields", "match", "sourceID", "targetID", "limit", "cursor"] : ["changes", "expectedRevision"];
    if (anyNativeListSequence(arguments_.enumerateObject(), (property7) => !allowed2.includes(property7.name)))
      validation4("INVALID_ARGUMENTS: Unknown Designer argument; depth and legacy query wrappers are not supported.");
    for (const name of ["cursor", "expectedRevision", "sourceID", "targetID"]) {
      const text58 = arguments_.tryGetProperty(name);
      if (text58 !== void 0 && (text58.valueKind !== "String" || isBuilderWhitespace(text58.getString() ?? "")))
        validation4(`INVALID_ARGUMENT: ${name} must be a nonempty string.`);
    }
    const keyword = arguments_.tryGetProperty("keyword");
    if (keyword !== void 0 && keyword.valueKind !== "String")
      validation4("INVALID_ARGUMENT: keyword must be a string.");
    const detail = arguments_.tryGetProperty("detail");
    if (detail !== void 0 && (detail.valueKind !== "String" || !["summary", "self", "subtree"].includes(detail.getString())))
      validation4("INVALID_ARGUMENT: detail must be summary, self or subtree.");
    const match2 = arguments_.tryGetProperty("match");
    if (match2 !== void 0 && (match2.valueKind !== "String" || !["contains", "exact"].includes(match2.getString())))
      validation4("INVALID_ARGUMENT: match must be contains or exact.");
    for (const name of ["kinds", "formIDs", "variableGroups", "fields"]) {
      const values3 = arguments_.tryGetProperty(name);
      if (values3 !== void 0 && (values3.valueKind !== "Array" || anyNativeListSequence(values3.enumerateArray(), (value3) => value3.valueKind !== "String" || isBuilderWhitespace(value3.getString() ?? ""))))
        validation4(`INVALID_ARGUMENT: ${name} must be an array of nonempty strings.`);
    }
    const validateEnumArray = (name, allowedValues) => {
      const values3 = arguments_.tryGetProperty(name);
      if (values3 !== void 0 && anyNativeListSequence(values3.enumerateArray(), (value3) => !allowedValues.includes(value3.getString())))
        validation4(`INVALID_ARGUMENT: Unknown ${name} value.`);
    };
    validateEnumArray("kinds", ["form", "control", "flow", "node", "sequenceFlow", "variable", "dataReport"]);
    validateEnumArray("variableGroups", ["basic", "listref", "tempVars", "filter"]);
    validateEnumArray("fields", ["id", "label", "nv_label", "type", "name", "binding", "title", "variableGroup"]);
    const limit = arguments_.tryGetProperty("limit");
    if (limit !== void 0) {
      if (limit.valueKind !== "Number")
        validation4("INVALID_ARGUMENT: limit must be between 1 and 100.");
      const count5 = this.Primitives.TryGetInt32(limit);
      if (!count5.Success || count5.Value < 1 || count5.Value > 100)
        validation4("INVALID_ARGUMENT: limit must be between 1 and 100.");
    }
    const collection = invocation2.ToolName === "readDesignerObjects" ? "targets" : "changes";
    if (invocation2.ToolName !== "searchDesignerObjects") {
      const entries2 = arguments_.tryGetProperty(collection);
      if (entries2 === void 0 || entries2.valueKind !== "Array" || entries2.getArrayLength() > 100 || collection === "changes" && entries2.getArrayLength() === 0)
        validation4(`INVALID_ARGUMENT: ${collection} must be an array with at most 100 entries (changes cannot be empty).`);
    }
  }
  static IsTerminal(status) {
    return status === NativeTaskStatus.Completed || status === NativeTaskStatus.Failed || status === NativeTaskStatus.Cancelled;
  }
};

// dist/core/domains/workflow/native-workflow-node-layout-routing-gateways.js
var text48 = (value3) => value3?.getValue(nativeJsonDomTypes.string) ?? null;
var id7 = (node3) => nativeListObject(nativeListObject(node3).get("id")).getValue(nativeJsonDomTypes.string);
function setNativeWorkflowLayoutRouteVertices(flow, points, hashContext) {
  const vertices = new NativeJsonDomArray(void 0, void 0, hashContext);
  for (const point of nativeListEnumerable(points)) {
    const node3 = new NativeJsonDomObject([], void 0, hashContext);
    node3.set("x", NativeJsonDomValue.create(nativeListObject(point).X, nativeJsonDomTypes.double, void 0, hashContext));
    node3.set("y", NativeJsonDomValue.create(point.Y, nativeJsonDomTypes.double, void 0, hashContext));
    vertices.add(node3);
  }
  nativeListObject(flow).set("vertices", vertices);
}
var NativeWorkflowNodeLayoutGatewayRouting = class {
  Primitives;
  Geometry;
  constructor(Primitives) {
    this.Primitives = Primitives;
    this.Geometry = new NativeWorkflowNodeLayoutGeometry(Primitives);
  }
  RouteGatewayFanOutFlows(nodes2, flows, byId) {
    const p = this.Primitives, g = this.Geometry;
    for (const gateway of p.OrderBy(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "InclusiveGateway"), id7, "ordinal-string")) {
      const gatewayId = id7(gateway), outgoing = [...filterSequence(flows, (flow) => text48(nativeListObject(flow).get("source")?.get("id") ?? null) === gatewayId)];
      if (outgoing.length < 2 || anyNativeListSequence(outgoing, (flow) => g.ReadRouteVertices(flow).length > 0))
        continue;
      const targets = [...mapNativeListSequence(filterSequence(mapNativeListSequence(outgoing, (flow) => text48(nativeListObject(flow).get("target")?.get("id") ?? null)), (identity2) => identity2 !== null && nativeListObject(byId).ContainsKey(identity2)), (identity2) => nativeListObject(byId).Get(identity2))];
      if (targets.length !== outgoing.length || [...p.DistinctByOrdinalString(targets, id7)].length !== targets.length)
        continue;
      const gatewayRight = nativeWorkflowNodeRight(gateway, p), nearestLeft = p.MinDouble(targets, nativeWorkflowNodeLeft);
      if (nearestLeft - gatewayRight < 24 * 2)
        continue;
      const channelX = (gatewayRight + nearestLeft) / 2, gatewayY = nativeWorkflowNodeCenterY(gateway, p), routes = [];
      let safe2 = true;
      for (let index3 = 0; index3 < outgoing.length; index3++) {
        const target6 = p.ArrayGet(targets, index3), targetY = nativeWorkflowNodeCenterY(target6, p), vertices = Math.abs(targetY - gatewayY) <= 1 ? [] : [new NativeWorkflowRoutePoint(channelX, gatewayY), new NativeWorkflowRoutePoint(channelX, targetY)], segments2 = g.BuildSegments(gateway, target6, vertices);
        if (anyNativeListSequence(segments2, (segment) => anyNativeListSequence(nodes2, (node3) => node3 !== gateway && node3 !== target6 && g.IntersectsNode(segment, node3)))) {
          safe2 = false;
          break;
        }
        routes.push({ Flow: p.ArrayGet(outgoing, index3), Vertices: vertices });
      }
      if (!safe2)
        continue;
      for (const route of routes)
        setNativeWorkflowLayoutRouteVertices(route.Flow, route.Vertices, p.HashContext);
    }
  }
  RouteStructuredGatewayMergeFlows(regions, nodes2, flows, byId) {
    const p = this.Primitives, g = this.Geometry;
    if (nativeListObject(regions).length === 0 || nativeListObject(nodes2).length === 0)
      return;
    const channels = g.BuildClearanceChannels(g.BuildAxisBands(nodes2, true), 24);
    for (const region of nativeListEnumerable(regions)) {
      const gateway = nativeListObject(byId).Get(nativeListObject(region).GatewayId), gatewayCenter = g.Center(gateway);
      for (const sourceId7 of p.OrderBy(region.SourceIds, (identity2) => nativeWorkflowNodeCenterY(nativeListObject(byId).Get(identity2), p), "double")) {
        const source3 = nativeListObject(byId).Get(sourceId7), sourceCenter = g.Center(source3);
        if (Math.abs(sourceCenter.Y - gatewayCenter.Y) <= 1)
          continue;
        const flow = p.FirstOrDefault(flows, null, (candidate2) => nativeListObject(nativeListObject(nativeListObject(candidate2).get("source")).get("id")).getValue(nativeJsonDomTypes.string) === sourceId7 && nativeListObject(nativeListObject(nativeListObject(candidate2).get("target")).get("id")).getValue(nativeJsonDomTypes.string) === region.GatewayId);
        if (flow === null)
          continue;
        const minY = Math.min(sourceCenter.Y, gatewayCenter.Y), maxY = Math.max(sourceCenter.Y, gatewayCenter.Y), applicable = [...filterSequence(channels, (channel) => channel > minY && channel < maxY)], channelY = applicable.length === 0 ? (sourceCenter.Y + gatewayCenter.Y) / 2 : sourceCenter.Y < gatewayCenter.Y ? p.MinDouble(applicable, (value3) => value3) : p.MaxDouble(applicable, (value3) => value3);
        const targetIsRight = gatewayCenter.X > sourceCenter.X, horizontalGap = targetIsRight ? nativeWorkflowNodeLeft(gateway) - nativeWorkflowNodeRight(source3, p) : nativeWorkflowNodeLeft(source3) - nativeWorkflowNodeRight(gateway, p);
        if (horizontalGap <= 0)
          continue;
        const stub = Math.min(36, horizontalGap / 3), sourceStub = targetIsRight ? nativeWorkflowNodeRight(source3, p) + stub : nativeWorkflowNodeLeft(source3) - stub, targetStub = targetIsRight ? nativeWorkflowNodeLeft(gateway) - stub : nativeWorkflowNodeRight(gateway, p) + stub;
        let vertices = [new NativeWorkflowRoutePoint(targetStub, sourceCenter.Y), new NativeWorkflowRoutePoint(targetStub, gatewayCenter.Y)], segments2 = g.BuildSegments(source3, gateway, vertices);
        if (anyNativeListSequence(segments2, (segment) => anyNativeListSequence(nodes2, (node3) => node3 !== source3 && node3 !== gateway && g.IntersectsNode(segment, node3)))) {
          vertices = [new NativeWorkflowRoutePoint(sourceStub, sourceCenter.Y), new NativeWorkflowRoutePoint(sourceStub, channelY), new NativeWorkflowRoutePoint(targetStub, channelY), new NativeWorkflowRoutePoint(targetStub, gatewayCenter.Y)];
          segments2 = g.BuildSegments(source3, gateway, vertices);
          if (anyNativeListSequence(segments2, (segment) => anyNativeListSequence(nodes2, (node3) => node3 !== source3 && node3 !== gateway && g.IntersectsNode(segment, node3))))
            continue;
        }
        setNativeWorkflowLayoutRouteVertices(flow, vertices, p.HashContext);
      }
    }
  }
};

// dist/core/domains/workflow/native-workflow-node-layout-routing-obstacles.js
var text49 = (value3) => value3?.getValue(nativeJsonDomTypes.string) ?? null;
var id8 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("id"))).getValue(nativeJsonDomTypes.string);
var sourceId3 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("source")).get("id")).getValue(nativeJsonDomTypes.string);
var targetId3 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("target")).get("id")).getValue(nativeJsonDomTypes.string);
var NativeWorkflowNodeLayoutObstacleRouting = class {
  Primitives;
  Geometry;
  constructor(Primitives) {
    this.Primitives = Primitives;
    this.Geometry = new NativeWorkflowNodeLayoutGeometry(Primitives);
  }
  RouteBlockedCrossLaneFlows(nodes2, flows, byId, fixedObstacleFlows = null) {
    const p = this.Primitives, g = this.Geometry;
    if (nativeListObject(nodes2).length === 0)
      return;
    const rows5 = g.BuildAxisBands(nodes2, true), columns = g.BuildAxisBands(nodes2, false), rowChannels = g.BuildClearanceChannels(rows5, 24), columnChannels = g.BuildClearanceChannels(columns, 24);
    const graphTop = p.ArrayGet(rows5, 0).Start, graphBottom = p.ArrayGet(rows5, rows5.length - 1).End, graphLeft = p.ArrayGet(columns, 0).Start, graphRight = p.ArrayGet(columns, columns.length - 1).End;
    const reroutedIds = p.CreateOrdinalStringSet(mapNativeListSequence(flows, id8));
    const initialRoutes = mapNativeListSequence(p.DistinctByOrdinalString(concatNativeListSequence(flows, fixedObstacleFlows ?? []), id8), (flow) => {
      const flowId = id8(flow), source3 = sourceId3(flow), target6 = targetId3(flow), vertices = g.ReadRouteVertices(flow), sourceRead = nativeListObject(byId).TryGetValue(source3);
      if (!sourceRead.found)
        return null;
      const targetRead = byId.TryGetValue(target6);
      if (!targetRead.found)
        return null;
      const aligned = Math.abs(nativeWorkflowNodeCenterX(sourceRead.value, p) - nativeWorkflowNodeCenterX(targetRead.value, p)) <= 1 || Math.abs(nativeWorkflowNodeCenterY(sourceRead.value, p) - nativeWorkflowNodeCenterY(targetRead.value, p)) <= 1;
      return vertices.length > 0 || !reroutedIds.Contains(flowId) && aligned ? new NativeWorkflowOccupiedRoute(-1, source3, target6, g.BuildSegments(sourceRead.value, targetRead.value, vertices)) : null;
    });
    const occupied = [...mapNativeListSequence(filterSequence(initialRoutes, (route) => route !== null), (route) => route)];
    let exteriorCount = 0;
    for (const flow of p.OrderBy(flows, id8, "ordinal-string")) {
      let hasNodeCollision = function(segments2, routeSource, routeTarget) {
        return anyNativeListSequence(segments2, (segment) => anyNativeListSequence(nodes2, (node3) => node3 !== routeSource && node3 !== routeTarget && g.IntersectsNode(segment, node3)));
      };
      if (g.ReadRouteVertices(flow).length > 0)
        continue;
      const source3 = sourceId3(flow), target6 = targetId3(flow), sourceRead = nativeListObject(byId).TryGetValue(source3);
      if (!sourceRead.found)
        continue;
      const targetRead = byId.TryGetValue(target6);
      if (!targetRead.found)
        continue;
      const sourceNode = sourceRead.value, targetNode = targetRead.value, sourceCenter = g.Center(sourceNode), targetCenter = g.Center(targetNode);
      if (Math.abs(sourceCenter.X - targetCenter.X) <= 1 || Math.abs(sourceCenter.Y - targetCenter.Y) <= 1)
        continue;
      const elbows = [[new NativeWorkflowRoutePoint(sourceCenter.X, targetCenter.Y)], [new NativeWorkflowRoutePoint(targetCenter.X, sourceCenter.Y)]], columnThenRowBlocked = hasNodeCollision(g.BuildSegments(sourceNode, targetNode, p.ArrayGet(elbows, 0)), sourceNode, targetNode), rowThenColumnBlocked = hasNodeCollision(g.BuildSegments(sourceNode, targetNode, p.ArrayGet(elbows, 1)), sourceNode, targetNode);
      if (!columnThenRowBlocked && !rowThenColumnBlocked)
        continue;
      const minY = Math.min(sourceCenter.Y, targetCenter.Y), maxY = Math.max(sourceCenter.Y, targetCenter.Y), minX = Math.min(sourceCenter.X, targetCenter.X), maxX = Math.max(sourceCenter.X, targetCenter.X), applicableRows = [...filterSequence(rowChannels, (channel) => channel > minY && channel < maxY)], applicableColumns = [...filterSequence(columnChannels, (channel) => channel > minX && channel < maxX)];
      const candidates2 = [];
      for (const channel of applicableRows)
        candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(sourceCenter.X, channel), new NativeWorkflowRoutePoint(targetCenter.X, channel)], Exterior: false });
      for (const channel of applicableColumns)
        candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(channel, sourceCenter.Y), new NativeWorkflowRoutePoint(channel, targetCenter.Y)], Exterior: false });
      for (const y of applicableRows)
        for (const x of applicableColumns) {
          candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(sourceCenter.X, y), new NativeWorkflowRoutePoint(x, y), new NativeWorkflowRoutePoint(x, targetCenter.Y)], Exterior: false });
          candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(x, sourceCenter.Y), new NativeWorkflowRoutePoint(x, y), new NativeWorkflowRoutePoint(targetCenter.X, y)], Exterior: false });
        }
      const exteriorOffset = (exteriorCount + 1) * 18, exteriorRows = [graphTop - 120 - exteriorOffset, graphBottom + 120 + exteriorOffset], exteriorColumns = [graphLeft - 120 - exteriorOffset, graphRight + 120 + exteriorOffset];
      for (const channel of exteriorRows)
        candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(sourceCenter.X, channel), new NativeWorkflowRoutePoint(targetCenter.X, channel)], Exterior: true });
      for (const channel of exteriorColumns)
        candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(channel, sourceCenter.Y), new NativeWorkflowRoutePoint(channel, targetCenter.Y)], Exterior: true });
      for (const y of exteriorRows)
        for (const x of exteriorColumns) {
          candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(sourceCenter.X, y), new NativeWorkflowRoutePoint(x, y), new NativeWorkflowRoutePoint(x, targetCenter.Y)], Exterior: true });
          candidates2.push({ Vertices: [new NativeWorkflowRoutePoint(x, sourceCenter.Y), new NativeWorkflowRoutePoint(x, y), new NativeWorkflowRoutePoint(targetCenter.X, y)], Exterior: true });
        }
      let selected = null, selectedSegments = null, selectedExterior = false, scoreSelected = Number.POSITIVE_INFINITY;
      for (const candidate2 of candidates2) {
        const vertices = candidate2.Vertices, exterior = candidate2.Exterior, segments2 = g.BuildSegments(sourceNode, targetNode, vertices);
        if (hasNodeCollision(segments2, sourceNode, targetNode))
          continue;
        const overlap = p.SumDouble(occupied, (existing) => {
          const shares = source3 === existing.SourceId || source3 === existing.TargetId || target6 === existing.SourceId || target6 === existing.TargetId, allowed2 = shares ? 100 : 1;
          return p.SumDouble(segments2, (segment) => p.SumDouble(existing.Segments, (old) => Math.max(0, g.OverlapLength(segment, old) - allowed2)));
        });
        const crossings = p.SumInt32(occupied, (existing) => {
          const shares = source3 === existing.SourceId || source3 === existing.TargetId || target6 === existing.SourceId || target6 === existing.TargetId;
          return shares ? 0 : p.SumInt32(segments2, (segment) => p.Count(existing.Segments, (old) => g.Crosses(segment, old)));
        });
        const horizontal = vertices.length === 2 && Math.abs(p.ArrayGet(vertices, 0).Y - p.ArrayGet(vertices, 1).Y) <= 1, vertical2 = vertices.length === 2 && Math.abs(p.ArrayGet(vertices, 0).X - p.ArrayGet(vertices, 1).X) <= 1;
        const orientationPenalty = horizontal && !columnThenRowBlocked ? 1e4 : vertical2 && !rowThenColumnBlocked ? 1e4 : 0, score = crossings * 1e6 + overlap * 1e4 + (exterior ? 1e8 : 0) + orientationPenalty + segments2.length * 100 + p.SumDouble(segments2, (segment) => segment.Length);
        if (score >= scoreSelected)
          continue;
        selected = vertices;
        selectedSegments = segments2;
        selectedExterior = exterior;
        scoreSelected = score;
      }
      if (selected === null || selectedSegments === null)
        continue;
      setNativeWorkflowLayoutRouteVertices(flow, selected, p.HashContext);
      occupied.push(new NativeWorkflowOccupiedRoute(-1, source3, target6, selectedSegments));
      if (selectedExterior)
        exteriorCount++;
    }
  }
  RouteBlockedAlignedFlows(nodes2, flows, byId, fixedObstacleFlows = null) {
    const p = this.Primitives, g = this.Geometry;
    if (nativeListObject(nodes2).length === 0)
      return;
    const graphLeft = p.MinDouble(nodes2, nativeWorkflowNodeLeft), graphTop = p.MinDouble(nodes2, nativeWorkflowNodeTop), graphRight = p.MaxDouble(nodes2, (node3) => nativeWorkflowNodeRight(node3, p)), graphBottom = p.MaxDouble(nodes2, (node3) => nativeWorkflowNodeBottom(node3, p)), alignedRoutes = [];
    for (const flow of nativeListEnumerable(flows)) {
      const source3 = sourceId3(flow), target6 = targetId3(flow), sourceRead = nativeListObject(byId).TryGetValue(source3);
      if (!sourceRead.found)
        continue;
      const targetRead = byId.TryGetValue(target6);
      if (!targetRead.found)
        continue;
      const sourceNode = sourceRead.value, targetNode = targetRead.value, sourceCenter = g.Center(sourceNode), targetCenter = g.Center(targetNode), vertical2 = Math.abs(sourceCenter.X - targetCenter.X) <= 1, horizontal = Math.abs(sourceCenter.Y - targetCenter.Y) <= 1;
      if (vertical2 === horizontal)
        continue;
      const direct2 = g.BuildSegments(sourceNode, targetNode, []), blockers = [...filterSequence(nodes2, (node3) => node3 !== sourceNode && node3 !== targetNode && anyNativeListSequence(direct2, (segment) => g.IntersectsNode(segment, node3)))];
      alignedRoutes.push(new NativeWorkflowAlignedFlowRoute(flow, source3, target6, sourceNode, targetNode, direct2, blockers, vertical2));
    }
    const fixedSegments = [...concatNativeListSequence(unblockedSegments(), fixedObstacleSegments())], occupied = [];
    for (const route of p.OrderBy(filterSequence(alignedRoutes, (route2) => route2.Blockers.length > 0), (route2) => id8(route2.Flow), "ordinal-string")) {
      const sourceCenter = g.Center(route.Source), targetCenter = g.Center(route.Target), detours = [route.Source, route.Target, ...route.Blockers];
      let candidates2;
      if (route.Vertical) {
        const detourLeft = p.MinDouble(detours, nativeWorkflowNodeLeft), detourRight = p.MaxDouble(detours, (node3) => nativeWorkflowNodeRight(node3, p));
        candidates2 = mapNativeListSequence(p.DistinctDouble([detourLeft - 36, detourRight + 36, graphLeft - 120, graphRight + 120]), (x) => [new NativeWorkflowRoutePoint(x, sourceCenter.Y), new NativeWorkflowRoutePoint(x, targetCenter.Y)]);
      } else {
        const detourTop = p.MinDouble(detours, nativeWorkflowNodeTop), detourBottom = p.MaxDouble(detours, (node3) => nativeWorkflowNodeBottom(node3, p));
        candidates2 = mapNativeListSequence(p.DistinctDouble([detourTop - 36, detourBottom + 36, graphTop - 120, graphBottom + 120]), (y) => [new NativeWorkflowRoutePoint(sourceCenter.X, y), new NativeWorkflowRoutePoint(targetCenter.X, y)]);
      }
      let selected = null, selectedSegments = null, scoreSelected = Number.POSITIVE_INFINITY;
      for (const vertices of candidates2) {
        const segments2 = g.BuildSegments(route.Source, route.Target, vertices);
        if (anyNativeListSequence(segments2, (segment) => anyNativeListSequence(nodes2, (node3) => node3 !== route.Source && node3 !== route.Target && g.IntersectsNode(segment, node3))))
          continue;
        let conflicts = p.SumInt32(fixedSegments, (fixedSegment) => p.Count(segments2, (segment) => g.Crosses(segment, fixedSegment) || g.OverlapLength(segment, fixedSegment) > 1));
        conflicts = p.AddInt32Unchecked(conflicts, p.SumInt32(occupied, (existing) => p.SumInt32(segments2, (segment) => p.Count(existing.Segments, (old) => g.Crosses(segment, old) || g.OverlapLength(segment, old) > 1))));
        const score = conflicts * 1e6 + p.SumDouble(segments2, (segment) => segment.Length);
        if (score >= scoreSelected)
          continue;
        selected = vertices;
        selectedSegments = segments2;
        scoreSelected = score;
      }
      if (selected === null || selectedSegments === null)
        continue;
      setNativeWorkflowLayoutRouteVertices(route.Flow, selected, p.HashContext);
      occupied.push(new NativeWorkflowOccupiedRoute(-1, route.SourceId, route.TargetId, selectedSegments));
    }
    function* unblockedSegments() {
      for (const route of filterSequence(alignedRoutes, (route2) => route2.Blockers.length === 0))
        yield* route.DirectSegments;
    }
    function* fixedObstacleSegments() {
      for (const flow of fixedObstacleFlows ?? []) {
        const source3 = text49(nativeListObject(flow).get("source")?.get("id") ?? null), target6 = text49(flow.get("target")?.get("id") ?? null);
        if (source3 === null || target6 === null)
          continue;
        const sourceRead = nativeListObject(byId).TryGetValue(source3);
        if (!sourceRead.found)
          continue;
        const targetRead = byId.TryGetValue(target6);
        if (!targetRead.found)
          continue;
        yield* g.BuildSegments(sourceRead.value, targetRead.value, g.ReadRouteVertices(flow));
      }
    }
  }
};

// dist/core/domains/form/native-table-legacy-layout-support.js
function invalid49(message2) {
  throw new NativeChildRuntimeError("InvalidDataException", message2);
}
function invalidOperation6(message2) {
  throw new NativeChildRuntimeError("InvalidOperationException", message2);
}
function argument51(message2, parameter) {
  throw new NativeChildRuntimeError("ArgumentException", parameter === void 0 ? message2 : `${message2} (Parameter '${parameter}')`, null, parameter ?? null);
}
function throwNativeTableArgumentOutOfRange(parameter, message2 = "Specified argument was out of the range of valid values.") {
  throw new NativeChildRuntimeError("ArgumentOutOfRangeException", `${message2} (Parameter '${parameter}')`, null, parameter);
}
function getNativeTableCellRow(control) {
  const index3 = tryGetNativeTableCellIndex(control, "table-row-index");
  return index3.success ? index3.value : -1;
}
function ensureNativeTableExistingCellsFit(table3, rows5, columns) {
  for (const node3 of nativeListObject(table3).get("children")?.asArray() ?? []) {
    const cell = node3?.asObject() ?? invalid49("A table child must be an object.");
    const row = tryGetNativeTableCellIndex(cell, "table-row-index");
    if (!row.success)
      invalid49("Every existing table child must have table row and column indexes.");
    const column2 = tryGetNativeTableCellIndex(cell, "table-col-index");
    if (!column2.success)
      invalid49("Every existing table child must have table row and column indexes.");
    if (row.value < 0 || row.value >= rows5 || column2.value < 0 || column2.value >= columns)
      invalidOperation6("The requested table layout would discard an existing cell. Configure a larger grid or remove that cell explicitly first.");
  }
}
function getNativeTableAddCellsDimensions(table3) {
  const columns = nativeListObject(table3).get("attrs")?.get("columns")?.get("1")?.get("list")?.asArray() ?? invalidOperation6("Configure the table layout before adding cells.");
  const rows5 = table3.get("attrs")?.get("rows")?.get("1")?.get("list")?.asArray() ?? invalidOperation6("Configure the table layout before adding cells.");
  if (columns.count === 0 || rows5.count < 2)
    invalidOperation6("Configure at least one table column and one data row before adding cells.");
  return [rows5.count, columns.count];
}
var NativeTableMergedRegion = class {
  StartRow;
  StartColumn;
  EndRow;
  EndColumn;
  Text;
  constructor(StartRow, StartColumn, EndRow, EndColumn, Text) {
    this.StartRow = StartRow;
    this.StartColumn = StartColumn;
    this.EndRow = EndRow;
    this.EndColumn = EndColumn;
    this.Text = Text;
  }
  *Cells() {
    for (let row = this.StartRow; row <= this.EndRow; row = row + 1 | 0)
      for (let column2 = this.StartColumn; column2 <= this.EndColumn; column2 = column2 + 1 | 0)
        yield [row, column2];
  }
};
var nativeTableMergedRegionJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Tools.BuiltIn.Workflow.TableAddMergedRegionsTool+MergedRegion",
  constructorParameters: true,
  members: [...["StartRow", "StartColumn", "EndRow", "EndColumn"].map((name) => ({ name, type: { kind: "int32" } })), { name: "Text", type: { kind: "string" } }]
};
function validateNativeTableMergedRegion(region, rows5, columns) {
  if (nativeListObject(nativeListObject(region).Text).length === 0)
    argument51("Every merged region needs text.");
  if (region.StartRow < 0 || region.StartColumn < 0 || region.EndRow < region.StartRow || region.EndColumn < region.StartColumn || region.EndRow >= rows5 || region.EndColumn >= columns)
    throwNativeTableArgumentOutOfRange("region", "Merged region is outside the configured table grid.");
  if (region.StartRow === region.EndRow && region.StartColumn === region.EndColumn)
    argument51("A merged region must contain at least two cells.", "region");
}
function tryReadNativeTableMergeCoordinate(node3) {
  let row = -1, column2 = -1;
  if (!(node3 instanceof NativeJsonDomArray) || node3.count !== 2)
    return { success: false, row, column: column2 };
  const rowNode = node3.getAt(0);
  if (!(rowNode instanceof NativeJsonDomValue))
    return { success: false, row, column: column2 };
  const parsedRow = rowNode.tryGetValue(nativeJsonDomTypes.int32);
  row = parsedRow.value;
  if (!parsedRow.success)
    return { success: false, row, column: column2 };
  const columnNode = node3.getAt(1);
  if (!(columnNode instanceof NativeJsonDomValue))
    return { success: false, row, column: column2 };
  const parsedColumn = columnNode.tryGetValue(nativeJsonDomTypes.int32);
  column2 = parsedColumn.value;
  return { success: parsedColumn.success, row, column: column2 };
}
function readNativeTableExistingMergeCells(merges, primitives) {
  const result3 = primitives.CreateCoordinateSet();
  for (const [key2, value3] of nativeListObject(merges)) {
    const cells = value3?.asArray() ?? invalid49(`table-merges entry '${key2}' must contain a cell list.`);
    if (cells.count < 2)
      invalid49(`table-merges entry '${key2}' must contain at least two cells.`);
    for (const cell of cells) {
      const coordinate = tryReadNativeTableMergeCoordinate(cell);
      if (!coordinate.success)
        invalid49(`table-merges entry '${key2}' is invalid.`);
      primitives.AddCoordinate(result3, coordinate.row, coordinate.column);
    }
  }
  return result3;
}
function createNativeTableHeadingRequest(title) {
  return new NativeJsonElement(serializeNativeJson({ type: "heading", properties: [{ path: "/attrs/headc/title/value", value: title }] }, {
    kind: "object",
    name: "System.Object",
    members: [{ name: "type", type: { kind: "string" } }, { name: "properties", type: { kind: "array", clrArray: true, element: {
      kind: "object",
      name: "System.Object",
      members: [{ name: "path", type: { kind: "string" } }, { name: "value", type: { kind: "string" } }]
    } } }]
  }, "default"));
}

// dist/core/domains/workflow/native-workflow-node-layout-routing-reverse.js
var sourceId4 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("source")).get("id")).getValue(nativeJsonDomTypes.string);
var targetId4 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("target")).get("id")).getValue(nativeJsonDomTypes.string);
var NativeWorkflowNodeLayoutReverseRouting = class {
  Primitives;
  Geometry;
  constructor(Primitives) {
    this.Primitives = Primitives;
    this.Geometry = new NativeWorkflowNodeLayoutGeometry(Primitives);
  }
  RouteAlignedReverseFlows(nodes2, flows, byId, levels, retryTargets, context3) {
    const p = this.Primitives, g = this.Geometry;
    for (const orientation of p.GetAlignedRouteOrientations())
      routeOrientation(orientation);
    function routeOrientation(orientation) {
      const horizontal = orientation === NativeWorkflowAlignedRouteOrientation.Horizontal, graphLaneMin = horizontal ? p.MinDouble(nodes2, nativeWorkflowNodeTop) : p.MinDouble(nodes2, nativeWorkflowNodeLeft), graphLaneMax = horizontal ? p.MaxDouble(nodes2, (node3) => nativeWorkflowNodeBottom(node3, p)) : p.MaxDouble(nodes2, (node3) => nativeWorkflowNodeRight(node3, p)), occupied = [];
      const laneCenter = (node3) => horizontal ? nativeWorkflowNodeCenterY(node3, p) : nativeWorkflowNodeCenterX(node3, p), primaryCenter = (node3) => horizontal ? nativeWorkflowNodeCenterX(node3, p) : nativeWorkflowNodeCenterY(node3, p), laneStart = (node3) => horizontal ? nativeWorkflowNodeTop(node3) : nativeWorkflowNodeLeft(node3), laneEnd = (node3) => horizontal ? nativeWorkflowNodeBottom(node3, p) : nativeWorkflowNodeRight(node3, p), primaryStart = (node3) => horizontal ? nativeWorkflowNodeLeft(node3) : nativeWorkflowNodeTop(node3), primaryEnd = (node3) => horizontal ? nativeWorkflowNodeRight(node3, p) : nativeWorkflowNodeBottom(node3, p), laneOf = (node3) => p.RoundDoubleToInt32(laneCenter(node3) / 1), laneOfId = (identity2) => laneOf(nativeListObject(byId).Get(identity2));
      const forward = filterSequence(flows, (flow) => {
        const source3 = sourceId4(flow), target6 = targetId4(flow);
        return nativeListObject(byId).ContainsKey(source3) && byId.ContainsKey(target6) && laneOfId(source3) === laneOfId(target6) && nativeListObject(levels).Get(target6) > levels.Get(source3) && Math.abs(primaryCenter(byId.Get(target6)) - primaryCenter(byId.Get(source3))) > 1;
      });
      const directions = p.ToInt32Dictionary(p.GroupByInt32(forward, (flow) => laneOfId(sourceId4(flow))), (group4) => group4.Key, (group4) => p.SignDouble(p.SumDouble(group4, (flow) => primaryCenter(nativeListObject(byId).Get(targetId4(flow))) - primaryCenter(nativeListObject(byId).Get(sourceId4(flow))))), p.Types.Int32);
      function mainDirection(source3, target6) {
        const lane = laneOfId(source3), read7 = directions.TryGetValue(lane);
        if (read7.found && read7.value !== 0)
          return read7.value;
        const levelDelta = p.SubtractInt32Unchecked(nativeListObject(levels).Get(target6), levels.Get(source3)), primaryDelta = primaryCenter(nativeListObject(byId).Get(target6)) - primaryCenter(byId.Get(source3));
        return levelDelta === 0 ? 0 : p.SignDouble(primaryDelta * levelDelta);
      }
      const reverse = filterSequence(flows, (flow) => {
        const source3 = sourceId4(flow), target6 = targetId4(flow), terminalRetry = nativeListObject(retryTargets).GetValueOrDefault(source3) === target6, reciprocal = terminalRetry && anyNativeListSequence(flows, (candidate2) => sourceId4(candidate2) === target6 && targetId4(candidate2) === source3);
        if (!nativeListObject(byId).ContainsKey(source3) || !byId.ContainsKey(target6) || terminalRetry && !reciprocal || laneOfId(source3) !== laneOfId(target6))
          return false;
        const sourceNode = byId.Get(source3), targetNode = byId.Get(target6);
        if (Math.abs(laneCenter(sourceNode) - laneCenter(targetNode)) > 1)
          return false;
        const direction = primaryCenter(targetNode) - primaryCenter(sourceNode), main = mainDirection(source3, target6);
        return main !== 0 && direction * main < 0;
      });
      const reverseFlows = [...p.ThenBy(p.ThenBy(p.ThenBy(p.OrderBy(reverse, (flow) => laneOfId(sourceId4(flow)), "int32"), (flow) => primaryStart(nativeListObject(byId).Get(sourceId4(flow))), "double"), (flow) => primaryStart(nativeListObject(byId).Get(targetId4(flow))), "double"), (flow) => nativeWorkflowLayoutAliasOf(context3, flow), "ordinal-string")], reverseSet = p.CreateObjectSet(reverseFlows), reserved = [...reservedSegments()];
      for (const laneFlows of p.GroupByInt32(reverseFlows, (flow) => laneOfId(sourceId4(flow)))) {
        let availableSideClearance = function(positive2, first2, second, currentMin, currentMax) {
          const min = Math.min(first2, second), max = Math.max(first2, second), distances = [...filterSequence(mapDistances(), (distance) => distance >= -1)];
          return distances.length === 0 ? graphLaneMax - graphLaneMin + 36 : p.MinDouble(distances, (value3) => value3);
          function* mapDistances() {
            for (const node3 of filterSequence(nodes2, (node4) => primaryEnd(node4) >= min && primaryStart(node4) <= max))
              yield positive2 ? laneStart(node3) - currentMax : currentMin - laneEnd(node3);
          }
        };
        const laneNodes = [...filterSequence(nodes2, (node3) => laneOf(node3) === laneFlows.Key)], laneMin = p.MinDouble(laneNodes, laneStart), laneMax = p.MaxDouble(laneNodes, laneEnd), ordered2 = [...laneFlows];
        for (let flowIndex = 0; flowIndex < ordered2.length; flowIndex++) {
          const flow = p.ArrayGet(ordered2, flowIndex), source3 = sourceId4(flow), target6 = targetId4(flow), sourceNode = nativeListObject(byId).Get(source3), targetNode = byId.Get(target6), sourceCenter = g.Center(sourceNode), targetCenter = g.Center(targetNode);
          let selected = null, selectedSegments = null, selectedClearance = Number.NEGATIVE_INFINITY, selectedLength = Number.POSITIVE_INFINITY;
          for (let attempt = 0; attempt < p.AddInt32Unchecked(ordered2.length, 6); attempt++) {
            const slot = p.AddInt32Unchecked(flowIndex, p.MultiplyInt32Unchecked(p.DivideInt32(attempt, 2), ordered2.length)), positive2 = attempt % 2 === 0, channel = positive2 ? laneMax + 36 + slot * 36 : laneMin - 36 - slot * 36, vertices = horizontal ? [new NativeWorkflowRoutePoint(sourceCenter.X, channel), new NativeWorkflowRoutePoint(targetCenter.X, channel)] : [new NativeWorkflowRoutePoint(channel, sourceCenter.Y), new NativeWorkflowRoutePoint(channel, targetCenter.Y)], segments2 = g.BuildSegments(sourceNode, targetNode, vertices);
            if (anyNativeListSequence(segments2, (segment) => anyNativeListSequence(nodes2, (node3) => node3 !== sourceNode && node3 !== targetNode && g.IntersectsNode(segment, node3))))
              continue;
            if (anyNativeListSequence(occupied, (existing) => anyNativeListSequence(segments2, (segment) => anyNativeListSequence(existing.Segments, (old) => g.OverlapLength(segment, old) > (source3 === existing.SourceId || source3 === existing.TargetId || target6 === existing.SourceId || target6 === existing.TargetId ? 100 : 0)))))
              continue;
            if (anyNativeListSequence(segments2, (segment) => anyNativeListSequence(reserved, (old) => g.Crosses(segment, old) || g.OverlapLength(segment, old) > 1)))
              continue;
            const routeMin = p.MinDouble(segments2, (segment) => horizontal ? segment.MinX : segment.MinY), routeMax = p.MaxDouble(segments2, (segment) => horizontal ? segment.MaxX : segment.MaxY), clearance2 = availableSideClearance(positive2, routeMin, routeMax, laneMin, laneMax), length2 = p.SumDouble(segments2, (segment) => segment.Length), more = clearance2 > selectedClearance + 1, shorter = Math.abs(clearance2 - selectedClearance) <= 1 && length2 < selectedLength;
            if (!more && !shorter)
              continue;
            selected = vertices;
            selectedSegments = segments2;
            selectedClearance = clearance2;
            selectedLength = length2;
          }
          if (selected === null || selectedSegments === null) {
            const positive2 = availableSideClearance(true, primaryCenter(sourceNode), primaryCenter(targetNode), laneMin, laneMax) > availableSideClearance(false, primaryCenter(sourceNode), primaryCenter(targetNode), laneMin, laneMax), channel = positive2 ? graphLaneMax + 180 + flowIndex * 36 : graphLaneMin - 180 - flowIndex * 36;
            selected = horizontal ? [new NativeWorkflowRoutePoint(sourceCenter.X, channel), new NativeWorkflowRoutePoint(targetCenter.X, channel)] : [new NativeWorkflowRoutePoint(channel, sourceCenter.Y), new NativeWorkflowRoutePoint(channel, targetCenter.Y)];
            selectedSegments = g.BuildSegments(sourceNode, targetNode, selected);
          }
          setNativeWorkflowLayoutRouteVertices(flow, selected, p.HashContext);
          occupied.push(new NativeWorkflowOccupiedRoute(laneFlows.Key, source3, target6, selectedSegments));
        }
      }
      function* reservedSegments() {
        for (const flow of filterSequence(flows, (flow2) => !reverseSet.Contains(flow2))) {
          const source3 = sourceId4(flow), target6 = targetId4(flow), sourceRead = nativeListObject(byId).TryGetValue(source3);
          if (!sourceRead.found)
            continue;
          const targetRead = byId.TryGetValue(target6);
          if (!targetRead.found)
            continue;
          const sourceNode = sourceRead.value, targetNode = targetRead.value, vertices = g.ReadRouteVertices(flow);
          if (vertices.length > 0) {
            yield* g.BuildSegments(sourceNode, targetNode, vertices);
            continue;
          }
          const sourceCenter = g.Center(sourceNode), targetCenter = g.Center(targetNode), aligned = Math.abs(sourceCenter.X - targetCenter.X) <= 1 || Math.abs(sourceCenter.Y - targetCenter.Y) <= 1;
          if (!aligned)
            continue;
          const segment = new NativeWorkflowRouteSegment(g.BoundaryAnchor(sourceNode, targetCenter), g.BoundaryAnchor(targetNode, sourceCenter)), blocked = anyNativeListSequence(nodes2, (node3) => node3 !== sourceNode && node3 !== targetNode && g.IntersectsNode(segment, node3));
          if (blocked || segment.Length <= 1)
            continue;
          yield segment;
        }
      }
    }
  }
};

// dist/core/domains/form/native-sublist-field-configuration.js
var ownedPaths = ["/id", "/type", "/binding", "/label", "/children", "/attrs/list_field", "/attrs/list_field_binding", "/attrs/list_control_id", "/attrs/parent", "/attrs/calculated", "/attrs/control_display", "/attrs/control_validation", "/attrs/control_event_rule", "/attrs/validate"];
var text50 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
var NativeSublistFieldConfiguration = class {
  Primitives;
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  CreateLayoutCopy(editor, layout2 = null) {
    const copy = nativeListObject(layout2 ?? editor).deepClone().asObject(), oldId = nativeListObject(copy.get("id")).getValue(nativeJsonDomTypes.string);
    if (layout2 === null || oldId === nativeListObject(nativeListObject(editor).get("id")).getValue(nativeJsonDomTypes.string))
      copy.set("id", NativeJsonDomValue.create(this.Primitives.NextGuid(), nativeJsonDomTypes.string));
    this.RewriteRuleOwner(copy, oldId);
    return copy;
  }
  RewriteRuleOwner(control, oldId) {
    const rewrite = (node3) => {
      if (node3 instanceof NativeJsonDomObject) {
        if (text50(node3.get("controlId")) === oldId)
          node3.set("controlId", nativeListObject(nativeListObject(control).get("id")).deepClone());
        for (const [, child2] of [...node3])
          rewrite(child2);
      } else if (node3 instanceof NativeJsonDomArray)
        for (const child2 of node3)
          rewrite(child2);
    };
    for (const key2 of ["control_display", "control_validation", "control_event_rule"])
      rewrite(nativeListObject(control).get("attrs")?.get(key2) ?? null);
  }
  LayoutEditors(sublist, layout2) {
    const existing = this.Primitives.CreateOrdinalDictionary();
    if (layout2 !== null)
      visitNativeControlToolTree(layout2, 0, (child2) => {
        if (child2.get("attrs")?.get("list_field")?.getValue(nativeJsonDomTypes.boolean) === true && text50(child2.get("attrs")?.get("list_control_id")) === text50(nativeListObject(sublist).get("id"))) {
          const binding3 = text50(child2.get("binding"));
          if (binding3 !== null)
            existing.TryAdd(binding3, child2);
        }
      });
    const fields2 = nativeListObject(nativeListObject(nativeListObject(sublist).get("attrs")).get("list-fields")).asArray();
    const result3 = this.Primitives.CreateOrdinalDictionary();
    for (const field3 of fields2) {
      if (!(field3 instanceof NativeJsonDomObject) || !(field3.get("control") instanceof NativeJsonDomObject))
        continue;
      const key2 = nativeListObject(field3.get("id")).getValue(nativeJsonDomTypes.string);
      const value3 = this.CreateLayoutCopy(nativeListObject(field3.get("control")).asObject(), existing.GetValueOrDefault(nativeListObject(field3.get("id")).getValue(nativeJsonDomTypes.string)));
      result3.Add(key2, value3);
    }
    return result3;
  }
  IsStaticPath(path, configurations) {
    for (const owned2 of ownedPaths)
      if (this.Overlaps(path, owned2))
        return false;
    for (const formula of this.FormulaPaths(configurations))
      if (this.Overlaps(path, formula))
        return false;
    return true;
  }
  Overlaps(left, right) {
    return left === right || nativeListObject(left).startsWith(`${right ?? ""}/`) || nativeListObject(right).startsWith(`${left ?? ""}/`);
  }
  *FormulaPaths(configurations) {
    for (const [key2, definition2] of nativeListObject(configurations)) {
      if (key2 === "attrs") {
        const properties3 = definition2?.get("properties");
        yield* this.Walk(properties3 instanceof NativeJsonDomObject ? properties3 : null, "/attrs");
      } else if (definition2 instanceof NativeJsonDomObject) {
        const path = "/" + this.Encode(key2);
        if (definition2.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true)
          yield path;
        const properties3 = definition2.get("properties");
        yield* this.Walk(properties3 instanceof NativeJsonDomObject ? properties3 : null, path);
      }
    }
  }
  *Walk(properties3, prefix4) {
    for (const [key2, property7] of properties3 ?? []) {
      const path = prefix4 + "/" + this.Encode(key2);
      if (property7?.get("isFormula")?.getValue(nativeJsonDomTypes.boolean) === true)
        yield path;
      const nested2 = property7?.get("properties");
      yield* this.Walk(nested2 instanceof NativeJsonDomObject ? nested2 : null, path);
    }
  }
  Encode(key2) {
    return nativeListObject(key2).replace(/~/g, "~0").replace(/\//g, "~1");
  }
  FindEditor(sublist, field3) {
    const fields2 = nativeListObject(sublist).get("attrs")?.get("list-fields")?.asArray();
    const objects11 = fields2 === void 0 ? null : (function* () {
      for (const item3 of fields2)
        if (item3 instanceof NativeJsonDomObject)
          yield item3;
    })();
    const descriptor2 = objects11 === null ? null : this.Primitives.SingleOrDefault(nativeListEnumerable(objects11), (item3) => text50(item3.get("id")) === field3);
    const control = descriptor2?.get("control");
    return control instanceof NativeJsonDomObject ? control : throwNativeSublistArgument(`Sublist field '${field3 ?? ""}' has no configured editor.`);
  }
  ApplyToCopies(sublist, field3, apply2) {
    visitNativeControlToolTree(sublist, 0, (child2) => {
      if (text50(child2.get("binding")) === field3 && child2.get("attrs")?.get("list_field")?.getValue(nativeJsonDomTypes.boolean) === true && text50(child2.get("attrs")?.get("list_control_id")) === text50(nativeListObject(sublist).get("id")))
        nativeListObject(apply2)(child2);
    });
  }
  SyncEditor(sublist, field3, editor, previous) {
    this.ApplyToCopies(sublist, field3, (copy) => {
      if (text50(copy.get("type")) === text50(nativeListObject(editor).get("type"))) {
        for (const [key2, value3] of editor) {
          if (key2 === "attrs") {
            for (const [attr, setting3] of nativeListObject(editor.get("attrs")).asObject())
              if (!NativeJsonDomNode.deepEquals(setting3, previous?.get("attrs")?.get(attr) ?? null))
                requireNativeSublistObject(copy, "attrs").set(attr, setting3?.deepClone() ?? null);
          } else if (key2 !== "id" && !NativeJsonDomNode.deepEquals(value3, previous?.get(key2) ?? null))
            copy.set(key2, value3?.deepClone() ?? null);
        }
        this.RewriteRuleOwner(copy, nativeListObject(editor.get("id")).getValue(nativeJsonDomTypes.string));
        return;
      }
      const old = copy.deepClone().asObject();
      copy.clear();
      for (const [key2, value3] of nativeListObject(editor))
        copy.set(key2, value3?.deepClone() ?? null);
      copy.set("id", old.get("id")?.deepClone() ?? null);
      if (old.containsKey("displayLabel"))
        copy.set("displayLabel", old.get("displayLabel")?.deepClone() ?? null);
      for (const attr of ["parent", "common", "style"]) {
        const attrs = old.get("attrs");
        if (attrs instanceof NativeJsonDomObject && attrs.containsKey(attr))
          requireNativeSublistObject(copy, "attrs").set(attr, attrs.get(attr)?.deepClone() ?? null);
      }
      this.RewriteRuleOwner(copy, nativeListObject(editor.get("id")).getValue(nativeJsonDomTypes.string));
    });
  }
  ValidateRange(editor) {
    const attrs = nativeListObject(editor).get("attrs");
    if (!(attrs instanceof NativeJsonDomObject))
      return;
    const min = attrs.get("number_min");
    if (!(min instanceof NativeJsonDomValue))
      return;
    const minimum = this.Primitives.TryGetDouble(min);
    if (!minimum.success)
      return;
    const max = attrs.get("number_max");
    if (!(max instanceof NativeJsonDomValue))
      return;
    const maximum2 = this.Primitives.TryGetDouble(max);
    if (maximum2.success && minimum.value > maximum2.value)
      throwNativeSublistArgument("number_min must not exceed number_max.");
  }
};

// dist/core/domains/form/native-sublist-child-build-policy.js
var NativeSublistChildBuildPolicy = class _NativeSublistChildBuildPolicy {
  Primitives;
  static HeadingType = "heading";
  static FlexGridType = "flex_grid";
  static FlexGridStructuralPaths = /* @__PURE__ */ new Set(["/attrs/columns", "/attrs/rows"]);
  constructor(Primitives) {
    this.Primitives = Primitives;
  }
  PrepareOverrides(type3, request, properties3) {
    if (properties3.valueKind !== "Array")
      throwNativeSublistArgument("control properties must be an array.", "properties");
    const text58 = request.tryGetProperty("text");
    if (text58 === void 0)
      return properties3;
    if (type3 !== _NativeSublistChildBuildPolicy.HeadingType)
      throwNativeSublistArgument(`Control type '${type3 ?? ""}' does not support the text parameter. Use documented properties instead.`);
    const title = readNativeSublistString(text58, "text"), overrides2 = NativeJsonDomNode.parse(properties3.getRawText(), void 0, {}, this.Primitives.JsonDomHashContext)?.asArray() ?? throwNativeSublistArgument("control properties must be an array.", "properties");
    if (!this.ContainsPath(overrides2, "/attrs/headc/title/value")) {
      const item3 = new NativeJsonDomObject(void 0, void 0, this.Primitives.JsonDomHashContext);
      item3.set("path", NativeJsonDomValue.create("/attrs/headc/title/value", nativeJsonDomTypes.string));
      item3.set("value", NativeJsonDomValue.create(title, nativeJsonDomTypes.string));
      overrides2.add(item3);
    }
    return this.Primitives.SerializeDefaultNodeToElement(overrides2);
  }
  ValidateRequiredProperties(type3, sample2, properties3, contract3) {
    const suppliedPaths = /* @__PURE__ */ new Set();
    for (const property7 of properties3.enumerateArray()) {
      const path = property7.tryGetProperty("path");
      if (path === void 0 || path.valueKind !== "String")
        throwNativeSublistArgument("Each control property requires a string path.", "properties");
      suppliedPaths.add(path.getString());
    }
    const missing2 = [];
    for (const [path, rule2] of nativeListEnumerable(nativeListObject(contract3).Properties))
      if (nativeListObject(rule2).Required && !suppliedPaths.has(path) && !this.CanPreserveFromSample(type3, sample2, path))
        missing2.push(path);
    if (missing2.length === 0)
      return;
    if (type3 === _NativeSublistChildBuildPolicy.HeadingType && missing2.includes("/attrs/headc/title/value"))
      throwNativeSublistArgument("A heading requires its visible text. Supply the text parameter, or provide the documented heading properties.");
    throwNativeSublistArgument(`Control type '${type3 ?? ""}' requires properties: ${missing2.join(", ")}.`);
  }
  CanPreserveFromSample(type3, sample2, path) {
    return type3 === _NativeSublistChildBuildPolicy.FlexGridType && _NativeSublistChildBuildPolicy.FlexGridStructuralPaths.has(path) && this.HasPointer(sample2, path);
  }
  ContainsPath(overrides2, path) {
    for (const item3 of nativeListObject(overrides2))
      if (item3 instanceof NativeJsonDomObject && item3.get("path")?.getValue(nativeJsonDomTypes.string) === path)
        return true;
    return false;
  }
  HasPointer(source3, pointer2) {
    let current = source3;
    for (const segment of nativeListObject(pointer2).split("/").filter((segment2) => segment2.length !== 0)) {
      current = current instanceof NativeJsonDomObject ? current.get(segment) : null;
      if (current === null)
        return false;
    }
    return true;
  }
};

// dist/core/domains/form/native-sublist-layout-safety.js
var NativeSublistLayoutSafety = class {
  static *Enumerate(node3) {
    if (node3 instanceof NativeJsonDomObject) {
      yield node3;
      const children3 = node3.get("children");
      if (children3 instanceof NativeJsonDomArray)
        yield* this.Enumerate(children3);
    } else if (node3 instanceof NativeJsonDomArray) {
      for (const child2 of node3)
        if (child2 !== null)
          yield* this.Enumerate(child2);
    }
  }
  static EnsureUniqueFields(layout2) {
    const fields2 = /* @__PURE__ */ new Set();
    for (const editor of this.Enumerate(layout2))
      if (editor.get("attrs")?.get("list_field")?.getValue(nativeJsonDomTypes.boolean) === true) {
        const binding3 = readRequiredNativeSublistNodeString(editor, "binding");
        if (fields2.has(binding3))
          throwNativeSublistArgument("A Sublist field may appear only once in a layout composition.");
        fields2.add(binding3);
      }
  }
  static EnsureBoundTargetsRetained(previous, replacement) {
    const retained = /* @__PURE__ */ new Set();
    for (const node3 of this.Enumerate(replacement)) {
      const id11 = node3.get("id")?.getValue(nativeJsonDomTypes.string);
      if (id11 != null)
        retained.add(id11);
    }
    for (const node3 of this.Enumerate(previous)) {
      if (node3.get("attrs")?.get("control_action") == null)
        continue;
      const id11 = readRequiredNativeSublistNodeString(node3, "id");
      if (!retained.has(id11))
        throwNativeSublistArgument(`Layout replacement would remove Action target '${id11}'. Update the existing child by ID instead of rebuilding its layout.`);
    }
  }
};

// dist/core/domains/workflow/native-workflow-node-layout-rejection.js
var text51 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
var id9 = (node3) => nativeListObject(nativeListObject(node3).get("id")).getValue(nativeJsonDomTypes.string);
var sourceId5 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("source")).get("id")).getValue(nativeJsonDomTypes.string);
var targetId5 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("target")).get("id")).getValue(nativeJsonDomTypes.string);
var NativeWorkflowNodeLayoutRejection = class {
  Primitives;
  Geometry;
  Topology;
  constructor(Primitives, outcomes) {
    this.Primitives = Primitives;
    this.Geometry = new NativeWorkflowNodeLayoutGeometry(Primitives);
    this.Topology = new NativeWorkflowNodeLayoutFlowTopology(Primitives, outcomes);
  }
  GetRejectEndGroups(flows, byId, context3) {
    const p = this.Primitives, sources2 = [...p.ThenBy(p.ThenBy(p.OrderBy(p.DistinctByOrdinalString(mapNativeListSequence(filterSequence(flows, (flow) => this.Topology.IsRejectEndFlow(flow, byId)), (flow) => nativeListObject(byId).Get(sourceId5(flow))), id9), nativeWorkflowNodeTop, "double"), nativeWorkflowNodeLeft, "double"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string")], rows5 = [];
    for (const source3 of sources2) {
      const sourceTop = nativeWorkflowNodeTop(source3);
      let row = p.FirstOrDefault(rows5, null, (candidate2) => Math.abs(p.AverageDouble(candidate2, nativeWorkflowNodeTop) - sourceTop) <= 60);
      if (row === null) {
        row = [];
        rows5.push(row);
      }
      row.push(source3);
    }
    const groups = [], layoutNodes = [...p.DistinctByOrdinalString(filterSequence(nativeListObject(byId).Values, (node3) => readNativeWorkflowNodeStencil(node3) !== "EndRejectEvent"), id9)];
    for (const row of p.OrderBy(rows5, (value3) => p.AverageDouble(value3, nativeWorkflowNodeTop), "double")) {
      const ordered2 = [...p.ThenBy(p.OrderBy(row, nativeWorkflowNodeLeft, "double"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string")], current = [];
      for (const source3 of ordered2) {
        const crossesColumns = anyNativeListSequence(current, (old) => this.CountInterveningOccupiedColumns(old, source3, layoutNodes) >= 2);
        if (current.length === 3 || crossesColumns) {
          groups.push([...current]);
          current.length = 0;
        }
        current.push(source3);
      }
      if (current.length > 0)
        groups.push([...current]);
    }
    return [...groups];
  }
  CountInterveningOccupiedColumns(first2, second, nodes2) {
    const p = this.Primitives, tolerance = nativeWorkflowDefaultNodeWidth / 2, firstId = id9(first2), secondId = id9(second), firstCenter = nativeWorkflowNodeCenterX(first2, p), secondCenter = nativeWorkflowNodeCenterX(second, p), min = Math.min(firstCenter, secondCenter), max = Math.max(firstCenter, secondCenter);
    const filtered = filterSequence(nodes2, (node3) => {
      const identity2 = id9(node3);
      if (identity2 === firstId || identity2 === secondId || readNativeWorkflowNodeStencil(node3) === "SequenceFlow")
        return false;
      const center = nativeWorkflowNodeCenterX(node3, p);
      return center > min && center < max;
    });
    const centers = [...p.OrderBy(mapNativeListSequence(filtered, (node3) => nativeWorkflowNodeCenterX(node3, p)), (value3) => value3, "double")];
    let count5 = 0, current = null;
    for (const center of centers) {
      if (current !== null && center - current <= tolerance)
        continue;
      count5++;
      current = center;
    }
    return count5;
  }
  PreferredSharedRejectEndX(sourceNodes, rejectEnd) {
    const p = this.Primitives;
    if (nativeListObject(sourceNodes).length === 0)
      throw new NativeChildRuntimeError("ArgumentException", "At least one rejection source is required. (Parameter 'sourceNodes')", null, "sourceNodes");
    const centers = [...p.OrderBy(mapNativeListSequence(sourceNodes, (node3) => nativeWorkflowNodeCenterX(node3, p)), (value3) => value3, "double")], middle = p.DivideInt32(centers.length, 2), anchor2 = centers.length % 2 === 1 ? p.ArrayGet(centers, middle) : (p.ArrayGet(centers, middle - 1) + p.ArrayGet(centers, middle)) / 2;
    return anchor2 - nativeWorkflowNodeWidth(rejectEnd, p) / 2;
  }
  FindAvailableRejectEndPosition(rejectEnd, preferredX, preferredY, sideY, groupLeft, groupRight, nodes2, placed, sources2, preferSide, compareOpenRight, allowBlockedSide, preferredDirection) {
    const p = this.Primitives, g = this.Geometry, occupied = [...concatNativeListSequence(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) !== "EndRejectEvent"), placed)], rejectWidth = nativeWorkflowNodeWidth(rejectEnd, p);
    if (!preferSide && compareOpenRight) {
      const sourceCenterX = (groupLeft + groupRight) / 2, sourceCenterY = sideY + nativeWorkflowNodeHeight(rejectEnd, p) / 2, candidates2 = [];
      for (let offset = 0; offset <= occupied.length; offset++) {
        candidates2.push({ X: preferredX, Y: preferredY - offset * 180, Priority: 1 });
        if (offset > 0)
          candidates2.push({ X: preferredX, Y: preferredY + offset * 180, Priority: 2 });
      }
      for (let offset = 0; offset <= occupied.length; offset++)
        candidates2.push({ X: groupRight + 110 + offset * 350, Y: sideY, Priority: 0 });
      const safe2 = filterSequence(candidates2, (candidate2) => available(candidate2.X, candidate2.Y) && safeDirect(candidate2.X, candidate2.Y));
      const ordered2 = p.ThenBy(p.ThenBy(p.ThenBy(p.OrderBy(safe2, (candidate2) => Math.abs(candidate2.X + rejectWidth / 2 - sourceCenterX) + 2 * Math.abs(candidate2.Y + nativeWorkflowNodeHeight(rejectEnd, p) / 2 - sourceCenterY), "double"), (candidate2) => candidate2.Priority, "int32"), (candidate2) => candidate2.X, "double"), (candidate2) => candidate2.Y, "double");
      for (const selected of p.Take(ordered2, 1))
        return [selected.X, selected.Y];
    }
    if (!preferSide) {
      let blocked = false;
      for (let offset = 0; offset <= occupied.length; offset++) {
        const upper = preferredY - offset * 180;
        if (available(preferredX, upper)) {
          if (safeDirect(preferredX, upper))
            return [preferredX, upper];
          blocked = true;
          break;
        }
        if (offset === 0)
          continue;
        const lower2 = preferredY + offset * 180;
        if (available(preferredX, lower2)) {
          if (safeDirect(preferredX, lower2))
            return [preferredX, lower2];
          blocked = true;
          break;
        }
      }
      if (blocked && allowBlockedSide && nativeListObject(sources2).length === 1) {
        for (let offset = 0; offset <= occupied.length; offset++) {
          const rightX = groupRight + 110 + offset * 350, leftX = groupLeft - 110 - rejectWidth - offset * 350, first2 = preferredDirection > 0 ? [rightX, sideY] : [leftX, sideY], second = preferredDirection > 0 ? [leftX, sideY] : [rightX, sideY];
          if (available(first2[0], first2[1]) && safeDirect(first2[0], first2[1]))
            return first2;
          if (available(second[0], second[1]) && safeDirect(second[0], second[1]))
            return second;
        }
      }
      for (let offset = 0; offset <= occupied.length; offset++) {
        const upper = preferredY - offset * 180;
        if (available(preferredX, upper) && safeDirect(preferredX, upper))
          return [preferredX, upper];
        if (offset === 0)
          continue;
        const lower2 = preferredY + offset * 180;
        if (available(preferredX, lower2) && safeDirect(preferredX, lower2))
          return [preferredX, lower2];
      }
      const fallback3 = p.MinDouble(occupied, nativeWorkflowNodeTop) - 20 - nativeWorkflowNodeHeight(rejectEnd, p);
      return [preferredX, fallback3];
    }
    let firstExtendedOffset = 0;
    const preferredRight = groupRight + 110;
    if (available(preferredRight, sideY) && safeDirect(preferredRight, sideY))
      return [preferredRight, sideY];
    const preferredLeft = groupLeft - 110 - rejectWidth;
    if (available(preferredLeft, sideY) && safeDirect(preferredLeft, sideY))
      return [preferredLeft, sideY];
    if (available(preferredX, preferredY) && safeDirect(preferredX, preferredY))
      return [preferredX, preferredY];
    firstExtendedOffset = 1;
    for (let offset = firstExtendedOffset; offset <= occupied.length; offset++) {
      const rightX = groupRight + 110 + offset * 350;
      if (available(rightX, sideY) && safeDirect(rightX, sideY))
        return [rightX, sideY];
      const leftX = groupLeft - 110 - rejectWidth - offset * 350;
      if (available(leftX, sideY) && safeDirect(leftX, sideY))
        return [leftX, sideY];
    }
    return [groupRight + 110 + (occupied.length + 1) * 350, sideY];
    function available(candidateX, candidateY) {
      const candidateRight = candidateX + rejectWidth, candidateBottom = candidateY + nativeWorkflowNodeHeight(rejectEnd, p);
      return allNativeListSequence(occupied, (node3) => {
        const nodeWidth = node3.get("size")?.get("width")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeWidth(node3, p), nodeHeight = node3.get("size")?.get("height")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeHeight(node3, p), nodeLeft = nativeWorkflowNodeLeft(node3), nodeTop = nativeWorkflowNodeTop(node3);
        return candidateRight + 20 <= nodeLeft || candidateX >= nodeLeft + nodeWidth + 20 || candidateBottom + 20 <= nodeTop || candidateY >= nodeTop + nodeHeight + 20;
      });
    }
    function safeDirect(candidateX, candidateY) {
      if (nativeListObject(sources2).length !== 1)
        return true;
      const source3 = p.SingleNode(sources2), candidate2 = rejectEnd.deepClone().asObject(), position = new NativeJsonDomObject([], void 0, p.HashContext);
      position.set("x", NativeJsonDomValue.create(candidateX, nativeJsonDomTypes.double, void 0, p.HashContext));
      position.set("y", NativeJsonDomValue.create(candidateY, nativeJsonDomTypes.double, void 0, p.HashContext));
      candidate2.set("position", position);
      const segments2 = g.BuildSegments(source3, candidate2, []);
      return allNativeListSequence(segments2, (segment) => allNativeListSequence(occupied, (node3) => node3 === source3 || !g.IntersectsNode(segment, node3)));
    }
  }
  ArrangeRejectEnds(nodes2, flows, byId, context3, groups, visualRows) {
    const p = this.Primitives, g = this.Geometry, topology = this.Topology, rejectionFlows = [...filterSequence(flows, (flow) => topology.IsRejectEndFlow(flow, byId))];
    const rawRoutes = mapNativeListSequence(p.GroupByString(rejectionFlows, sourceId5, "ordinal"), (group4) => ({ Source: nativeListObject(byId).Get(group4.Key), Flows: [...p.OrderBy(group4, (flow) => nativeWorkflowLayoutAliasOf(context3, flow), "ordinal-string")] }));
    const approvals = [...p.ThenBy(p.ThenBy(p.OrderBy(rawRoutes, (route) => nativeWorkflowNodeTop(route.Source), "double"), (route) => nativeWorkflowNodeLeft(route.Source), "double"), (route) => nativeWorkflowLayoutAliasOf(context3, route.Source), "ordinal-string")];
    if (approvals.length === 0)
      return p.CreateOrdinalStringSet();
    const ends = [...p.OrderBy(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "EndRejectEvent"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string")], required12 = p.ReadOnlyListCount(groups);
    if (ends.length < required12)
      throw new NativeChildRuntimeError("InvalidOperationException", "Rejection layout does not have enough EndRejectEvent nodes.");
    const unused = p.CreateOrdinalStringSet(mapNativeListSequence(ends, id9)), placed = [], placedRows = p.CreateNodeDictionary(p.Types.Int32), channelIds = p.CreateOrdinalStringSet(), ordinary = [...filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) !== "EndRejectEvent")], ordinaryRight = p.MaxDouble(ordinary, (node3) => nativeWorkflowNodeRight(node3, p));
    for (let groupIndex = 0; groupIndex < required12; groupIndex++) {
      const sourceIds = p.CreateOrdinalStringSet(mapNativeListSequence(p.ReadOnlyListGet(groups, groupIndex), id9)), group4 = [...filterSequence(approvals, (route) => sourceIds.Contains(id9(route.Source)))], oldTargets = mapNativeListSequence(flattenRoutes(group4), targetId5);
      const firstTarget = p.FirstOrDefault(oldTargets, null, (identity2) => unused.Contains(identity2)), endId = firstTarget ?? p.First(mapNativeListSequence(ends, id9), (identity2) => unused.Contains(identity2));
      unused.Remove(endId);
      const end = nativeListObject(byId).Get(endId);
      for (const flow of flattenRoutes(group4)) {
        const oldId = targetId5(flow);
        if (oldId === endId)
          continue;
        const flowId = id9(flow);
        removeNativeWorkflowGraphReference(nativeListObject(nativeListObject(byId).Get(oldId).get("incoming")).asArray(), flowId);
        addNativeWorkflowGraphReference(nativeListObject(end.get("incoming")).asArray(), flowId, p.HashContext);
        flow.set("target", createNativeWorkflowGraphReference(endId, p.HashContext));
      }
      const groupLeft = p.MinDouble(group4, (route) => nativeWorkflowNodeLeft(route.Source)), groupRight = p.MaxDouble(group4, (route) => nativeWorkflowNodeRight(route.Source, p)), rowTop = p.MinDouble(group4, (route) => nativeWorkflowNodeTop(route.Source)), firstRowTop = p.MinDouble(approvals, (route) => nativeWorkflowNodeTop(route.Source));
      const targets = filterSequence(mapNativeListSequence(outgoingForGroup(group4), (flow) => text51(nativeListObject(flow).get("target")?.get("id") ?? null)), (identity2) => {
        if (identity2 === null)
          return false;
        const read7 = nativeListObject(byId).TryGetValue(identity2);
        return read7.found && readNativeWorkflowNodeStencil(read7.value) !== "EndRejectEvent";
      });
      const offsets2 = mapNativeListSequence(mapNativeListSequence(targets, (identity2) => nativeListObject(byId).Get(identity2)), (target6) => nativeWorkflowNodeCenterY(target6, p) - (rowTop + p.AverageDouble(group4, (route) => nativeWorkflowNodeHeight(route.Source, p)) / 2)), crossDirection = p.SumDouble(filterSequence(offsets2, (offset) => Math.abs(offset) > 60), (value3) => value3);
      const above = crossDirection > 0 || Math.abs(crossDirection) <= 1 && Math.abs(rowTop - firstRowTop) <= 60, preferredX = this.PreferredSharedRejectEndX([...mapNativeListSequence(group4, (route) => route.Source)], end), preferredY = above ? rowTop - 125 : rowTop + 135, sideY = p.AverageDouble(group4, (route) => nativeWorkflowNodeCenterY(route.Source, p)) - nativeWorkflowNodeHeight(end, p) / 2, singleAtBoundary = group4.length === 1 && groupRight >= ordinaryRight - 1;
      const converging = group4.length === 1 && p.Count(flows, (flow) => {
        if (text51(nativeListObject(flow).get("target")?.get("id") ?? null) !== id9(p.ArrayGet(group4, 0).Source))
          return false;
        const source3 = text51(flow.get("source")?.get("id") ?? null);
        if (source3 === null)
          return false;
        const read7 = nativeListObject(byId).TryGetValue(source3);
        return read7.found && readNativeWorkflowNodeStencil(read7.value) !== "EndRejectEvent";
      }) >= 2;
      const rightward = group4.length === 1 && anyNativeListSequence(flows, (flow) => {
        const source3 = id9(p.ArrayGet(group4, 0).Source), target6 = text51(nativeListObject(flow).get("target")?.get("id") ?? null);
        if (text51(flow.get("source")?.get("id") ?? null) !== source3 || target6 === null)
          return false;
        const read7 = nativeListObject(byId).TryGetValue(target6);
        return read7.found && readNativeWorkflowNodeStencil(read7.value) !== "EndRejectEvent" && nativeWorkflowNodeCenterX(read7.value, p) > nativeWorkflowNodeCenterX(p.ArrayGet(group4, 0).Source, p) + 1;
      });
      const preferSide = group4.length === 1 && topology.HasOnlyRejectOutgoingFlow(p.ArrayGet(group4, 0).Source, flows, byId), compareOpen = singleAtBoundary && converging && !rightward && Math.abs(crossDirection) > 60;
      const horizontalDirection = group4.length === 1 ? p.SumDouble(mapNativeListSequence(filterSequence(mapNativeListSequence(filterSequence(flows, (flow) => text51(nativeListObject(flow).get("source")?.get("id") ?? null) === id9(p.ArrayGet(group4, 0).Source)), (flow) => text51(nativeListObject(flow).get("target")?.get("id") ?? null)), (identity2) => {
        if (identity2 === null)
          return false;
        const read7 = nativeListObject(byId).TryGetValue(identity2);
        return read7.found && readNativeWorkflowNodeStencil(read7.value) !== "EndRejectEvent";
      }), (identity2) => nativeWorkflowNodeCenterX(nativeListObject(byId).Get(identity2), p) - nativeWorkflowNodeCenterX(p.ArrayGet(group4, 0).Source, p)), (value3) => value3) : 0, direction = horizontalDirection < -1 ? 1 : horizontalDirection > 1 ? -1 : 1;
      if (group4.length === 1 && converging && Math.abs(crossDirection) <= 60) {
        const channel = tryExpanded(p.ArrayGet(group4, 0).Source, end, above);
        if (channel.success) {
          const position2 = new NativeJsonDomObject([], void 0, p.HashContext);
          position2.set("x", NativeJsonDomValue.create(channel.X, nativeJsonDomTypes.double, void 0, p.HashContext));
          position2.set("y", NativeJsonDomValue.create(channel.Y, nativeJsonDomTypes.double, void 0, p.HashContext));
          end.set("position", position2);
          placed.push(end);
          placedRows.Set(end, nativeListObject(visualRows).Get(id9(p.ArrayGet(group4, 0).Source)));
          for (const flow of p.ArrayGet(group4, 0).Flows)
            channelIds.Add(id9(flow));
          continue;
        }
      }
      const selected = this.FindAvailableRejectEndPosition(end, preferredX, preferredY, sideY, groupLeft, groupRight, nodes2, placed, [...mapNativeListSequence(group4, (route) => route.Source)], preferSide, compareOpen, converging, direction), position = new NativeJsonDomObject([], void 0, p.HashContext);
      position.set("x", NativeJsonDomValue.create(selected[0], nativeJsonDomTypes.double, void 0, p.HashContext));
      position.set("y", NativeJsonDomValue.create(selected[1], nativeJsonDomTypes.double, void 0, p.HashContext));
      end.set("position", position);
      placed.push(end);
      if (group4.length === 1) {
        const row = nativeListObject(visualRows).TryGetValue(id9(p.ArrayGet(group4, 0).Source));
        if (row.found)
          placedRows.Set(end, row.value);
      }
    }
    return channelIds;
    function* flattenRoutes(routes) {
      for (const route of routes)
        yield* route.Flows;
    }
    function* outgoingForGroup(routes) {
      for (const route of routes)
        yield* filterSequence(flows, (flow) => text51(nativeListObject(flow).get("source")?.get("id") ?? null) === id9(route.Source));
    }
    function tryExpanded(source3, rejectEnd, preferAbove) {
      const sourceRead = nativeListObject(visualRows).TryGetValue(id9(source3));
      if (!sourceRead.found)
        return { success: false, X: 0, Y: 0 };
      const sourceRow = sourceRead.value;
      const minimumRow = p.MinInt32(p.DefaultIfEmptyInt32(visualRows.Values), (value3) => value3), maximumRow = p.MaxInt32(p.DefaultIfEmptyInt32(visualRows.Values), (value3) => value3), directions = preferAbove ? [-1, 1] : [1, -1], selectedDirection = p.FirstOrDefault(directions, 0, (direction2) => direction2 < 0 ? sourceRow > minimumRow && !hasVerticalExit(source3, sourceRow, -1) : sourceRow < maximumRow && !hasVerticalExit(source3, sourceRow, 1));
      if (selectedDirection === null || selectedDirection === 0)
        return { success: false, X: 0, Y: 0 };
      const direction = selectedDirection;
      let currentRow = localRow(sourceRow), adjacentRow = localRow(p.AddInt32Unchecked(sourceRow, direction));
      if (currentRow.length === 0 || adjacentRow.length === 0)
        return { success: false, X: 0, Y: 0 };
      let currentTop = p.MinDouble(currentRow, nativeWorkflowNodeTop), currentBottom = p.MaxDouble(currentRow, (node3) => nativeWorkflowNodeBottom(node3, p)), adjacentTop = p.MinDouble(adjacentRow, nativeWorkflowNodeTop), adjacentBottom = p.MaxDouble(adjacentRow, (node3) => nativeWorkflowNodeBottom(node3, p));
      const gap = direction < 0 ? currentTop - adjacentBottom : adjacentTop - currentBottom, halfRequirement = nativeWorkflowNodeHeight(rejectEnd, p) + 71, requiredGap = halfRequirement * 2, expansion = Math.max(0, requiredGap - gap);
      if (expansion > 0) {
        const firstShifted = direction < 0 ? sourceRow : p.AddInt32Unchecked(sourceRow, 1);
        shiftRows(firstShifted, expansion);
        currentRow = localRow(sourceRow);
        adjacentRow = localRow(p.AddInt32Unchecked(sourceRow, direction));
        currentTop = p.MinDouble(currentRow, nativeWorkflowNodeTop);
        currentBottom = p.MaxDouble(currentRow, (node3) => nativeWorkflowNodeBottom(node3, p));
        adjacentTop = p.MinDouble(adjacentRow, nativeWorkflowNodeTop);
        adjacentBottom = p.MaxDouble(adjacentRow, (node3) => nativeWorkflowNodeBottom(node3, p));
      }
      const candidateY = direction < 0 ? currentTop - 71 - nativeWorkflowNodeHeight(rejectEnd, p) : currentBottom + 71, sourceCenter = nativeWorkflowNodeCenterX(source3, p), rejectWidth = nativeWorkflowNodeWidth(rejectEnd, p), central = sourceCenter - rejectWidth / 2;
      if (candidateSafe(central, candidateY, []))
        return { success: true, X: central, Y: candidateY };
      const rowDirection = sourceRow % 2 === 0 ? 1 : -1;
      for (let offset = 1; offset <= ordinary.length; offset++) {
        const candidateCenter = sourceCenter + rowDirection * 350 * offset, candidateX = candidateCenter - rejectWidth / 2, verticalX = sourceCenter + rowDirection * (nativeWorkflowNodeWidth(source3, p) / 2 + 36), vertices = [new NativeWorkflowRoutePoint(verticalX, nativeWorkflowNodeCenterY(source3, p)), new NativeWorkflowRoutePoint(verticalX, candidateY + nativeWorkflowNodeHeight(rejectEnd, p) / 2)];
        if (!candidateSafe(candidateX, candidateY, vertices))
          continue;
        return { success: true, X: candidateX, Y: candidateY };
      }
      return { success: false, X: 0, Y: 0 };
      function rowNodes(row) {
        return [...filterSequence(ordinary, (node3) => {
          const read7 = nativeListObject(visualRows).TryGetValue(id9(node3));
          return read7.found && read7.value === row;
        })];
      }
      function localRow(row) {
        const rowValues = rowNodes(row), local = [...filterSequence(rowValues, (node3) => nativeWorkflowNodeLeft(node3) < nativeWorkflowNodeRight(source3, p) && nativeWorkflowNodeRight(node3, p) > nativeWorkflowNodeLeft(source3))];
        return local.length > 0 ? local : rowValues;
      }
      function hasVerticalExit(exitSource, row, direction2) {
        const rowValues = rowNodes(row), x = nativeWorkflowNodeCenterX(exitSource, p), start = direction2 < 0 ? p.MinDouble(rowValues, nativeWorkflowNodeTop) - 20 : nativeWorkflowNodeBottom(exitSource, p), end = direction2 < 0 ? nativeWorkflowNodeTop(exitSource) : p.MaxDouble(rowValues, (node3) => nativeWorkflowNodeBottom(node3, p)) + 20, minY = Math.min(start, end), maxY = Math.max(start, end);
        return anyNativeListSequence(rowValues, (node3) => node3 !== exitSource && x >= nativeWorkflowNodeLeft(node3) && x <= nativeWorkflowNodeRight(node3, p) && maxY >= nativeWorkflowNodeTop(node3) && minY <= nativeWorkflowNodeBottom(node3, p));
      }
      function shiftRows(first2, offset) {
        for (const node3 of filterSequence(ordinary, (node4) => {
          const read7 = nativeListObject(visualRows).TryGetValue(id9(node4));
          return read7.found && read7.value >= first2;
        }))
          setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => nativeWorkflowNodeTop(node3) + offset);
        for (const [end, row] of filterSequence(placedRows, (pair) => pair[1] >= first2)) {
          void row;
          setNativeWorkflowNodeLayoutCoordinate(end, "y", () => nativeWorkflowNodeTop(end) + offset);
        }
      }
      function candidateSafe(x, candidateTop, vertices) {
        const candidate2 = rejectEnd.deepClone().asObject(), position = new NativeJsonDomObject([], void 0, p.HashContext);
        position.set("x", NativeJsonDomValue.create(x, nativeJsonDomTypes.double, void 0, p.HashContext));
        position.set("y", NativeJsonDomValue.create(candidateTop, nativeJsonDomTypes.double, void 0, p.HashContext));
        candidate2.set("position", position);
        const nodeAvailable = allNativeListSequence(concatNativeListSequence(ordinary, placed), (node3) => nativeWorkflowNodeRight(candidate2, p) + 20 <= nativeWorkflowNodeLeft(node3) || nativeWorkflowNodeLeft(candidate2) >= nativeWorkflowNodeRight(node3, p) + 20 || nativeWorkflowNodeBottom(candidate2, p) + 20 <= nativeWorkflowNodeTop(node3) || nativeWorkflowNodeTop(candidate2) >= nativeWorkflowNodeBottom(node3, p) + 20);
        if (!nodeAvailable)
          return false;
        const route = g.BuildSegments(source3, candidate2, vertices);
        if (anyNativeListSequence(route, (segment) => anyNativeListSequence(concatNativeListSequence(ordinary, placed), (node3) => node3 !== source3 && g.IntersectsNode(segment, node3))))
          return false;
        const segments2 = [...ordinarySegments()];
        return !anyNativeListSequence(segments2, (segment) => g.IntersectsNode(segment, candidate2)) && !anyNativeListSequence(route, (candidateSegment) => anyNativeListSequence(segments2, (old) => g.RouteSegmentsConflict(candidateSegment, old, 36)));
        function* ordinarySegments() {
          for (const flow of filterSequence(flows, (flow2) => !topology.IsRejectEndFlow(flow2, byId))) {
            const source4 = text51(nativeListObject(flow).get("source")?.get("id") ?? null), target6 = text51(flow.get("target")?.get("id") ?? null);
            if (source4 === null || target6 === null)
              continue;
            const sourceRead2 = nativeListObject(byId).TryGetValue(source4);
            if (!sourceRead2.found)
              continue;
            const targetRead = byId.TryGetValue(target6);
            if (!targetRead.found)
              continue;
            yield* g.BuildSegments(sourceRead2.value, targetRead.value, g.ReadRouteVertices(flow));
          }
        }
      }
    }
  }
};

// dist/core/domains/workflow/native-workflow-node-layout-overlays.js
var text52 = (node3) => node3?.getValue(nativeJsonDomTypes.string) ?? null;
var id10 = (node3) => nativeListObject(nativeListObject(node3).get("id")).getValue(nativeJsonDomTypes.string);
var sourceId6 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("source")).get("id")).getValue(nativeJsonDomTypes.string);
var targetId6 = (node3) => nativeListObject(nativeListObject(nativeListObject(node3).get("target")).get("id")).getValue(nativeJsonDomTypes.string);
function* objects10(nodes2) {
  for (const node3 of nodes2)
    if (node3 instanceof NativeJsonDomObject)
      yield node3;
}
var NativeWorkflowNodeLayoutOverlays = class {
  Primitives;
  Geometry;
  Topology;
  Gateways;
  Obstacles;
  Rejection;
  constructor(Primitives, outcomes) {
    this.Primitives = Primitives;
    this.Geometry = new NativeWorkflowNodeLayoutGeometry(Primitives);
    this.Topology = new NativeWorkflowNodeLayoutFlowTopology(Primitives, outcomes);
    this.Gateways = new NativeWorkflowNodeLayoutGateways(Primitives);
    this.Obstacles = new NativeWorkflowNodeLayoutObstacleRouting(Primitives);
    this.Rejection = new NativeWorkflowNodeLayoutRejection(Primitives, outcomes);
  }
  ResolvePositionConflicts(nodes2, context3) {
    const p = this.Primitives, g = this.Geometry, occupied = p.CreateDoublePairSet(), adjustments = [], ordered2 = [...p.OrderBy(filterSequence(nodes2, (node3) => nativeListObject(node3).get("position") instanceof NativeJsonDomObject), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string")];
    for (const node3 of ordered2) {
      const nodeLeft = nativeWorkflowNodeLeft(node3), nodeTop = nativeWorkflowNodeTop(node3);
      if (occupied.Add([nodeLeft, nodeTop]))
        continue;
      let resolved = nodeTop, found = false;
      for (let lane = 1; lane <= p.AddInt32Unchecked(nativeListObject(nodes2).length, 1) && !found; lane++)
        for (const direction of [1, -1]) {
          const candidate2 = nodeTop + p.MultiplyInt32Unchecked(direction, lane) * 180;
          if (!g.IsNodePositionAvailable(node3, nodeLeft, candidate2, nodes2, 20) || occupied.Contains([nodeLeft, candidate2]))
            continue;
          resolved = candidate2;
          found = true;
          break;
        }
      if (!found)
        throw new NativeChildRuntimeError("InvalidOperationException", `Workflow layout could not resolve the position conflict for node '${nativeWorkflowLayoutAliasOf(context3, node3)}'.`);
      const position = new NativeJsonDomObject([], void 0, p.HashContext);
      position.set("x", NativeJsonDomValue.create(nodeLeft, nativeJsonDomTypes.double, void 0, p.HashContext));
      position.set("y", NativeJsonDomValue.create(resolved, nativeJsonDomTypes.double, void 0, p.HashContext));
      node3.set("position", position);
      occupied.Add([nodeLeft, resolved]);
      adjustments.push(new NativeWorkflowNodePositionAdjustment(nativeWorkflowLayoutAliasOf(context3, node3), nodeLeft, nodeTop, nodeLeft, resolved));
    }
    return adjustments;
  }
  FindAvailableLaneY(nodes2, moving, center, spacing) {
    const p = this.Primitives, movingIds = p.CreateOrdinalStringSet(mapNativeListSequence(moving, id10));
    for (let lane = 1; lane <= p.AddInt32Unchecked(nativeListObject(nodes2).length, 1); lane++)
      for (const direction of [1, -1]) {
        const candidate2 = center + p.MultiplyInt32Unchecked(direction, lane) * spacing, occupied = anyNativeListSequence(nodes2, (node3) => !movingIds.Contains(id10(node3)) && Math.abs(this.Geometry.PositionY(node3) - candidate2) < spacing * 0.75);
        if (!occupied)
          return candidate2;
      }
    return center + p.AddInt32Unchecked(nativeListObject(nodes2).length, 1) * spacing;
  }
  ApplyFeedbackLoopLanes(nodes2, feedback, byId, spacing) {
    const p = this.Primitives, loops = [...p.OrderBy(p.DistinctOrdinalString(mapNativeListSequence(filterSequence(feedback, (flow) => this.Topology.IsLoopFeedbackFlow(flow, byId)), sourceId6)), (identity2) => nativeWorkflowNodeLeft(nativeListObject(byId).Get(identity2)), "double")];
    if (loops.length === 0)
      return;
    let laneY = p.MaxDouble(p.DefaultIfEmptyDouble(mapNativeListSequence(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) !== "LoopBody"), (node3) => this.Geometry.PositionY(node3)), 400), (value3) => value3) + spacing;
    for (const identity2 of loops) {
      setNativeWorkflowNodeLayoutCoordinate(nativeListObject(byId).Get(identity2), "y", () => laneY);
      laneY += spacing;
    }
  }
  CollectRoutingObstacles(roots2) {
    return [...concatNativeListSequence(roots2, children3())];
    function* children3() {
      for (const node3 of filterSequence(roots2, (node4) => readNativeWorkflowNodeStencil(node4) === "LoopBody")) {
        const value3 = node3.get("children"), items = value3 instanceof NativeJsonDomArray ? value3 : [];
        yield* filterSequence(objects10(items), (child2) => readNativeWorkflowNodeStencil(child2) !== "SequenceFlow");
      }
    }
  }
  PlaceTerminalRetryNodes(nodes2, retry, byId, spacing, context3) {
    const p = this.Primitives;
    if (nativeListObject(retry).Count === 0)
      return;
    const retries = p.CreateOrdinalStringSet(retry.Keys), shared = p.CreateOrdinalStringSet(mapNativeListSequence(filterSequence(p.GroupByString(retry.Values, (value3) => value3, "ordinal"), (group4) => p.CountAll(group4) > 1), (group4) => group4.Key)), occupied = [...filterSequence(nodes2, (node3) => !retries.Contains(id10(node3)))];
    for (const [retryId, targetId7] of p.OrderBy(retry, (pair) => nativeWorkflowLayoutAliasOf(context3, nativeListObject(byId).Get(pair[0])), "ordinal-string")) {
      const node3 = nativeListObject(byId).Get(retryId), target6 = byId.Get(targetId7), nodeLeft = nativeWorkflowNodeLeft(target6), targetTop = nativeWorkflowNodeTop(target6), shares = shared.Contains(targetId7);
      let selected = null;
      for (let lane = 1; selected === null; lane++) {
        const candidates2 = shares ? [targetTop - lane * spacing] : [targetTop - lane * spacing, targetTop + lane * spacing];
        for (const candidate2 of candidates2) {
          if (!this.Geometry.IsNodePositionAvailable(node3, nodeLeft, candidate2, occupied, 20))
            continue;
          selected = candidate2;
          break;
        }
      }
      const position = new NativeJsonDomObject([], void 0, p.HashContext);
      position.set("x", NativeJsonDomValue.create(nodeLeft, nativeJsonDomTypes.double, void 0, p.HashContext));
      position.set("y", NativeJsonDomValue.create(selected, nativeJsonDomTypes.double, void 0, p.HashContext));
      node3.set("position", position);
      occupied.push(node3);
    }
  }
  ExpandStraightHorizontalFlowSpacingForLabels(nodes2, flows, byId, levels) {
    const p = this.Primitives, g = this.Geometry;
    for (const flow of p.ThenBy(p.ThenBy(p.OrderBy(flows, (flow2) => nativeListObject(levels).GetValueOrDefault(sourceId6(flow2)), "int32"), (flow2) => nativeListObject(levels).GetValueOrDefault(targetId6(flow2)), "int32"), id10, "ordinal-string")) {
      const source3 = sourceId6(flow), target6 = targetId6(flow), first2 = nativeListObject(byId).TryGetValue(source3);
      if (!first2.found)
        continue;
      const second = byId.TryGetValue(target6);
      if (!second.found || nativeListObject(levels).GetValueOrDefault(target6) <= levels.GetValueOrDefault(source3) || Math.abs(nativeWorkflowNodeCenterY(first2.value, p) - nativeWorkflowNodeCenterY(second.value, p)) > 1)
        continue;
      const sourceNode = first2.value, targetNode = second.value, doc = text52(flow.get("properties")?.get("documentation") ?? null);
      let label = doc === null ? "" : trimBuilderWhitespace(doc);
      if (label.length === 0) {
        const name = text52(flow.get("properties")?.get("name") ?? null);
        label = name === null ? "" : trimBuilderWhitespace(name);
      }
      if (label.length === 0)
        continue;
      const segments2 = g.BuildSegments(sourceNode, targetNode, []);
      if (segments2.length !== 1 || !p.ArrayGet(segments2, 0).IsHorizontal || anyNativeListSequence(nodes2, (node3) => node3 !== sourceNode && node3 !== targetNode && g.IntersectsNode(p.ArrayGet(segments2, 0), node3)))
        continue;
      const required12 = Math.min(266, g.EstimateFlowLabelWidth(label) + 24), isRight = nativeWorkflowNodeCenterX(targetNode, p) > nativeWorkflowNodeCenterX(sourceNode, p), available = isRight ? nativeWorkflowNodeLeft(targetNode) - nativeWorkflowNodeRight(sourceNode, p) : nativeWorkflowNodeLeft(sourceNode) - nativeWorkflowNodeRight(targetNode, p), deficit = required12 - available;
      if (deficit <= 0)
        continue;
      const boundary = isRight ? nativeWorkflowNodeCenterX(targetNode, p) : nativeWorkflowNodeCenterX(sourceNode, p);
      for (const node3 of filterSequence(nodes2, (node4) => nativeWorkflowNodeCenterX(node4, p) >= boundary - 1))
        setNativeWorkflowNodeLayoutCoordinate(node3, "x", () => nativeWorkflowNodeLeft(node3) + deficit);
    }
  }
  ResolveTerminalConnectorClearance(nodes2, flows, byId, reserved = null) {
    const p = this.Primitives, g = this.Geometry, maybeRoutes = mapNativeListSequence(flows, (flow) => {
      const source3 = sourceId6(flow), target6 = targetId6(flow), first2 = nativeListObject(byId).TryGetValue(source3);
      if (!first2.found)
        return null;
      const second = byId.TryGetValue(target6);
      return second.found ? new NativeWorkflowTerminalRoute(source3, target6, g.BuildSegments(first2.value, second.value, g.ReadRouteVertices(flow))) : null;
    }), routes = [...mapNativeListSequence(filterSequence(maybeRoutes, (route) => route !== null), (route) => route)];
    const rejectEnds = [...p.ThenBy(p.ThenBy(p.OrderBy(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "EndRejectEvent"), nativeWorkflowNodeTop, "double"), nativeWorkflowNodeLeft, "double"), id10, "ordinal-string")];
    let moved = false;
    const movedNormal = p.CreateOrdinalStringSet();
    for (const normal of p.ThenBy(p.ThenBy(p.OrderBy(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "EndNoneEvent"), nativeWorkflowNodeTop, "double"), nativeWorkflowNodeLeft, "double"), id10, "ordinal-string")) {
      const identity2 = id10(normal), incoming = [...filterSequence(routes, (route) => route.TargetId === identity2)];
      if (incoming.length < 2)
        continue;
      const conflicts = [...filterSequence(rejectEnds, (end) => anyNativeListSequence(incoming, (route) => anyNativeListSequence(route.Segments, (segment) => g.IsWithinConnectorClearance(segment, g.Bounds(end), 36))))];
      if (conflicts.length < 2)
        continue;
      const desired = p.MaxDouble(conflicts, (node3) => nativeWorkflowNodeRight(node3, p)) + 36;
      if (nativeWorkflowNodeLeft(normal) >= desired - 1)
        continue;
      const available = g.FindAvailableRightwardPosition(normal, desired, nodes2, 20);
      setNativeWorkflowNodeLayoutCoordinate(normal, "x", () => available);
      movedNormal.Add(identity2);
      moved = true;
    }
    const stable = [...filterSequence(routes, (route) => !movedNormal.Contains(route.TargetId))];
    for (const end of rejectEnds) {
      const identity2 = id10(end);
      if (reserved?.Contains(identity2) === true)
        continue;
      const bounds = g.Bounds(end), segments2 = [...filterSequence(flattenRoutes(filterSequence(stable, (route) => route.TargetId !== identity2)), (segment) => g.IsWithinConnectorClearance(segment, bounds, 36))];
      if (segments2.length === 0)
        continue;
      const endWidth = nativeWorkflowNodeWidth(end, p), currentLeft = nativeWorkflowNodeLeft(end), endTop = nativeWorkflowNodeTop(end), candidates2 = [...p.ThenBy(p.OrderBy(p.DistinctDouble(candidateXs()), (candidate2) => Math.abs(candidate2 - currentLeft), "double"), (value3) => value3, "double")];
      const selected = p.FirstOrDefault(candidates2, Number.NaN, (candidate2) => g.IsNodePositionAvailable(end, candidate2, endTop, nodes2, 20) && allNativeListSequence(filterSequence(stable, (route) => route.TargetId !== identity2), (route) => allNativeListSequence(route.Segments, (segment) => !g.IsWithinConnectorClearance(segment, g.Bounds(end, candidate2, endTop), 36))));
      if (selected === null || Number.isNaN(selected) || Math.abs(selected - currentLeft) <= 1)
        continue;
      setNativeWorkflowNodeLayoutCoordinate(end, "x", () => selected);
      moved = true;
      function* candidateXs() {
        for (const segment of segments2) {
          if (g.IsNearlyVertical(segment)) {
            yield g.ConnectorX(segment) - 36 - endWidth;
            yield g.ConnectorX(segment) + 36;
          } else if (g.IsNearlyHorizontal(segment)) {
            yield segment.MinX - 36 - endWidth;
            yield segment.MaxX + 36;
          }
        }
      }
    }
    return moved;
    function* flattenRoutes(values3) {
      for (const route of values3)
        yield* route.Segments;
    }
  }
  MoveSignalBranchesToFirstRows(nodes2, flows, context3) {
    const p = this.Primitives, byId = p.ToOrdinalDictionary(nodes2, id10, (node3) => node3, p.Types.Node);
    const eligible = filterSequence(flows, (flow) => nativeListObject(flow).get("source")?.get("id") != null && flow.get("target")?.get("id") != null), targetsBySource2 = p.ToOrdinalDictionary(p.GroupByString(eligible, sourceId6, "ordinal"), (group4) => group4.Key, (group4) => [...p.DistinctOrdinalString(filterSequence(mapNativeListSequence(group4, targetId6), (identity2) => byId.ContainsKey(identity2)))], p.Types.StringArray);
    const ordinaryReachable = p.CreateOrdinalStringSet(), ordinaryPending = p.CreateStringQueue(mapNativeListSequence(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "StartNoneEvent"), id10));
    for (; ; ) {
      const read7 = ordinaryPending.TryDequeue();
      if (!read7.found)
        break;
      if (!ordinaryReachable.Add(read7.value))
        continue;
      const targets = targetsBySource2.TryGetValue(read7.value);
      if (targets.found)
        for (const target6 of targets.value)
          ordinaryPending.Enqueue(target6);
    }
    const claimed = p.CreateOrdinalStringSet(), components = [...filterSequence(mapNativeListSequence(p.OrderBy(filterSequence(nodes2, (node3) => readNativeWorkflowNodeStencil(node3) === "SignalEvent"), (node3) => nativeWorkflowLayoutAliasOf(context3, node3), "ordinal-string"), (signal) => {
      const exclusive = [], pending = p.CreateStringQueue([id10(signal)]);
      for (; ; ) {
        const read7 = pending.TryDequeue();
        if (!read7.found)
          break;
        const identity2 = read7.value;
        if (ordinaryReachable.Contains(identity2) || !claimed.Add(identity2))
          continue;
        const node3 = byId.TryGetValue(identity2);
        if (!node3.found)
          continue;
        exclusive.push(node3.value);
        const targets = targetsBySource2.TryGetValue(identity2);
        if (targets.found)
          for (const target6 of targets.value)
            pending.Enqueue(target6);
      }
      return [...exclusive];
    }), (component3) => component3.length > 0)];
    if (components.length === 0)
      return;
    const ordinary = [...filterSequence(nodes2, (node3) => !claimed.Contains(id10(node3)))], layout2 = [...filterSequence(ordinary, (node3) => readNativeWorkflowNodeStencil(node3) !== "EndRejectEvent")], rejects = this.Rejection.GetRejectEndGroups(flows, byId, context3), needsSlot = anyNativeListSequence(rejects, (group4) => anyNativeListSequence(group4, (source3) => !claimed.Contains(id10(source3))) && (group4.length !== 1 || !this.Topology.HasOnlyRejectOutgoingFlow(p.ArrayGet(group4, 0), flows, byId)));
    let nextTop = 100;
    for (const component3 of components) {
      const currentTop = p.MinDouble(component3, nativeWorkflowNodeTop), offset = nextTop - currentTop;
      for (const node3 of component3) {
        const position = nativeListObject(node3.get("position")).asObject();
        position.set("y", NativeJsonDomValue.create(nativeWorkflowNodeTop(node3) + offset, nativeJsonDomTypes.double, void 0, p.HashContext));
      }
      alignPrefix(component3);
      nextTop = p.MaxDouble(component3, visualBottom) + 140;
    }
    if (needsSlot)
      nextTop = p.MaxDouble(p.ArrayGet(components, components.length - 1), visualBottom) + Math.max(140, 125 + 20);
    if (layout2.length > 0) {
      const ordinaryTop = p.MinDouble(layout2, nativeWorkflowNodeTop), offset = nextTop - ordinaryTop;
      for (const node3 of ordinary)
        setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => nativeWorkflowNodeTop(node3) + offset);
    }
    function alignPrefix(component3) {
      const ids = p.CreateOrdinalStringSet(mapNativeListSequence(component3, id10)), incoming = p.ToOrdinalDictionary(ids, (identity2) => identity2, () => 0, p.Types.Int32);
      for (const source3 of ids) {
        const targets = targetsBySource2.TryGetValue(source3);
        if (!targets.found)
          continue;
        for (const target6 of filterSequence(targets.value, (identity2) => ids.Contains(identity2)))
          incoming.Set(target6, p.AddInt32Unchecked(incoming.Get(target6), 1));
      }
      const signal = p.First(component3), anchor2 = nativeWorkflowNodeCenterY(signal, p);
      let current = id10(signal);
      const visited = p.CreateOrdinalStringSet();
      while (visited.Add(current)) {
        const node3 = byId.Get(current);
        setNativeWorkflowNodeLayoutCoordinate(node3, "y", () => anchor2 - nativeWorkflowNodeHeight(node3, p) / 2);
        const next = [...filterSequence(targetsBySource2.GetValueOrDefault(current, []), (identity2) => ids.Contains(identity2))];
        if (next.length !== 1 || incoming.Get(p.ArrayGet(next, 0)) !== 1)
          break;
        current = p.ArrayGet(next, 0);
      }
    }
    function visualBottom(node3) {
      return nativeWorkflowNodeTop(node3) + (node3.get("size")?.get("height")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeHeight(node3, p));
    }
  }
  ApplyLoopBodyLayout(roots2, flows, context3) {
    const p = this.Primitives, g = this.Geometry, bodies = p.ToOrdinalDictionary(filterSequence(roots2, (node3) => readNativeWorkflowNodeStencil(node3) === "LoopBody"), id10, (node3) => node3, p.Types.Node), byId = p.ToOrdinalDictionary(roots2, id10, (node3) => node3, p.Types.Node), loops = [...p.OrderBy(filterSequence(roots2, (node3) => readNativeWorkflowNodeStencil(node3) === "Loop"), nativeWorkflowNodeLeft, "double")];
    const placedBodies = [];
    for (const loop of loops) {
      let overlapsBody = function(node3) {
        const nodeLeft = nativeWorkflowNodeLeft(node3), nodeWidth = node3.get("size")?.get("width")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeWidth(node3, p);
        return nodeLeft < bodyRight && nodeLeft + nodeWidth > bodyX;
      }, moveTerminalExits = function() {
        const loopId = id10(loop), ids = filterSequence(mapNativeListSequence(filterSequence(flows, (flow) => text52(nativeListObject(flow).get("source")?.get("id") ?? null) === loopId), (flow) => text52(nativeListObject(flow).get("target")?.get("id") ?? null)), (identity2) => {
          if (identity2 === null || identity2 === bodyId)
            return false;
          const read8 = byId.TryGetValue(identity2);
          return read8.found && readNativeWorkflowNodeStencil(read8.value) === "EndNoneEvent";
        }), exits = [...filterSequence(p.DistinctByOrdinalString(mapNativeListSequence(ids, (identity2) => byId.Get(identity2)), id10), (exit) => nativeWorkflowNodeTop(exit) > loopY && overlapsBody(exit))];
        for (const exit of exits) {
          const exitWidth = nativeWorkflowNodeWidth(exit, p), rightX = bodyRight + 100, leftX = bodyX - 100 - exitWidth, initial = nativeWorkflowNodeCenterX(exit, p) >= nativeWorkflowNodeCenterX(loop, p) ? [rightX, leftX] : [leftX, rightX];
          let selected = p.FirstOrDefault(initial, Number.NaN, (candidate2) => exitAvailable(exit, candidate2, loopY));
          if (selected === null || Number.isNaN(selected))
            for (let offset = 1; offset <= nativeListObject(roots2).length; offset++) {
              const rightCandidate = rightX + offset * 280;
              if (exitAvailable(exit, rightCandidate, loopY)) {
                selected = rightCandidate;
                break;
              }
              const leftCandidate = leftX - offset * 280;
              if (exitAvailable(exit, leftCandidate, loopY)) {
                selected = leftCandidate;
                break;
              }
            }
          if (selected === null || Number.isNaN(selected))
            selected = rightX + p.AddInt32Unchecked(nativeListObject(roots2).length, 1) * 280;
          setNativeWorkflowNodeLayoutCoordinate(exit, "x", () => nativeListObject(selected));
          setNativeWorkflowNodeLayoutCoordinate(exit, "y", () => loopY);
        }
      }, exitAvailable = function(exit, candidateX, candidateY) {
        const candidateRight = candidateX + nativeWorkflowNodeWidth(exit, p), candidateBottom = candidateY + nativeWorkflowNodeHeight(exit, p);
        return allNativeListSequence(roots2, (node3) => {
          if (node3 === exit || node3 === body2)
            return true;
          const nodeLeft = nativeWorkflowNodeLeft(node3), nodeTop = nativeWorkflowNodeTop(node3), nodeWidth = node3.get("size")?.get("width")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeWidth(node3, p), nodeHeight = node3.get("size")?.get("height")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeHeight(node3, p);
          return candidateRight + 20 <= nodeLeft || candidateX >= nodeLeft + nodeWidth + 20 || candidateBottom + 20 <= nodeTop || candidateY >= nodeTop + nodeHeight + 20;
        });
      };
      const bodyId = text52(loop.get("bodyRef"));
      if (bodyId === null)
        continue;
      const read7 = bodies.TryGetValue(bodyId);
      if (!read7.found)
        continue;
      const body2 = read7.value, childrenValue = body2.get("children"), children3 = childrenValue instanceof NativeJsonDomArray ? childrenValue : new NativeJsonDomArray(void 0, void 0, p.HashContext), childNodes = [...filterSequence(objects10(children3), (node3) => readNativeWorkflowNodeStencil(node3) !== "SequenceFlow")], childFlows = [...filterSequence(objects10(children3), (node3) => readNativeWorkflowNodeStencil(node3) === "SequenceFlow")], childById = p.ToOrdinalDictionary(childNodes, id10, (node3) => node3, p.Types.Node), levels = p.ToOrdinalDictionary(childNodes, id10, () => 0, p.Types.Int32);
      let changed3;
      do {
        changed3 = false;
        for (const flow of childFlows) {
          const source3 = text52(flow.get("source")?.get("id") ?? null), target6 = text52(flow.get("target")?.get("id") ?? null);
          if (target6 === null || !childById.ContainsKey(target6))
            continue;
          let candidate2;
          if (source3 === bodyId)
            candidate2 = 0;
          else if (source3 !== null) {
            const sourceLevel = levels.TryGetValue(source3);
            candidate2 = sourceLevel.found ? p.AddInt32Unchecked(sourceLevel.value, 1) : 0;
          } else
            candidate2 = 0;
          if (candidate2 <= levels.Get(target6) || candidate2 >= childNodes.length)
            continue;
          levels.Set(target6, candidate2);
          changed3 = true;
        }
      } while (changed3);
      const maxLevel = p.MaxInt32(p.DefaultIfEmptyInt32Value(levels.Values, 0), (value3) => value3), maxRows = p.MaxInt32(p.DefaultIfEmptyInt32Value(mapNativeListSequence(p.GroupByInt32(levels.Values, (value3) => value3), (group4) => p.CountAll(group4)), 1), (value3) => value3), bodyWidth = Math.max(340, 80 * 2 + p.AddInt32Unchecked(maxLevel, 1) * nativeWorkflowDefaultNodeWidth + maxLevel * 70);
      let bodyHeight = Math.max(172, 70 + 2 + maxRows * nativeWorkflowDefaultNodeHeight + p.SubtractInt32Unchecked(maxRows, 1) * 80 + 40);
      const loopY = g.PositionY(loop), bodyX = nativeWorkflowNodeCenterX(loop, p) - bodyWidth / 2, bodyRight = bodyX + bodyWidth, position = new NativeJsonDomObject([], void 0, p.HashContext);
      let bodyY = loopY + 140;
      position.set("x", NativeJsonDomValue.create(bodyX, nativeJsonDomTypes.double, void 0, p.HashContext));
      position.set("y", NativeJsonDomValue.create(bodyY, nativeJsonDomTypes.double, void 0, p.HashContext));
      body2.set("position", position);
      for (const column2 of p.GroupByInt32(childNodes, (node3) => levels.Get(id10(node3)))) {
        const ordered2 = [...p.OrderBy(column2, id10, "ordinal-string")];
        for (let row = 0; row < ordered2.length; row++) {
          const node3 = p.ArrayGet(ordered2, row), position2 = new NativeJsonDomObject([], void 0, p.HashContext);
          position2.set("x", NativeJsonDomValue.create(bodyX + 80 + column2.Key * (nativeWorkflowDefaultNodeWidth + 70), nativeJsonDomTypes.double, void 0, p.HashContext));
          position2.set("y", NativeJsonDomValue.create(bodyY + 70 + 2 + row * (nativeWorkflowDefaultNodeHeight + 80), nativeJsonDomTypes.double, void 0, p.HashContext));
          node3.set("position", position2);
        }
      }
      if (childNodes.length > 0) {
        this.Gateways.ApplyFanOutLaneAnchors(childFlows, [], childById, levels, p.CreateOrdinalDictionary(p.StringType), context3, nativeWorkflowDefaultNodeHeight + 80);
        const desired = bodyY + 70 + 2, actual = p.MinDouble(childNodes, nativeWorkflowNodeTop);
        if (actual < desired) {
          const offset = desired - actual;
          for (const child2 of childNodes)
            setNativeWorkflowNodeLayoutCoordinate(child2, "y", () => nativeWorkflowNodeTop(child2) + offset);
        }
        const childrenBottom = p.MaxDouble(childNodes, (node3) => nativeWorkflowNodeBottom(node3, p));
        bodyHeight = Math.max(bodyHeight, childrenBottom - bodyY + 40);
      }
      const size = new NativeJsonDomObject([], void 0, p.HashContext);
      size.set("width", NativeJsonDomValue.create(bodyWidth, nativeJsonDomTypes.double, void 0, p.HashContext));
      size.set("height", NativeJsonDomValue.create(bodyHeight, nativeJsonDomTypes.double, void 0, p.HashContext));
      body2.set("size", size);
      for (const other of p.OrderBy(placedBodies, nativeWorkflowNodeTop, "double")) {
        if (g.RectanglesOverlap(g.Bounds(body2, bodyX, bodyY), g.Bounds(other), 20))
          bodyY = nativeWorkflowNodeBottom(other, p) + 20;
      }
      const offsetY = bodyY - nativeWorkflowNodeTop(body2);
      if (offsetY > 0) {
        setNativeWorkflowNodeLayoutCoordinate(body2, "y", () => bodyY);
        for (const child2 of childNodes)
          setNativeWorkflowNodeLayoutCoordinate(child2, "y", () => nativeWorkflowNodeTop(child2) + offsetY);
      }
      placedBodies.push(body2);
      moveTerminalExits();
      const bodyBottom = bodyY + bodyHeight, placed = [];
      for (const blocker of p.OrderBy(filterSequence(roots2, (node3) => node3 !== loop && node3 !== body2 && readNativeWorkflowNodeStencil(node3) !== "LoopBody" && overlapsBody(node3)), (node3) => g.PositionY(node3), "double")) {
        let overlapsHorizontally = function(old) {
          const blockerLeft = nativeWorkflowNodeLeft(blocker), blockerRight = blockerLeft + (blocker.get("size")?.get("width")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeWidth(blocker, p)), oldLeft = nativeWorkflowNodeLeft(old), oldRight = oldLeft + (old.get("size")?.get("width")?.getValue(nativeJsonDomTypes.double) ?? nativeWorkflowNodeWidth(old, p));
          return blockerLeft < oldRight + 20 && blockerRight + 20 > oldLeft;
        };
        let blockerTop = g.PositionY(blocker);
        const blockerBottom = blockerTop + nativeWorkflowNodeHeight(blocker, p);
        if (blockerBottom + 20 <= bodyY)
          continue;
        let minimum = bodyBottom + 20;
        for (const old of filterSequence(placed, overlapsHorizontally))
          minimum = Math.max(minimum, nativeWorkflowNodeBottom(old, p) + 20);
        if (blockerTop < minimum) {
          blockerTop = minimum;
          setNativeWorkflowNodeLayoutCoordinate(blocker, "y", () => blockerTop);
        }
        placed.push(blocker);
      }
      for (const flow of childFlows)
        flow.set("vertices", new NativeJsonDomArray(void 0, void 0, p.HashContext));
      this.Obstacles.RouteBlockedAlignedFlows(childNodes, childFlows, childById);
      this.Obstacles.RouteBlockedCrossLaneFlows(childNodes, childFlows, childById);
    }
  }
};
export { NativeSublistLayoutSafety, NativeFormAnalyticsContinuationState, nativeFormAnalyticsContinuationJsonType, containsNativeFormAnalyticsControlId, readRequiredNativeFormAnalyticsString, normalizeNativeFormAnalyticsOptionalId, setNativeWorkflowNodeLayoutCoordinate, NativeWorkflowNodeLayoutGateways, NativeWorkflowNodeLayoutWrapping, nativeDesignerJsonPayloadWireOptions, NativeDesignerAgentTypes, NativeDesignerClientToolBridgeCore, setNativeWorkflowLayoutRouteVertices, NativeWorkflowNodeLayoutGatewayRouting, NativeWorkflowNodeLayoutObstacleRouting, throwNativeTableArgumentOutOfRange, getNativeTableCellRow, ensureNativeTableExistingCellsFit, getNativeTableAddCellsDimensions, NativeTableMergedRegion, nativeTableMergedRegionJsonType, validateNativeTableMergedRegion, tryReadNativeTableMergeCoordinate, readNativeTableExistingMergeCells, createNativeTableHeadingRequest, NativeWorkflowNodeLayoutReverseRouting, NativeSublistFieldConfiguration, NativeSublistChildBuildPolicy, NativeWorkflowNodeLayoutRejection, NativeWorkflowNodeLayoutOverlays };
