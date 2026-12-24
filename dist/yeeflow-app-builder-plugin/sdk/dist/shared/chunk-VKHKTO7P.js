import {
  isBuilderWhitespace,
  trimBuilderWhitespace
} from "./chunk-2D4OKYKS.js";
import {
  NativeJsonValueError
} from "./chunk-LRE6GGZ5.js";
import {
  ProtocolError
} from "./chunk-XFH4Z5FT.js";

// dist/contracts/definitions.js
var LIST_WRITE_MAPPING = {
  ListInfo: { method: "WriteListAsync", target: "List" },
  Fields: { method: "WriteFieldsAsync", target: "Fields", firstScope: "add-only" },
  View: { method: "WriteViewAsync", target: "View", definitionMember: "Layout" },
  FormDisplay: { method: "WriteListAsync", target: "List", path: "ListInfo.LayoutView", mode: "Update" }
};

// dist/contracts/execution.js
var REMOTE_GUARANTEES = {
  conditionalWrite: "unsupported",
  serverDeduplication: "unsupported",
  operationResultQuery: "absent",
  postSaveReadback: false,
  postPublishReadback: false,
  unknownAutoReplay: false,
  deleteEnabled: false
};

// dist/contracts/view.js
function isViewCreateInput(input) {
  return Object.hasOwn(input, "operation");
}

// dist/contracts/fields.js
var ListFieldFormulaError = class extends ProtocolError {
  field;
  reason;
  formulaPath;
  constructor(code, field, reason, formulaPath = "$") {
    super(code, `${field}.Rules.calculated ${formulaPath}: ${reason}`);
    this.field = field;
    this.reason = reason;
    this.formulaPath = formulaPath;
  }
};

// dist/contracts/form.js
function isFieldWriteAcknowledgement(proof) {
  return proof === "WriteAcknowledged" || proof === "ReceiptConfirmedIdentity";
}

// dist/contracts/workflow.js
var WORKFLOW_BUILDER_PHASES = [
  { agentType: "WorkflowAgent", sourcePath: "agents/workflow-agent/definition.json", paths: ["schemas/workflow/variables/schema.json"] },
  { agentType: "WorkflowNodeAgent", sourcePath: "agents/workflow-agent/node-agent/definition.json", paths: ["schemas/workflow/node", "samples/workflow/node"] },
  { agentType: "WorkflowFormAgent", sourcePath: "agents/workflow-agent/form-agent/definition.json", paths: ["schemas/workflow/form", "samples/workflow/form", "schemas/control", "samples/control"] }
];

// dist/contracts/agent-copilot.js
function isAkAgentKind(value) {
  return value === "AIAgent" || value === "Copilot";
}

// dist/contracts/workflow-save-contract.js
var WORKFLOW_SAVE_CONTRACT = {
  formatVersion: "T20-PreservedSave-1.0",
  confirmedOn: "2026-11-10",
  confirmation: "`Status=0` 就代表完成保存成功。  成功会保留传入的信息。",
  environment: "uat",
  componentType: "ApprovalForm",
  workflowType: 2,
  completionStatus: 0,
  preservesSubmittedInformation: true,
  identitySource: "CompletedSaveAndPreservedRequest"
};

// dist/contracts/workflow-lifecycle-tools.js
var WORKFLOW_LIFECYCLE_TOOLS = {
  "mcp__yeeflow_mcp__appbuilder_component_publish": {
    "declaration": 'Publishes the current saved Workflow, DataReport, AIAgent, Copilot or CustomService in an application after administration/ownership checks. Workflow subtype is read from storage; types 1/2/3 are supported. Inspect Status: Published confirms definition publication; Failed is a known failure; Unknown requires state reconciliation before retrying. Publishing does not run workflows, refresh report data or deploy a Copilot to another app. CopilotDeployment publishing is not supported here.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__appbuilder_component_publish(args: { applicationId: string; kind: "Workflow" | "DataReport" | "AIAgent" | "Copilot" | "CustomService"; resourceId: string; }): Promise<CallToolResult<{ Code?: string | null; Message?: string | null; ResourceId: string | null; Status: "Published" | "Failed" | "Unknown"; }>>; };\n```',
    "declarationHash": "e552953cf80a49010231a628bdf984800240d56da0d1705ba8d5fe4f845dcd26"
  },
  "mcp__yeeflow_mcp__workflow_form_start": {
    "declaration": "Starts a workflow form by key.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__workflow_form_start(args: {\n  // Workflow form key.\n  key: string;\n  // Initial form values and start options.\n  request: { ApplicantID?: string; Variables?: unknown; };\n}): Promise<CallToolResult<{ Data?: { ApplicationID?: string | null; FlowNo?: string | null; } | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```",
    "declarationHash": "95ce8f75ccbaaea2f35f222f983891a1592392cf970358ce6bbbefa3706d4492"
  },
  "mcp__yeeflow_mcp__workflow_form_variables_get": {
    "declaration": "Gets selected variables from a workflow form instance.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__workflow_form_variables_get(args: {\n  // 64-bit workflow application ID encoded as a string.\n  id: string;\n  // Comma-separated variable names; omit for all variables.\n  select?: string;\n}): Promise<CallToolResult<{ Data?: { [key: string]: string; } | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```",
    "declarationHash": "669167b28e1b25b0b08b83203eb3863757945ba19b5451f4f0750fe5aaee932b"
  },
  "mcp__yeeflow_mcp__workflow_task_handle": {
    "declaration": "Handles a workflow task with the requested action.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__workflow_task_handle(args: {\n  // 64-bit task ID encoded as a string.\n  id: string;\n  // Task action and form values.\n  request: { Comments?: string | null; Outcome?: string | null; Variables?: { [key: string]: string; } | null; };\n}): Promise<CallToolResult<{ Data?: string | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```",
    "declarationHash": "9b6e4171d430b09d3e30e0cfa47df415ceda5e72ee9ec4e0022967f7c85381b1"
  },
  "mcp__yeeflow_mcp__workflow_task_variables_get": {
    "declaration": "Gets variables for a workflow task.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__workflow_task_variables_get(args: {\n  // 64-bit task ID encoded as a string.\n  id: string;\n}): Promise<CallToolResult<{ Data?: { [key: string]: string; } | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```",
    "declarationHash": "cc19ed6b1f255814c132c5d11f59cd2bd9633fad79c227020c784e28e8f9e892"
  },
  "mcp__yeeflow_mcp__workflow_tasks_query": {
    "declaration": 'Lists current user\'s Pending/Completed/Overdue tasks, reads one task, or lists Claimable tasks. Detail requires assignee, delegate owner or candidate access. Overdue does not support WorkflowKey filtering. Use workflow_task_handle for approval decisions.\n\nexec tool declaration:\n```ts\ndeclare const tools: { mcp__yeeflow_mcp__workflow_tasks_query(args: { input: { Action: "List"; PageIndex?: number; PageSize?: number; Status?: "Pending" | "Completed" | "Overdue"; WorkflowKey?: string | null; } | { Action: "Get"; TaskId: string; } | { Action: "Claimable"; PageIndex?: number; PageSize?: number; WorkflowKey?: string | null; }; }): Promise<CallToolResult<{ Data?: Array<{ ApplicationId: string | null; AssigneeId: string | null; CompletedAt: string | null; DueAt: string | null; InstanceId: string | null; Name: string | null; Outcome: string | null; StartedAt: string | null; TaskId: string | null; WorkflowKey: string | null; WorkflowName: string | null; }> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };\n```',
    "declarationHash": "2ee4b20c191c6109fa33c65f0b7d3a83ca724decc0edec1ebc82020e934f0ca5"
  }
};

