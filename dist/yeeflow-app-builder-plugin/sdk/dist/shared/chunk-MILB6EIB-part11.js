import "./chunk-MILB6EIB-part10.js";
import { assertJson, canonicalJson, deepFreeze, object, requireValue, sha256, contentDigest, exact, requireFixedResource, NativeJsonValueError, NativeJsonElement, NativeJsonDateTimeOffsetValue, NativeJsonDecimalValue, NativeChildRuntimeError, NativeJsonParseError, trimBuilderWhitespace, isBuilderWhitespace, NativeJsonDocument, ordinalIgnoreCaseKey, text, int64, requireFixedResources, ProtocolError } from "./chunk-MILB6EIB-part0.js";
import { FORM_REPORT_RESOURCE_REQUIREMENTS, validateFormReportResources, validateFormReportSource, prepareFormReport, prepareLocalFormReportUpdate, configureReportViews } from "./chunk-MILB6EIB-part10.js";
import { NativeFilterNullReferenceError } from "./chunk-MILB6EIB-part4.js";
import { serializeNativeJson, deserializeNativeJson, trimNativeFormText, hasNativeFormText, NativeJsonSerializerError } from "./chunk-MILB6EIB-part6.js";
import { nativeFilterPlanJsonType, nativeFilterJsonOptions, validateAllLayouts, defaultViewColumns } from "./chunk-MILB6EIB-part8.js";
import { DataReportValidationError, compileJsonSchema, dataReportControlType, DATA_REPORT_RESOURCE_REQUIREMENTS, dataReportCalculatedSourceType, validateDataReportGraphSource, prepareCompleteDataReportGraph, validateDataReportSourceSuccessors, createCompleteDataReportFields, validateCompleteDataReportBackingFields, createReportListInfo, validateCompleteDataReportGraph } from "./chunk-MILB6EIB-part3.js";
import { NativeJsonDomObject, NativeJsonDomNode, NativeJsonDomValue, nativeJsonDomTypes, nativeFormDomView } from "./chunk-MILB6EIB-part7.js";
import { validateDataListFieldRules, FieldRulesError } from "./chunk-MILB6EIB-part9.js";
import { dataReportOutputLayout, filterKey } from "./chunk-MILB6EIB-part5.js";


