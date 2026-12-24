import {
  DataReportValidationError,
  FormMutationError,
  PermissionArgumentError,
  PermissionArgumentNullError,
  PermissionDataError,
  buildBuilderInstructions,
  checkCustomCode,
  compileJsonSchema,
  compileNativeJsonSchema,
  configureDataListFields,
  configureLayout,
  copyWorkflowForm,
  createListDefaultFields,
  createListDefaultInfo,
  defaultViewColumns,
  generateControlBehaviorSummary,
  initializeDataListForm,
  initializeWorkflowDefinition,
  insertDataListFormControls,
  insertDataListFormFields,
  prepareComponentPermissionChanges,
  prepareDataReportGraphSaveDefinition,
  validateDataListFormDefinition
} from "./chunk-5XPLCNUS.js";
import {
  ProtocolError,
  assertJson,
  exact,
  object,
  requireValue
} from "./chunk-XFH4Z5FT.js";

// dist/runtime/shared-core.js
function jsonArray(value, path) {
  requireValue(Array.isArray(value), "InvalidArray", path);
  return value;
}
function strings(value, path) {
  const entries = jsonArray(value, path);
  requireValue(entries.every((entry) => typeof entry === "string"), "InvalidStringArray", path);
  return entries;
}
function flag(value, path) {
  requireValue(value === void 0 || typeof value === "boolean", "InvalidBoolean", path);
  return value;
}
function insertion(value) {
  if (value === void 0)
    return void 0;
  const options = exact(value, [], ["parentControlId", "beforeControlId", "afterControlId"], "insertion");
  requireValue(Object.values(options).every((id) => id === null || typeof id === "string"), "InvalidFormInsertion", "insertion");
  return options;
}
function executeSharedCoreRequest(value) {
  let id = null;
  try {
    assertJson(value);
    const request = exact(value, ["formatVersion", "id", "operation", "input"], [], "$");
    requireValue(typeof request.id === "string" && request.id.length > 0 && request.id.length <= 256, "InvalidSharedCoreRequestId", "id");
    id = request.id;
    requireValue(request.formatVersion === "1.0", "SharedCoreVersionMismatch", "formatVersion");
    let result;
    switch (request.operation) {
      case "jsonSchema.evaluate": {
        const input = exact(request.input, ["schema", "value"], ["options", "baseline", "output"], "input");
        const output = input.output === void 0 ? "issues" : input.output;
        requireValue(output === "issues" || output === "list" || output === "hierarchy", "InvalidJsonSchemaOutput", "input.output");
        const sharedOptions = ["references", "baseUri", "defaultDialect", "assertFormats"];
        const diagnosticOptions = [
          "referenceBaseUris",
          "includeApplicatorErrors",
          "preserveDroppedAnnotations",
          "addAnnotationForUnknownKeywords",
          "ignoredAnnotations"
        ];
        const options = input.options === void 0 ? {} : exact(input.options, [], output === "issues" ? sharedOptions : [...sharedOptions, ...diagnosticOptions], "input.options");
        for (const key of ["assertFormats", "includeApplicatorErrors", "preserveDroppedAnnotations", "addAnnotationForUnknownKeywords"])
          if (options[key] !== void 0)
            requireValue(typeof options[key] === "boolean", "InvalidJsonSchemaOptions", key);
        for (const key of ["baseUri", "defaultDialect"])
          if (options[key] !== void 0)
            requireValue(typeof options[key] === "string", "InvalidJsonSchemaOptions", key);
        if (options.references !== void 0)
          object(options.references, "input.options.references");
        if (options.referenceBaseUris !== void 0)
          requireValue(Object.values(object(options.referenceBaseUris, "input.options.referenceBaseUris")).every((uri) => typeof uri === "string"), "InvalidJsonSchemaOptions", "referenceBaseUris");
        if (options.ignoredAnnotations !== void 0)
          requireValue(Array.isArray(options.ignoredAnnotations) && options.ignoredAnnotations.every((name) => typeof name === "string"), "InvalidJsonSchemaOptions", "ignoredAnnotations");
        const schema = input.schema, candidate = input.value;
        if (output === "issues")
          result = compileJsonSchema(schema, options).evaluate(candidate, input.baseline);
        else {
          requireValue(input.baseline === void 0, "InvalidJsonSchemaOptions", "baseline");
          const validator = compileNativeJsonSchema(schema, options);
          result = output === "list" ? validator.evaluateList(candidate) : validator.evaluateHierarchy(candidate);
        }
        break;
      }
      case "customCode.check": {
        const input = exact(request.input, ["codeType", "code"], [], "input");
        requireValue(typeof input.codeType === "string", "InvalidCustomCodeType", "codeType");
        requireValue(typeof input.code === "string", "InvalidString", "code");
        result = checkCustomCode(input.codeType, input.code);
        break;
      }
      case "workflow.initializeDefinition": {
        const input = exact(request.input, ["definition", "resources"], [], "input");
        const definition = object(input.definition, "definition");
        requireValue(Array.isArray(input.resources), "InvalidArray", "resources");
        result = initializeWorkflowDefinition(definition, input.resources);
        break;
      }
      case "workflow.copyForm": {
        const input = exact(request.input, ["source", "formName", "formType", "newFormId"], ["isRequestForm"], "input");
        if (input.isRequestForm !== void 0)
          requireValue(typeof input.isRequestForm === "boolean", "InvalidBoolean", "isRequestForm");
        result = copyWorkflowForm(object(input.source, "source"), input.formName, input.formType, input.newFormId, input.isRequestForm);
        break;
      }
      case "list.configureLayout": {
        const input = exact(request.input, ["request", "context"], [], "input");
        result = configureLayout(object(input.request, "request"), object(input.context, "context"));
        break;
      }
      case "list.defaultViewColumns": {
        const input = exact(request.input, ["fields"], [], "input");
        requireValue(Array.isArray(input.fields), "InvalidArray", "fields");
        for (const field of input.fields) {
          const checked = object(field, "fields");
          for (const key of ["DisplayName", "FieldName", "FieldID", "Type"])
            requireValue(typeof checked[key] === "string", "InvalidLayoutField", key);
        }
        result = defaultViewColumns(input.fields);
        break;
      }
      case "list.defaultInfo": {
        const input = exact(request.input, ["listId", "formId", "title", "description", "type"], [], "input");
        for (const key of ["listId", "formId", "title", "description"])
          requireValue(typeof input[key] === "string", "InvalidString", key);
        requireValue(Number.isInteger(input.type) && Number(input.type) >= -2147483648 && Number(input.type) <= 2147483647, "InvalidInt32", "type");
        result = createListDefaultInfo(input.listId, input.formId, input.title, input.description, input.type);
        break;
      }
      case "list.defaultFields": {
        const input = exact(request.input, ["type", "options", "generatedIds", "resources"], [], "input");
        requireValue(Number.isInteger(input.type) && Number(input.type) >= -2147483648 && Number(input.type) <= 2147483647, "InvalidInt32", "type");
        const options = exact(input.options, [], ["titleFieldDisplayName", "titleFieldPlaceholder", "titleFieldRequired"], "options");
        for (const key of ["titleFieldDisplayName", "titleFieldPlaceholder"])
          if (options[key] !== void 0)
            requireValue(typeof options[key] === "string", "InvalidString", key);
        if (options.titleFieldRequired !== void 0)
          requireValue(typeof options.titleFieldRequired === "boolean", "InvalidBoolean", "titleFieldRequired");
        requireValue(Array.isArray(input.generatedIds) && input.generatedIds.every((id2) => typeof id2 === "string"), "InvalidArray", "generatedIds");
        requireValue(Array.isArray(input.resources), "InvalidArray", "resources");
        result = createListDefaultFields(input.type, options, input.generatedIds, input.resources);
        break;
      }
      case "list.configureFields": {
        const input = exact(request.input, ["fields", "changes", "resources", "allocations"], ["reservedFields", "createOnly", "dateContext", "lookupSources"], "input");
        for (const key of ["fields", "changes", "resources", "allocations", "reservedFields"])
          if (input[key] !== void 0)
            jsonArray(input[key], key).forEach((entry) => object(entry, key));
        flag(input.createOnly, "createOnly");
        const dateContext = input.dateContext === void 0 ? {} : exact(input.dateContext, [], ["currentTime", "timeZone"], "dateContext");
        if (input.lookupSources !== void 0)
          for (const entry of jsonArray(input.lookupSources, "lookupSources")) {
            const source = exact(entry, ["AppId", "ListSetId", "ListId", "Fields"], [], "lookupSource");
            requireValue(typeof source.AppId === "number" && Number.isInteger(source.AppId) && source.AppId >= -2147483648 && source.AppId <= 2147483647 && typeof source.ListId === "string" && source.ListId.length > 0 && typeof source.ListSetId === "string" && source.ListSetId.length > 0, "InvalidLookupSourceIdentity", "lookupSource");
            for (const value2 of jsonArray(source.Fields, "lookupSource.Fields")) {
              const field = exact(value2, ["FieldName", "InternalName"], [], "lookupSourceField");
              requireValue(typeof field.FieldName === "string" && field.FieldName.length > 0 && (typeof field.InternalName === "string" || field.InternalName === null), "InvalidLookupSourceField", "lookupSource.Fields");
            }
          }
        result = configureDataListFields({ ...input, dateContext: { currentTime: (/* @__PURE__ */ new Date()).toISOString(), ...dateContext } });
        break;
      }
      case "list.initializeForm": {
        const input = exact(request.input, ["title", "description", "publicForm", "resources", "ids"], [], "input");
        requireValue(typeof input.title === "string" && (input.description === null || typeof input.description === "string"), "InvalidFormTitleOrDescription", "input");
        result = initializeDataListForm(input.title, input.description, flag(input.publicForm, "publicForm"), jsonArray(input.resources, "resources"), strings(input.ids, "ids"));
        break;
      }
      case "list.insertFormControls": {
        const input = exact(request.input, ["definition", "controls", "ids"], ["insertion"], "input");
        result = insertDataListFormControls(input.definition, jsonArray(input.controls, "controls"), strings(input.ids, "ids"), insertion(input.insertion));
        break;
      }
      case "list.insertFormFields": {
        const input = exact(request.input, ["definition", "fields", "references", "allocations", "insertedIds"], ["insertion", "workflowForm", "readonlyOverride", "properties"], "input");
        requireValue(input.readonlyOverride === void 0 || input.readonlyOverride === null || typeof input.readonlyOverride === "boolean", "InvalidBoolean", "readonlyOverride");
        const allocations = jsonArray(input.allocations, "allocations").map((entry) => {
          const allocation = exact(entry, ["controlId"], ["uuids"], "allocations");
          requireValue(typeof allocation.controlId === "string", "InvalidString", "controlId");
          return { controlId: allocation.controlId, ...allocation.uuids === void 0 ? {} : { uuids: strings(allocation.uuids, "uuids") } };
        });
        result = insertDataListFormFields(input.definition, jsonArray(input.fields, "fields").map((field) => object(field, "fields")), strings(input.references, "references"), allocations, strings(input.insertedIds, "insertedIds"), insertion(input.insertion), flag(input.workflowForm, "workflowForm"), input.readonlyOverride, input.properties);
        break;
      }
      case "list.validateForm": {
        const input = exact(request.input, ["definition", "fields", "resources"], ["publicForm", "isNew"], "input");
        result = validateDataListFormDefinition(input.definition, jsonArray(input.fields, "fields").map((field) => object(field, "fields")), jsonArray(input.resources, "resources"), flag(input.publicForm, "publicForm"), flag(input.isNew, "isNew"));
        break;
      }
      case "dataReport.prepareGraphDefinition": {
        const input = exact(request.input, ["definitionInput", "resources"], [], "input");
        result = prepareDataReportGraphSaveDefinition(object(input.definitionInput, "definitionInput"), jsonArray(input.resources, "resources"));
        break;
      }
      case "permissions.prepareChanges": {
        const input = exact(request.input, ["snapshot", "changes"], [], "input");
        const snapshot = exact(input.snapshot, ["Target", "Configuration", "InheritedGrants"], ["InheritedFrom"], "snapshot");
        object(snapshot.Target, "snapshot.Target");
        object(snapshot.Configuration, "snapshot.Configuration");
        jsonArray(snapshot.InheritedGrants, "snapshot.InheritedGrants");
        result = prepareComponentPermissionChanges(snapshot, object(input.changes, "changes"));
        break;
      }
      case "resources.controlBehaviorSummary": {
        const input = exact(request.input, ["schemas"], ["newline"], "input");
        requireValue(Array.isArray(input.schemas), "InvalidArray", "schemas");
        for (const schema of input.schemas)
          exact(schema, ["type", "schema"], [], "schemas");
        result = generateControlBehaviorSummary(input.schemas, input.newline);
        break;
      }
      case "resources.buildInstructions": {
        const input = exact(request.input, ["binding", "documents", "outputSchemaJson"], [], "input");
        const binding = exact(input.binding, ["role", "instructionPath", "instructionResourcePaths", "preloadedResourcePaths", "toolNames"], ["includeSharedExecutionInstructions"], "binding");
        requireValue(typeof binding.role === "string" && typeof binding.instructionPath === "string", "InvalidInstructionBinding", "binding");
        requireValue(!Object.hasOwn(binding, "includeSharedExecutionInstructions") || typeof binding.includeSharedExecutionInstructions === "boolean", "InvalidInstructionBinding", "includeSharedExecutionInstructions");
        for (const key of ["instructionResourcePaths", "preloadedResourcePaths", "toolNames"])
          requireValue(Array.isArray(binding[key]) && binding[key].every((value2) => typeof value2 === "string"), "InvalidInstructionBinding", key);
        requireValue(Array.isArray(input.documents), "InvalidArray", "documents");
        for (const document of input.documents) {
          const checked = exact(document, ["relativePath", "content"], [], "documents");
          requireValue(typeof checked.relativePath === "string" && typeof checked.content === "string", "InvalidInstructionDocument", "documents");
        }
        requireValue(input.outputSchemaJson === null || typeof input.outputSchemaJson === "string", "InvalidSchemaText", "outputSchemaJson");
        result = buildBuilderInstructions(input.binding, input.documents, input.outputSchemaJson);
        break;
      }
      default:
        throw new ProtocolError("UnsupportedSharedCoreOperation", "operation");
    }
    assertJson(result);
    return { formatVersion: "1.0", id, ok: true, value: result };
  } catch (exception) {
    if (exception instanceof DataReportValidationError)
      return { formatVersion: "1.0", id, ok: false, error: { code: "InvalidDataReportDefinition", path: "input", message: exception.message } };
    if (exception instanceof FormMutationError || exception instanceof PermissionArgumentError || exception instanceof PermissionArgumentNullError || exception instanceof PermissionDataError)
      return { formatVersion: "1.0", id, ok: false, error: {
        code: exception instanceof FormMutationError ? exception.code ?? "InvalidFormMutation" : "InvalidPermissionChanges",
        path: "input",
        message: exception.message
      } };
    if (!(exception instanceof ProtocolError))
      throw exception;
    return { formatVersion: "1.0", id, ok: false, error: { code: exception.code, path: exception.path } };
  }
}

export {
  executeSharedCoreRequest
};