// dist/contracts/list-workflow-runtime-case.js
function isIsolatedListWorkflowKey(key) {
  return typeof key === "string" && /^t15-uat-list-workflow-runtime-20261109-[0-9a-f]{16}$/.test(key);
}
function listWorkflowCaseLabel(key) {
  return isIsolatedListWorkflowKey(key) ? {
    name: "T15 UAT Runtime " + key.slice(-16),
    description: "Isolated UAT runtime test; triggers only records with T12UATText=" + key + "; no email."
  } : null;
}

// dist/contracts/shared-core.js
var SHARED_CORE_OPERATIONS = Object.freeze([
  "jsonSchema.evaluate",
  "customCode.check",
  "workflow.initializeDefinition",
  "workflow.copyForm",
  "list.configureLayout",
  "list.defaultViewColumns",
  "list.defaultInfo",
  "list.defaultFields",
  "list.configureFields",
  "list.initializeForm",
  "list.insertFormControls",
  "list.insertFormFields",
  "list.validateForm",
  "dataReport.prepareGraphDefinition",
  "permissions.prepareChanges",
  "resources.controlBehaviorSummary",
  "resources.buildInstructions"
]);

// dist/contracts/native-guid.js
var nibble = (character) => {
  const value = character.charCodeAt(0);
  if (value >= 48 && value <= 57)
    return value - 48;
  if (value >= 65 && value <= 70)
    return value - 55;
  return value >= 97 && value <= 102 ? value - 87 : -1;
};
var hexPrefix = (value, index) => value[index] === "0" && (value[index + 1] === "x" || value[index + 1] === "X");
var hex = (value, length) => value.toString(16).padStart(length, "0");
function plainHex(value) {
  for (let i = 0; i < value.length; i++)
    if (nibble(value[i]) < 0)
      return null;
  return value.toLowerCase();
}
function undashed(value) {
  if (value.length !== 32)
    return null;
  const compact = plainHex(value);
  return compact === null ? null : compact.slice(0, 8) + "-" + compact.slice(8, 12) + "-" + compact.slice(12, 16) + "-" + compact.slice(16, 20) + "-" + compact.slice(20);
}
function compatibleHex(value) {
  let index = value[0] === "+" ? 1 : 0;
  if (hexPrefix(value, index))
    index += 2;
  while (value[index] === "0")
    index++;
  let parsed = 0, digits = 0;
  for (; index < value.length; index++) {
    const digit = nibble(value[index]);
    if (digit < 0)
      return null;
    parsed = parsed * 16 + digit >>> 0;
    digits++;
  }
  return digits > 8 ? null : parsed;
}
function compatibleTail(value) {
  let parsed = 0, index = 0;
  while (index < value.length) {
    const digit = nibble(value[index]);
    if (digit < 0)
      break;
    parsed = parsed * 16 + digit >>> 0;
    index++;
  }
  if (index === 0)
    return null;
  while (index < value.length)
    if (value[index++] !== "\0")
      return null;
  return parsed;
}
function dashed(value) {
  if (value.length !== 36 || value[8] !== "-" || value[13] !== "-" || value[18] !== "-" || value[23] !== "-")
    return null;
  const compact = value.slice(0, 8) + value.slice(9, 13) + value.slice(14, 18) + value.slice(19, 23) + value.slice(24);
  if (plainHex(compact) !== null)
    return value.toLowerCase();
  if (!value.includes("x") && !value.includes("X") && !value.includes("+"))
    return null;
  const parts = [value.slice(0, 8), value.slice(9, 13), value.slice(14, 18), value.slice(19, 23), value.slice(24, 28)].map(compatibleHex);
  const tail = compatibleTail(value.slice(28));
  if (parts.some((part) => part === null) || tail === null)
    return null;
  return hex(parts[0], 8) + "-" + hex(parts[1], 4) + "-" + hex(parts[2], 4) + "-" + hex(parts[3], 4) + "-" + hex(parts[4], 4) + hex(tail, 8);
}
function hexadecimal(value) {
  const characters = [];
  for (let i = 0; i < value.length; i++)
    if (!isBuilderWhitespace(value[i]))
      characters.push(value[i]);
  const source = characters.join("");
  if (source[0] !== "{")
    return null;
  let cursor = 1;
  const number = (delimiter) => {
    if (!hexPrefix(source, cursor))
      return null;
    cursor += 2;
    const end = source.indexOf(delimiter, cursor);
    if (end <= cursor)
      return null;
    const parsed = compatibleHex(source.slice(cursor, end));
    cursor = end + 1;
    return parsed;
  };
  const a = number(",");
  if (a === null)
    return null;
  const b = number(",");
  if (b === null)
    return null;
  const c = number(",");
  if (c === null || source[cursor++] !== "{")
    return null;
  const bytes = [];
  for (let i = 0; i < 8; i++) {
    const byte = number(i === 7 ? "}" : ",");
    if (byte === null || byte > 255)
      return null;
    bytes.push(byte);
  }
  if (cursor !== source.length - 1 || source[cursor] !== "}")
    return null;
  return hex(a, 8) + "-" + hex(b & 65535, 4) + "-" + hex(c & 65535, 4) + "-" + bytes.slice(0, 2).map((byte) => hex(byte, 2)).join("") + "-" + bytes.slice(2).map((byte) => hex(byte, 2)).join("");
}
function parseNativeGuid(input) {
  if (input == null)
    return null;
  const value = trimBuilderWhitespace(input);
  if (value.length < 32)
    return null;
  if (value[0] === "(")
    return value.length === 38 && value[37] === ")" ? dashed(value.slice(1, 37)) : null;
  if (value[0] === "{")
    return value[9] === "-" ? value.length === 38 && value[37] === "}" ? dashed(value.slice(1, 37)) : null : hexadecimal(value);
  if (value[8] === "-")
    return dashed(value);
  return undashed(value);
}
function parseNativeGuidExact(input, format) {
  if (input == null || format == null || format.length !== 1 || input.length < 32)
    return null;
  const value = trimBuilderWhitespace(input);
  switch (format.charCodeAt(0) | 32) {
    case 100:
      return dashed(value);
    case 110:
      return undashed(value);
    case 98:
      return value.length === 38 && value[0] === "{" && value[37] === "}" ? dashed(value.slice(1, 37)) : null;
    case 112:
      return value.length === 38 && value[0] === "(" && value[37] === ")" ? dashed(value.slice(1, 37)) : null;
    case 120:
      return hexadecimal(value);
    default:
      return null;
  }
}
function isNativeGuid(input) {
  return parseNativeGuid(input) !== null;
}