// dist/contracts/native-form-report.generated.js
var pins = {
  "task": "T22",
  "date": "2026-11-07",
  "endpoint": "disabled:test-endpoint",
  "connector": "yeeflow_mcp",
  "applicationId": "2115949048789471233",
  "contract": {
    "Type": "FormNewReport",
    "PayloadProperty": "detail",
    "PayloadType": "FormNewReportPackageInfo",
    "Schema": {
      "Type": "object",
      "Properties": {
        "Model": {
          "Type": "object",
          "Properties": {
            "ID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID generated using the Snowflake algorithm."
            },
            "DefKey": {
              "Type": "string",
              "Format": "String"
            },
            "Name": {
              "Type": "string",
              "Format": "String"
            },
            "Description": {
              "Type": "string",
              "Format": "String"
            },
            "Attr": {
              "Type": "string",
              "Format": "String"
            },
            "Settings": {
              "Type": "string",
              "Format": "String"
            }
          },
          "Description": "Form report definition and settings."
        },
        "List": {
          "Type": "object",
          "Properties": {
            "ListID": {
              "Type": "string",
              "Format": "Int64",
              "Description": "ID generated using the Snowflake algorithm."
            },
            "Title": {
              "Type": "string",
              "Format": "String"
            },
            "Description": {
              "Type": "string",
              "Format": "String"
            },
            "Status": {
              "Type": "number",
              "Format": "Int32"
            },
            "IsItemPerm": {
              "Type": "boolean"
            },
            "IsVerRecord": {
              "Type": "boolean"
            },
            "HasComment": {
              "Type": "boolean"
            },
            "IconUrl": {
              "Type": "string",
              "Format": "String"
            },
            "TableCode": {
              "Type": "string",
              "Format": "String"
            },
            "Ext1": {
              "Type": "string",
              "Format": "String"
            },
            "Ext2": {
              "Type": "string",
              "Format": "String"
            },
            "Ext3": {
              "Type": "string",
              "Format": "String"
            },
            "Type": {
              "Type": "number",
              "Format": "Int32"
            },
            "Flags": {
              "Type": "number",
              "Format": "Int32"
            },
            "LayoutView": {
              "Type": "string",
              "Format": "String"
            },
            "Perms": {
              "Type": "array",
              "Items": {
                "Type": "object",
                "Properties": {
                  "Perm": {
                    "Type": "number",
                    "Format": "Int32",
                    "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage."
                  },
                  "PermType": {
                    "Type": "number",
                    "Format": "Int32",
                    "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group."
                  },
                  "PermObjID": {
                    "Type": "string",
                    "Format": "Int64",
                    "Description": "ID of the permission subject identified by PermType."
                  }
                }
              }
            },
            "AdvancePerms": {
              "Type": "array",
              "Items": {
                "Type": "object",
                "Properties": {
                  "Perm": {
                    "Type": "number",
                    "Format": "Int32",
                    "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage, 8 = Create, 16 = Edit, 32 = Delete, 64 = Export, 128 = Import."
                  },
                  "PermType": {
                    "Type": "number",
                    "Format": "Int32",
                    "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group, 999 = Custom field."
                  },
                  "PermObjID": {
                    "Type": "string",
                    "Format": "String",
                    "Description": "ID of the permission subject; use the custom field identifier when PermType is 999."
                  }
                }
              }
            },
            "Items": {
              "Type": "object",
              "AdditionalProperties": {
                "Type": "object",
                "AdditionalProperties": {
                  "Type": "string",
                  "Format": "String"
                }
              },
              "Description": 'Initial list data in the format { "itemId": { "fieldName": "fieldValue" } }; complex field values may be JSON strings.'
            }
          },
          "Description": "List definition and settings."
        },
        "Fields": {
          "Type": "array",
          "Items": {
            "Type": "object",
            "Properties": {
              "ListID": {
                "Type": "string",
                "Format": "Int64"
              },
              "FieldID": {
                "Type": "string",
                "Format": "Int64",
                "Description": "ID generated using the Snowflake algorithm."
              },
              "FieldName": {
                "Type": "string",
                "Format": "String",
                "Description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1."
              },
              "FieldType": {
                "Type": "string",
                "Format": "String",
                "Description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime."
              },
              "FieldIndex": {
                "Type": "number",
                "Format": "Int32",
                "Description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1."
              },
              "DisplayName": {
                "Type": "string",
                "Format": "String",
                "Description": "Unique user-facing field name within the list."
              },
              "InternalName": {
                "Type": "string",
                "Format": "String",
                "Description": "Unique field identifier within the list, used by APIs, queries, and mappings."
              },
              "Type": {
                "Type": "string",
                "Format": "String",
                "Description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number."
              },
              "Status": {
                "Type": "number",
                "Format": "Int32"
              },
              "Category": {
                "Type": "number",
                "Format": "Int32"
              },
              "DefaultValue": {
                "Type": "string",
                "Format": "String"
              },
              "Rules": {
                "Type": "string",
                "Format": "String"
              },
              "IsSort": {
                "Type": "boolean"
              },
              "IsSystem": {
                "Type": "boolean"
              },
              "IsUnique": {
                "Type": "boolean"
              },
              "Ext1": {
                "Type": "string",
                "Format": "String"
              },
              "Ext2": {
                "Type": "string",
                "Format": "String"
              },
              "Ext3": {
                "Type": "string",
                "Format": "String"
              }
            }
          },
          "Description": "Field definitions belonging to the list."
        },
        "Layouts": {
          "Type": "array",
          "Items": {
            "Type": "object",
            "Properties": {
              "ListID": {
                "Type": "string",
                "Format": "Int64"
              },
              "LayoutID": {
                "Type": "string",
                "Format": "Int64",
                "Description": "ID generated using the Snowflake algorithm."
              },
              "Type": {
                "Type": "number",
                "Format": "Int32"
              },
              "Title": {
                "Type": "string",
                "Format": "String"
              },
              "LayoutView": {
                "Type": "string",
                "Format": "String"
              },
              "Ext1": {
                "Type": "string",
                "Format": "String"
              },
              "Ext2": {
                "Type": "string",
                "Format": "String"
              },
              "Ext3": {
                "Type": "string",
                "Format": "String"
              },
              "IsDefault": {
                "Type": "boolean"
              },
              "IsItemPerm": {
                "Type": "boolean"
              },
              "Perms": {
                "Type": "array",
                "Items": {
                  "Type": "object",
                  "Properties": {
                    "Perm": {
                      "Type": "number",
                      "Format": "Int32",
                      "Description": "Permission flags: 1 = Read, 2 = Write, 4 = Manage."
                    },
                    "PermType": {
                      "Type": "number",
                      "Format": "Int32",
                      "Description": "Permission subject type: 1 = User, 2 = Organization, 3 = Group."
                    },
                    "PermObjID": {
                      "Type": "string",
                      "Format": "Int64",
                      "Description": "ID of the permission subject identified by PermType."
                    }
                  }
                }
              },
              "LayoutInResources": {
                "Type": "array",
                "Items": {
                  "Type": "object",
                  "Properties": {
                    "ID": {
                      "Type": "string",
                      "Format": "Int64",
                      "Description": "ID generated using the Snowflake algorithm."
                    },
                    "RefId": {
                      "Type": "string",
                      "Format": "Int64"
                    },
                    "Resource": {
                      "Type": "string",
                      "Format": "String"
                    }
                  }
                }
              }
            }
          },
          "Description": "Layout definitions belonging to the list."
        }
      },
      "Required": [
        "Fields"
      ]
    }
  },
  "contractHash": "0d74fd263f0714d71efd1dbab328313479b5d53c94c9d329b9f1416038c8b011",
  "tools": {
    "appbuilder_component_contract": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_contract(args: { componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ PayloadProperty: string | null; PayloadType: string | null; Schema: unknown; Type: string | null; }>>; };',
      "declarationHash": "b1e480d9c33e9f97f0f56c34715c841e8c60a811c63f709db163da2f09d185d5"
    },
    "appbuilder_component_list": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_list(args: { applicationId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: Array<{\n  // Component ID.\n  ID?: string;\n  // Component name.\n  Name?: string | null;\n}> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };',
      "declarationHash": "d6aa221bb72ee8de59d7be4daeb554ce22eb8313f3c023d12a09e3abfebadee5"
    },
    "appbuilder_component_save": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_save(args: {\n  applicationId: string;\n  componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService";\n  deleteMissing?: boolean;\n  // Component definition. Fields must be a non-empty array for DataList, Document, FormNewReport, and DataReport.\n  detail: { [key: string]: unknown; };\n}): Promise<CallToolResult<{ Data?: boolean; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };',
      "declarationHash": "83efc9d1e81cd459b1dc33c742a6860802cf24e774111dd093c757cad8e0c276"
    },
    "appbuilder_component_get": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_get(args: { applicationId: string; componentId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: unknown; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };',
      "declarationHash": "eb3aaefa77542e5e4c6cd86ccfa60b908e674542cb882e2e284afa9e14213d9e"
    },
    "appbuilder_workflow_metadata_get": {
      "declaration": "declare const tools: { mcp__yeeflow_mcp__appbuilder_workflow_metadata_get(args: { applicationId: string; key: string; }): Promise<CallToolResult<{ AppId: number; Forms: Array<{ Id: string | null; Name: string | null; Type: number; }> | null; Key: string | null; ListId: string | null; ListSetId: string | null; Name: string | null; ProcessModelId: string | null; Published: boolean; Variables: unknown; WorkflowType: number; WorkflowTypeName: string | null; }>>; };",
      "declarationHash": "96d3b7f310cfe36e35349d1840bf2188f6bbb70b505c7e7a4a2f1bad2442a17a"
    },
    "appbuilder_list_object_write": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_list_object_write(args: { applicationId: string; input: { Definition?: { Layout?: { Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; IsDefault?: boolean; IsItemPerm?: boolean; LayoutID?: string; LayoutInResources?: Array<{ ID?: string; RefId?: string; Resource?: string | null; }> | null; LayoutView?: string | null; ListID?: string; Perms?: Array<{ Perm?: number; PermObjID?: string; PermType?: number; }> | null; Title?: string | null; Type?: number; } | null; Notification?: { CategoryID?: string | null; Content?: string | null; From?: string | null; ID?: string; ListID?: string; Receiver?: string | null; Rules?: string | null; SendType?: number; Status?: number; Subject?: string | null; Title?: string | null; Type?: number; } | null; PublicForm?: { Code?: string | null; Desc?: string | null; Ext?: string | null; ID?: string; ListID?: string; Name?: string | null; RefId?: string; Resource?: string | null; Status?: number; Type?: number; } | null; WorkflowBundle?: { Mapping?: { DefKey?: string | null; Ext1?: string | null; Ext2?: string | null; Ext3?: string | null; FieldName?: string | null; ID?: string; ListID?: string; Method?: number; Setting?: string | null; Title?: string | null; } | null; Triggers?: Array<{ CategoryID?: string | null; Content?: string | null; From?: string | null; ID?: string; ListID?: string; Receiver?: string | null; Rules?: string | null; SendType?: number; Status?: number; Subject?: string | null; Title?: string | null; Type?: number; }> | null; Workflow?: { AppID?: number; Category?: string | null; DefResource?: string | null; DefResourceID?: string; Deployed?: boolean; DeployedDefID?: string; Description?: string | null; Ext?: string | null; IsItemPerm?: boolean; Key?: string | null; ListID?: string; Name?: string | null; NoRule?: { AutoIncrement?: number; CustomLength?: number; Prefix?: string | null; StartIndex?: number; } | null; Perms?: Array<{ Perm?: number; PermObjID?: string; PermType?: number; }> | null; ProcModelID?: string; Settings?: string | null; Status?: number; WorkflowType?: number; } | null; } | null; } | null; DeleteIds?: Array<string> | null; Mode: "Create" | "Update" | "Delete"; ObjectId?: string | null; }; kind: "View" | "Form" | "Notification" | "WorkflowBundle" | "PublicForm"; listId: string; }): Promise<CallToolResult<{\n  Data?: boolean;\n  Message?: string | null;\n  // Only populated after a successful save and identity/existence read-back. Does not assert full definition equivalence.\n  Receipt?: { Deleted: boolean; DeletedIds?: Array<string> | null; Kind: string | null; ListId: string | null; ObjectIds: Array<string> | null; } | null;\n  Status?: number;\n  TotalCount?: number | null;\n}>>; };',
      "declarationHash": "51c38de3645de33ec80b06fe5bbcf0f74ad77b1bd3de7bb0b648d61dffc41a3a"
    }
  },
  "release": {
    "formatVersion": "1.0",
    "resourceVersion": "historical-08aad8b2510aa7c4c611d71382a87e72b3016864a68d05d8ab83ab7af596f85e",
    "packageSha256": "d96c99f46bc2426e094052de647ea21e544a37a2670915012148d2d2a6610efd",
    "manifestSha256": "331ef826ce3887fd83eea7e05f0a183813542fe776554371308dbb4252e554f2",
    "sourceRevision": "7f71dc894d2e515d53452dc357840b1602eb665b",
    "sdkVersion": "0.1.0",
    "protocolVersion": "1.0"
  },
  "resourceHashes": {
    "samples/workflow/formreport/canonical.json": "20c06ae48e6987a844fe09210bd9f2edae56b9fca6448ac756a109760f28b262",
    "samples/workflow/formreport/fields/boolean-switch.json": "2a183c9ae5f77872d7fe9dd2807affd241cb7130e4525d2ed96e55d1955396c7",
    "samples/workflow/formreport/fields/date-datepicker.json": "aa85ecf9af3754842ff136b42356ddd57b05aaf0434b380827fbc4040e38dad0",
    "samples/workflow/formreport/fields/number-input_number.json": "9da753ad9867a2c3da9d8b15733bcddf522a485cb8c5eea191a52a3e11152ddf",
    "samples/workflow/formreport/fields/text-input.json": "4311348f4d07aec865a6593bd3ad4a31e99ae0c7b420d09e744c4e115bf30906",
    "schemas/workflow/formreport/fields/schema.json": "50e28f08a391647eb7d32cb6e789f824cff6e8a8dd19f026ac1925eccf88502d",
    "schemas/workflow/formreport/filters/schema.json": "329d36e587ea457b5f9103261bbc82ab3c9a01a7695a184432aeac68f6f10d0a",
    "schemas/workflow/formreport/schema.json": "f865aaaba17058d08558de800b33653895239e8b2ef6c63668cf6b2919ecb1bb",
    "schemas/workflow/variables/schema.json": "ccea5f4ee60955f693b00b9a543bfc478e9dbc1bc1277ce83e34b0337978cf7e"
  },
  "saveSemantics": {
    "granularity": "FormNewReportPackageInfo",
    "ordinaryListChildWrites": false,
    "safeDraft": "unconfirmed",
    "formalIdentityReceipt": "unconfirmed",
    "authorizedSource": "unavailable"
  }
};
var native_form_report_generated_default = pins;

// dist/core/domains/form-report/real-source.js
var same16 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
deepFreeze(native_form_report_generated_default.contract);
var REAL_SOURCE_FORM_REPORT_REQUIREMENTS = FORM_REPORT_RESOURCE_REQUIREMENTS;
function projectReportVariables(raw3) {
  const variables6 = structuredClone(object(raw3, "Variables"));
  if (!Object.hasOwn(variables6, "tempVars"))
    variables6.tempVars = [];
  if (Array.isArray(variables6.basic))
    for (const item3 of variables6.basic) {
      const field3 = object(item3, "Variables/basic");
      if (field3.type === "lookup" && field3.value && typeof field3.value === "object" && !Array.isArray(field3.value)) {
        const value3 = object(field3.value, "Variables/basic/value");
        if (typeof value3.AppID === "string" && /^[1-9]\d*$/.test(value3.AppID) && Number.isSafeInteger(Number(value3.AppID)))
          value3.AppID = Number(value3.AppID);
      }
    }
  return variables6;
}
function validateRealSourceFormReportResources(resources3) {
  validateFormReportResources(resources3);
}
function mcpBody(value3, path) {
  const raw3 = object(value3, path);
  const b = object(raw3.structuredContent, path + "/structuredContent");
  requireValue(!raw3.isError && Array.isArray(raw3.content) && raw3.content.length === 1, "ReportMetadataUnavailable", path);
  const block = object(raw3.content[0], path + "/content");
  requireValue(block.type === "text" && typeof block.text === "string" && same16(JSON.parse(block.text), b), "ReportMetadataRepresentationMismatch", path);
  return b;
}
function formReportSourceAppId(resources3, metadata5) {
  validateRealSourceFormReportResources(resources3);
  const b = mcpBody(metadata5, "sourceMetadata");
  requireValue(Number.isInteger(b.AppId) && Number(b.AppId) > 0 && Number(b.AppId) <= 999, "ReportRealSourceBindingMismatch", "AppId");
  return b.AppId;
}
function fixedFormReportSource(resources3, metadata5) {
  validateRealSourceFormReportResources(resources3);
  const b = mcpBody(metadata5, "sourceMetadata");
  requireValue(Number.isInteger(b.AppId) && Number(b.AppId) > 0 && b.WorkflowType === 2 && typeof b.Published === "boolean" && Array.isArray(b.Forms), "ReportRealSourceBindingMismatch", "metadata");
  requireValue(b.Published, "FormReportSourceUnpublished", "metadata.Published");
  const forms = b.Forms.map((raw3) => {
    const f = object(raw3, "Forms");
    return { id: f.Id, name: f.Name, type: f.Type };
  });
  const variables6 = projectReportVariables(b.Variables);
  const source3 = {
    kind: "ApprovalReportSource",
    identity: { applicationId: b.ListSetId, listSetId: b.ListSetId, workflowId: b.ProcessModelId, key: b.Key, workflowType: 2 },
    proof: "McpSavedApprovalMetadata",
    schemaHash: sha256(contentDigest(canonicalJson({ variables: variables6, forms }))),
    variables: variables6,
    forms
  };
  validateFormReportSource(source3, { applicationId: source3.identity.applicationId, listSetId: source3.identity.listSetId }, resources3);
  return deepFreeze(source3);
}
function realSourceFormReportSchema(resources3) {
  validateRealSourceFormReportResources(resources3);
  return native_form_report_generated_default.contract.Schema;
}
function prepareRealSourceFormReport(preparation, resources3) {
  assertJson(preparation);
  exact(preparation, ["kind", "input"], [], "preparation");
  requireValue(["RealSourceCreate", "RealSourceUpdate"].includes(preparation.kind), "ReportRealPreparationMismatch", "preparation");
  object(preparation.input, "input");
  if (preparation.kind === "RealSourceUpdate")
    object(preparation.input.createInput, "createInput");
  const createInput = preparation.kind === "RealSourceCreate" ? preparation.input : preparation.input.createInput;
  exact(createInput, ["target", "name", "description", "selections", "subListId", "fieldIds", "viewId", "sourceMetadata"], ["filters", "views"], "createInput");
  object(createInput.target, "target");
  const source3 = fixedFormReportSource(resources3, createInput.sourceMetadata), fixedResources = [...resources3];
  requireValue(createInput.target.applicationId === source3.identity.applicationId && createInput.target.listSetId === source3.identity.listSetId && createInput.target.reportId !== source3.identity.applicationId, "ReportRealSourceBindingMismatch", "target");
  const { sourceMetadata: _metadata, ...intent3 } = createInput;
  const created = prepareFormReport({ ...intent3, source: source3, resources: fixedResources });
  if (preparation.kind === "RealSourceCreate") {
    const { baseline: _baseline, ...result3 } = created;
    return deepFreeze(result3);
  }
  exact(preparation.input, ["createInput", "baseline", "edits"], [], "update");
  return prepareLocalFormReportUpdate({
    target: createInput.target,
    source: source3,
    baseline: { definition: created.definition, sourceIdentity: source3.identity, sourceSchemaHash: source3.schemaHash, proof: "LocalPreparedParent" },
    edits: preparation.input.edits,
    resources: fixedResources
  });
}

// dist/core/domains/form-report/draft.js
var FORM_REPORT_DRAFT_REQUIREMENTS = REAL_SOURCE_FORM_REPORT_REQUIREMENTS;
function validateFormReportDraftResources(resources3) {
  validateRealSourceFormReportResources(resources3);
  return [...resources3];
}
var FORM_REPORT_STATUS_REPAIR_REQUIREMENTS = FORM_REPORT_DRAFT_REQUIREMENTS;
function validateFormReportStatusRepairResources(resources3) {
  const original = validateFormReportDraftResources(resources3);
  const schema4 = JSON.parse(requireFixedResource(resources3, "schemas/workflow/formreport/schema.json", "Schema").content);
  requireValue(schema4.properties?.listInfo?.properties?.Status?.const === 1, "ReportRepairContractMismatch", "listInfo/Status");
  return original;
}

// dist/core/domains/list/native-filter-literal-operands.js
var nativeFilterLiteralOperandsErrorMessage = "This filter currently supports fixed literal right operands only. Expression operands and Formula delegation are disabled; request a fixed-value requirement instead of substituting a constant.";
var reject = () => {
  throw new NativeJsonValueError("ArgumentException", nativeFilterLiteralOperandsErrorMessage);
};
function containsTokens(value3) {
  if (value3.valueKind === "Array") {
    for (const child2 of value3.enumerateArray())
      if (containsTokens(child2))
        return true;
  } else if (value3.valueKind === "Object") {
    if (value3.tryGetProperty("type")?.valueKind === "String")
      return true;
    for (const property7 of value3.enumerateObject())
      if (containsTokens(property7.value))
        return true;
  }
  return false;
}
function validatePlanValue(value3) {
  if (value3.valueKind === "Array")
    for (const item3 of value3.enumerateArray())
      validatePlanValue(item3);
  else if (value3.valueKind === "Object")
    for (const property7 of value3.enumerateObject()) {
      if (property7.name === "formulaRef" && property7.value.valueKind !== "Null" || property7.name === "value" && containsTokens(property7.value))
        reject();
      validatePlanValue(property7.value);
    }
}
function validateNativeFilterLiteralPlan(artifact) {
  if (artifact.Formulas === null)
    throw new NativeFilterNullReferenceError();
  if (artifact.Formulas.size > 0)
    reject();
  validatePlanValue(new NativeJsonElement(serializeNativeJson(artifact.Plan, nativeFilterPlanJsonType, nativeFilterJsonOptions)));
}
function validateNativeFilterLiteralConditions(conditions) {
  for (const condition of conditions.enumerateArray()) {
    const nested2 = condition.tryGetProperty("conditions");
    if (nested2 !== void 0)
      validateNativeFilterLiteralConditions(nested2);
    const right = condition.tryGetProperty("right");
    if (condition.tryGetProperty("showCus")?.valueKind === "False" || right !== void 0 && containsTokens(right))
      reject();
  }
}

// dist/core/domains/data-report/routing.js
var length = (s) => Math.abs(s.start.x - s.end.x) + Math.abs(s.start.y - s.end.y);
var vertical = (s) => s.start.x === s.end.x;
var same17 = (a, b) => a.x === b.x && a.y === b.y;
var between = (p, a, b) => (a.x === p.x && p.x === b.x || a.y === p.y && p.y === b.y) && p.x >= Math.min(a.x, b.x) && p.x <= Math.max(a.x, b.x) && p.y >= Math.min(a.y, b.y) && p.y <= Math.max(a.y, b.y);
function normalize2(points) {
  const result3 = [];
  for (const point of points) {
    if (result3.length && same17(result3.at(-1), point))
      continue;
    while (result3.length >= 2 && between(result3.at(-1), result3.at(-2), point))
      result3.pop();
    result3.push(point);
  }
  return result3;
}
var intersects = (s, b) => vertical(s) ? s.start.x > b.x && s.start.x < b.right && Math.max(s.start.y, s.end.y) > b.y && Math.min(s.start.y, s.end.y) < b.bottom : s.start.y > b.y && s.start.y < b.bottom && Math.max(s.start.x, s.end.x) > b.x && Math.min(s.start.x, s.end.x) < b.right;
var anchor = (b, next) => next.x === b.center.x ? { x: next.x, y: next.y < b.center.y ? b.y : b.bottom } : { x: next.x < b.center.x ? b.x : b.right, y: b.center.y };
function safe(source3, target6, vertices, boxes) {
  if (vertices.some((p) => boxes.some((b) => p.x > b.x && p.x < b.right && p.y > b.y && p.y < b.bottom)))
    return void 0;
  const path = [source3.center, ...vertices, target6.center], segments2 = path.slice(1).map((end, i) => ({ start: path[i], end })).filter((s) => length(s) > 0);
  if (!segments2.length || segments2.some((s) => s.start.x !== s.end.x && s.start.y !== s.end.y))
    return void 0;
  segments2[0] = { ...segments2[0], start: anchor(source3, segments2[0].end) };
  segments2[segments2.length - 1] = { ...segments2.at(-1), end: anchor(target6, segments2.at(-1).start) };
  return segments2.some((s) => boxes.some((b) => intersects(s, b))) ? void 0 : segments2;
}
function native(source3, target6, fanOut, fanIn, boxes) {
  if (source3.center.x === target6.center.x || source3.center.y === target6.center.y)
    return safe(source3, target6, [], boxes);
  if (target6.x <= source3.right)
    return void 0;
  const v = [{ x: source3.center.x, y: target6.center.y }], h = [{ x: target6.center.x, y: source3.center.y }];
  if (fanOut > 1 && fanIn === 1)
    return safe(source3, target6, v, boxes);
  if (fanIn > 1 && fanOut === 1)
    return safe(source3, target6, h, boxes);
  const vs = safe(source3, target6, v, boxes), hs = safe(source3, target6, h, boxes);
  return vs && hs ? [...vs, ...hs] : void 0;
}
function* candidates(source3, target6, rows5, columns) {
  const start = source3.center, end = target6.center;
  if (start.x === end.x || start.y === end.y)
    yield [];
  yield [{ x: start.x, y: end.y }];
  yield [{ x: end.x, y: start.y }];
  for (const y of rows5) {
    yield [{ x: start.x, y }, { x: end.x, y }];
    const sourceX = source3.right + 36, targetX = target6.x - 36;
    yield [{ x: sourceX, y: start.y }, { x: sourceX, y }, { x: targetX, y }, { x: targetX, y: end.y }];
    yield [{ x: start.x, y }, { x: targetX, y }, { x: targetX, y: end.y }];
    yield [{ x: sourceX, y: start.y }, { x: sourceX, y }, { x: end.x, y }];
  }
  for (const x of columns)
    yield [{ x, y: start.y }, { x, y: end.y }];
}
function conflict(first2, second) {
  const fv = vertical(first2), sv = vertical(second);
  if (fv !== sv) {
    const v = fv ? first2 : second, h = fv ? second : first2;
    return v.start.x > Math.min(h.start.x, h.end.x) && v.start.x < Math.max(h.start.x, h.end.x) && h.start.y > Math.min(v.start.y, v.end.y) && h.start.y < Math.max(v.start.y, v.end.y) ? 1 : 0;
  }
  if (fv ? first2.start.x !== second.start.x : first2.start.y !== second.start.y)
    return 0;
  const coordinate = fv ? "y" : "x";
  return Math.max(0, Math.min(Math.max(first2.start[coordinate], first2.end[coordinate]), Math.max(second.start[coordinate], second.end[coordinate])) - Math.max(Math.min(first2.start[coordinate], first2.end[coordinate]), Math.min(second.start[coordinate], second.end[coordinate])));
}
function readVertices(flow) {
  if (!Array.isArray(flow.vertices) || flow.vertices.some((p) => !p || Object.keys(p).length !== 2 || !Number.isFinite(p.x) || !Number.isFinite(p.y)))
    return void 0;
  return flow.vertices;
}
function routeCompleteDataReportGraph(resource8, existingResource) {
  const nodes2 = /* @__PURE__ */ new Map();
  for (const node3 of resource8.childshapes.filter((s) => s.stencil.id !== "SequenceFlow")) {
    const { x, y } = node3.position;
    nodes2.set(node3.id, { x, y, right: x + 230, bottom: y + 66, center: { x: x + 115, y: y + 33 } });
  }
  const boxes = [...nodes2.values()], flows = resource8.childshapes.filter((s) => s.stencil.id === "SequenceFlow");
  const outgoing = /* @__PURE__ */ new Map(), incoming = /* @__PURE__ */ new Map();
  for (const flow of flows) {
    outgoing.set(flow.source.id, (outgoing.get(flow.source.id) ?? 0) + 1);
    incoming.set(flow.target.id, (incoming.get(flow.target.id) ?? 0) + 1);
  }
  const fanOut = (id11) => outgoing.get(id11), fanIn = (id11) => incoming.get(id11);
  const existing = new Map(existingResource?.childshapes.filter((s) => s.stencil.id === "SequenceFlow").map((s) => [s.id, s]) ?? []);
  const occupied = [], pending = [];
  for (const flow of flows) {
    const old = existing.get(flow.id), source3 = nodes2.get(flow.source.id), target6 = nodes2.get(flow.target.id);
    const vertices = old && old.source.id === flow.source.id && old.target.id === flow.target.id ? readVertices(old) : void 0;
    const segments2 = vertices?.length ? safe(source3, target6, vertices, boxes) : void 0;
    if (segments2) {
      flow.vertices = structuredClone(vertices);
      occupied.push(...segments2);
    } else
      pending.push(flow);
  }
  for (const flow of [...pending]) {
    const segments2 = native(nodes2.get(flow.source.id), nodes2.get(flow.target.id), fanOut(flow.source.id), fanIn(flow.target.id), boxes);
    if (segments2) {
      flow.vertices = [];
      occupied.push(...segments2);
      pending.splice(pending.indexOf(flow), 1);
    }
  }
  const rows5 = [...new Set(boxes.flatMap((b) => [b.y - 36, b.bottom + 36]))].sort((a, b) => a - b), columns = [...new Set(boxes.flatMap((b) => [b.x - 36, b.right + 36]))].sort((a, b) => a - b);
  for (const flow of pending.sort((a, b) => Math.abs(nodes2.get(a.target.id).x - nodes2.get(a.source.id).x) - Math.abs(nodes2.get(b.target.id).x - nodes2.get(b.source.id).x))) {
    const source3 = nodes2.get(flow.source.id), target6 = nodes2.get(flow.target.id);
    const verticalFirst = fanOut(flow.source.id) > 1 && source3.center.y !== target6.center.y, horizontalFirst = !verticalFirst && fanIn(flow.target.id) > 1 && source3.center.y !== target6.center.y;
    let selected, bestDirection = Infinity, bestCost = Infinity;
    for (const points of candidates(source3, target6, rows5, columns)) {
      const vertices = normalize2(points), segments2 = safe(source3, target6, vertices, boxes);
      if (!segments2)
        continue;
      const direction = verticalFirst && !vertical(segments2[0]) || horizontalFirst && vertical(segments2[0]) ? 1 : 0;
      const cost = segments2.reduce((n3, s) => n3 + length(s), 0) + vertices.length * 20 + segments2.reduce((n3, s) => n3 + occupied.reduce((n4, o) => n4 + conflict(s, o), 0), 0) * 1e4;
      if (direction > bestDirection || direction === bestDirection && cost >= bestCost)
        continue;
      bestDirection = direction;
      bestCost = cost;
      selected = { vertices, segments: segments2 };
    }
    if (!selected)
      throw new DataReportValidationError(`Sequence Flow '${flow.id}' cannot be routed without crossing a component. Check component positions.`);
    flow.vertices = selected.vertices;
    occupied.push(...selected.segments);
  }
}

// dist/core/domains/data-report/layout.js
var fail5 = (message2) => {
  throw new DataReportValidationError(message2);
};
var object11 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var ordinal3 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
function text8(value3, property7, owner) {
  if (!object11(value3) || typeof value3[property7] !== "string" || !value3[property7].trim())
    return fail5(`Data Report ${owner} must contain non-empty ${property7}.`);
  return value3[property7];
}
function read3(root2) {
  if (!Array.isArray(root2.childshapes))
    fail5("Data Report Resource childshapes must be an array.");
  const nodes2 = [], flows = [], ids = /* @__PURE__ */ new Set();
  for (const [index3, shape2] of root2.childshapes.entries()) {
    if (!object11(shape2))
      fail5(`Data Report childshape at index ${index3} must be an object.`);
    const id11 = text8(shape2, "id", `childshape at index ${index3}`);
    if (ids.has(id11))
      fail5(`Data Report shape ID '${id11}' is duplicated.`);
    ids.add(id11);
    if (!object11(shape2.stencil))
      fail5(`Data Report shape '${id11}' must contain stencil.`);
    const type3 = text8(shape2.stencil, "id", `shape '${id11}' stencil`);
    if (type3 === "SequenceFlow") {
      for (const property7 of ["source", "target"])
        if (!object11(shape2[property7]))
          fail5(`Sequence Flow '${id11}' must contain ${property7}.`);
      flows.push({ id: id11, source: text8(shape2.source, "id", `Sequence Flow '${id11}' source`), target: text8(shape2.target, "id", `Sequence Flow '${id11}' target`) });
    } else
      nodes2.push({ id: id11, type: type3, index: index3, shape: shape2 });
  }
  if (!nodes2.length)
    fail5("Data Report graph must contain nodes.");
  const byId = new Map(nodes2.map((n3) => [n3.id, n3]));
  for (const flow of flows) {
    if (!byId.has(flow.source))
      fail5(`Sequence Flow '${flow.id}' source '${flow.source}' is not a node.`);
    if (!byId.has(flow.target))
      fail5(`Sequence Flow '${flow.id}' target '${flow.target}' is not a node.`);
    if (flow.source === flow.target)
      fail5(`Sequence Flow '${flow.id}' cannot connect a node to itself.`);
  }
  const outputs = nodes2.filter((n3) => n3.type === "output");
  if (outputs.length !== 1)
    fail5("Data Report graph must contain exactly one output node.");
  return { nodes: nodes2, flows, byId, output: outputs[0] };
}
function layout(graph) {
  const incoming = new Map(graph.nodes.map((n3) => [n3.id, []])), outgoing = new Map(graph.nodes.map((n3) => [n3.id, []]));
  for (const flow of graph.flows) {
    incoming.get(flow.target).push(flow.source);
    outgoing.get(flow.source).push(flow.target);
  }
  const ancestors = /* @__PURE__ */ new Set(), pending = [graph.output.id];
  while (pending.length) {
    const id11 = pending.pop();
    if (ancestors.has(id11))
      continue;
    ancestors.add(id11);
    pending.push(...incoming.get(id11));
  }
  const detached2 = graph.nodes.filter((n3) => !ancestors.has(n3.id)).map((n3) => n3.id);
  if (detached2.length)
    fail5("Every Data Report node must contribute to Data output. Disconnected: " + detached2.join(", "));
  const remaining = new Map([...incoming].map(([id11, values3]) => [id11, values3.length])), ready = graph.nodes.filter((n3) => remaining.get(n3.id) === 0).map((n3) => n3.id), topological = [];
  const compare = (a, b) => graph.byId.get(a).index - graph.byId.get(b).index || ordinal3(a, b);
  while (ready.length) {
    ready.sort(compare);
    const id11 = ready.shift();
    topological.push(id11);
    for (const target6 of [...outgoing.get(id11)].sort(compare)) {
      remaining.set(target6, remaining.get(target6) - 1);
      if (remaining.get(target6) === 0)
        ready.push(target6);
    }
  }
  if (topological.length !== graph.nodes.length)
    fail5("Data Report graph must be acyclic.");
  const distance = /* @__PURE__ */ new Map([[graph.output.id, 0]]);
  for (const id11 of [...topological].reverse()) {
    if (id11 === graph.output.id)
      continue;
    const values3 = outgoing.get(id11).filter((target6) => distance.has(target6)).map((target6) => distance.get(target6) + 1);
    if (values3.length)
      distance.set(id11, Math.max(...values3));
  }
  const maxDistance = Math.max(...distance.values()), rank = new Map([...distance].map(([id11, value3]) => [id11, maxDistance - value3])), layers = /* @__PURE__ */ new Map();
  for (const node3 of graph.nodes) {
    const index3 = rank.get(node3.id);
    layers.set(index3, [...layers.get(index3) ?? [], node3]);
  }
  const reorder = (neighbors, forward) => {
    const indexes = [...layers.keys()].sort((a, b) => forward ? a - b : b - a), order = new Map([...layers.values()].flatMap((layer) => layer.map((node3, i) => [node3.id, i])));
    for (const index3 of indexes) {
      const score = (node3) => {
        const values3 = neighbors.get(node3.id).filter((id11) => rank.get(id11) !== index3).map((id11) => order.get(id11));
        return values3.length ? values3.reduce((a, b) => a + b, 0) / values3.length : order.get(node3.id);
      };
      layers.get(index3).sort((a, b) => score(a) - score(b) || order.get(a.id) - order.get(b.id) || ordinal3(a.id, b.id));
      layers.get(index3).forEach((node3, i) => order.set(node3.id, i));
    }
  };
  for (let sweep = 0; sweep < 2; sweep++) {
    reorder(incoming, true);
    reorder(outgoing, false);
  }
  const maximumSize = Math.max(...[...layers.values()].map((v) => v.length)), positions = /* @__PURE__ */ new Map();
  for (const [index3, layer] of [...layers].sort(([a], [b]) => a - b)) {
    const startY = 100 + (maximumSize - layer.length) * 90;
    layer.forEach((node3, i) => positions.set(node3.id, { x: 100 + index3 * 350, y: startY + i * 180 }));
    if (layer.length <= 1)
      continue;
    const centerY = 100 + (maximumSize - 1) * 90;
    const rows5 = layer.map((node3) => incoming.get(node3.id).filter((source3) => rank.get(source3) === index3 - 1).map((source3) => positions.get(source3).y).sort((a, b) => Math.abs(a - positions.get(node3.id).y) - Math.abs(b - positions.get(node3.id).y) || Math.abs(a - centerY) - Math.abs(b - centerY) || a - b)[0] ?? positions.get(node3.id).y);
    if (rows5.some((row, i) => i > 0 && row - rows5[i - 1] < 180))
      continue;
    layer.forEach((node3, i) => positions.set(node3.id, { ...positions.get(node3.id), y: rows5[i] }));
  }
  return positions;
}
function sameTopology(current, existing) {
  if (current.nodes.length !== existing.nodes.length || current.flows.length !== existing.flows.length || current.nodes.some((n3) => existing.byId.get(n3.id)?.type !== n3.type))
    return false;
  const keys = (graph) => graph.flows.map((f) => f.source + "\0" + f.target).sort(ordinal3);
  const existingKeys = keys(existing);
  return keys(current).every((key2, i) => key2 === existingKeys[i]);
}
function layoutCompleteDataReportGraph(input2, existingResource) {
  if (!object11(input2))
    fail5("Data Report Resource must be an object. (Parameter 'resource')");
  const resource8 = structuredClone(input2);
  resource8.lineType ??= "rounded";
  const graph = read3(resource8);
  for (const node3 of graph.nodes.filter((n3) => n3.type === "input"))
    if (Array.isArray(node3.shape.properties?.fields)) {
      for (const field3 of node3.shape.properties.fields)
        if (object11(field3) && typeof field3.id === "string" && field3.id.trim())
          field3.source = node3.id + "#" + field3.id;
    }
  let positions, preservedRoot, preserve = false;
  if (existingResource?.trim()) {
    let parsed;
    try {
      parsed = JSON.parse(existingResource);
    } catch (error2) {
      if (!(error2 instanceof SyntaxError))
        throw error2;
    }
    if (object11(parsed)) {
      const existing = read3(parsed);
      preserve = sameTopology(graph, existing);
      if (preserve) {
        positions = new Map(existing.nodes.filter((n3) => n3.shape.position && Number.isFinite(n3.shape.position.x) && Number.isFinite(n3.shape.position.y)).map((n3) => [n3.id, n3.shape.position]));
        if (positions.size === graph.nodes.length)
          preservedRoot = parsed;
      }
    }
  }
  const generated = layout(graph);
  for (const node3 of graph.nodes)
    node3.shape.position = structuredClone(positions?.get(node3.id) ?? generated.get(node3.id));
  routeCompleteDataReportGraph(resource8, preservedRoot);
  return { resource: resource8, preservedExistingPositions: preserve && positions?.size === graph.nodes.length };
}

// dist/core/data-list-metadata-json.js
var string6 = { kind: "string" };
var boolean = { kind: "boolean" };
var int32 = { kind: "int32" };
var element2 = { kind: "json-element" };
var nullableElement = { kind: "json-element", nullable: true };
var object12 = (name, members2) => ({ kind: "object", name: "Akmii.AIBuilder.Engine.HostServices." + name, constructorParameters: true, members: members2 });
var member2 = (name, type3) => ({ name, type: type3 });
var array2 = (element18) => ({ kind: "array", element: element18 });
var field2 = object12("DataListFieldMetadata", [
  member2("FieldID", string6),
  member2("FieldName", string6),
  member2("InternalName", string6),
  member2("Type", string6),
  member2("DisplayName", string6),
  member2("IsUnique", boolean),
  member2("IsSystem", boolean),
  member2("ReadOnly", boolean),
  { ...member2("Rules", element2), defaultValue: new NativeJsonElement("{}") },
  { ...member2("DefaultValue", nullableElement), ignore: "null", constructorParameter: false }
]);
var view = object12("DataListViewIndexEntry", [
  member2("LayoutId", string6),
  member2("Title", string6),
  member2("IsDefault", boolean),
  member2("Url", string6),
  { ...member2("Type", int32), constructorParameter: false }
]);
var form = object12("DataListFormIndexEntry", [
  member2("LayoutId", string6),
  member2("Title", string6)
]);
var notification = object12("DataListNotificationIndexEntry", [
  member2("NotificationId", string6),
  member2("Title", string6),
  member2("MappingId", string6),
  { ...member2("Type", int32), constructorParameter: false },
  { ...member2("SendType", int32), constructorParameter: false },
  { ...member2("Status", int32), constructorParameter: false }
]);
var workflow2 = object12("DataListWorkflowIndexEntry", [
  member2("MappingId", string6),
  member2("WorkflowId", string6),
  member2("WorkflowKey", string6),
  member2("Title", string6)
]);
var publicForm = object12("DataListPublicFormIndexEntry", [
  member2("PublicFormId", string6),
  member2("Name", string6)
]);
var index = object12("DataListObjectIndex", [
  member2("Views", array2(view)),
  member2("Forms", array2(form)),
  member2("Notifications", array2(notification)),
  member2("Workflows", array2(workflow2)),
  member2("PublicForms", array2(publicForm))
]);
var metadata = object12("DataListMetadata", [
  member2("AppId", int32),
  member2("ListSetId", string6),
  member2("ListId", string6),
  member2("Title", string6),
  member2("Type", int32),
  member2("TypeName", string6),
  member2("ReadOnly", boolean),
  member2("Fields", array2(field2)),
  { ...member2("ObjectIndex", index), ignore: "null", constructorParameter: false },
  { ...member2("LayoutView", nullableElement), constructorParameter: false },
  { ...member2("IsVerRecord", boolean), constructorParameter: false }
]);
var nativeDataListMetadataJsonTypes = { DataListMetadata: metadata, DataListFieldMetadata: field2, DataListObjectIndex: index, DataListViewIndexEntry: view, DataListFormIndexEntry: form, DataListNotificationIndexEntry: notification, DataListWorkflowIndexEntry: workflow2, DataListPublicFormIndexEntry: publicForm };
var emptyFieldRules = new NativeJsonElement("{}");
function normalizeNativeDataListFieldRules(rules3) {
  return rules3.valueKind === "Undefined" || rules3.valueKind === "Null" ? emptyFieldRules : rules3;
}
function normalizeFieldRules(value3) {
  if (!value3 || typeof value3 !== "object" || Array.isArray(value3) || value3 instanceof NativeJsonElement || value3 instanceof NativeJsonDateTimeOffsetValue || value3 instanceof NativeJsonDecimalValue || value3 instanceof Map)
    return value3;
  if (!(value3.Rules instanceof NativeJsonElement))
    return value3;
  let rules3 = normalizeNativeDataListFieldRules(value3.Rules);
  return Object.defineProperty({ ...value3 }, "Rules", {
    enumerable: true,
    get: () => rules3,
    set: (next) => {
      rules3 = normalizeNativeDataListFieldRules(next);
    }
  });
}
function normalizeRules2(value3, type3) {
  if (type3 === "DataListFieldMetadata")
    return normalizeFieldRules(value3);
  if (type3 !== "DataListMetadata" || !value3 || typeof value3 !== "object" || Array.isArray(value3) || value3 instanceof NativeJsonElement || value3 instanceof NativeJsonDateTimeOffsetValue || value3 instanceof NativeJsonDecimalValue || value3 instanceof Map)
    return value3;
  return Array.isArray(value3.Fields) ? { ...value3, Fields: value3.Fields.map(normalizeFieldRules) } : value3;
}
function deserializeNativeDataListJson(text58, type3, options = "context") {
  return normalizeRules2(deserializeNativeJson(text58, nativeDataListMetadataJsonTypes[type3], options), type3);
}
function serializeNativeDataListJson(value3, type3, options = "context") {
  return serializeNativeJson(normalizeRules2(value3, type3), nativeDataListMetadataJsonTypes[type3], options);
}
function readNativeDataListMetadata(text58, options = "context") {
  return deserializeNativeDataListJson(text58, "DataListMetadata", options);
}
function writeNativeDataListMetadata(value3, options = "context") {
  return serializeNativeDataListJson(value3, "DataListMetadata", options);
}

// dist/core/domains/list/native-field-definition.js
var nativeDataListFieldDefinitionJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.DataListFieldDefinition",
  extensionData: "AdditionalProperties",
  members: [
    { name: "Type", type: { kind: "string" }, required: true },
    { name: "DisplayName", type: { kind: "string" }, required: true },
    { name: "FieldId", jsonName: "FieldID", type: { kind: "string" }, required: true },
    { name: "FieldName", type: { kind: "string" }, required: true },
    { name: "FieldType", type: { kind: "string" }, required: true },
    { name: "FieldIndex", type: { kind: "int32" } },
    { name: "InternalName", type: { kind: "string" }, required: true },
    { name: "IsFilter", type: { kind: "boolean" } },
    { name: "IsSystem", type: { kind: "boolean" } },
    { name: "IsUnique", type: { kind: "boolean" } },
    { name: "Status", type: { kind: "int32" } },
    { name: "Rules", type: { kind: "json-element" }, defaultValue: new NativeJsonElement("{}") },
    { name: "DefaultValue", type: { kind: "json-element", nullable: true }, ignore: "null" }
  ]
};
function readNativeDataListFieldDefinition(text58) {
  const field3 = deserializeNativeJson(text58, nativeDataListFieldDefinitionJsonType, "context");
  return normalizeNativeDataListFieldDefinition(field3);
}
function normalizeNativeDataListFieldDefinition(field3) {
  if (!field3)
    return null;
  if (field3.Rules.valueKind === "Undefined" || field3.Rules.valueKind === "Null")
    field3.Rules = new NativeJsonElement("{}");
  field3.AdditionalProperties ??= /* @__PURE__ */ new Map();
  return field3;
}
function writeNativeDataListFieldDefinition(field3) {
  return serializeNativeJson(field3, nativeDataListFieldDefinitionJsonType, "context");
}
function resolveNativeDataListFormField(fields2, reference) {
  if (reference === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const normalized = trimNativeFormText(reference);
  if (normalized.length === 0)
    throw new NativeChildRuntimeError("ArgumentException", "Each list field reference must be non-empty.");
  if (fields2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  const matches7 = [];
  for (const field3 of fields2) {
    if (field3 === null)
      throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
    if (field3.DisplayName === normalized || field3.InternalName === normalized || field3.FieldName === normalized || field3.FieldId === normalized)
      matches7.push(field3);
  }
  if (matches7.length === 0)
    throw new NativeChildRuntimeError("InvalidOperationException", `Data List field '${reference}' was not found in the trusted datalist Context Frame.`);
  if (matches7.length > 1)
    throw new NativeChildRuntimeError("InvalidOperationException", `Data List field reference '${reference}' is ambiguous; use InternalName or FieldName.`);
  return matches7[0];
}
function formRulesViews(node3, hashContext) {
  const Node2 = node3 ?? new NativeJsonDomObject(void 0, void 0, hashContext);
  return { Node: Node2, Element: Node2.underlyingElement ?? new NativeJsonElement("{}") };
}
function parseFormRulesViews(rules3, hashContext) {
  if (rules3.valueKind === "Object")
    return formRulesViews(NativeJsonDomNode.parse(rules3.getRawText(), void 0, {}, hashContext)?.asObject(), hashContext);
  if (rules3.valueKind === "String") {
    const text58 = rules3.getString();
    if (hasNativeFormText(text58)) {
      try {
        return formRulesViews(NativeJsonDomNode.parse(text58, void 0, {}, hashContext)?.asObject(), hashContext);
      } catch (error2) {
        if (!(error2 instanceof NativeJsonParseError))
          throw error2;
      }
    }
  }
  return formRulesViews(void 0, hashContext);
}
function parseNativeDataListFormRules(rules3, hashContext) {
  return parseFormRulesViews(rules3, hashContext).Node;
}
function workflowFieldControlMembers(field3, nextGuid, hashContext) {
  if (field3 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  const rules3 = parseFormRulesViews(field3.Rules, hashContext);
  return (function* () {
    yield { Name: "id", Type: "string", Value: nextGuid() };
    yield { Name: "type", Type: "string", Value: field3.Type };
    yield { Name: "label", Type: "string", Value: field3.DisplayName };
    yield { Name: "attrs", Type: "rules", Value: rules3 };
    yield { Name: "isListControl", Type: "boolean", Value: true };
    yield { Name: "identifier", Type: "string", Value: field3.FieldName };
    yield { Name: "InternalName", Type: "string", Value: field3.InternalName };
    yield { Name: "fieldID", Type: "string", Value: field3.FieldId };
    yield { Name: "binding", Type: "string", Value: "____customListFields_" + (field3.InternalName ?? "") };
  })();
}
function workflowFieldMemberNode(member8, hashContext) {
  return member8.Type === "rules" ? member8.Value.Node : NativeJsonDomValue.create(member8.Value, member8.Type === "boolean" ? nativeJsonDomTypes.boolean : nativeJsonDomTypes.string, void 0, hashContext);
}
function convertNativeDataListFieldToWorkflowFormControl(field3, nextGuid, hashContext) {
  const members2 = workflowFieldControlMembers(field3, nextGuid, hashContext);
  const control = new NativeJsonDomObject(void 0, void 0, hashContext);
  for (const member8 of members2)
    control.set(member8.Name, workflowFieldMemberNode(member8, hashContext));
  return control;
}
function nativeDataListWorkflowFieldControl(field3, id11) {
  const members2 = workflowFieldControlMembers(field3, () => id11), control = /* @__PURE__ */ new Map();
  for (const member8 of members2)
    control.set(member8.Name, member8.Type === "rules" ? member8.Value.Element : nativeFormDomView(workflowFieldMemberNode(member8)));
  return control;
}

// dist/core/domains/list/native-info-definition.js
var nativeDataListInfoDefinitionJsonType = {
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context.DataListInfoDefinition",
  constructorParameters: false,
  extensionData: "AdditionalProperties",
  members: [
    { name: "IsBreakInherit", type: { kind: "boolean", nullable: true }, ignore: "null" },
    { name: "ListId", jsonName: "ListID", type: { kind: "string" }, required: true },
    { name: "Title", type: { kind: "string" }, required: true },
    { name: "Description", type: { kind: "string" }, defaultValue: "" },
    { name: "Status", type: { kind: "int32" }, defaultValue: 1 },
    { name: "Flags", type: { kind: "int32" }, defaultValue: 1 },
    { name: "Type", type: { kind: "int32" }, defaultValue: 1 },
    { name: "LayoutView", type: { kind: "json-element" }, ignore: "default" },
    { name: "IsVerRecord", type: { kind: "boolean" } },
    { name: "HasComment", type: { kind: "boolean" } },
    { name: "IsItemPerm", type: { kind: "boolean" }, defaultValue: true }
  ]
};
function normalizeNativeDataListInfoDefinition(value3) {
  if (value3)
    value3.AdditionalProperties ??= /* @__PURE__ */ new Map();
  return value3;
}
function readNativeDataListInfoDefinition(text58) {
  return normalizeNativeDataListInfoDefinition(deserializeNativeJson(text58, nativeDataListInfoDefinitionJsonType, "context"));
}
function writeNativeDataListInfoDefinition(value3) {
  return serializeNativeJson(value3, nativeDataListInfoDefinitionJsonType, "context");
}

// dist/core/domains/list/native-context-frame.js
var string7 = { kind: "string" };
var int322 = { kind: "int32" };
var array3 = (element18) => ({ kind: "array", element: element18 });
var object13 = (name, members2, constructorParameters = false) => ({
  kind: "object",
  name: "Akmii.AIBuilder.Engine.Context." + name,
  members: members2,
  constructorParameters
});
var form2 = object13("AIDataListFormContextReference", [
  { name: "LayoutId", jsonName: "layoutId", type: string7 },
  { name: "Title", jsonName: "title", type: string7 }
], true);
var view2 = { ...form2, name: "Akmii.AIBuilder.Engine.Context.AIDataListViewContextReference" };
var publicForm2 = object13("AIDataListPublicFormContextReference", [
  { name: "Id", jsonName: "id", type: string7 },
  { name: "Name", jsonName: "name", type: string7 }
], true);
var notification2 = object13("AIDataListNotificationContextReference", [
  { name: "Id", jsonName: "id", type: string7 },
  { name: "Title", jsonName: "title", type: string7 },
  { name: "Type", jsonName: "type", type: int322 },
  { name: "Status", jsonName: "status", type: int322 }
], true);
var workflow3 = object13("AIDataListWorkflowContextReference", [
  { name: "Id", jsonName: "id", type: string7, ignore: "null" },
  { name: "Key", jsonName: "key", type: string7 },
  { name: "Name", jsonName: "name", type: string7 },
  { name: "Triggers", jsonName: "triggers", type: array3(notification2) },
  { name: "MappingIds", jsonName: "mappingIds", type: array3(string7), defaultValue: [], constructorParameter: false }
], true);
var frame = object13("AIListAgentContextFrame", [
  { name: "ListInfo", jsonName: "listInfo", type: nativeDataListInfoDefinitionJsonType, required: true },
  { name: "Fields", jsonName: "fields", type: array3(nativeDataListFieldDefinitionJsonType), defaultValue: [] },
  { name: "Forms", jsonName: "forms", type: array3(form2), defaultValue: [] },
  { name: "Views", jsonName: "views", type: array3(view2), defaultValue: [] },
  { name: "PublicForms", jsonName: "publicForms", type: array3(publicForm2), defaultValue: [] },
  { name: "Notifications", jsonName: "notifications", type: array3(notification2), defaultValue: [] },
  { name: "Workflows", jsonName: "workflows", type: array3(workflow3), defaultValue: [] }
]);
function readNativeListAgentContextFrame(text58) {
  const value3 = deserializeNativeJson(text58, frame, "context");
  if (value3)
    normalizeNativeDataListInfoDefinition(value3.ListInfo);
  if (value3?.Fields)
    for (const field3 of value3.Fields)
      normalizeNativeDataListFieldDefinition(field3);
  return value3;
}
function writeNativeListAgentContextFrame(value3) {
  return serializeNativeJson(value3, frame, "context");
}

// dist/core/domains/list/native-definition-projection.js
function nativeListObject(value3) {
  if (value3 == null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  return value3;
}
function nativeListEnumerable(source3) {
  if (source3 == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'source')", null, "source");
  return source3;
}
function singleNativeListSequence(source3, predicate) {
  const values3 = nativeListEnumerable(source3);
  if (predicate == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'predicate')", null, "predicate");
  let found = false, result3;
  for (const value3 of values3) {
    if (!predicate(value3))
      continue;
    if (found)
      throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains more than one matching element");
    found = true;
    result3 = value3;
  }
  if (!found)
    throw new NativeChildRuntimeError("InvalidOperationException", "Sequence contains no matching element");
  return result3;
}
function mapNativeListSequence(source3, select2) {
  const values3 = nativeListEnumerable(source3);
  return (function* () {
    for (const value3 of values3)
      yield select2(value3);
  })();
}
function anyNativeListSequence(source3, predicate) {
  const values3 = nativeListEnumerable(source3);
  if (predicate == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'predicate')", null, "predicate");
  for (const value3 of values3)
    if (predicate(value3))
      return true;
  return false;
}
function allNativeListSequence(source3, predicate) {
  const values3 = nativeListEnumerable(source3);
  if (predicate == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'predicate')", null, "predicate");
  for (const value3 of values3)
    if (!predicate(value3))
      return false;
  return true;
}
function filterSequence(source3, predicate) {
  const values3 = nativeListEnumerable(source3);
  return (function* () {
    for (const value3 of values3)
      if (predicate(value3))
        yield value3;
  })();
}
function distinctNativeListSequence(first2, second, key2) {
  const tail = nativeListEnumerable(second), seen = /* @__PURE__ */ new Set(), result3 = [];
  for (const sequence3 of [first2, tail])
    for (const value3 of sequence3) {
      const identity2 = key2(value3);
      if (!seen.has(identity2)) {
        seen.add(identity2);
        result3.push(value3);
      }
    }
  return result3;
}
function lookup(source3, key2) {
  const result3 = /* @__PURE__ */ new Map();
  for (const item3 of nativeListEnumerable(source3)) {
    const identity2 = key2(item3), values3 = result3.get(identity2);
    if (values3)
      values3.push(item3);
    else
      result3.set(identity2, [item3]);
  }
  return result3;
}
function createNativeDataListNotificationReference(value3) {
  const notification3 = nativeListObject(value3);
  return { Id: notification3.ID.toString(), Title: notification3.Title, Type: notification3.Type, Status: notification3.Status };
}
function nativeListAgentFrameFromDefinition(definition2) {
  if (definition2 == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'definition')", null, "definition");
  const notificationsByCategory = lookup(definition2.Notifications, (value3) => nativeListObject(value3).CategoryID);
  const mappingsByKey = lookup(definition2.ListFlowMappings, (value3) => nativeListObject(value3).DefKey);
  let frame3 = {
    ListInfo: definition2.ListInfo,
    Fields: definition2.Fields,
    Notifications: [...mapNativeListSequence(filterSequence(definition2.Notifications, (value3) => {
      const category3 = nativeListObject(value3).CategoryID;
      return category3 === null || category3 === 0n;
    }), createNativeDataListNotificationReference)],
    Workflows: [...mapNativeListSequence(definition2.Workflows, (value3) => {
      const workflow4 = nativeListObject(value3), mappings = mappingsByKey.get(workflow4.Key) ?? [];
      const triggers = (function* () {
        for (const mapping2 of mappings)
          yield* notificationsByCategory.get(nativeListObject(mapping2).ID) ?? [];
      })();
      return {
        Id: workflow4.Id,
        Key: workflow4.Key,
        Name: workflow4.Name,
        Triggers: [...mapNativeListSequence(triggers, createNativeDataListNotificationReference)],
        MappingIds: mappings.map((mapping2) => nativeListObject(mapping2).ID.toString())
      };
    })],
    Forms: [...mapNativeListSequence(definition2.Forms, (value3) => {
      const form4 = nativeListObject(value3);
      return { LayoutId: form4.LayoutId, Title: form4.Title };
    })],
    Views: [...mapNativeListSequence(definition2.Layouts, (value3) => {
      const view3 = nativeListObject(value3);
      return { LayoutId: view3.LayoutId, Title: view3.Title };
    })],
    PublicForms: [...mapNativeListSequence(definition2.PublicForms, (value3) => {
      const form4 = nativeListObject(value3);
      return { Id: form4.ID.toString(), Name: form4.Name };
    })]
  };
  const raw3 = nativeListObject(definition2.AdditionalProperties).get("objectIndex");
  const index3 = raw3 === void 0 ? null : deserializeNativeDataListJson(raw3.getRawText(), "DataListObjectIndex", "context");
  if (index3 !== null)
    frame3 = {
      ...frame3,
      Forms: distinctNativeListSequence(nativeListEnumerable(frame3.Forms), mapNativeListSequence(index3.Forms, (value3) => {
        const item3 = nativeListObject(value3);
        return { LayoutId: item3.LayoutId, Title: item3.Title };
      }), (value3) => nativeListObject(value3).LayoutId),
      Views: distinctNativeListSequence(nativeListEnumerable(frame3.Views), mapNativeListSequence(index3.Views, (value3) => {
        const item3 = nativeListObject(value3);
        return { LayoutId: item3.LayoutId, Title: item3.Title };
      }), (value3) => nativeListObject(value3).LayoutId),
      PublicForms: distinctNativeListSequence(nativeListEnumerable(frame3.PublicForms), mapNativeListSequence(index3.PublicForms, (value3) => {
        const item3 = nativeListObject(value3);
        return { Id: item3.PublicFormId, Name: item3.Name };
      }), (value3) => nativeListObject(value3).Id),
      Workflows: distinctNativeListSequence(nativeListEnumerable(frame3.Workflows), mapNativeListSequence(index3.Workflows, (value3) => {
        const item3 = nativeListObject(value3);
        return { Id: item3.WorkflowId, Key: item3.WorkflowKey ?? "", Name: item3.Title, Triggers: [], MappingIds: [item3.MappingId] };
      }), (value3) => nativeListObject(value3).Key)
    };
  return frame3;
}
var nativeListHasCompletedLayoutView = (layoutView) => layoutView.valueKind === "Object" && layoutView.tryGetProperty("children")?.valueKind === "Array";
function getRequiredNativeListAgentFrame(scope) {
  if (scope == null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'scope')", null, "scope");
  const frame3 = scope.Frames.find((item3) => nativeListObject(item3).Kind === "datalist");
  const data2 = frame3?.Data == null ? null : readNativeListAgentContextFrame(frame3.Data.getRawText());
  if (data2 === null)
    throw new NativeChildRuntimeError("AIExecutionStateException", "Data List Context Scope must contain a typed datalist Frame.", "AI_EXECUTION_INVALID_STATE");
  return data2;
}
function nativeDataListViewIndexFromLayouts(layouts) {
  return [...mapNativeListSequence(layouts, (value3) => {
    const layout2 = nativeListObject(value3), ext = layout2.Ext1, url = ext?.valueKind === "Object" ? ext.tryGetProperty("Url") : void 0;
    return {
      LayoutId: layout2.LayoutId,
      Title: layout2.Title,
      IsDefault: layout2.IsDefault,
      Url: url?.valueKind === "String" ? url.getString() : null,
      Type: layout2.Type
    };
  })];
}
function readNativeDataListViewIndex(definition2) {
  const loaded = nativeDataListViewIndexFromLayouts(nativeListObject(definition2).Layouts), raw3 = nativeListObject(definition2.AdditionalProperties).get("objectIndex");
  if (raw3 === void 0)
    return loaded;
  const index3 = deserializeNativeDataListJson(raw3.getRawText(), "DataListObjectIndex", "context");
  if (index3 === null)
    throw new NativeChildRuntimeError("InvalidDataException", "The List object index is invalid.");
  return distinctNativeListSequence(loaded, index3.Views, (value3) => nativeListObject(value3).LayoutId);
}
function concatNativeListSequence(first2, second) {
  if (first2 === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'first')", null, "first");
  if (second === null)
    throw new NativeChildRuntimeError("ArgumentNullException", "Value cannot be null. (Parameter 'second')", null, "second");
  return (function* () {
    yield* first2;
    yield* second;
  })();
}

// dist/core/domains/list/native-field-identity.js
var maximumIndexes = /* @__PURE__ */ new Map([["Bigint", 300], ["Text", 300], ["Bit", 50], ["Datetime", 100], ["Decimal", 200]]);
function maximum(fieldType2) {
  if (fieldType2 === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'key')", void 0, "key");
  const result3 = maximumIndexes.get(fieldType2);
  if (result3 === void 0)
    throw new NativeJsonValueError("InvalidOperationException", `Unsupported Data List FieldType '${fieldType2}'.`);
  return result3;
}
function createNativeDataListFieldName(fieldType2, fieldIndex) {
  const limit = maximum(fieldType2);
  if (fieldIndex < 1 || fieldIndex > limit)
    throw new NativeJsonValueError("InvalidOperationException", `Data List FieldType '${fieldType2}' allows FieldIndex values from 1 to ${limit}; received ${fieldIndex}.`);
  return `${fieldType2}${fieldIndex}`;
}
function getNextNativeDataListFieldIndex(fields2, fieldType2) {
  const limit = maximum(fieldType2), indexes = /* @__PURE__ */ new Set(), names3 = /* @__PURE__ */ new Set();
  if (fields2 === null)
    throw new NativeChildRuntimeError("NullReferenceException", "Object reference not set to an instance of an object.");
  for (const field3 of fields2) {
    names3.add(field3.FieldName);
    if (!field3.IsSystem && field3.FieldType === fieldType2 && field3.FieldIndex > 0)
      indexes.add(field3.FieldIndex);
  }
  for (let index3 = 1; index3 <= limit; index3++) {
    if (!indexes.has(index3) && !names3.has(createNativeDataListFieldName(fieldType2, index3)))
      return index3;
  }
  throw new NativeJsonValueError("InvalidOperationException", `Data List FieldType '${fieldType2}' has reached its maximum of ${limit} fields.`);
}

// dist/core/domains/report/native-backing-list.js
var presentation = { kind: "object", name: "ReportBackingListBuilder.LayoutView", members: [
  { name: "isViewDetail", type: { kind: "boolean" } },
  { name: "isExport", type: { kind: "boolean" } }
] };
function createCompleteNativeReportAttr(allowViewDetails, allowExport) {
  return serializeNativeJson({ isViewDetail: allowViewDetails, isExport: allowExport }, presentation, "default");
}
var NativeReportNullReferenceError = class extends Error {
  exceptionType = "NullReferenceException";
  constructor() {
    super("Object reference not set to an instance of an object.");
  }
};
function trim2(value3) {
  if (value3 === null)
    throw new NativeReportNullReferenceError();
  return trimBuilderWhitespace(value3);
}
function createCompleteNativeReportListInfo(reportId, name, description, reportType, allowViewDetails = true, existing = null) {
  if (existing !== null)
    return { ...existing, Title: trim2(name), Description: trim2(description), IsVerRecord: false, HasComment: false, IsItemPerm: true };
  return {
    AdditionalProperties: /* @__PURE__ */ new Map(),
    IsBreakInherit: null,
    ListId: reportId,
    Title: trim2(name),
    Description: trim2(description),
    Status: 1,
    Flags: 1,
    Type: reportType,
    LayoutView: new NativeJsonElement(createCompleteNativeReportAttr(allowViewDetails, true)),
    IsVerRecord: false,
    HasComment: false,
    IsItemPerm: true
  };
}
function createCompleteNativeReportTitle(nextId, internalName, displayName, rules3) {
  return {
    AdditionalProperties: /* @__PURE__ */ new Map(),
    Type: "input",
    DisplayName: displayName,
    FieldId: nextId(),
    FieldName: "Title",
    FieldType: "Text",
    FieldIndex: 0,
    InternalName: internalName,
    IsFilter: false,
    IsSystem: true,
    IsUnique: false,
    Status: 1,
    Rules: normalizeNativeDataListFieldRules(rules3),
    DefaultValue: null
  };
}
function createCompleteNativeReportBackingFields(nextId, title, outputFields, existingFields, getNextFieldIndex = getNextNativeDataListFieldIndex, createFieldName = createNativeDataListFieldName) {
  const created = [title];
  for (const output2 of outputFields) {
    if (output2.InternalName === title.InternalName) {
      created[0] = { ...created[0], Type: output2.Type, DisplayName: output2.DisplayName, Rules: normalizeNativeDataListFieldRules(output2.Rules) };
      continue;
    }
    const existing = existingFields?.find((field3) => {
      if (field3 === null)
        throw new NativeReportNullReferenceError();
      return field3.InternalName === output2.InternalName;
    });
    if (existing) {
      created.push({
        ...existing,
        Type: output2.Type,
        DisplayName: output2.DisplayName,
        FieldType: output2.FieldType,
        IsFilter: false,
        IsSystem: false,
        IsUnique: false,
        Status: 1,
        Rules: normalizeNativeDataListFieldRules(output2.Rules)
      });
      continue;
    }
    function* identities() {
      const seen = /* @__PURE__ */ new Set();
      for (const field3 of [...created, ...existingFields ?? []]) {
        if (field3 === null)
          throw new NativeReportNullReferenceError();
        if (seen.has(field3.FieldId))
          continue;
        seen.add(field3.FieldId);
        yield { FieldType: field3.FieldType, FieldIndex: field3.FieldIndex, IsSystem: field3.IsSystem, FieldName: field3.FieldName };
      }
    }
    const fieldIndex = getNextFieldIndex(identities(), output2.FieldType);
    created.push({
      AdditionalProperties: /* @__PURE__ */ new Map(),
      Type: output2.Type,
      DisplayName: output2.DisplayName,
      FieldId: nextId(),
      FieldName: createFieldName(output2.FieldType, fieldIndex),
      FieldType: output2.FieldType,
      FieldIndex: fieldIndex,
      InternalName: output2.InternalName,
      IsFilter: false,
      IsSystem: false,
      IsUnique: false,
      Status: 1,
      Rules: normalizeNativeDataListFieldRules(output2.Rules),
      DefaultValue: null
    });
  }
  return created;
}

// dist/core/domains/report/native-data-report-definition-support.js
var nativeDataReportSetDefinitionInputSchema = '{\n  "type":"object","additionalProperties":false,\n  "required":["name","description","schedule","resource"],\n  "properties":{\n    "name":{"type":"string","minLength":1,"pattern":"\\\\S"},\n    "description":{"type":"string"},\n    "schedule":{\n      "description":"All refresh settings, including notify, belong inside this object. Example: {\\"times\\":[\\"9:00AM\\"],\\"frequency\\":{\\"type\\":1,\\"value\\":[]},\\"notify\\":{\\"admin\\":true,\\"others\\":[]}}. Never put notify beside schedule.",\n      "type":"object","additionalProperties":false,\n      "required":["times","frequency","notify"],\n      "properties":{\n        "refresh":{"type":"boolean","description":"Automatic refresh switch; false retains the configured times and frequency. Omission preserves the legacy enabled default."},\n        "timeZone":{"type":"string","minLength":1,"pattern":"\\\\S","description":"Explicit refresh timezone Windows or IANA ID. Omit to retain the existing timezone or default to the merchant timezone on creation."},\n        "times":{\n          "type":"array","minItems":1,"uniqueItems":true,\n          "items":{"type":"string","pattern":"^(?:0?[1-9]|1[0-2]):[0-5][0-9](?:AM|PM)$"}\n        },\n        "frequency":{\n          "type":"object","additionalProperties":false,\n          "required":["type","value"],\n          "properties":{\n            "type":{"type":"integer","enum":[1,2]},\n            "value":{\n              "type":"array","uniqueItems":true,\n              "items":{"type":"string","enum":["0","1","2","3","4","5","6"]}\n            }\n          },\n          "allOf":[\n            {"if":{"properties":{"type":{"const":1}},"required":["type"]},"then":{"properties":{"value":{"maxItems":0}}}},\n            {"if":{"properties":{"type":{"const":2}},"required":["type"]},"then":{"properties":{"value":{"minItems":1}}}}\n          ]\n        },\n        "notify":{\n          "type":"object","additionalProperties":false,\n          "required":["admin","others"],\n          "properties":{\n            "admin":{"type":"boolean"},\n            "others":{\n              "type":"array","uniqueItems":true,\n              "items":{"type":"string","pattern":"^[0-9]+$"}\n            }\n          }\n        }\n      }\n    },\n    "resource":{"type":"object","description":"Complete logical Data Report Resource with exactly childshapes and lineType=rounded. Omit node position, SequenceFlow vertices and Data Source field source: the Tool deterministically derives persisted coordinates, obstacle-aware connector bends and Data Source self-lineage. Never pass generic nodes, edges, or flows properties. Pass an object, not a JSON string."}\n  }\n}';
var emptyType = { kind: "object", name: "System.Object", members: [] };
var nativeDataReportScheduleInputProjectionJsonType = { kind: "object", name: "DataReportSetDefinitionTool.BuildAsync.Schedule", members: [
  { name: "refresh", type: { kind: "boolean" } },
  { name: "timeZone", type: { kind: "string" } },
  { name: "times", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } },
  { name: "frequency", type: { kind: "object", name: "DataReportSetDefinitionTool.BuildAsync.Frequency", members: [{ name: "type", type: { kind: "int32" } }, { name: "value", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }] } },
  { name: "notify", type: { kind: "object", name: "DataReportSetDefinitionTool.BuildAsync.Notify", members: [{ name: "admin", type: { kind: "boolean" } }, { name: "others", type: { kind: "array", element: { kind: "string" }, collection: "System.Collections.Generic.IReadOnlyList`1" } }] } }
] };
function createNativeDataReportScheduleInputSchema(schemas, primitives) {
  return schemas.CreateLazy(() => {
    const root2 = NativeJsonDomNode.parse(nativeDataReportSetDefinitionInputSchema, void 0, {}, primitives.HashContext);
    return schemas.FromText(primitives.NodeToJsonString(nativeListObject(nativeListObject(nativeListObject(root2).get("properties")).get("schedule"))));
  });
}
var argument = (message2) => {
  throw new NativeChildRuntimeError("ArgumentException", message2);
};
var NativeDataReportDefinitionSupport = class {
  Backing;
  Schemas;
  Primitives;
  ScheduleInputSchema;
  constructor(Backing, Schemas, Primitives, ScheduleInputSchema) {
    this.Backing = Backing;
    this.Schemas = Schemas;
    this.Primitives = Primitives;
    this.ScheduleInputSchema = ScheduleInputSchema;
  }
  ExceptionIs(error2, family) {
    if (error2 instanceof NativeChildRuntimeError || error2 instanceof NativeJsonValueError || error2 instanceof NativeJsonSerializerError) {
      if (error2.exceptionType === family || family === "ArgumentException" && ["ArgumentNullException", "ArgumentOutOfRangeException"].includes(error2.exceptionType))
        return true;
    }
    return this.Primitives.ExceptionIs(error2, family);
  }
  CreateFields(outputFields, existingFields) {
    let existingTitle = null;
    if (existingFields !== null) {
      for (const field3 of existingFields)
        if (nativeListObject(field3).FieldName === "Title") {
          existingTitle = field3;
          break;
        }
    }
    let titleOutput = null;
    if (existingTitle === null)
      titleOutput = this.Backing.TitleOutput(outputFields);
    else
      for (const field3 of nativeListEnumerable(outputFields))
        if (nativeListObject(field3).Id === existingTitle.InternalName) {
          titleOutput = field3;
          break;
        }
    const p = this.Primitives, title = existingTitle ?? createCompleteNativeReportTitle(() => p.NextStringId(), titleOutput?.Id ?? "RequestTitle", titleOutput?.Name ?? "Request title", titleOutput === null ? p.SerializeToElement({}, emptyType, "default") : this.ResolveBackingRules("input", titleOutput.Rules));
    const created = createCompleteNativeReportBackingFields(() => p.NextStringId(), title, mapNativeListSequence(outputFields, (output2) => ({
      InternalName: nativeListObject(output2).Id,
      DisplayName: nativeListObject(output2).Name,
      Type: nativeListObject(output2).ControlType,
      FieldType: this.Backing.FieldType(nativeListObject(output2).ControlType),
      Rules: this.ResolveBackingRules(nativeListObject(output2).ControlType, nativeListObject(output2).Rules)
    })), existingFields);
    if (titleOutput === null)
      return created;
    const byId = p.ToOrdinalDictionary(created, (field3) => field3.InternalName);
    return [...mapNativeListSequence(outputFields, (output2) => p.DictionaryGet(byId, nativeListObject(output2).Id))];
  }
  ResolveBackingRules(controlType2, rules3) {
    const p = this.Primitives;
    if (rules3.valueKind !== "Object")
      return p.SerializeToElement({}, emptyType, "default");
    const normalized = NativeJsonDomNode.parse(rules3.getRawText(), void 0, {}, p.HashContext)?.asObject() ?? new NativeJsonDomObject(void 0, void 0, p.HashContext);
    if (controlType2 === "datepicker") {
      const removed = p.RemoveWithValue(normalized, "showTime");
      if (removed.Removed)
        normalized.set("showtime", removed.Value);
    }
    return p.SerializeContextNodeToElement(normalized);
  }
  TryCreateSchedule(input2, runContext, preservedTimeZone = null) {
    let scheduleTimes = null;
    const fail12 = (Error2) => ({ Success: false, Schedules: null, ScheduleTimes: scheduleTimes, Error: Error2 });
    const schemas = this.Schemas, validation5 = schemas.Evaluate(this.ScheduleInputSchema.Value, input2, "List");
    if (!schemas.IsValid(validation5)) {
      const issues = [], seen = /* @__PURE__ */ new Set();
      outer: for (const detail of schemas.Details(validation5) ?? []) {
        if (schemas.IsValid(detail) || (schemas.Errors(detail)?.size ?? 0) === 0)
          continue;
        for (const message2 of nativeListObject(schemas.Errors(detail)).values()) {
          const issue4 = `schedule${schemas.PathToString(schemas.InstanceLocation(detail))}: ${message2}`;
          if (seen.has(issue4))
            continue;
          seen.add(issue4);
          issues.push(issue4);
          if (issues.length === 10)
            break outer;
        }
      }
      return fail12("Invalid schedule: times, frequency and notify must be inside schedule; notify must contain admin (Boolean) and others (user ID array), not be a top-level argument. " + issues.join("; "));
    }
    const p = this.Primitives, requested = input2.tryGetProperty("timeZone");
    let configured;
    if (requested !== void 0)
      configured = requested;
    else if (preservedTimeZone !== null)
      configured = p.SerializeToElement(preservedTimeZone, { kind: "string" }, "default");
    else {
      const value3 = nativeListObject(runContext).get("timeZone");
      if (value3 === void 0)
        return fail12("The Engine run context must provide the merchant timeZone for a Data Report schedule.");
      configured = value3;
    }
    const resolved = this.TryResolveTimeZone(configured);
    if (!resolved.Success)
      return fail12(resolved.Error);
    try {
      const frequency = input2.getProperty("frequency"), frequencyType = p.GetInt32(frequency.getProperty("type"));
      const frequencyValue = [...mapNativeListSequence(frequency.getProperty("value").enumerateArray(), (value3) => value3.getString())];
      const normalizedTimes = [...mapNativeListSequence(input2.getProperty("times").enumerateArray(), (value3) => this.NormalizeRefreshTime(value3.getString()))];
      const notify = input2.getProperty("notify"), notifyAdmin = notify.getProperty("admin").getBoolean();
      const notifyOthers = [...mapNativeListSequence(notify.getProperty("others").enumerateArray(), (value3) => value3.getString())];
      scheduleTimes = [...mapNativeListSequence(normalizedTimes, (value3) => this.ConvertToUtcTime(value3, p.BaseUtcOffset(resolved.Zone)))];
      const refresh = input2.tryGetProperty("refresh");
      return { Success: true, ScheduleTimes: scheduleTimes, Error: null, Schedules: {
        Refresh: refresh === void 0 || refresh.getBoolean(),
        TimeZone: resolved.PersistedTimeZone,
        Times: normalizedTimes,
        Frequency: { Type: frequencyType, Value: frequencyValue },
        Notify: { Admin: notifyAdmin, EnableOther: notifyOthers.length > 0, Others: notifyOthers }
      } };
    } catch (error2) {
      if (this.ExceptionIs(error2, "ArgumentException") || this.ExceptionIs(error2, "InvalidOperationException"))
        return fail12(p.ExceptionMessage(error2));
      throw error2;
    }
  }
  TryResolveTimeZone(configured) {
    let persisted2 = "", zone = null, backend = null, frontend = null, direct2 = null;
    const fail12 = (Error2) => ({ Success: false, PersistedTimeZone: persisted2, Zone: zone, Error: Error2 });
    try {
      let value3 = configured, parsed = null;
      if (configured.valueKind === "String") {
        const raw3 = configured.getString();
        direct2 = raw3 === null ? null : trimBuilderWhitespace(raw3);
        if (!isBuilderWhitespace(direct2 ?? "") && nativeListObject(direct2).startsWith("{")) {
          parsed = new NativeJsonDocument(direct2);
          value3 = parsed.rootElement;
          direct2 = null;
        }
      }
      if (value3.valueKind === "Object") {
        backend = this.ReadNonEmptyString(value3, "be");
        frontend = this.ReadNonEmptyString(value3, "fe");
      } else if (value3.valueKind !== "String") {
        parsed?.dispose();
        return fail12("The schedule timeZone must be a timezone string or a merchant-context object containing be/fe identifiers.");
      }
      parsed?.dispose();
    } catch (error2) {
      if (this.ExceptionIs(error2, "JsonException"))
        return fail12("The schedule timeZone contains invalid JSON: " + this.Primitives.ExceptionMessage(error2));
      throw error2;
    }
    if (isBuilderWhitespace(backend ?? "") && isBuilderWhitespace(frontend ?? "") && isBuilderWhitespace(direct2 ?? ""))
      return fail12("The schedule timeZone must contain a non-empty timezone identifier.");
    persisted2 = backend ?? this.TryConvertIanaToWindows(frontend ?? direct2) ?? frontend ?? direct2;
    const candidates2 = [backend, frontend, direct2, persisted2];
    function* validCandidates() {
      for (const value3 of candidates2)
        if (!isBuilderWhitespace(value3 ?? ""))
          yield value3;
    }
    for (const candidate2 of this.Primitives.DistinctOrdinalIgnoreCase(validCandidates())) {
      try {
        zone = this.Primitives.FindSystemTimeZoneById(candidate2);
        return { Success: true, PersistedTimeZone: persisted2, Zone: zone, Error: null };
      } catch (error2) {
        if (this.ExceptionIs(error2, "TimeZoneNotFoundException"))
          continue;
        if (this.ExceptionIs(error2, "InvalidTimeZoneException"))
          return fail12(`The schedule timeZone '${candidate2}' is invalid.`);
        throw error2;
      }
    }
    return fail12(`The schedule timeZone '${persisted2}' is not recognized by the runtime. Use a Windows or IANA timezone ID.`);
  }
  ReadNonEmptyString(value3, propertyName2) {
    const property7 = value3.tryGetProperty(propertyName2);
    return property7 !== void 0 && property7.valueKind === "String" && !isBuilderWhitespace(property7.getString() ?? "") ? trimBuilderWhitespace(property7.getString()) : null;
  }
  TryConvertIanaToWindows(value3) {
    const result3 = this.Primitives.TryConvertIanaIdToWindowsId(value3);
    return result3.Success ? result3.WindowsId : null;
  }
  NormalizeRefreshTime(value3) {
    const p = this.Primitives, parsed = p.TryParseExact(value3, ["h:mmtt", "hh:mmtt"], "InvariantCulture", "AllowWhiteSpaces");
    if (!parsed.Success)
      argument(`Refresh time '${value3 ?? ""}' must use h:mmAM/PM format.`);
    return p.ToUpperInvariant(p.FormatDateTime(parsed.Value, "h:mmtt", "InvariantCulture"));
  }
  ConvertToUtcTime(value3, utcOffset3) {
    const p = this.Primitives, parsed = p.ParseExact(value3, "h:mmtt", "InvariantCulture", "None");
    let utc = p.SubtractTimeSpan(p.TimeOfDay(parsed), utcOffset3);
    while (p.CompareTimeSpan(utc, p.TimeSpanZero) < 0)
      utc = p.AddTimeSpan(utc, p.TimeSpanFromDays(1));
    while (p.CompareTimeSpan(utc, p.TimeSpanFromDays(1)) >= 0)
      utc = p.SubtractTimeSpan(utc, p.TimeSpanFromDays(1));
    return p.FormatTimeSpan(utc, String.raw`hh\:mm\:ss`, "InvariantCulture");
  }
  FormatIssues(validation5) {
    const schemas = this.Schemas, issues = [];
    outer: for (const detail of schemas.Details(validation5) ?? []) {
      if (schemas.IsValid(detail) || (schemas.Errors(detail)?.size ?? 0) === 0)
        continue;
      for (const [keyword, message2] of nativeListObject(schemas.Errors(detail))) {
        const issue4 = { path: schemas.PathToString(schemas.InstanceLocation(detail)), schemaPath: schemas.PathToString(schemas.EvaluationPath(detail)), keyword, message: message2 };
        if (issues.some((item3) => item3.path === issue4.path && item3.keyword === issue4.keyword && item3.message === issue4.message))
          continue;
        issues.push(issue4);
        if (issues.length === 40)
          break outer;
      }
    }
    return issues;
  }
};

// dist/core/domains/data-report/schedule.js
var object14 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var nonempty7 = (value3) => typeof value3 === "string" && value3.trim() ? value3.trim() : void 0;
var DATA_REPORT_TIMEZONE_RESOURCE = ["timezone/timezone.json", "Timezone"];
function timeZoneQuery(configured) {
  let value3 = configured, direct2;
  if (typeof configured === "string") {
    direct2 = configured.trim();
    if (direct2?.startsWith("{")) {
      try {
        value3 = JSON.parse(direct2);
        direct2 = void 0;
      } catch (error2) {
        return "The schedule timeZone contains invalid JSON: " + error2.message;
      }
    }
  }
  let backend, frontend;
  if (object14(value3)) {
    backend = nonempty7(value3.be);
    frontend = nonempty7(value3.fe);
  } else if (typeof value3 !== "string")
    return "The schedule timeZone must be a timezone string or a merchant-context object containing be/fe identifiers.";
  if (!backend && !frontend && !direct2)
    return "The schedule timeZone must contain a non-empty timezone identifier.";
  return { ...backend ? { backend } : {}, ...frontend ? { frontend } : {}, ...direct2 ? { direct: direct2 } : {} };
}
function scheduleInput(input2, runContext, inputSchema, preservedTimeZone) {
  const validation5 = compileJsonSchema(inputSchema).evaluate(input2);
  if (!validation5.valid)
    return { valid: false, error: "Invalid schedule: times, frequency and notify must be inside schedule; notify must contain admin (Boolean) and others (user ID array), not be a top-level argument. " + [...new Set(validation5.issues.map((issue4) => `schedule${issue4.path}: ${issue4.message}`))].slice(0, 10).join("; ") };
  const schedule = input2;
  const configured = schedule.timeZone ?? preservedTimeZone ?? runContext.timeZone;
  if (configured === void 0)
    return { valid: false, error: "The Engine run context must provide the merchant timeZone for a Data Report schedule." };
  const query = timeZoneQuery(configured);
  return typeof query === "string" ? { valid: false, error: query } : { valid: true, schedule, query };
}
function convertSchedule(schedule, zone) {
  if (!zone.valid)
    return zone;
  if (!zone.persistedTimeZone.trim() || !Number.isInteger(zone.baseUtcOffsetSeconds))
    throw new Error("The timezone resolver returned invalid canonical facts.");
  const normalizedTimes = schedule.times.map((value3) => {
    const match2 = /^(0?[1-9]|1[0-2]):([0-5][0-9])(AM|PM)$/.exec(value3);
    if (!match2)
      throw new Error(`Refresh time '${value3}' must use h:mmAM/PM format.`);
    return Number(match2[1]) + ":" + match2[2] + match2[3];
  });
  const scheduleTimes = normalizedTimes.map((value3) => {
    const match2 = /^(\d+):(\d+)(AM|PM)$/.exec(value3);
    const local = (Number(match2[1]) % 12 + (match2[3] === "PM" ? 12 : 0)) * 3600 + Number(match2[2]) * 60;
    const utc = ((local - zone.baseUtcOffsetSeconds) % 86400 + 86400) % 86400;
    return [Math.floor(utc / 3600), Math.floor(utc / 60) % 60, utc % 60].map((v) => String(v).padStart(2, "0")).join(":");
  });
  return { valid: true, schedules: {
    Refresh: schedule.refresh ?? true,
    TimeZone: zone.persistedTimeZone,
    Times: normalizedTimes,
    Frequency: { Type: schedule.frequency.type, Value: structuredClone(schedule.frequency.value) },
    Notify: { Admin: schedule.notify.admin, EnableOther: schedule.notify.others.length > 0, Others: structuredClone(schedule.notify.others) }
  }, scheduleTimes };
}
async function prepareCompleteDataReportSchedule(input2, runContext, inputSchema, resolveTimeZone, preservedTimeZone) {
  const checked = scheduleInput(input2, runContext, inputSchema, preservedTimeZone);
  return checked.valid ? convertSchedule(checked.schedule, await resolveTimeZone(checked.query)) : checked;
}
function prepareCatalogDataReportSchedule(input2, merchantTimeZone, resources3) {
  const schema4 = JSON.parse(nativeDataReportSetDefinitionInputSchema).properties.schedule;
  const checked = scheduleInput(input2, merchantTimeZone === void 0 ? {} : { timeZone: merchantTimeZone }, schema4);
  if (!checked.valid)
    return checked;
  const entries2 = JSON.parse(requireFixedResource(resources3, ...DATA_REPORT_TIMEZONE_RESOURCE).content);
  if (!Array.isArray(entries2))
    return { valid: false, error: "Invalid Data Report timezone catalog." };
  const identifiers = [checked.query.backend, checked.query.frontend, checked.query.direct].filter((value3) => value3 !== void 0);
  const matches7 = identifiers.map((id11) => entries2.filter((entry) => object14(entry) && [entry.be, entry.fe].some((alias2) => typeof alias2 === "string" && ordinalIgnoreCaseKey(alias2) === ordinalIgnoreCaseKey(id11))));
  const zone = matches7[0]?.[0];
  if (!zone || matches7.some((rows5) => rows5.length !== 1 || rows5[0] !== zone) || !nonempty7(zone.be))
    return { valid: false, error: "Data Report timeZone is unknown, ambiguous or inconsistent in the current timezone catalog: " + identifiers.join(", ") };
  const offset = /^\(UTC(?:([+-])(\d{2}):([0-5]\d))?\)/.exec(typeof zone.name === "string" ? zone.name : "");
  if (!offset || Number(offset[2] ?? 0) > 14)
    return { valid: false, error: "Data Report timezone catalog has an invalid UTC offset." };
  const baseUtcOffsetSeconds = (Number(offset[2] ?? 0) * 60 + Number(offset[3] ?? 0)) * 60 * (offset[1] === "-" ? -1 : 1);
  return convertSchedule(checked.schedule, { valid: true, persistedTimeZone: zone.be, baseUtcOffsetSeconds });
}

// dist/core/domains/data-report/graph-save.js
function inactiveReportSchedule() {
  return { Schedules: {
    Refresh: false,
    TimeZone: "UTC",
    Times: ["12:00AM"],
    Frequency: { Type: 1, Value: [] },
    Notify: { Admin: false, EnableOther: false, Others: [] }
  }, ScheduleTimes: ["00:00:00"] };
}
var fieldRulesPath = (type3) => `schemas/datalist/field/${type3}/schema.json`;
function dataReportGraphSaveRequirements(input2) {
  assertJson(input2);
  const shared = ["target", "name", "description", "graph", "sources", "fieldIds"];
  if (Object.hasOwn(input2, "baseline"))
    exact(input2, [...shared, "baseline"], ["schedule", "merchantTimeZone", "views"], "dataReportGraphSaveInput");
  else
    exact(input2, [...shared, "viewId"], ["schedule", "merchantTimeZone", "views"], "dataReportGraphSaveInput");
  requireValue(Array.isArray(input2.graph?.childshapes), "InvalidDataReportGraph", "graph/childshapes");
  const fieldTypes = /* @__PURE__ */ new Set();
  for (const shape2 of input2.graph.childshapes) {
    const node3 = object(shape2, "shape"), stencil3 = object(node3.stencil, "stencil"), properties3 = object(node3.properties, "properties");
    requireValue(typeof stencil3.id === "string", "InvalidDataReportGraph", "stencil/id");
    if (!Array.isArray(properties3.fields))
      continue;
    if (stencil3.id === "input" && properties3.fields.some((field3) => object(field3, "field").type === "datepicker")) {
      fieldTypes.add("datepicker");
    }
    if (stencil3.id !== "map")
      continue;
    for (const raw3 of properties3.fields) {
      const field3 = object(raw3, "field");
      if (field3.type !== "calculated")
        continue;
      const { type: type3, attrs } = object(object(field3.rules, "rules").calculated_result, "calculated_result");
      if (!attrs || !Object.keys(object(attrs, "attrs")).length)
        continue;
      const resultType2 = dataReportControlType({ type: text(type3, "calculated_result/type"), rules: attrs });
      requireValue(/^[a-z][a-z0-9_-]*$/.test(resultType2), "InvalidDataReportFieldType", "calculated_result/type");
      fieldTypes.add(resultType2);
    }
  }
  return [...DATA_REPORT_RESOURCE_REQUIREMENTS, DATA_REPORT_TIMEZONE_RESOURCE, ...[...fieldTypes].sort().map((type3) => [fieldRulesPath(type3), "Schema"])];
}
function claim(occupied, id11, prefix4) {
  if (prefix4)
    requireValue(typeof id11 === "string" && id11.startsWith(prefix4), "DataReportIdentityInvalid", "graph/id");
  const numeric = int64(prefix4 ? id11.slice(2) : id11);
  requireValue(!occupied.has(numeric), "DataReportGraphIdCollision", numeric);
  occupied.add(numeric);
}
function bindGraphSources(resource8, sources2, occupied) {
  const conditionFields2 = /* @__PURE__ */ Object.create(null);
  const dateRules = /* @__PURE__ */ new Map();
  const fieldIds = /* @__PURE__ */ new Set(), authoredFields = /* @__PURE__ */ new Set(), usedSources = /* @__PURE__ */ new Set();
  for (const shape2 of resource8.childshapes) {
    claim(occupied, shape2.id, "s_");
    const { properties: properties3, stencil: stencil3 } = shape2;
    for (const key2 of ["fields", "groups", "metrics", "dimensions"]) {
      const values3 = properties3[key2] ?? [];
      requireValue(Array.isArray(values3), "InvalidDataReportGraph", shape2.id + "/" + key2);
      for (const raw3 of values3) {
        const field3 = object(raw3, "field"), fieldId = text(field3.id, "field/id");
        if (!fieldIds.has(fieldId))
          claim(occupied, fieldId, "f_");
        fieldIds.add(fieldId);
        if (stencil3.id === "input" || field3.type === "calculated" || ["group", "distinct"].includes(stencil3.id)) {
          requireValue(!authoredFields.has(fieldId), "DataReportGraphDuplicateFieldId", fieldId);
          authoredFields.add(fieldId);
        }
      }
    }
    if (stencil3.id === "input") {
      const source3 = sources2.get(text(properties3.listId, "listId"));
      requireValue(source3 && properties3.listSetId === source3.listSetId && properties3.appId === source3.appId, "DataReportGraphSourceMismatch", shape2.id);
      usedSources.add(source3.listId);
      const metadata5 = new Map(source3.fields.map((field3) => [field3.FieldName, field3]));
      for (const field3 of properties3.fields ?? []) {
        const original = metadata5.get(text(field3.fieldName, "fieldName"));
        requireValue(original && (dataReportCalculatedSourceType(original)?.controlType ?? original.Type) === field3.type, "DataReportGraphSourceFieldMismatch", shape2.id + "/" + field3.id);
        if (original.Type === "datepicker") {
          const rules3 = object(JSON.parse(original.Rules), "source/field/Rules");
          const format = {};
          for (const key2 of ["date_picker", "showtime", "dateformat", "minuteStep"]) {
            if (Object.hasOwn(rules3, key2))
              format[key2] = rules3[key2];
          }
          dateRules.set(shape2.id + "#" + field3.id, format);
        }
      }
      conditionFields2[shape2.id] = source3.conditionFieldNames ?? [...metadata5.keys()];
    }
  }
  requireValue(usedSources.size === sources2.size, "DataReportGraphUnusedSource", "sources");
  return { conditionFields: conditionFields2, dateRules };
}
function applySourceDateRules(fields2, dateRules) {
  for (const field3 of fields2) {
    const source3 = field3.definition.source;
    const rules3 = typeof source3 === "string" && field3.type === "datepicker" ? dateRules.get(source3) : void 0;
    if (rules3 !== void 0)
      field3.rules = structuredClone(rules3);
  }
}
function prepareDataReportGraphSaveDefinition(input2, resources3) {
  const requirements = dataReportGraphSaveRequirements(input2), fixed2 = requireFixedResources(resources3, requirements);
  requireValue(resources3.length === requirements.length, "DataReportResourceSetMismatch", "resources");
  const { target: target6, baseline } = input2;
  exact(target6, ["applicationId", "listSetId", "reportId"], [], "target");
  for (const id11 of Object.values(target6))
    int64(id11);
  const name = text(input2.name, "name").trim();
  requireValue(typeof input2.description === "string" && Array.isArray(input2.fieldIds) && Array.isArray(input2.sources) && input2.sources.length > 0, "InvalidDataReportGraphSaveInput", "description/fieldIds/sources");
  const sources2 = /* @__PURE__ */ new Map(), occupied = /* @__PURE__ */ new Set([target6.applicationId, target6.listSetId]);
  for (const source3 of input2.sources) {
    validateDataReportGraphSource(source3, target6);
    requireValue(!sources2.has(source3.listId) && source3.appId === input2.sources[0].appId, "DataReportGraphSourceMismatch", "sources");
    sources2.set(source3.listId, source3);
    occupied.add(source3.listId);
    for (const field3 of source3.fields)
      occupied.add(field3.FieldID);
  }
  for (const source3 of baseline?.sources ?? []) {
    validateDataReportGraphSource(source3, target6);
    requireValue(source3.appId === input2.sources[0].appId, "DataReportGraphSourceMismatch", "baseline/sources");
    occupied.add(source3.listId);
    for (const field3 of source3.fields)
      occupied.add(field3.FieldID);
  }
  claim(occupied, target6.reportId);
  const schema4 = compileJsonSchema(JSON.parse(fixed2.get(DATA_REPORT_RESOURCE_REQUIREMENTS[0][0]).content));
  const validated = baseline === void 0 ? void 0 : validateGraphSaveBaseline(baseline, target6, sources2, occupied, resources3, schema4);
  const prior = validated?.definition;
  if (!prior)
    claim(occupied, int64(input2.viewId));
  for (const id11 of input2.fieldIds) {
    requireValue(!validated?.baselineIds.has(id11), "DataReportGraphIdCollision", id11);
    claim(occupied, id11);
  }
  const resource8 = layoutCompleteDataReportGraph(input2.graph, prior?.datareport.Resource).resource;
  const { conditionFields: conditionFields2, dateRules } = bindGraphSources(resource8, sources2, occupied);
  const prepared = prepareCompleteDataReportGraph(resource8, resources3, conditionFields2);
  applySourceDateRules(prepared.graph.outputFields, dateRules);
  validateDataReportSourceSuccessors(prepared.resource);
  for (const { id: id11, stencil: stencil3, properties: properties3 } of prepared.resource.childshapes) {
    if (stencil3.id !== "filter")
      continue;
    try {
      validateNativeFilterLiteralConditions(new NativeJsonElement(JSON.stringify(properties3.conditions)));
    } catch (error2) {
      if (!(error2 instanceof NativeJsonValueError))
        throw error2;
      throw new DataReportValidationError(`Data Filter '${id11}': ${error2.message}`);
    }
  }
  let next = 0;
  const fields2 = createCompleteDataReportFields(() => {
    const id11 = input2.fieldIds[next++];
    requireValue(id11, "DataReportGraphMissingBackingFieldId", "fieldIds");
    return id11;
  }, prepared.graph.outputFields, prior?.fields);
  requireValue(next === input2.fieldIds.length, "DataReportGraphUnusedBackingFieldId", "fieldIds");
  const preservedRules = /* @__PURE__ */ new Set();
  if (validated) {
    const before = new Map(validated.outputFields.map((field3) => [field3.id, canonicalJson(field3.rules)]));
    const after = new Map(prepared.graph.outputFields.map((field3) => [field3.id, canonicalJson(field3.rules)]));
    const retained = new Map(fields2.map((field3) => [field3.FieldID, field3]));
    for (const original of validated.definition.fields) {
      const field3 = retained.get(original.FieldID);
      requireValue(field3 && field3.FieldName === original.FieldName && field3.FieldIndex === original.FieldIndex && field3.InternalName === original.InternalName && field3.Type === original.Type && field3.FieldType === original.FieldType, "DataReportGraphBackingFieldChangeUnsupported", original.InternalName);
      const sameRules = before.get(original.InternalName) === after.get(original.InternalName);
      Object.assign(field3, { ...original, DisplayName: field3.DisplayName, Rules: sameRules ? original.Rules : field3.Rules });
      if (sameRules)
        preservedRules.add(field3.FieldID);
    }
  }
  validateCompleteDataReportBackingFields(fields2, prepared.graph.outputFields, !prior);
  for (const field3 of fields2) {
    if (preservedRules.has(field3.FieldID))
      continue;
    try {
      validateDataListFieldRules(field3.Type, field3.Rules, resources3);
    } catch (error2) {
      if (!(error2 instanceof FieldRulesError))
        throw error2;
      throw new DataReportValidationError(`Backing field '${field3.InternalName}': ${error2.message}`);
    }
  }
  const views2 = prior?.views ?? [{
    LayoutID: int64(input2.viewId),
    Type: 0,
    Title: "All Items",
    LayoutView: dataReportOutputLayout(fields2),
    Ext1: { Url: "all-items" },
    IsDefault: true,
    IsItemPerm: false,
    Read: []
  }];
  if (input2.views !== void 0) {
    requireValue(Array.isArray(input2.views), "ReportViewEditRequired", "views");
    for (const edit of input2.views)
      if (!views2.some((v) => v.LayoutID === edit.viewId))
        claim(occupied, int64(edit.viewId));
    configureReportViews(views2, fields2, input2.views, 64);
  }
  validateAllLayouts(views2, 64);
  const settings3 = prior?.datareport ?? inactiveReportSchedule();
  let schedules = settings3.Schedules, scheduleTimes = settings3.ScheduleTimes;
  if (input2.schedule !== void 0) {
    const zone = input2.baseline?.carrier.Model.Schedules === void 0 ? input2.merchantTimeZone : schedules.TimeZone;
    const schedule = prepareCatalogDataReportSchedule(input2.schedule, zone, resources3);
    requireValue(schedule.valid, "DataReportScheduleInvalid", schedule.valid ? "schedule" : schedule.error);
    schedules = schedule.schedules;
    scheduleTimes = schedule.scheduleTimes;
  }
  requireValue(schedules && scheduleTimes, "DataReportScheduleInvalid", "schedule");
  const description = input2.description.trim();
  const list8 = prior ? { ...prior.listInfo, Title: name, Description: description, IsItemPerm: true } : createReportListInfo(target6.reportId, name, description, 64);
  const definition2 = {
    listInfo: { ...list8, Type: 64, LayoutView: list8.LayoutView },
    fields: fields2,
    views: views2,
    datareport: {
      ...prior?.datareport ?? { ID: target6.reportId, Status: 1, Attr: { isExport: true } },
      Name: name,
      Description: description,
      Schedules: schedules,
      ScheduleTimes: scheduleTimes,
      Resource: canonicalJson(prepared.resource)
    }
  };
  schema4.validate(definition2);
  return deepFreeze({ definition: definition2, graph: prepared.graph });
}
function validateGraphSaveBaseline(baseline, target6, sources2, occupied, resources3, schema4) {
  exact(baseline, ["target", "proof", "sourceSchemaHashes", "definition", "carrier"], ["sources"], "baseline");
  object(baseline.carrier, "baseline/carrier");
  const baselineTarget = exact(baseline.target, ["applicationId", "listSetId", "reportId"], [], "baseline/target");
  requireValue(baseline.proof === "OfflineFixture" && Object.entries(target6).every(([key2, value3]) => baselineTarget[key2] === value3), "DataReportGraphBaselineTargetMismatch", "baseline/target");
  const baselineSources = /* @__PURE__ */ new Map();
  const priorSources = baseline.sources === void 0 ? sources2 : new Map(baseline.sources.map((source3) => [source3.listId, source3]));
  requireValue(baseline.sources === void 0 || baseline.sources.length === priorSources.size, "DataReportGraphSourceMismatch", "baseline/sources");
  for (const [id11, hash] of Object.entries(object(baseline.sourceSchemaHashes, "baseline/sourceSchemaHashes"))) {
    const source3 = priorSources.get(id11), retained = sources2.get(id11);
    requireValue(source3 && hash === source3.schemaHash && (!retained || retained.schemaHash === hash), "DataReportSourceSchemaChanged", id11);
    baselineSources.set(id11, source3);
  }
  requireValue(baseline.sources === void 0 || baseline.sources.length === baselineSources.size, "DataReportGraphUnusedSource", "baseline/sources");
  const prior = structuredClone(baseline.definition);
  schema4.validate(prior.listInfo?.IsItemPerm === false ? { ...prior, listInfo: { ...prior.listInfo, IsItemPerm: true } } : prior);
  requireValue(prior.datareport.ID === target6.reportId && prior.listInfo.ListID === target6.reportId && prior.datareport.Name === prior.listInfo.Title && prior.datareport.Description === prior.listInfo.Description, "DataReportGraphBaselineTargetMismatch", "baseline/definition");
  const physical = /* @__PURE__ */ new Set();
  for (const field3 of prior.fields) {
    requireValue((field3.FieldName === "Title" ? field3.FieldIndex === 0 : field3.FieldIndex > 0 && field3.FieldName === field3.FieldType + field3.FieldIndex) && !physical.has(field3.FieldName), "DataReportGraphBaselineFieldMismatch", field3.FieldName);
    physical.add(field3.FieldName);
    claim(occupied, field3.FieldID);
  }
  for (const view3 of prior.views)
    claim(occupied, view3.LayoutID);
  const graph = JSON.parse(prior.datareport.Resource);
  requireValue(Array.isArray(graph?.childshapes), "InvalidDataReportGraph", "baseline/definition/datareport/Resource");
  const baselineIds = new Set(occupied);
  const { conditionFields: conditionFields2, dateRules } = bindGraphSources(graph, baselineSources, baselineIds);
  const resolved = validateCompleteDataReportGraph(graph, resources3, conditionFields2);
  applySourceDateRules(resolved.outputFields, dateRules);
  validateCompleteDataReportBackingFields(prior.fields, resolved.outputFields, false);
  return { definition: prior, baselineIds, outputFields: resolved.outputFields };
}

// dist/core/domains/workflow/designer-receipt.js
function analyzeWorkflowDesignerReceipt(receipt) {
  assertJson(receipt);
  const input2 = object(receipt, "receipt");
  requireValue(input2.ok === true && ["applied", "no_change"].includes(String(input2.status)), "InvalidWorkflowDesignerReceipt", "status");
  const readiness = input2.executionReady ?? null;
  requireValue(readiness === null || typeof readiness === "boolean", "InvalidWorkflowDesignerReceipt", "executionReady");
  requireValue(Array.isArray(input2.warnings), "InvalidWorkflowDesignerReceipt", "warnings");
  for (const raw3 of input2.warnings) {
    if (typeof raw3 === "string")
      continue;
    const warning = object(raw3, "warning");
    requireValue(warning.code === "workflow_variable_existing_invalid" && ["basic", "listref", "filter", "tempVars"].includes(String(warning.variableGroup)), "InvalidWorkflowDesignerReceipt", "warning");
    for (const key2 of ["message", "path", "id"])
      text(warning[key2], "warning/" + key2);
    for (const key2 of ["name", "listrefId"])
      requireValue(warning[key2] === null || typeof warning[key2] === "string", "InvalidWorkflowDesignerReceipt", "warning/" + key2);
  }
  const nodes2 = input2.configuredNodes ?? [];
  requireValue(Array.isArray(nodes2), "InvalidWorkflowDesignerReceipt", "configuredNodes");
  for (const raw3 of nodes2) {
    const node3 = object(raw3, "configuredNode");
    text(node3.id, "node/id");
    text(node3.type, "node/type");
    object(node3.changedProperties, "changedProperties");
    requireValue(Object.hasOwn(node3, "name") && ["added", "updated"].includes(String(node3.changeKind)) && ["artifact_applied", "artifact_no_change"].includes(String(node3.evidence)) && node3.runtimeVerified === false && Array.isArray(node3.removedProperties) && node3.removedProperties.every((key2) => typeof key2 === "string"), "InvalidWorkflowDesignerReceipt", "configuredNode");
  }
  return deepFreeze({
    kind: "WorkflowDesignerReceiptAnalysis",
    applicationStatus: input2.status,
    executionReady: readiness,
    warnings: structuredClone(input2.warnings),
    configuredNodes: structuredClone(nodes2),
    runtimeVerified: false,
    nativeSubmit: false
  });
}

// dist/core/domains/workflow/form-copy.js
function visitControls(root2, visit3) {
  if (Array.isArray(root2))
    return root2.some((child2) => visitControls(child2, visit3));
  if (root2 === null || typeof root2 !== "object")
    return false;
  const control = object(root2, "control");
  return visit3(control) || Array.isArray(control.children) && visitControls(control.children, visit3);
}
function removeRequestSubmitAction(definition2) {
  const bindings = definition2.formAction;
  if (bindings === null || typeof bindings !== "object" || Array.isArray(bindings))
    return;
  const formAction = object(bindings, "formAction"), actionId = formAction.onSubmit;
  if (typeof actionId !== "string")
    return;
  delete formAction.onSubmit;
  if (!actionId.trim() || Object.values(formAction).some((value3) => value3 === actionId))
    return;
  const referenced = visitControls(definition2.children, (control) => {
    const attrs = control.attrs;
    if (attrs === null || typeof attrs !== "object" || Array.isArray(attrs))
      return false;
    const attributes4 = object(attrs, "attrs");
    return ["control_event_rule", "input_change_action", "control_action"].some((key2) => attributes4[key2] === actionId);
  });
  if (referenced || !Array.isArray(definition2.actions))
    return;
  for (let index3 = definition2.actions.length - 1; index3 >= 0; index3--) {
    const action2 = definition2.actions[index3];
    if (action2 === null || typeof action2 !== "object" || Array.isArray(action2))
      continue;
    const id11 = object(action2, "action").id;
    requireValue(id11 === void 0 || id11 === null || typeof id11 === "string", "InvalidWorkflowActionId", "actions/id");
    if (id11 === actionId)
      definition2.actions.splice(index3, 1);
  }
}
function copyWorkflowForm(source3, formName, formType, newFormId, isRequestForm = source3.type === 1) {
  assertJson(source3);
  requireValue(formType === 2 || formType === 5, "workflow_form_type_not_supported", "formType");
  requireValue(typeof formName === "string" && !!formName.trim(), "InvalidString", "formName");
  requireValue(typeof newFormId === "string" && !!newFormId.trim(), "InvalidString", "newFormId");
  const copied = structuredClone(source3);
  copied.id = newFormId;
  copied.type = formType;
  copied.title = formName;
  const definition2 = object(copied.formdef, "formdef");
  definition2.title = formName;
  definition2.pagetype = formType;
  if (isRequestForm) {
    removeRequestSubmitAction(definition2);
    visitControls(definition2.children, (control) => {
      control.readonly = true;
      return false;
    });
  }
  return copied;
}
function planWorkflowFormCopy(forms, sourceFormId, formName, formType, newFormId) {
  assertJson(forms);
  requireValue(typeof sourceFormId === "string" && !!sourceFormId.trim(), "InvalidString", "sourceFormId");
  requireValue(typeof formName === "string" && !!formName.trim(), "InvalidString", "formName");
  requireValue(formType === 2 || formType === 5, "workflow_form_type_not_supported", "formType");
  const title = formName.trim(), sourceId7 = sourceFormId.trim();
  const existing = forms.filter((form4) => form4.type === formType && form4.title?.trim() === title);
  requireValue(existing.length <= 1, "duplicate_workflow_form_name", existing.map((form4) => form4.id).join(", "));
  if (existing.length === 1)
    return { copied: false, reused: true, form: structuredClone(existing[0]) };
  const sources2 = forms.filter((form4) => form4.id === sourceId7);
  requireValue(sources2.length > 0, "workflow_form_not_found", sourceId7);
  requireValue(sources2.length === 1, "DuplicateWorkflowSourceForm", sourceId7);
  return { copied: true, reused: false, form: copyWorkflowForm(sources2[0], title, formType, newFormId) };
}

// dist/core/domains/list/row-color.js
function allowed(field3) {
  const r = field3.Rules && typeof field3.Rules === "object" && !Array.isArray(field3.Rules) ? field3.Rules : {};
  if (r.encrypt === true)
    return [0, 5, 6, 7];
  const result3 = r.calculated_result, type3 = field3.Type === "calculated-column" ? result3 && typeof result3 === "object" && !Array.isArray(result3) && typeof result3.type === "string" && result3.type.trim() ? result3.type : "text" : field3.Type;
  if (["text", "input", "autonumber"].includes(type3))
    return [0, 5, 6, 7, 8, 9, 17];
  if (type3 === "hyperlink")
    return [0, 5, 6, 7, 8];
  if (["select", "radio", "metadata"].includes(type3))
    return [0, 5, 6, 7, 9, 17];
  if (type3 === "checkbox")
    return [6, 7, 9, 17];
  if (["number", "input_number", "percent", "currency"].includes(type3))
    return [0, 5, 3, 2, 4, 1, 6, 7, 9, 17];
  if (["date", "datetime", "datepicker", "time"].includes(type3))
    return [0, 5, 3, 2, 4, 1, 6, 7, 16];
  if (["boolean", "switch"].includes(type3))
    return [0];
  if (type3 === "mutiple-metadata")
    return [10, 18, 6, 7];
  if (type3 === "lookup")
    return r.multiple === true ? [10, 18, 6, 7, 9, 17] : [0, 5, 6, 7, 9, 17];
  if (type3 === "identity-picker")
    return r.multiple === true ? [10, 18, 12, 6, 7, 9, 17] : [0, 5, 11, 6, 7, 9, 17];
  if (["cost-center-picker", "organization-picker"].includes(type3))
    return r.multiple === true ? [10, 18, 6, 7, 9, 17] : [0, 6, 7, 9, 17];
  if (type3 === "location-picker")
    return [0, 6, 7, 9, 17];
  if (type3 === "tag")
    return [9, 10];
  return [0, 5, 3, 2, 4, 1, 6, 7];
}
function configureRowColors(layout2, colors, fields2, listType, layouts, generatedIds = []) {
  const fail12 = (message2) => {
    throw new ProtocolError("RowColorRejected", message2);
  };
  if (!Array.isArray(colors))
    fail12("rowColors must be an array. (Parameter 'rowColors')");
  if ([100, 102].includes(layout2.Type))
    fail12("Calendar (Type 100) and Timeline (Type 102) use DefaultColor, ColorClass, and ColorClassSetting instead of rowColor.");
  const ids = /* @__PURE__ */ new Set();
  let allocated = 0;
  const rows5 = colors.map((raw3) => {
    const c = object(raw3, "rowColors");
    const color2 = typeof c.color === "string" ? c.color.trim() : "";
    if (!color2)
      fail12("rowColors[].color is required. (Parameter 'rowColors[].color')");
    if (!/^#[0-9a-f]{6}$/i.test(color2))
      fail12("rowColors[].color must use #RRGGBB format. (Parameter 'rowColors')");
    if (!Array.isArray(c.conditions) || !c.conditions.length)
      fail12("rowColors[].conditions must be a non-empty array. (Parameter 'rowColors')");
    let key2;
    try {
      key2 = filterKey(c.id ?? generatedIds[allocated++]);
    } catch {
      fail12("rowColors[].id must be a UUID when supplied.");
    }
    const normalized = key2.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
    if (ids.has(normalized))
      fail12("rowColors[].id values must be unique UUIDs. (Parameter 'rowColors')");
    ids.add(normalized);
    const rules3 = c.conditions.map((raw4) => {
      const r = object(raw4, "condition"), name = typeof r.fieldName === "string" ? r.fieldName.trim() : "";
      if (!name)
        fail12("rowColors[].conditions[].fieldName is required. (Parameter 'rowColors[].conditions[].fieldName')");
      const found = fields2.filter((f2) => f2.FieldName === name);
      if (found.length !== 1)
        fail12(`Row-color condition references unknown FieldName '${name}'.`);
      const f = found[0];
      const compare = r.compare;
      if (!Number.isInteger(compare) || Number(compare) < -2147483648 || Number(compare) > 2147483647)
        fail12("rowColors[].conditions[].compare must be an integer.");
      const permitted = allowed(f);
      if (!permitted.includes(compare))
        fail12(`Compare ${compare} is not supported for field '${f.FieldName}' of Type '${f.Type}'. Allowed comparisons: ${permitted.sort((a, b) => a - b).join(", ")}.`);
      const omit = [6, 7, 11, 12].includes(compare), has = r.value != null;
      if (omit && has)
        fail12(`Compare ${compare} for field '${f.FieldName}' must omit value.`);
      if (!omit && !has)
        fail12(`Compare ${compare} for field '${f.FieldName}' requires value.`);
      if (compare === 16 && (r.value === null || typeof r.value !== "object" || Array.isArray(r.value)))
        fail12(`Compare 16 (Between) for field '${f.FieldName}' requires an object value.`);
      return { FieldName: f.FieldName, Compare: compare, ...has ? { Value: compare === 16 ? structuredClone(r.value) : typeof r.value === "string" ? r.value : JSON.stringify(r.value) } : {} };
    });
    return { c: color2, r: rules3, id: normalized };
  });
  const result3 = structuredClone(layout2);
  result3.LayoutView.rowColor = rows5;
  for (const key2 of ["Read", "Ext2", "Ext3"])
    if (result3[key2] == null)
      delete result3[key2];
  validateAllLayouts([...layouts.filter((l) => l.LayoutID !== result3.LayoutID), result3], listType, false);
  return result3;
}

// dist/core/domains/list/standard-views.js
var fail6 = (message2) => {
  throw new ProtocolError("StandardViewsRejected", message2);
};
function validateStandardViewBatchInput(inputs, listType, existingViewCount) {
  if (!Array.isArray(inputs))
    fail6("views must be an array. (Parameter 'views')");
  if (listType !== 1)
    fail6("list_create_standard_views currently supports only Data List Type 1.");
  if (existingViewCount !== 0)
    fail6("list_create_standard_views creates the initial view batch only; update or add views through ListLayoutAgent.");
  if (!inputs.length)
    fail6("views must not be empty. (Parameter 'views')");
}
function createStandardViews(inputs, fields2, ids, listType, existingViewCount) {
  validateStandardViewBatchInput(inputs, listType, existingViewCount);
  const layouts = inputs.map((input2, index3) => {
    const prepared = prepareStandardView(input2, fields2, index3, index3);
    if (!ids[index3])
      fail6("A fixed identity is required for every standard view.");
    return { ...prepared, LayoutID: ids[index3] };
  });
  finalizeStandardViews(layouts, listType);
  return layouts;
}
function prepareStandardView(input2, fields2, index3, createdCount) {
  if (input2 === null || typeof input2 !== "object" || Array.isArray(input2))
    fail6("Each views item must be an object.");
  const required12 = (v, key2) => typeof v === "string" && v.trim() ? v.trim() : fail6(`views[].${key2} is required.`);
  const field3 = (name) => {
    const matches7 = fields2.filter((f) => f.FieldName === name);
    if (matches7.length > 1)
      throw new ProtocolError("InvalidOperationException", "Sequence contains more than one matching element");
    return matches7[0] ?? fail6(`Data List field '${name}' was not found. Use its exact FieldName.`);
  };
  const typed3 = (name, type4, path) => {
    const f = field3(name);
    if (f.Type !== type4)
      fail6(`${path} must reference ${path.startsWith("News") ? "an" : "a"} ${type4} field.`);
    return f.FieldName;
  };
  const display2 = (name, path) => {
    const f = field3(name);
    if (["richtext", "file-upload", "icon-upload", "signer"].includes(f.Type))
      fail6(`${path} cannot reference a ${f.Type} field.`);
    return f.FieldName;
  };
  const kinds = { list: 0, gallery: 999, kanban: 104, calendar: 100, timeline: 102, news: 998, gantt: 105 };
  const kind3 = required12(input2.kind, "kind").toLowerCase(), title = required12(input2.title, "title"), type3 = Object.hasOwn(kinds, kind3) ? kinds[kind3] : void 0;
  const explicitDefault = Object.hasOwn(input2, "isDefault");
  if (explicitDefault && typeof input2.isDefault !== "boolean") {
    const value3 = input2.isDefault;
    const type4 = value3 === null ? "Null" : Array.isArray(value3) ? "Array" : { number: "Number", string: "String", object: "Object" }[typeof value3];
    throw new ProtocolError("InvalidOperationException", `The requested operation requires an element of type 'Boolean', but the target element has type '${type4}'.`);
  }
  const url = Object.hasOwn(input2, "url") ? required12(input2.url, "url") : type3 === void 0 ? fail6("views[].kind is not a supported standard view type. (Parameter 'kind')") : `view-${kind3}-${createdCount + 1}`;
  if (type3 === void 0)
    fail6("views[].kind is not a supported standard view type.");
  let view3;
  const ext = { Url: url };
  if (["list", "gallery", "kanban"].includes(kind3)) {
    const heading = kind3 === "gallery" ? field3(Object.hasOwn(input2, "titleFieldName") ? required12(input2.titleFieldName, "titleFieldName") : "Title") : void 0;
    if (heading)
      ext.TitleField = { DisplayName: heading.DisplayName, FieldName: heading.FieldName, FieldID: heading.FieldID };
    let selected;
    if (input2.fieldNames !== void 0) {
      if (!Array.isArray(input2.fieldNames))
        fail6("fieldNames must be an array.");
      const names3 = input2.fieldNames.map((n3) => typeof n3 === "string" && n3.trim() ? n3.trim() : fail6("fieldNames entries must be non-empty strings."));
      if (new Set(names3).size !== names3.length)
        fail6("fieldNames must not contain duplicates.");
      selected = names3.map(field3);
    } else {
      const titleField = heading ?? field3("Title");
      selected = fields2.filter((f) => !f.IsSystem);
      if (!selected.length)
        selected = [titleField];
    }
    const columns = defaultViewColumns(selected);
    if (type3 !== 0)
      columns.forEach((c) => c.Mobile = 0);
    view3 = { layout: columns, sort: [], query: [], filter: [] };
  } else if (kind3 === "calendar" || kind3 === "timeline") {
    const label = kind3 === "calendar" ? "Calendar" : "Timeline";
    const columns = kind3 === "calendar" ? { StartTime: typed3(required12(input2.startDateFieldName, "startDateFieldName"), "datepicker", "Calendar startDateFieldName"), EndTime: typed3(required12(input2.endDateFieldName, "endDateFieldName"), "datepicker", "Calendar endDateFieldName") } : { DateTime: typed3(required12(input2.dateTimeFieldName, "dateTimeFieldName"), "datepicker", "Timeline dateTimeFieldName") };
    columns.Title = display2(required12(input2.titleFieldName, "titleFieldName"), `${label} titleFieldName`);
    if (input2.descriptionFieldName !== void 0)
      columns.Description = display2(required12(input2.descriptionFieldName, "descriptionFieldName"), `${label} descriptionFieldName`);
    view3 = { Scope: kind3 === "calendar" ? 8 : 1, Columns: columns, DefaultColor: kind3 === "calendar" ? { background: "#1536F6", color: "#ffffff" } : "#2197f5", query: [], Filter: [] };
    if (kind3 === "calendar") {
      view3.Hidden = false;
      view3.ExternalSetting = [];
    }
  } else if (kind3 === "news") {
    const titleField = typed3(required12(input2.titleFieldName, "titleFieldName"), "input", "News titleFieldName");
    const summary = input2.summaryFieldName === void 0 ? void 0 : typed3(required12(input2.summaryFieldName, "summaryFieldName"), "input", "News summaryFieldName");
    const integer16 = (value3, fallback3) => {
      if (typeof value3 !== "number")
        return fallback3;
      if (!Number.isInteger(value3) || value3 < -2147483648 || value3 > 2147483647)
        throw new ProtocolError("FormatException", "One of the identified items was in an invalid format.");
      return value3;
    };
    view3 = { Columns: integer16(input2.columns, 2), Records: integer16(input2.records, 10), TitleField: titleField, ...summary === void 0 ? {} : { SummaryField: summary }, ImageSetting: { Position: "top", Ratio: 0.5, width: 50 }, SummaryLength: 50, OtherField: [], OtherFieldSplit: "", Sort: [], query: [], Filter: [] };
  } else {
    view3 = { Scope: "month", TaskNameField: typed3(required12(input2.titleFieldName, "titleFieldName"), "input", "Gantt titleFieldName"), StartDateField: typed3(required12(input2.startDateFieldName, "startDateFieldName"), "datepicker", "Gantt startDateFieldName"), EndDateField: typed3(required12(input2.endDateFieldName, "endDateFieldName"), "datepicker", "Gantt endDateFieldName"), Sort: [], query: [], Filter: [] };
  }
  return { Type: type3, Title: title, IsDefault: explicitDefault ? input2.isDefault : index3 === 0, IsItemPerm: false, Read: [], LayoutView: view3, Ext1: ext };
}
function finalizeStandardViews(layouts, listType) {
  if (layouts.filter((l) => l.IsDefault).length !== 1)
    fail6("The standard view batch must contain exactly one default view. (Parameter 'views')");
  validateAllLayouts(layouts, listType);
}

// dist/core/domains/custom-code/document.js
function codeLineLengths(code) {
  return code.split("\n").map((line) => line.endsWith("\r") ? line.length - 1 : line.length);
}
function codePositionAt(code, offset, countCr = false) {
  let line = 0, character = 0;
  for (let i = 0; i < offset; i++) {
    if (code[i] === "\n") {
      line++;
      character = 0;
    } else if (countCr || code[i] !== "\r" || code[i + 1] !== "\n")
      character++;
  }
  return { line, character };
}
function offsetAt(code, p) {
  exact(p, ["line", "character"], [], "position");
  requireValue(Number.isInteger(p.line) && Number.isInteger(p.character) && p.line >= 0 && p.character >= 0, "INVALID_RANGE", "position");
  let line = 0, offset = 0;
  while (line < p.line && offset < code.length)
    if (code[offset++] === "\n")
      line++;
  requireValue(line === p.line, "INVALID_RANGE", "The line is outside the document.");
  let end = code.indexOf("\n", offset);
  if (end < 0)
    end = code.length;
  if (end > offset && code[end - 1] === "\r")
    end--;
  requireValue(p.character <= end - offset, "INVALID_RANGE", `The character ${p.character} is outside line ${p.line}; the valid character range is 0..${end - offset}.`);
  return offset + p.character;
}
function offsets(code, range) {
  exact(range, ["start", "end"], [], "range");
  const start = offsetAt(code, range.start), end = offsetAt(code, range.end);
  requireValue(end >= start, "INVALID_RANGE", "The text range end must not precede its start.");
  return [start, end];
}
function getCodeRange(code, range) {
  const [start, end] = offsets(code, range);
  return code.slice(start, end);
}
function applyCodeEdits(code, edits) {
  requireValue(Array.isArray(edits) && edits.length > 0, "INVALID_RANGE", "At least one text edit is required.");
  const resolved = edits.map((edit) => {
    exact(edit, ["range", "newText"], [], "edit");
    requireValue(typeof edit.newText === "string", "INVALID_EDITS", "newText");
    const [start, end] = offsets(code, edit.range);
    return { start, end, newText: edit.newText };
  }).sort((a, b) => b.start - a.start || b.end - a.end);
  for (let i = 0; i < resolved.length - 1; i++)
    requireValue(resolved[i + 1].end <= resolved[i].start, "INVALID_EDITS", "Text edits must not overlap.");
  for (const { start, end, newText } of resolved)
    code = code.slice(0, start) + newText + code.slice(end);
  return code;
}
function getCodeDocumentSymbols(code, maxSymbols = 100) {
  maxSymbols = Math.max(1, Math.min(500, maxSymbols));
  const declarations2 = /(?:^|(?<=\n))(\s*)(?:(?:export\s+(?:default\s+)?)?)(?:(async)\s+)?(?:(class|interface|function|enum)\s+([$\p{L}\p{Mn}\p{Nd}\p{Pc}]+)|(const|let|var)\s+([$\p{L}\p{Mn}\p{Nd}\p{Pc}]+))/gu;
  const methods2 = /(?:^|(?<=\n))(\s*)(?:(?:public|private|protected|static|readonly|async)\s+)*([$\p{L}\p{Mn}\p{Nd}\p{Pc}]+)\s*(?:<[^>]*>)?\([^\r\n]*\)\s*(?::[^\r\n{=>]+)?(?:=>)?\s*\{?/gu;
  const symbols = [], lines = /* @__PURE__ */ new Set();
  const add = (m, name, kind3) => {
    const start = m.index, end = start + m[0].length, nameOffset = code.indexOf(name, start);
    symbols.push({
      name,
      kind: kind3,
      range: { start: codePositionAt(code, start), end: codePositionAt(code, end) },
      selectionRange: { start: codePositionAt(code, nameOffset), end: codePositionAt(code, nameOffset + name.length) },
      children: []
    });
  };
  for (const m of code.matchAll(declarations2)) {
    if (symbols.length === maxSymbols)
      return symbols;
    lines.add(codePositionAt(code, m.index).line);
    add(m, m[4] ?? m[6], m[3] ?? "variable");
  }
  for (const m of code.matchAll(methods2)) {
    if (symbols.length === maxSymbols)
      break;
    if (!lines.has(codePositionAt(code, m.index).line) && !["if", "for", "while", "switch", "catch"].includes(m[2]))
      add(m, m[2], "method");
  }
  return symbols.sort((a, b) => a.range.start.line - b.range.start.line || a.range.start.character - b.range.start.character);
}

// dist/core/domains/custom-code/editor.js
var blank4 = (code) => code == null || code.trim().length === 0;
function resolveCustomCode(codeType, code, resources3) {
  return blank4(code) ? requireFixedResource(resources3, `samples/custom-code/${codeType === "component" ? "component.tsx" : codeType + ".ts"}`, "Sample").content : code;
}
function createCustomCodeSession(agent, input2, resources3, initialDefinition, restored) {
  const requestedType = agent === "FrontendCustomCodeAgent" ? input2.codeType ?? "component" : "service";
  requireValue(requestedType === "component" || requestedType === "action" || requestedType === "service", "CustomCodeTypeInvalid", "codeType");
  const codeType = requestedType;
  requireValue(agent === "FrontendCustomCodeAgent" ? codeType !== "service" : input2.codeType == null || input2.codeType === "service", "CustomCodeTypeInvalid", "codeType");
  requireValue(input2.code == null || typeof input2.code === "string", "CustomCodeInputInvalid", "code");
  const initialCode = initialDefinition && !blank4(initialDefinition.code) ? initialDefinition.code : resolveCustomCode(codeType, input2.code, resources3);
  const requirements = {
    codeType,
    initialCode,
    language: codeType === "component" ? "typescriptreact" : "typescript",
    isNewDocument: blank4(input2.code) && (!initialDefinition || blank4(initialDefinition.code))
  };
  let state2 = { code: null, documentVersion: 0, definition: null };
  if (initialDefinition) {
    object(initialDefinition, "InitialDefinition");
    requireValue(typeof initialDefinition.code === "string", "CustomCodeInitialDefinitionInvalid", "code");
    const version2 = initialDefinition.documentVersion;
    state2 = {
      code: initialDefinition.code,
      documentVersion: Number.isInteger(version2) && version2 >= 0 && version2 <= 2147483647 ? version2 : 0,
      definition: structuredClone(initialDefinition)
    };
  }
  if (restored) {
    requireValue(Number.isInteger(restored.documentVersion) && restored.documentVersion >= 0 && restored.documentVersion <= 2147483647 && (restored.code === null || typeof restored.code === "string"), "CustomCodeStateInvalid", "state");
    state2 = structuredClone(restored);
  }
  return deepFreeze({ requirements, state: state2, resources: structuredClone(resources3) });
}
function currentCode(session) {
  return blank4(session.state.code) ? session.requirements.initialCode : session.state.code;
}
function readCustomCode(session) {
  const code = currentCode(session), lineLengths = codeLineLengths(code);
  return { codeType: session.requirements.codeType, language: session.requirements.language, documentVersion: session.state.documentVersion, code, lineCount: lineLengths.length, lineLengths };
}
function customCodeInstructions(session) {
  const r = session.requirements, v = session.state.documentVersion;
  const instructions = `Trusted custom-code editor profile:
- codeType: ${r.codeType}
- language: ${r.language}
- documentVersion: ${v}
` + (r.isNewDocument && v === 0 && blank4(session.state.code) ? "- this is a new document; the canonical template is included below and is already the current document at version 0. Do not call getCode just to initialize the template.\n<canonical-template>\n" + r.initialCode + "\n</canonical-template>" : "The existing document contents are intentionally withheld from context. Read them with getCode before editing.");
  if (r.codeType !== "component")
    return instructions;
  const prefix4 = "samples/custom-code/components/";
  const index3 = JSON.parse(requireFixedResource(session.resources, prefix4 + "index.json", "Sample").content);
  const sections = [instructions, "Trusted component render-body snippets for this run. Match the task to the closest component type and use only that snippet as the implementation starting point. Insert it inside the canonical CodeInApplication render method or a class component returned from that entry point; do not treat it as a complete module. Replace example text and data with the task's real values. Do not copy demo URLs, object IDs, or placeholder records into final code. Declare inputParameters only when the task needs configurable inputs. Preserve unrelated existing code."];
  for (const sample2 of index3.samples) {
    const path = prefix4 + sample2.file, source3 = requireFixedResource(session.resources, path, "Sample").content;
    sections.push(`### ${sample2.componentType}
${sample2.description}
Resource: ${path}
\`\`\`tsx
${source3}
\`\`\``);
  }
  return sections.join("\n\n");
}
function projectFrontendCustomCodeMessages(messages2) {
  const index3 = messages2.findIndex((m) => m.role === "user");
  if (index3 < 0)
    return messages2;
  let changed3 = false;
  const contents = messages2[index3].contents.map((content) => {
    if (content.type !== "text" || typeof content.text !== "string")
      return content;
    try {
      const input2 = JSON.parse(content.text);
      if (input2 === null || Array.isArray(input2) || typeof input2 !== "object" || typeof input2.code !== "string")
        return content;
      delete input2.code;
      changed3 = true;
      return { ...content, text: JSON.stringify(input2) };
    } catch {
      return content;
    }
  });
  if (!changed3)
    return messages2;
  const projected = messages2.slice();
  projected[index3] = { ...messages2[index3], contents };
  return projected;
}
function verifyVersion(session, version2) {
  requireValue(version2 == null || version2 === session.state.documentVersion, "CustomCodeStaleVersion", `Document version ${version2} is stale; current version is ${session.state.documentVersion}.`);
}
function setCustomCode(session, code, expectedDocumentVersion) {
  requireValue(typeof code === "string", "CustomCodeInputInvalid", "code");
  verifyVersion(session, expectedDocumentVersion);
  requireValue(session.state.documentVersion < 2147483647, "CustomCodeVersionOverflow", "documentVersion");
  code = resolveCustomCode(session.requirements.codeType, code, session.resources);
  const documentVersion = session.state.documentVersion + 1;
  return deepFreeze({ ...session, state: { code, documentVersion, definition: { codeType: session.requirements.codeType, language: session.requirements.language, code, documentVersion } } });
}
function editingError(session, error2) {
  const lineLengths = codeLineLengths(currentCode(session));
  return { success: false, errorCode: error2.code, message: error2.path, documentVersion: session.state.documentVersion, lineCount: lineLengths.length, lineLengths };
}
function malformedInput(error2) {
  return error2 instanceof ProtocolError && ["InvalidObject", "MissingField", "UnknownField"].includes(error2.code);
}
function invalidRequest(session, message2) {
  return { ...editingError(session, new ProtocolError("invalid_request", message2)), retryable: true };
}
function readCustomCodeRange(session, range) {
  try {
    return { success: true, documentVersion: session.state.documentVersion, range, code: getCodeRange(currentCode(session), range) };
  } catch (e) {
    if (malformedInput(e))
      return invalidRequest(session, "Both start and end require integer line and character.");
    if (e instanceof ProtocolError)
      return editingError(session, e);
    throw e;
  }
}
function editCustomCode(session, edits, expectedDocumentVersion) {
  const reject9 = (message2) => ({ session, result: invalidRequest(session, message2) });
  if (expectedDocumentVersion != null && !Number.isInteger(expectedDocumentVersion))
    return reject9("Use the integer documentVersion returned by getCode.");
  verifyVersion(session, expectedDocumentVersion);
  const hint = "Each edit requires range and a string newText as siblings. Both start and end require integer line and character. Use an empty string for deletion.";
  if (!Array.isArray(edits))
    return reject9(hint);
  let code;
  try {
    code = applyCodeEdits(currentCode(session), edits);
  } catch (e) {
    if (malformedInput(e) || e instanceof ProtocolError && e.path === "newText")
      return reject9(hint);
    if (e instanceof ProtocolError && ["INVALID_RANGE", "INVALID_EDITS"].includes(e.code))
      return { session, result: editingError(session, e) };
    throw e;
  }
  const next = setCustomCode(session, code, expectedDocumentVersion);
  return { session: next, result: { codeType: next.requirements.codeType, language: next.requirements.language, documentVersion: next.state.documentVersion, codeLength: currentCode(next).length } };
}
function readCustomCodeSymbols(session, maxSymbols = 100) {
  return { documentVersion: session.state.documentVersion, symbols: getCodeDocumentSymbols(currentCode(session), maxSymbols) };
}

// dist/core/domains/custom-code/validation.js
var application = /\b(?:export\s+class\s+CodeInApplication|export\s+default\s+(?:class\b|\{))/;
var serviceMain = /\bexport\s+async\s+function\s+main\s*\(\s*\{(?=[^}]*\bconnections\b)(?=[^}]*\bparams\b)(?=[^}]*\bmodules\b)[^}]*\}/;
var builtIn = /\b(?:require\s*\(|(?:import|export)\s+.*?\s+from\s*['"](?:fs|path|crypto|http|https|child_process|net|tls|vm)['"]|process\b|global\b|__dirname\b|__filename\b|setTimeout\s*\(|setInterval\s*\()/gs;
var network = /\b(?:https?:\/\/)?(?:localhost|127\.0\.0\.1|\[::1\]|::1|169\.254(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9]?[0-9])){2}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}|[\w-]+\.(?:local|internal))\b/gi;
function diagnostic(code, message2, text58, start = null, end = start) {
  const from = start === null ? null : codePositionAt(text58, start, true), to = end === null ? null : codePositionAt(text58, end, true);
  return { code, message: message2, severity: "error", line: from?.line ?? null, character: from?.character ?? null, endLine: to?.line ?? null, endCharacter: to?.character ?? null };
}
var compilerFiles = Object.freeze({ component: "component.tsx", action: "action.ts", service: "service.ts" });
function checkCustomCode(codeType, code) {
  requireValue(typeof codeType === "string" && !isBuilderWhitespace(codeType), "InvalidCustomCodeType", "codeType");
  requireValue(typeof code === "string", "InvalidString", "code");
  const diagnostics = [];
  if (code.length > 256 * 1024)
    diagnostics.push(diagnostic("CODE_TOO_LARGE", "Code exceeds the 262144 character validation limit.", code));
  let entry;
  if (codeType === "component") {
    if (!application.test(code))
      entry = ["COMPONENT_EXPORT", "Component code must export CodeInApplication or a default CodeInComp object."];
    else if (!/\brender\s*\(/.test(code))
      entry = ["COMPONENT_RENDER", "Component code must implement render(context, fieldsValues, readonly)."];
  } else if (codeType === "action") {
    if (!application.test(code))
      entry = ["ACTION_EXPORT", "Action code must export CodeInApplication or a default CodeInComp object."];
    else if (!/\bexecute\s*\(/.test(code))
      entry = ["ACTION_EXECUTE", "Action code must implement execute(context, fieldsValues)."];
  } else if (codeType === "service") {
    if (!serviceMain.test(code))
      entry = ["SERVICE_MAIN", "Service code must export async main({ connections, params, modules })."];
  } else
    entry = ["CODE_TYPE", `Unsupported custom code type '${codeType}'.`];
  if (entry)
    diagnostics.push(diagnostic(entry[0], entry[1], code, 0));
  if (codeType === "service")
    for (const [pattern2, id11, message2] of [
      [builtIn, "SERVICE_SANDBOX", "Node.js built-ins and globals are unavailable in the ClearScript sandbox."],
      [network, "SERVICE_SSRF", "Private, loopback, metadata, or internal network targets are not allowed."]
    ]) {
      let count5 = 0;
      for (const match2 of code.matchAll(pattern2)) {
        if (count5++ === 10)
          break;
        diagnostics.push(diagnostic(id11, message2, code, match2.index, match2.index + match2[0].length));
      }
    }
  return { diagnostics, fileName: diagnostics.length ? null : compilerFiles[codeType] };
}
async function validateCustomCode(codeType, code, compiler) {
  const { diagnostics, fileName } = checkCustomCode(codeType, code);
  if (fileName === null)
    return { valid: false, diagnostics, compiledCode: null, compilerVersion: "not-run" };
  const compilation = await compiler.compile(codeType, code, fileName);
  diagnostics.push(...compilation.diagnostics);
  return { valid: compilation.success && diagnostics.every((d) => d.severity !== "error"), diagnostics, compiledCode: compilation.compiledCode, compilerVersion: compilation.compilerVersion };
}
export { nativeListObject, copyWorkflowForm, prepareCompleteDataReportSchedule, layoutCompleteDataReportGraph, validateCustomCode, configureRowColors, anyNativeListSequence, filterSequence, nativeDataListInfoDefinitionJsonType, nativeDataListFieldDefinitionJsonType, normalizeNativeDataListInfoDefinition, normalizeNativeDataListFieldDefinition, getNextNativeDataListFieldIndex, createNativeDataListFieldName, NativeReportNullReferenceError, normalizeNativeDataListFieldRules, createCompleteNativeReportTitle, createCompleteNativeReportBackingFields, nativeDataListMetadataJsonTypes, nativeListEnumerable, mapNativeListSequence, deserializeNativeDataListJson, allNativeListSequence, singleNativeListSequence, readNativeListAgentContextFrame, resolveNativeDataListFormField, nativeDataListViewIndexFromLayouts, concatNativeListSequence, nativeListAgentFrameFromDefinition, convertNativeDataListFieldToWorkflowFormControl, validateNativeFilterLiteralPlan, validateNativeFilterLiteralConditions, native_form_report_generated_default, REAL_SOURCE_FORM_REPORT_REQUIREMENTS, projectReportVariables, validateRealSourceFormReportResources, formReportSourceAppId, fixedFormReportSource, realSourceFormReportSchema, prepareRealSourceFormReport, FORM_REPORT_DRAFT_REQUIREMENTS, validateFormReportDraftResources, FORM_REPORT_STATUS_REPAIR_REQUIREMENTS, validateFormReportStatusRepairResources, nativeFilterLiteralOperandsErrorMessage, routeCompleteDataReportGraph, serializeNativeDataListJson, readNativeDataListMetadata, writeNativeDataListMetadata, readNativeDataListFieldDefinition, writeNativeDataListFieldDefinition, parseNativeDataListFormRules, nativeDataListWorkflowFieldControl, readNativeDataListInfoDefinition, writeNativeDataListInfoDefinition, frame, writeNativeListAgentContextFrame, distinctNativeListSequence, createNativeDataListNotificationReference, nativeListHasCompletedLayoutView, getRequiredNativeListAgentFrame, readNativeDataListViewIndex, createCompleteNativeReportAttr, createCompleteNativeReportListInfo, nativeDataReportSetDefinitionInputSchema, nativeDataReportScheduleInputProjectionJsonType, createNativeDataReportScheduleInputSchema, NativeDataReportDefinitionSupport, DATA_REPORT_TIMEZONE_RESOURCE, prepareCatalogDataReportSchedule, inactiveReportSchedule, dataReportGraphSaveRequirements, prepareDataReportGraphSaveDefinition, analyzeWorkflowDesignerReceipt, planWorkflowFormCopy, validateStandardViewBatchInput, createStandardViews, prepareStandardView, finalizeStandardViews, codeLineLengths, codePositionAt, getCodeRange, applyCodeEdits, getCodeDocumentSymbols, resolveCustomCode, createCustomCodeSession, currentCode, readCustomCode, customCodeInstructions, projectFrontendCustomCodeMessages, setCustomCode, readCustomCodeRange, editCustomCode, readCustomCodeSymbols, checkCustomCode };