// dist/contracts/native-json-date-time-offset-value.js
var ticksPerMinute = 600000000n;
var maxTicks = 3155378975999999999n;
var maxOffset = 840n * ticksPerMinute;
var NativeJsonDateTimeOffsetValue = class {
  ticks;
  offsetTicks;
  utcTicks;
  constructor(ticks, offsetTicks = 0n) {
    if (typeof ticks !== "bigint" || typeof offsetTicks !== "bigint" || ticks < 0n || ticks > maxTicks || offsetTicks < -maxOffset || offsetTicks > maxOffset || offsetTicks % ticksPerMinute !== 0n || ticks - offsetTicks < 0n || ticks - offsetTicks > maxTicks)
      throw new TypeError("A valid actual CLR DateTimeOffset ticks and whole-minute offset are required.");
    this.ticks = ticks;
    this.offsetTicks = offsetTicks;
    this.utcTicks = ticks - offsetTicks;
    Object.freeze(this);
  }
  /** DateTimeOffset.Equals compares UTC ticks, including default-value ignore checks. */
  isDefaultValue() {
    return this.utcTicks === 0n;
  }
};

// dist/contracts/native-json-decimal-value.js
var NativeJsonDecimalValue = class _NativeJsonDecimalValue {
  coefficient;
  scale;
  negative;
  constructor(coefficient, scale = 0, negative = false) {
    if (typeof coefficient !== "bigint" || coefficient < 0n || coefficient >= 1n << 96n || !Number.isInteger(scale) || scale < 0 || scale > 28 || typeof negative !== "boolean")
      throw new TypeError("Actual CLR Decimal UInt96 coefficient, scale 0..28 and sign are required.");
    this.coefficient = coefficient;
    this.scale = scale;
    this.negative = negative;
    Object.freeze(this);
  }
  static fromBits(bits) {
    if (bits === null)
      throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'bits')", void 0, "bits");
    if (bits.some((bit) => !Number.isInteger(bit) || bit < -2147483648 || bit > 2147483647))
      throw new TypeError("Actual CLR Decimal Int32 bits are required.");
    if (bits.length !== 4)
      throw new NativeJsonValueError("ArgumentException", "Decimal constructor requires an array or span of four valid decimal bytes.");
    const flags = bits[3] >>> 0;
    if ((flags & 2130771967) !== 0 || (flags >>> 16 & 255) > 28)
      throw new NativeJsonValueError("ArgumentException", "Decimal constructor requires an array or span of four valid decimal bytes.");
    return new _NativeJsonDecimalValue(BigInt(bits[0] >>> 0) | BigInt(bits[1] >>> 0) << 32n | BigInt(bits[2] >>> 0) << 64n, flags >>> 16 & 255, flags >>> 31 !== 0);
  }
  getBits() {
    return Object.freeze([Number(BigInt.asIntN(32, this.coefficient)), Number(BigInt.asIntN(32, this.coefficient >> 32n)), Number(BigInt.asIntN(32, this.coefficient >> 64n)), this.scale << 16 | (this.negative ? -2147483648 : 0)]);
  }
  /** Decimal.Equals treats all sign/scale representations of zero as the default value. */
  isDefaultValue() {
    return this.coefficient === 0n;
  }
};

// dist/contracts/native-task-models.js
function nativeTaskInt64(value) {
  if (typeof value !== "bigint" || value < -9223372036854775808n || value > 9223372036854775807n)
    throw new TypeError("An actual signed CLR Int64 value is required.");
  return value;
}
var NativeExecutionKind;
(function(NativeExecutionKind2) {
  NativeExecutionKind2[NativeExecutionKind2["UserRequest"] = 1] = "UserRequest";
  NativeExecutionKind2[NativeExecutionKind2["AgentTest"] = 2] = "AgentTest";
})(NativeExecutionKind || (NativeExecutionKind = {}));
var NativeTaskStatus;
(function(NativeTaskStatus2) {
  NativeTaskStatus2[NativeTaskStatus2["Pending"] = 1] = "Pending";
  NativeTaskStatus2[NativeTaskStatus2["Running"] = 2] = "Running";
  NativeTaskStatus2[NativeTaskStatus2["AwaitingInput"] = 3] = "AwaitingInput";
  NativeTaskStatus2[NativeTaskStatus2["AwaitingDependency"] = 4] = "AwaitingDependency";
  NativeTaskStatus2[NativeTaskStatus2["AwaitingQueue"] = 5] = "AwaitingQueue";
  NativeTaskStatus2[NativeTaskStatus2["Completed"] = 6] = "Completed";
  NativeTaskStatus2[NativeTaskStatus2["Failed"] = 7] = "Failed";
  NativeTaskStatus2[NativeTaskStatus2["Cancelled"] = 8] = "Cancelled";
})(NativeTaskStatus || (NativeTaskStatus = {}));
var NativeSuspendReason;
(function(NativeSuspendReason2) {
  NativeSuspendReason2[NativeSuspendReason2["None"] = 0] = "None";
  NativeSuspendReason2[NativeSuspendReason2["InputRequired"] = 1] = "InputRequired";
  NativeSuspendReason2[NativeSuspendReason2["DependencyRequired"] = 2] = "DependencyRequired";
  NativeSuspendReason2[NativeSuspendReason2["ToolApproval"] = 3] = "ToolApproval";
  NativeSuspendReason2[NativeSuspendReason2["TimeoutYield"] = 4] = "TimeoutYield";
  NativeSuspendReason2[NativeSuspendReason2["RateLimited"] = 5] = "RateLimited";
  NativeSuspendReason2[NativeSuspendReason2["ExternalJob"] = 6] = "ExternalJob";
  NativeSuspendReason2[NativeSuspendReason2["Queued"] = 7] = "Queued";
  NativeSuspendReason2[NativeSuspendReason2["QuotaRequired"] = 8] = "QuotaRequired";
})(NativeSuspendReason || (NativeSuspendReason = {}));
var NativeAgentRunOutcome;
(function(NativeAgentRunOutcome2) {
  NativeAgentRunOutcome2[NativeAgentRunOutcome2["Completed"] = 1] = "Completed";
  NativeAgentRunOutcome2[NativeAgentRunOutcome2["AwaitingInput"] = 2] = "AwaitingInput";
  NativeAgentRunOutcome2[NativeAgentRunOutcome2["AwaitingDependency"] = 3] = "AwaitingDependency";
  NativeAgentRunOutcome2[NativeAgentRunOutcome2["AwaitingQueue"] = 4] = "AwaitingQueue";
  NativeAgentRunOutcome2[NativeAgentRunOutcome2["Failed"] = 5] = "Failed";
  NativeAgentRunOutcome2[NativeAgentRunOutcome2["Cancelled"] = 6] = "Cancelled";
})(NativeAgentRunOutcome || (NativeAgentRunOutcome = {}));
var NativeChatExecutionCreateOutcome;
(function(NativeChatExecutionCreateOutcome2) {
  NativeChatExecutionCreateOutcome2[NativeChatExecutionCreateOutcome2["Created"] = 1] = "Created";
  NativeChatExecutionCreateOutcome2[NativeChatExecutionCreateOutcome2["ActiveRootExists"] = 2] = "ActiveRootExists";
})(NativeChatExecutionCreateOutcome || (NativeChatExecutionCreateOutcome = {}));
var NativeChatExecutionCancellationOutcome;
(function(NativeChatExecutionCancellationOutcome2) {
  NativeChatExecutionCancellationOutcome2[NativeChatExecutionCancellationOutcome2["Cancelled"] = 1] = "Cancelled";
  NativeChatExecutionCancellationOutcome2[NativeChatExecutionCancellationOutcome2["AlreadyTerminal"] = 2] = "AlreadyTerminal";
  NativeChatExecutionCancellationOutcome2[NativeChatExecutionCancellationOutcome2["RootChanged"] = 3] = "RootChanged";
})(NativeChatExecutionCancellationOutcome || (NativeChatExecutionCancellationOutcome = {}));
var nativeTaskStep = (values) => {
  const task = {
    TenantId: 0n,
    PlanId: 0n,
    ChatId: null,
    RootMessageId: null,
    RunId: 0n,
    ParentRunId: null,
    Title: "",
    TaskInput: "",
    Status: NativeTaskStatus.Pending,
    SuspendReason: NativeSuspendReason.None,
    RunAsUserId: 0n,
    OutputDigest: null,
    OutputSchemaVersion: null,
    Sequence: 0,
    Version: 0n,
    LeaseOwner: null,
    LeaseExpiresAt: null,
    ...values
  };
  for (const key of ["TenantId", "PlanId", "RunId", "RunAsUserId", "Version", "ChatId", "RootMessageId", "ParentRunId"])
    if (task[key] !== null)
      nativeTaskInt64(task[key]);
  return task;
};
var nativeExecutionPlan = (values = {}) => ({ TenantId: 0n, PlanId: 0n, ChatId: null, RequestedByUserId: 0n, RootRunId: 0n, Goal: "", Status: NativeTaskStatus.Pending, ExecutionKind: NativeExecutionKind.UserRequest, PlanVersion: 1, SharedResourceData: null, ...values });
var nativeTaskCheckpoint = (values = {}) => ({ TenantId: 0n, PlanId: 0n, RunId: 0n, AttemptNo: 0, Sequence: 0n, Messages: [], PendingToolCall: null, ExternalJobId: null, StateData: null, Version: 0n, ...values });
var nativeTaskAttempt = (values = {}) => ({ TenantId: 0n, PlanId: 0n, RunId: 0n, AttemptNo: 0, ExecutedByUserId: null, StartedAt: new NativeJsonDateTimeOffsetValue(0n), EndedAt: null, Outcome: null, ErrorCode: null, ErrorMessageSafe: null, InputTokens: 0n, OutputTokens: 0n, DurationMs: 0n, ...values });
var nativeTaskDependency = (values) => ({ DependencyType: 1, Required: true, ...values });
var nativeTaskEvent = (values) => ({ TenantId: 0n, PlanId: 0n, ChatId: null, RunId: 0n, Sequence: 0n, ActorUserId: null, Payload: "", CreatedAt: new NativeJsonDateTimeOffsetValue(0n), ...values });

// dist/contracts/native-context-scope.js
var emptyNativeContextScope = Object.freeze({ Frames: Object.freeze([]) });
var NativeAgentArtifactSource;
(function(NativeAgentArtifactSource2) {
  NativeAgentArtifactSource2[NativeAgentArtifactSource2["ModelResponse"] = 0] = "ModelResponse";
  NativeAgentArtifactSource2[NativeAgentArtifactSource2["ContextStateDefinition"] = 1] = "ContextStateDefinition";
})(NativeAgentArtifactSource || (NativeAgentArtifactSource = {}));
var nativeEmptyAgentRequirements = () => ({});

// dist/contracts/native-child-error.js
var NativeChildRuntimeError = class extends Error {
  exceptionType;
  code;
  parameterName;
  isTransient;
  nativeMessage;
  constructor(exceptionType, message, code = null, parameterName = null, isTransient = false) {
    super(message);
    this.exceptionType = exceptionType;
    this.code = code;
    this.parameterName = parameterName;
    this.isTransient = isTransient;
    this.nativeMessage = message;
  }
};

// dist/contracts/native-child-agent.js
var NativeChildAgentStartMode;
(function(NativeChildAgentStartMode2) {
  NativeChildAgentStartMode2[NativeChildAgentStartMode2["ResumeFromDraft"] = 0] = "ResumeFromDraft";
  NativeChildAgentStartMode2[NativeChildAgentStartMode2["ExecuteApprovedPlan"] = 1] = "ExecuteApprovedPlan";
})(NativeChildAgentStartMode || (NativeChildAgentStartMode = {}));
var nativeAgentResourceBinding = (values) => ({ OutcomeSchemaPath: "schemas/orchestration/agent-outcome.schema.json", ResultSchemaPath: null, PreloadedResourcePaths: [], InstructionResourcePaths: [], InstructionResourceProjection: null, AllowedResourceScopes: [], ...values });
var NativeAgentExecutionMode;
(function(NativeAgentExecutionMode2) {
  NativeAgentExecutionMode2[NativeAgentExecutionMode2["Inline"] = 1] = "Inline";
  NativeAgentExecutionMode2[NativeAgentExecutionMode2["Durable"] = 2] = "Durable";
})(NativeAgentExecutionMode || (NativeAgentExecutionMode = {}));
var NativeAgentContinuationMode;
(function(NativeAgentContinuationMode2) {
  NativeAgentContinuationMode2[NativeAgentContinuationMode2["WaitForResult"] = 1] = "WaitForResult";
  NativeAgentContinuationMode2[NativeAgentContinuationMode2["ContinueImmediately"] = 2] = "ContinueImmediately";
})(NativeAgentContinuationMode || (NativeAgentContinuationMode = {}));
var NativeAgentChildResultMode;
(function(NativeAgentChildResultMode2) {
  NativeAgentChildResultMode2[NativeAgentChildResultMode2["ApplyToParent"] = 1] = "ApplyToParent";
  NativeAgentChildResultMode2[NativeAgentChildResultMode2["ReturnToParent"] = 2] = "ReturnToParent";
})(NativeAgentChildResultMode || (NativeAgentChildResultMode = {}));
var NativeAgentPlanningMode;
(function(NativeAgentPlanningMode2) {
  NativeAgentPlanningMode2[NativeAgentPlanningMode2["Disabled"] = 0] = "Disabled";
  NativeAgentPlanningMode2[NativeAgentPlanningMode2["Required"] = 1] = "Required";
  NativeAgentPlanningMode2[NativeAgentPlanningMode2["Optional"] = 2] = "Optional";
})(NativeAgentPlanningMode || (NativeAgentPlanningMode = {}));
var NativeAgentPlanFormat;
(function(NativeAgentPlanFormat2) {
  NativeAgentPlanFormat2[NativeAgentPlanFormat2["Markdown"] = 1] = "Markdown";
  NativeAgentPlanFormat2[NativeAgentPlanFormat2["Structured"] = 2] = "Structured";
})(NativeAgentPlanFormat || (NativeAgentPlanFormat = {}));
var NativeAgentPlanConfirmationMode;
(function(NativeAgentPlanConfirmationMode2) {
  NativeAgentPlanConfirmationMode2[NativeAgentPlanConfirmationMode2["None"] = 0] = "None";
  NativeAgentPlanConfirmationMode2[NativeAgentPlanConfirmationMode2["User"] = 1] = "User";
})(NativeAgentPlanConfirmationMode || (NativeAgentPlanConfirmationMode = {}));
var NativeAgentPlanExecutionMode;
(function(NativeAgentPlanExecutionMode2) {
  NativeAgentPlanExecutionMode2[NativeAgentPlanExecutionMode2["Sequential"] = 1] = "Sequential";
})(NativeAgentPlanExecutionMode || (NativeAgentPlanExecutionMode = {}));
var NativeAgentConversationMode;
(function(NativeAgentConversationMode2) {
  NativeAgentConversationMode2[NativeAgentConversationMode2["MainChat"] = 1] = "MainChat";
  NativeAgentConversationMode2[NativeAgentConversationMode2["TaskLocal"] = 2] = "TaskLocal";
})(NativeAgentConversationMode || (NativeAgentConversationMode = {}));
var NativeAgentOutputMode;
(function(NativeAgentOutputMode2) {
  NativeAgentOutputMode2[NativeAgentOutputMode2["User"] = 1] = "User";
  NativeAgentOutputMode2[NativeAgentOutputMode2["ParentAgent"] = 2] = "ParentAgent";
})(NativeAgentOutputMode || (NativeAgentOutputMode = {}));
var nativeChildAgentDefinition = (values) => ({
  Instructions: "",
  Resources: null,
  ConversationMode: NativeAgentConversationMode.TaskLocal,
  OutputMode: NativeAgentOutputMode.ParentAgent,
  Planning: { Mode: NativeAgentPlanningMode.Disabled, SchemaPath: null, Format: NativeAgentPlanFormat.Structured, ConfirmationMode: NativeAgentPlanConfirmationMode.None, ExecutionMode: NativeAgentPlanExecutionMode.Sequential },
  Model: { MaxOutputTokens: null, UseStreaming: null },
  ToolNames: [],
  Capabilities: [],
  ToolExposure: null,
  ChildAgents: [],
  OutputArtifactType: "agent-result",
  OutputSchemaVersion: "1.0",
  MaxChildTasks: 20,
  ExecutionMode: NativeAgentExecutionMode.Durable,
  DefaultContinuationMode: NativeAgentContinuationMode.WaitForResult,
  ...values
});
var nativeAllowedChildAgentTypes = (definition) => definition.ChildAgents.filter((b) => b.Enabled && b.AllowInPlan).map((b) => b.AgentType);
var nativeAgentHasCapability = (definition, capability) => definition.Capabilities.includes(capability);
var nativeAgentPlanningEnabled = (planning) => planning.Mode === NativeAgentPlanningMode.Required || planning.Mode === NativeAgentPlanningMode.Optional;
var nativeAgentResolveStreaming = (model, conversationMode, hostDefault = null) => model.UseStreaming ?? hostDefault ?? conversationMode === NativeAgentConversationMode.MainChat;
var nativeChildAgentRequest = (values) => ({ ReservedRunId: null, DisplayTitle: null, TargetObjectKey: null, InitialDefinition: null, Resources: null, StartMode: NativeChildAgentStartMode.ResumeFromDraft, OperationKey: null, AdditionalContextFrames: [], ResumeData: null, ...values });
var NativeChildAgentSequence = class _NativeChildAgentSequence {
  Items;
  constructor(Items) {
    this.Items = Items;
  }
  static fromRunIds(ids) {
    if (ids == null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    return new _NativeChildAgentSequence(ids.map((RunId) => ({ RunId, ResumeData: null, RetryIdentity: null })));
  }
  get ChildRunIds() {
    if (this.Items == null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    return this.Items.map((item) => {
      if (item == null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      return item.RunId;
    });
  }
};

// dist/contracts/native-task-runtime-state.js
var NativeTodoStatus = { Pending: 0n, InProgress: 1n, Completed: 2n, Cancelled: 3n };
var NativePlanConfirmationStatus = { AwaitingConfirmation: 0n, Approved: 1n, Superseded: 2n, Cancelled: 3n };
var NativePlanExecutionStatus = { NotStarted: 0n, Running: 1n, Completed: 2n, Failed: 3n, Cancelled: 4n };
var nativeTaskRuntimeState = (values = {}) => ({ SchemaVersion: 1, Todo: { Revision: 0n, Items: [] }, ChildTodoBindings: [], PendingToolContinuation: null, DesignerReceiptHashes: /* @__PURE__ */ new Map(), ToolOwnedChildRunIds: [], UserInputRequest: null, PlannerInputHandoff: null, DeliveredPlannerAnswerId: null, AgentAnswers: [], PlanConfirmation: null, ToolAgentCompletion: null, ConfirmedPermissionOutcomes: null, ChildAgentRetryDrafts: [], ...values });
var nativePlanRefEquals = (left, right) => left === right || left !== null && right !== null && left.RevisionId === right.RevisionId && left.NodeId === right.NodeId;
var nativePlanRefJsonType = {
  kind: "object",
  name: "PlanRef",
  constructorParameters: true,
  members: [
    { name: "RevisionId", type: { kind: "string" } },
    { name: "NodeId", type: { kind: "string" } },
    { name: "ContentHash", type: { kind: "string" }, defaultValue: "" }
  ]
};

// dist/contracts/native-agent-resources.js
var NativeBuilderResourceKind;
(function(NativeBuilderResourceKind2) {
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["Prompt"] = 1] = "Prompt";
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["Schema"] = 2] = "Schema";
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["Sample"] = 3] = "Sample";
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["Skill"] = 4] = "Skill";
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["BestPractice"] = 5] = "BestPractice";
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["Default"] = 6] = "Default";
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["Timezone"] = 7] = "Timezone";
  NativeBuilderResourceKind2[NativeBuilderResourceKind2["Sdk"] = 8] = "Sdk";
})(NativeBuilderResourceKind || (NativeBuilderResourceKind = {}));
var nativeAgentResourceSnapshot = (values) => ({
  StateBackedInstructions: null,
  PlanSchemaJson: null,
  OutputSchemaJson: null,
  ResultSchemaJson: null,
  Resources: [],
  ...values
});

// dist/contracts/native-tool-execution-result.js
var NativeToolExecutionStatus;
(function(NativeToolExecutionStatus2) {
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["Completed"] = 0] = "Completed";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["Rejected"] = 1] = "Rejected";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["RequiresConfirmation"] = 2] = "RequiresConfirmation";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["AwaitingExternalJob"] = 3] = "AwaitingExternalJob";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["AwaitingSubAgent"] = 4] = "AwaitingSubAgent";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["AwaitingChildAgents"] = 5] = "AwaitingChildAgents";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["AwaitingTaskPlan"] = 6] = "AwaitingTaskPlan";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["Failed"] = 7] = "Failed";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["AwaitingRecovery"] = 8] = "AwaitingRecovery";
  NativeToolExecutionStatus2[NativeToolExecutionStatus2["AwaitingUserInput"] = 9] = "AwaitingUserInput";
})(NativeToolExecutionStatus || (NativeToolExecutionStatus = {}));
var NativeToolConfirmation = class {
  Title;
  Message;
  Data;
  ExpiresAt;
  constructor(Title, Message, Data = null, ExpiresAt = null) {
    this.Title = Title;
    this.Message = Message;
    this.Data = Data;
    this.ExpiresAt = ExpiresAt;
  }
};
var NativeToolExecutionErrorValue = class {
  Code;
  Message;
  Details;
  constructor(Code, Message, Details = null) {
    this.Code = Code;
    this.Message = Message;
    this.Details = Details;
  }
};
var NativeToolRecoveryWait = class {
  ContinuationState;
  constructor(ContinuationState) {
    this.ContinuationState = ContinuationState;
  }
};
var NativeToolChildAgentWaitItem = class {
  RunId;
  ResumeData;
  RetryIdentity;
  constructor(RunId, ResumeData = null, RetryIdentity = null) {
    this.RunId = RunId;
    this.ResumeData = ResumeData;
    this.RetryIdentity = RetryIdentity;
  }
};
var NativeToolChildAgentWait = class _NativeToolChildAgentWait {
  Items;
  ContinuationState;
  constructor(Items, ContinuationState) {
    this.Items = Items;
    this.ContinuationState = ContinuationState;
  }
  static fromRunIds(childRunIds, continuationState) {
    if (childRunIds == null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    return new _NativeToolChildAgentWait(childRunIds.map((RunId) => new NativeToolChildAgentWaitItem(RunId)), continuationState);
  }
  get ChildRunIds() {
    if (this.Items == null)
      throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
    return this.Items.map((item) => {
      if (item == null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      return item.RunId;
    });
  }
};

// dist/contracts/native-form-context.js
var NativeWorkflowFormContextFrameType;
(function(NativeWorkflowFormContextFrameType2) {
  NativeWorkflowFormContextFrameType2[NativeWorkflowFormContextFrameType2["Request"] = 1] = "Request";
  NativeWorkflowFormContextFrameType2[NativeWorkflowFormContextFrameType2["Approve"] = 2] = "Approve";
  NativeWorkflowFormContextFrameType2[NativeWorkflowFormContextFrameType2["PublicForm"] = 3] = "PublicForm";
  NativeWorkflowFormContextFrameType2[NativeWorkflowFormContextFrameType2["Print"] = 4] = "Print";
  NativeWorkflowFormContextFrameType2[NativeWorkflowFormContextFrameType2["PrintV2"] = 5] = "PrintV2";
})(NativeWorkflowFormContextFrameType || (NativeWorkflowFormContextFrameType = {}));

// dist/contracts/native-direct-formula.js
var NativeDirectFormulaBuildError = class extends Error {
  Code;
  Details;
  constructor(Code, message, Details = null) {
    super(message);
    this.Code = Code;
    this.Details = Details;
  }
};

// dist/contracts/native-tool-continuation.js
var NativeAIToolExecutionContext = class {
  TenantId;
  ChatId;
  PlanId;
  RunId;
  AttemptNo;
  RunAsUserId;
  Call;
  constructor(values) {
    this.TenantId = values.TenantId === void 0 ? 0n : values.TenantId;
    this.ChatId = values.ChatId === void 0 ? null : values.ChatId;
    this.PlanId = values.PlanId === void 0 ? 0n : values.PlanId;
    this.RunId = values.RunId === void 0 ? 0n : values.RunId;
    this.AttemptNo = values.AttemptNo === void 0 ? 0 : values.AttemptNo;
    this.RunAsUserId = values.RunAsUserId === void 0 ? 0n : values.RunAsUserId;
    this.Call = values.Call;
  }
};
var NativeAIChildAgentResult = class {
  Task;
  Status;
  Artifact;
  ErrorCode;
  ErrorMessage;
  ResumeData;
  StructuredOutcome;
  TerminalError;
  constructor(task, statusOrArtifact, artifact = null, errorCode = null, errorMessage = null, resumeData = null, structuredOutcome = null, terminalError = null) {
    const secondary = typeof statusOrArtifact !== "number";
    if (secondary && task === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    const status = secondary ? task.Status : statusOrArtifact;
    this.Task = task;
    this.Status = status;
    this.Artifact = secondary ? statusOrArtifact : artifact;
    this.ErrorCode = errorCode;
    this.ErrorMessage = errorMessage;
    this.ResumeData = resumeData;
    this.StructuredOutcome = structuredOutcome;
    this.TerminalError = terminalError;
  }
  get IsSuccessful() {
    return this.Status === NativeTaskStatus.Completed;
  }
  get CompletionSummary() {
    if (!isBuilderWhitespace(this.Artifact?.Summary ?? "")) {
      const artifact = this.Artifact;
      if (artifact === null)
        throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
      return artifact.Summary;
    }
    const outcome = this.StructuredOutcome;
    if (outcome !== null && outcome.valueKind === "Object") {
      const summary = outcome.tryGetProperty("summary");
      if (summary !== void 0 && summary.valueKind === "String")
        return summary.getString();
    }
    return null;
  }
};
var NativeAIToolResumeContext = class {
  Execution;
  AgentContext;
  ContinuationState;
  ChildResults;
  ExternalResult;
  constructor(Execution, AgentContext, ContinuationState, ChildResults, ExternalResult = null) {
    this.Execution = Execution;
    this.AgentContext = AgentContext;
    this.ContinuationState = ContinuationState;
    this.ChildResults = ChildResults;
    this.ExternalResult = ExternalResult;
  }
};

// dist/contracts/native-design-object-ref.js
var NativeDesignObjectRef = class {
  Kind;
  Id;
  constructor(Kind, Id) {
    this.Kind = Kind;
    this.Id = Id;
  }
};
function nativeDesignObjectRefEquals(left, right) {
  return left === right || left !== null && right !== null && left.Kind === right.Kind && left.Id === right.Id;
}

// dist/contracts/native-resource-baseline.js
var NativeResourceBaselineRef = class {
  OwnerRevisionId;
  BaselineId;
  ResourceRef;
  ContentHash;
  constructor(OwnerRevisionId, BaselineId, ResourceRef, ContentHash) {
    this.OwnerRevisionId = OwnerRevisionId;
    this.BaselineId = BaselineId;
    this.ResourceRef = ResourceRef;
    this.ContentHash = ContentHash;
  }
};

export {
  isAkAgentKind,
  parseNativeGuid,
  parseNativeGuidExact,
  isNativeGuid,
  NativeJsonDateTimeOffsetValue,
  NativeJsonDecimalValue,
  WORKFLOW_BUILDER_PHASES,
  isIsolatedListWorkflowKey,
  listWorkflowCaseLabel,
  isFieldWriteAcknowledgement,
  ListFieldFormulaError,
  NativeChildRuntimeError,
  NativeDirectFormulaBuildError,
  LIST_WRITE_MAPPING,
  REMOTE_GUARANTEES,
  isViewCreateInput,
  WORKFLOW_SAVE_CONTRACT,
  WORKFLOW_LIFECYCLE_TOOLS,
  SHARED_CORE_OPERATIONS,
  nativeTaskInt64,
  NativeExecutionKind,
  NativeTaskStatus,
  NativeSuspendReason,
  NativeAgentRunOutcome,
  NativeChatExecutionCreateOutcome,
  NativeChatExecutionCancellationOutcome,
  nativeTaskStep,
  nativeExecutionPlan,
  nativeTaskCheckpoint,
  nativeTaskAttempt,
  nativeTaskDependency,
  nativeTaskEvent,
  emptyNativeContextScope,
  NativeAgentArtifactSource,
  nativeEmptyAgentRequirements,
  NativeChildAgentStartMode,
  nativeAgentResourceBinding,
  NativeAgentExecutionMode,
  NativeAgentContinuationMode,
  NativeAgentChildResultMode,
  NativeAgentPlanningMode,
  NativeAgentPlanFormat,
  NativeAgentPlanConfirmationMode,
  NativeAgentPlanExecutionMode,
  NativeAgentConversationMode,
  NativeAgentOutputMode,
  nativeChildAgentDefinition,
  nativeAllowedChildAgentTypes,
  nativeAgentHasCapability,
  nativeAgentPlanningEnabled,
  nativeAgentResolveStreaming,
  nativeChildAgentRequest,
  NativeChildAgentSequence,
  NativeTodoStatus,
  NativePlanConfirmationStatus,
  NativePlanExecutionStatus,
  nativeTaskRuntimeState,
  nativePlanRefEquals,
  nativePlanRefJsonType,
  NativeBuilderResourceKind,
  nativeAgentResourceSnapshot,
  NativeToolExecutionStatus,
  NativeToolConfirmation,
  NativeToolExecutionErrorValue,
  NativeToolRecoveryWait,
  NativeToolChildAgentWaitItem,
  NativeToolChildAgentWait,
  NativeWorkflowFormContextFrameType,
  NativeAIToolExecutionContext,
  NativeAIChildAgentResult,
  NativeAIToolResumeContext,
  NativeDesignObjectRef,
  nativeDesignObjectRefEquals,
  NativeResourceBaselineRef
};
/*!
 * Adapted from dotnet/runtime v8.0.30 System.Guid.TryParse and its
 * Number.TryParseBinaryIntegerHexNumberStyle tail parser:
 * https://github.com/dotnet/runtime/blob/v8.0.30/src/libraries/System.Private.CoreLib/src/System/Guid.cs
 * https://github.com/dotnet/runtime/blob/v8.0.30/src/libraries/System.Private.CoreLib/src/System/Number.Parsing.cs
 *
 * The MIT License (MIT)
 * Copyright (c) .NET Foundation and Contributors
 * All rights reserved.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*!
 * DateTimeOffset value semantics, dotnet/runtime v10.0.13.
 * Copyright (c) .NET Foundation and Contributors. Licensed under the MIT license.
 * See json-schema-native-LICENSE.txt.
 */
