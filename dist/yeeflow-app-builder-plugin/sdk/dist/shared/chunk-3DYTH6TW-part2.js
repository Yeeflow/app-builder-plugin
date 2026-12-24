import "./chunk-3DYTH6TW-part1.js";
import { requireValue, resourcePath, sha256, deepFreeze, normalizedScopes, catalogKind, scopeAllows, isBuilderWhitespace, ProtocolError, builderResourcePath, builderScopeAllows, ordinalIgnoreCaseKey, rankBuilderResourceDocuments, object, projectProviderSchema, buildBuilderInstructions, DATA_REPORT_RESOURCE_REQUIREMENTS, validateDataReportResources, assertJson, exact, DATA_REPORT_GRAPH_REQUIREMENTS, prepareCompleteDataReportGraph, DataReportValidationError, dataReportGraphSaveRequirements, prepareDataReportGraphSaveDefinition, decodeDataReportCarrier, canonicalJson, prepareDataReportDraftDomain, registeredTool, parseMcpBody, int64, inspectDataReportDraftBaseline, checkedDataReportExecutionInput, assertResourceReleaseIdentity, text, isNativeHost, matchesMcpEndpoint, prepareDataReportParentDomain, validateDataReportParentDomain, native_form_report_generated_default, validateOfflineFormReportCandidate, prepareRealSourceFormReport, realSourceFormReportSchema, decodeFormReportCarrier, encodeFormReportCarrier, prepareFormReportUpdate, buildFormReportListView, prepareFormReportMapping, allocateReportBackingField, reportStorageType, formReportBackingRules, validateCompleteFormReportSettings, checkedFormReportExecutionInput, FORM_REPORT_RESOURCE_REQUIREMENTS, REAL_SOURCE_FORM_REPORT_REQUIREMENTS, formReportSourceAppId, validateFormReportDraftResources, validateFormReportStatusRepairResources, fixedFormReportSource, formReportDraftWireProjection, FORM_REPORT_STATUS_REPAIR_REQUIREMENTS, FORM_REPORT_DRAFT_REQUIREMENTS, checkScheduledWorkflowTarget, validateScheduledWorkflowResources, renameScheduledComponentCarrier, checkedWorkflowExecutionInput, SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS, SCHEDULED_WORKFLOW_NAME, validateScheduledWorkflowConstructionResources, validateScheduledComponentCarrier, prepareScheduledWorkflow, encodeScheduledWorkflowSettings, SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS, scheduledDraftContractHash, validateScheduledWorkflowDraftResources, decodeScheduledWorkflowSettings, configureScheduledWorkflowSettings, parseNativeGuidExact, validateScheduledWorkflow, validateEditedVariableBindings, SCHEDULED_WORKFLOW_DRAFT_REQUIREMENTS } from "./chunk-3DYTH6TW-part0.js";
import { resourceDigest, canonicalReleaseJson, parseReleaseBytes, data_report_native_schema_generated_default, projectDataReportGraphUpdate, projectDataReportParent, contentHash, native_data_report_generated_default, bindDataReportNativeBaseline, dataReportDraftBaselineDefinition, bytesHash } from "./chunk-3DYTH6TW-part1.js";


// dist/runtime/compact-resources.js
async function readReleaseText(name, read3, expectedHash) {
  const index = await read3(name);
  if (!index.startsWith('{"resourceParts":')) {
    requireValue(!expectedHash || resourceDigest(index) === expectedHash, "FileHashMismatch", name);
    return index;
  }
  const { resourceParts, sha256: sha2562, ...published } = JSON.parse(index);
  requireValue(Number.isInteger(resourceParts) && resourceParts >= 2 && resourceParts <= 128, "InvalidResourceParts", name);
  const parts = await Promise.all(Array.from({ length: resourceParts }, (_, i) => read3(name + "." + String(i + 1).padStart(3, "0") + ".txt")));
  const text26 = parts.join("");
  requireValue((!expectedHash || expectedHash === sha2562) && resourceDigest(text26) === sha2562, "FileHashMismatch", name);
  if (name.endsWith("release.manifest.json")) {
    const { source: _source, ...expected } = JSON.parse(text26);
    requireValue(JSON.stringify(published) === JSON.stringify(expected), "ReleaseIndexMismatch", name);
  }
  return text26;
}

// dist/runtime/resource-catalog.js
import { performance as performance4 } from "node:perf_hooks";

// dist/runtime/resource-file-cache.js
import { constants } from "node:fs";
import { lstat, open, readdir, realpath } from "node:fs/promises";
import { isAbsolute, resolve, sep } from "node:path";
import { performance as performance3 } from "node:perf_hooks";

// dist/runtime/observation.js
import { performance as performance2 } from "node:perf_hooks";
var ExecutionObservation = class {
  now;
  started;
  stages = [];
  counters = {};
  activeStages = 0;
  constructor(now = () => performance2.now()) {
    this.now = now;
    this.started = now();
  }
  stage(phase, source2 = "runtime-direct") {
    const start = this.now();
    let finished = false;
    this.activeStages++;
    return (status, counters = {}) => {
      requireValue(!finished, "StageAlreadyFinished", phase);
      for (const [key2, value] of Object.entries(counters))
        requireValue(Number.isSafeInteger(value) && value >= 0, "InvalidCounter", key2);
      finished = true;
      this.activeStages--;
      const result = { phase, source: source2, status, counters: { ...counters }, durationMs: this.now() - start };
      this.stages.push(result);
      for (const [key2, value] of Object.entries(counters))
        this.counters[key2] = (this.counters[key2] ?? 0) + value;
      return result;
    };
  }
  summary(status, workload = {}, complete = true) {
    return structuredClone({
      durationMs: this.now() - this.started,
      stages: this.stages,
      counters: this.counters,
      workload,
      complete: complete && this.activeStages === 0,
      observationSource: "runtime-direct",
      status
    });
  }
};

// dist/runtime/resource-file-cache.js
var CatalogTelemetry = class {
  logger;
  context;
  samples = [];
  observation = new ExecutionObservation();
  constructor(logger, context) {
    this.logger = logger;
    this.context = context;
  }
  stage(phase) {
    this.logger?.log({ level: "DEBUG", event: "stage.started", component: "Catalog", ...this.context ? { context: this.context } : {}, phase });
    return this.observation.stage(phase);
  }
  record(sample, counters = {}, finish3) {
    (finish3 ?? this.observation.stage(sample.phase))("Succeeded", counters);
    this.samples.push({ ...sample });
    if (this.samples.length > 128)
      this.samples.shift();
    this.logger?.log({
      level: "DEBUG",
      event: "stage.finished",
      component: "Catalog",
      ...this.context ? { context: this.context } : {},
      phase: sample.phase,
      status: "Succeeded",
      durationMs: sample.durationMs,
      counters,
      workload: { records: sample.entries, inputBytes: sample.bytes },
      details: { cacheSource: sample.cache, bytes: sample.bytes }
    });
  }
  failed(phase, finish3, code = "CatalogReadFailed", counters = {}) {
    finish3("Failed", counters);
    this.logger?.log({ level: "ERROR", event: "runtime.error", component: "Catalog", ...this.context ? { context: this.context } : {}, phase, status: "Failed", counters, errorCode: code, retryDisposition: "none" });
  }
  measurements() {
    return structuredClone(this.samples);
  }
};
var fingerprint = (stat2) => [stat2.dev, stat2.ino, stat2.size, stat2.mtimeMs, stat2.ctimeMs, stat2.mode].join(":");
async function checkedPath(root, path2) {
  requireValue(isAbsolute(root), "AbsoluteRootRequired", "resource");
  const absolute = resolve(root);
  requireValue(await realpath(absolute) === absolute && !(await lstat(absolute)).isSymbolicLink(), "ReleaseSymlinkEscape", "resource");
  let current = absolute;
  if (path2 !== void 0) {
    resourcePath(path2);
    for (const part of path2.split("/")) {
      current = resolve(current, part);
      requireValue(!(await lstat(current)).isSymbolicLink(), "SymlinkRejected", path2);
    }
    requireValue((await realpath(current)).startsWith(absolute + sep), "PathEscape", path2);
  }
  return current;
}
var ResourceFileCache = class {
  telemetry;
  maxEntries;
  maxBytes;
  entries = /* @__PURE__ */ new Map();
  inFlight = /* @__PURE__ */ new Map();
  bytes = 0;
  // Keep a complete resource publication and its manifest resident during scoped batch reads.
  constructor(telemetry = new CatalogTelemetry(), maxEntries = 128, maxBytes = 32 * 1024 * 1024) {
    this.telemetry = telemetry;
    this.maxEntries = maxEntries;
    this.maxBytes = maxBytes;
    requireValue(Number.isSafeInteger(maxEntries) && maxEntries >= 0 && Number.isSafeInteger(maxBytes) && maxBytes >= 0, "InvalidCacheBounds", "resource");
  }
  evict(key2) {
    const entry = this.entries.get(key2);
    if (entry)
      this.bytes -= entry.length;
    this.entries.delete(key2);
  }
  occupancy() {
    return { entries: this.entries.size, bytes: this.bytes };
  }
  async read(request) {
    const { root, relativePath, namespace, authorize, signal, expectedHash, expectedLength } = request;
    authorize();
    signal?.throwIfAborted();
    resourcePath(relativePath);
    const key2 = JSON.stringify([resolve(root), namespace, relativePath]);
    const started = performance3.now(), finish3 = this.telemetry.stage("read");
    let cache = "miss", physicalReads = 0;
    let ownedFlight;
    try {
      const path2 = await checkedPath(root, relativePath), before = await lstat(path2), signature = fingerprint(before);
      requireValue(before.isFile() && (before.mode & 292) !== 0, "UnreadableResource", relativePath);
      const previous = this.entries.get(key2);
      let value;
      if (previous?.signature === signature) {
        cache = "hit";
        value = previous;
        this.entries.delete(key2);
        this.entries.set(key2, previous);
      } else {
        cache = previous ? "refresh" : "miss";
        this.evict(key2);
        const flightKey = key2 + signature;
        let flight = this.inFlight.get(flightKey);
        if (flight)
          cache = "reuse";
        else {
          flight = (async () => {
            const handle = await open(path2, constants.O_RDONLY | constants.O_NOFOLLOW);
            try {
              requireValue(fingerprint(await handle.stat()) === signature, "FileChangedDuringRead", relativePath);
              physicalReads++;
              const bytes = await handle.readFile();
              requireValue(fingerprint(await handle.stat()) === signature && fingerprint(await lstat(await checkedPath(root, relativePath))) === signature, "FileChangedDuringRead", relativePath);
              const content = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
              return { content, contentHash: resourceDigest(bytes), length: bytes.length, signature };
            } finally {
              await handle.close();
            }
          })();
          this.inFlight.set(flightKey, flight);
          ownedFlight = { key: flightKey, value: flight };
        }
        value = await flight;
      }
      signal?.throwIfAborted();
      requireValue(fingerprint(await lstat(await checkedPath(root, relativePath))) === value.signature, "FileChangedDuringRead", relativePath);
      requireValue(expectedHash === void 0 || value.contentHash === expectedHash, "FileHashMismatch", relativePath);
      requireValue(expectedLength === void 0 || value.length === expectedLength, "FileLengthMismatch", relativePath);
      if (!this.entries.has(key2) && value.length <= this.maxBytes && this.maxEntries > 0) {
        requireValue(fingerprint(await lstat(await checkedPath(root, relativePath))) === value.signature, "FileChangedDuringRead", relativePath);
        if (!this.entries.has(key2)) {
          while (this.entries.size >= this.maxEntries || this.bytes + value.length > this.maxBytes)
            this.evict(this.entries.keys().next().value);
          this.entries.set(key2, value);
          this.bytes += value.length;
        }
      }
      const durationMs = performance3.now() - started;
      this.telemetry.record({ phase: "read", durationMs, entries: 1, bytes: value.length, cache }, {
        fileReads: physicalReads,
        cacheHits: cache === "hit" ? 1 : 0,
        cacheMisses: cache === "miss" || cache === "refresh" ? 1 : 0,
        cacheRefreshes: cache === "refresh" ? 1 : 0,
        reuses: cache === "reuse" ? 1 : 0
      }, finish3);
      return { content: value.content, contentHash: value.contentHash, length: value.length, cache, durationMs };
    } catch (error2) {
      this.evict(key2);
      this.telemetry.failed("read", finish3, "CatalogReadFailed", { fileReads: physicalReads });
      throw error2;
    } finally {
      if (ownedFlight && this.inFlight.get(ownedFlight.key) === ownedFlight.value)
        this.inFlight.delete(ownedFlight.key);
    }
  }
  /** Fresh directory inventory; no cached listing masks additions/deletions. No file contents are read. */
  async list(root, prefix2, authorize, signal) {
    authorize();
    signal?.throwIfAborted();
    if (prefix2)
      resourcePath(prefix2);
    const start = await checkedPath(root, prefix2 || void 0), paths2 = [];
    const walk = async (directory2, path2) => {
      for (const entry of await readdir(directory2, { withFileTypes: true })) {
        signal?.throwIfAborted();
        requireValue(!entry.isSymbolicLink(), "SymlinkRejected", path2);
        const child3 = path2 ? path2 + "/" + entry.name : entry.name;
        if (entry.isDirectory())
          await walk(await checkedPath(root, child3), child3);
        else {
          requireValue(entry.isFile(), "UnsupportedResourceFile", child3);
          paths2.push(resourcePath(child3));
        }
      }
    };
    await walk(start, prefix2);
    return paths2.sort();
  }
};

// dist/runtime/resource-catalog.js
var parseDocumentJson = (text26) => JSON.parse(text26.charCodeAt(0) === 65279 ? text26.slice(1) : text26);
var BoundedCache = class {
  maxEntries;
  maxBytes;
  values = /* @__PURE__ */ new Map();
  bytes = 0;
  constructor(maxEntries = 32, maxBytes = 4 * 1024 * 1024) {
    this.maxEntries = maxEntries;
    this.maxBytes = maxBytes;
  }
  get(key2) {
    const entry = this.values.get(key2);
    if (!entry)
      return void 0;
    this.values.delete(key2);
    this.values.set(key2, entry);
    return entry.value;
  }
  set(key2, value, bytes) {
    if (bytes > this.maxBytes)
      return;
    const previous = this.values.get(key2);
    if (previous) {
      this.bytes -= previous.bytes;
      this.values.delete(key2);
    }
    while (this.values.size >= this.maxEntries || this.bytes + bytes > this.maxBytes) {
      const first2 = this.values.keys().next().value, entry = this.values.get(first2);
      this.values.delete(first2);
      this.bytes -= entry.bytes;
    }
    this.values.set(key2, { value, bytes });
    this.bytes += bytes;
  }
};
var LocalResourceCatalog = class {
  lock;
  fileCache;
  release;
  // Only the two immutable release payloads use this index. Every hit rechecks each
  // file through the authorized cache, without rebuilding multi-MiB JSON strings.
  verifiedParts = /* @__PURE__ */ new Map();
  documents = new BoundedCache(64);
  parsed = new BoundedCache();
  compiled = new BoundedCache();
  compiling = /* @__PURE__ */ new Map();
  compilerIds = /* @__PURE__ */ new WeakMap();
  compilerCount = 0;
  releaseDirectory;
  constructor(options) {
    requireValue(options.lock.formatVersion === "1.0" && options.lock.sdkVersion === "0.1.0" && options.lock.protocolVersion === "1.0" && /^(?:uat|production)-[a-f0-9]{64}$/.test(options.lock.resourceVersion), "ReleaseVersionMismatch", "lock");
    sha256(options.lock.packageSha256);
    sha256(options.lock.manifestSha256);
    this.releaseDirectory = options.releaseDirectory;
    this.lock = deepFreeze(structuredClone(options.lock));
    this.fileCache = options.fileCache ?? new ResourceFileCache();
  }
  /** Integrity check only; returns no scoped resource content. */
  async verifyRelease(signal) {
    await this.#verified(() => {
    }, signal);
    signal?.throwIfAborted();
  }
  /** Fixed publication metadata for trusted service preparation; this does not grant searchable scopes. */
  async getReleaseManifest(signal) {
    const release = await this.#verified(() => {
    }, signal);
    signal?.throwIfAborted();
    return release.manifest;
  }
  /** New preparation against a local Builder root must match all current source bytes.
   * Restore paths deliberately use only the original immutable publication. */
  async verifyCurrentSource(resourceRoot, signal) {
    const manifest = await this.getReleaseManifest(signal), inventory = manifest.sourceInventory?.resources;
    requireValue(inventory, "CompleteCurrentResourcePublicationRequired", "resources");
    const list = async () => (await this.fileCache.list(resourceRoot, "", () => {
    }, signal)).filter((path2) => ![".gitkeep", ".ds_store"].includes(path2.split("/").at(-1).toLowerCase()));
    const expected = inventory.map((file) => file.path);
    requireValue(canonicalReleaseJson(await list()) === canonicalReleaseJson(expected), "ResourceSourceOutOfDate", "resources inventory");
    for (const file of inventory) {
      const current = await this.fileCache.read({
        root: resourceRoot,
        relativePath: file.path,
        namespace: "current-source",
        authorize: () => {
        },
        ...signal ? { signal } : {}
      });
      requireValue(current.length === file.length && current.contentHash === file.sha256, "ResourceSourceOutOfDate", file.path);
    }
    requireValue(canonicalReleaseJson(await list()) === canonicalReleaseJson(expected), "ResourceSourceChangedDuringCheck", "resources inventory");
  }
  async #verified(authorize, signal) {
    authorize();
    signal?.throwIfAborted();
    const root = this.releaseDirectory, namespace = this.lock.resourceVersion;
    try {
      const lock = await this.fileCache.read({
        root,
        namespace,
        relativePath: "lock.json",
        authorize,
        expectedHash: resourceDigest(canonicalReleaseJson(this.lock)),
        ...signal ? { signal } : {}
      });
      const readFile3 = (relativePath) => this.fileCache.read({ root, namespace, relativePath, authorize, ...signal ? { signal } : {} });
      const read3 = async (name, hash3) => {
        const file = await readFile3(name);
        if (file.contentHash === hash3)
          return file;
        const previous = this.release && this.verifiedParts.get(name);
        if (previous && previous.indexHash === file.contentHash) {
          await Promise.all([...previous.parts].map(async ([path2, digest3]) => {
            requireValue((await readFile3(path2)).contentHash === digest3, "FileHashMismatch", path2);
          }));
          return void 0;
        }
        const parts = /* @__PURE__ */ new Map();
        const content = await readReleaseText(name, async (path2) => {
          if (path2 === name)
            return file.content;
          const part = await readFile3(path2);
          parts.set(path2, part.contentHash);
          return part.content;
        }, hash3);
        this.verifiedParts.set(name, { indexHash: file.contentHash, parts });
        return { content, length: Buffer.byteLength(content) };
      };
      const manifest = await read3("manifest.json", this.lock.manifestSha256);
      const pkg = await read3("package.json", this.lock.packageSha256);
      if (!this.release) {
        const start = performance4.now(), finish3 = this.fileCache.telemetry.stage("build");
        try {
          requireValue(pkg && manifest, "FileChangedDuringRead", "release");
          this.release = parseReleaseBytes(pkg.content, manifest.content, lock.content);
          this.fileCache.telemetry.record({
            phase: "build",
            durationMs: performance4.now() - start,
            entries: this.release.files.length,
            bytes: pkg.length,
            cache: "verified-release-miss"
          }, { initializations: 1 }, finish3);
        } catch (error2) {
          this.fileCache.telemetry.failed("build", finish3, "ReleaseVerificationFailed");
          throw error2;
        }
      }
      return this.release;
    } catch (error2) {
      this.release = void 0;
      throw error2;
    }
  }
  permission(path2, scopes) {
    resourcePath(path2);
    const normalized = normalizedScopes(scopes);
    return () => requireValue(catalogKind(path2) && scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  }
  file(release, path2) {
    const file = release.manifest.files.find((file2) => file2.path === resourcePath(path2));
    requireValue(file, "MissingResource", path2);
    return file;
  }
  index(file) {
    return deepFreeze({
      relativePath: file.path,
      kind: catalogKind(file.path) ?? (file.path.startsWith("prompts/") ? "Prompt" : "Schema"),
      contentHash: sha256(file.sha256),
      length: file.length,
      domain: file.domain
    });
  }
  document(release, path2) {
    const file = this.file(release, path2), key2 = file.path + ":" + file.sha256;
    const start = performance4.now(), finish3 = this.fileCache.telemetry.stage("read");
    const existing = this.documents.get(key2);
    if (existing) {
      this.fileCache.telemetry.record({ phase: "read", durationMs: performance4.now() - start, entries: 1, bytes: existing.length, cache: "document-hit" }, { cacheHits: 1 }, finish3);
      return existing;
    }
    try {
      const encoded = release.files.find((entry) => entry.path === path2);
      const bytes = Buffer.from(encoded.base64, "base64");
      requireValue(bytes.length === file.length && resourceDigest(bytes) === file.sha256, "FileHashMismatch", path2);
      const content = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
      const decoded = content.charCodeAt(0) === 65279 ? content.slice(1) : content;
      requireValue(!isBuilderWhitespace(decoded), "EmptyResource", path2);
      const document = deepFreeze({ ...this.index(file), content });
      this.documents.set(key2, document, bytes.length);
      this.fileCache.telemetry.record({ phase: "read", durationMs: performance4.now() - start, entries: 1, bytes: document.length, cache: "document-miss" }, { cacheMisses: 1 }, finish3);
      return document;
    } catch (error2) {
      this.fileCache.telemetry.failed("read", finish3, "ResourceDecodeFailed");
      throw error2;
    }
  }
  page(entries, page) {
    const offset = page.offset ?? 0, limit = page.limit ?? entries.length;
    requireValue(Number.isSafeInteger(offset) && offset >= 0 && Number.isSafeInteger(limit) && limit >= 0 && (limit > 0 || entries.length === 0), "InvalidIndexPage", "catalog");
    const end = Math.min(entries.length, offset + limit);
    const start = performance4.now(), finish3 = this.fileCache.telemetry.stage("build");
    const result = deepFreeze({ entries: entries.slice(offset, end), total: entries.length, ...end < entries.length ? { nextOffset: end } : {} });
    this.fileCache.telemetry.record({
      phase: "build",
      durationMs: performance4.now() - start,
      entries: result.entries.length,
      bytes: Buffer.byteLength(canonicalReleaseJson(result)),
      cache: "manifest-index"
    }, {}, finish3);
    return result;
  }
  async get(path2, scopes, signal) {
    const release = await this.#verified(this.permission(path2, scopes), signal);
    return this.document(release, path2);
  }
  /** Exact Provider preload binding. Does not grant access to adjacent Catalog paths. */
  async getAgentPreload(agentType, pathInput, signal) {
    const path2 = resourcePath(pathInput);
    const release = await this.#verified(() => {
    }, signal);
    const agent2 = this.agent(release, agentType);
    if (!catalogKind(path2) || !this.file(release, agent2.path).references.some((ref) => ref.relation === "preload" && ref.path === path2))
      return void 0;
    return this.document(release, path2);
  }
  builderDocument(release, path2, validateSchema = true, allowEmpty = false) {
    let document;
    try {
      document = this.document(release, path2);
    } catch (error2) {
      if (!(error2 instanceof ProtocolError) || error2.code !== "EmptyResource")
        throw error2;
      if (!allowEmpty)
        throw new Error(`AI Builder resource '${path2}' is empty.`);
      const file = this.file(release, path2), encoded = release.files.find((file2) => file2.path === path2);
      document = { ...this.index(file), content: new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(Buffer.from(encoded.base64, "base64")) };
    }
    const content = document.content.charCodeAt(0) === 65279 ? document.content.slice(1) : document.content;
    if (!allowEmpty && isBuilderWhitespace(content))
      throw new Error(`AI Builder resource '${path2}' is empty.`);
    if (validateSchema && document.kind === "Schema" && JSON.parse(content) === null)
      throw new Error(`Schema '${path2}' is empty.`);
    return deepFreeze({
      kind: document.kind,
      relativePath: path2,
      mediaType: document.kind === "Schema" ? "application/schema+json" : path2.toLowerCase().endsWith(".json") ? "application/json" : "text/markdown",
      content,
      contentHash: resourceDigest(content)
    });
  }
  /** Native nullable content contract, with authorization before cache/package I/O. */
  async getBuilderResource(pathInput, scopesInput, signal) {
    const path2 = builderResourcePath(pathInput), scopes = [...scopesInput];
    if (!catalogKind(path2) || !builderScopeAllows(path2, scopes))
      return null;
    const release = await this.#verified(() => requireValue(builderScopeAllows(path2, scopes), "ResourceScopeDenied", path2), signal);
    const file = release.manifest.files.find((file2) => ordinalIgnoreCaseKey(file2.path) === ordinalIgnoreCaseKey(path2));
    if (!file)
      return null;
    const document = this.builderDocument(release, file.path);
    return deepFreeze({ ...document, relativePath: path2 });
  }
  /** Native list returns authorized document contents below a directory, rather than index paging. */
  async listBuilderResources(prefixInput, scopesInput, signal) {
    const prefix2 = builderResourcePath(prefixInput), scopes = [...scopesInput];
    if (!scopes.length)
      return [];
    const release = await this.#verified(() => {
    }, signal), normalized = ordinalIgnoreCaseKey(prefix2 + "/");
    const documents = release.manifest.files.filter((file) => ordinalIgnoreCaseKey(file.path).startsWith(normalized) && catalogKind(file.path) && builderScopeAllows(file.path, scopes) && (catalogKind(file.path) !== "Schema" || file.path.toLowerCase().endsWith(".json"))).map((file) => {
      signal?.throwIfAborted();
      return this.builderDocument(release, file.path);
    });
    return deepFreeze(documents);
  }
  /** Native search retains Source scoring, decoded text and the 1..10 clamp. */
  async searchBuilderResources(query, scopesInput, maxResults = 5, signal) {
    requireValue(typeof query === "string", "InvalidQuery", "catalog");
    if (isBuilderWhitespace(query))
      throw new Error("The value cannot be an empty string or composed entirely of whitespace. (Parameter 'query')");
    requireValue(Number.isInteger(maxResults) && maxResults >= -2147483648 && maxResults <= 2147483647, "InvalidSearchResultLimit", "maxResults");
    const scopes = [...scopesInput];
    if (!scopes.length)
      return [];
    const release = await this.#verified(() => {
    }, signal);
    const documents = release.manifest.files.filter((file) => catalogKind(file.path) && builderScopeAllows(file.path, scopes)).map((file) => {
      signal?.throwIfAborted();
      return { ...this.builderDocument(release, file.path, false, true), length: file.length, domain: file.domain };
    });
    return deepFreeze(rankBuilderResourceDocuments(query, documents).slice(0, Math.max(1, Math.min(10, maxResults))));
  }
  async list(prefix2, scopes, signal, page = {}) {
    page = { ...page };
    if (prefix2 !== "")
      resourcePath(prefix2);
    const allowed2 = normalizedScopes(scopes);
    const release = await this.#verified(() => requireValue(allowed2.length > 0, "ResourceScopeDenied", prefix2), signal);
    const entries = release.manifest.files.filter((file) => (prefix2 === "" || file.path === prefix2 || file.path.startsWith(prefix2 + "/")) && catalogKind(file.path) && scopeAllows(file.path, allowed2) && (catalogKind(file.path) !== "Schema" || file.path.endsWith(".json"))).map((file) => this.index(file));
    return this.page(entries, page);
  }
  /** Search authorized verified content with Builder's ranking; index paging remains available. */
  async search(query, scopes, signal, page = {}) {
    requireValue(typeof query === "string" && query.trim(), "InvalidQuery", "catalog");
    page = { ...page };
    const allowed2 = normalizedScopes(scopes);
    const release = await this.#verified(() => requireValue(allowed2.length > 0, "ResourceScopeDenied", "search"), signal);
    const documents = release.manifest.files.filter((file) => catalogKind(file.path) && scopeAllows(file.path, allowed2)).map((file) => {
      signal?.throwIfAborted();
      return this.document(release, file.path);
    });
    const results = rankBuilderResourceDocuments(query, documents).map((result) => ({
      ...this.index(this.file(release, result.relativePath)),
      snippet: result.snippet,
      score: result.score
    }));
    signal?.throwIfAborted();
    return this.page(results, page);
  }
  /** Unicode code-point offsets permit complete reconstruction without splitting a character. */
  async getSegment(path2, scopes, offset = 0, characters = 4096, signal) {
    requireValue(Number.isSafeInteger(offset) && offset >= 0 && Number.isSafeInteger(characters) && characters > 0, "InvalidSegment", path2);
    const document = await this.get(path2, scopes, signal), text26 = Array.from(document.content), end = Math.min(text26.length, offset + characters);
    const index = { relativePath: document.relativePath, contentHash: document.contentHash, length: document.length, kind: document.kind, domain: document.domain };
    return {
      ...index,
      content: text26.slice(offset, end).join(""),
      totalCharacters: text26.length,
      ...end < text26.length ? { nextOffset: end } : {}
    };
  }
  agent(release, agentType) {
    const agent2 = release.manifest.agents.find((agent3) => agent3.agentType === agentType);
    requireValue(agent2, "MissingAgentBinding", agentType);
    return agent2;
  }
  async resolveInstruction(agentType, signal) {
    requireValue(typeof agentType === "string" && agentType.length > 0, "MissingAgentBinding", "agent");
    const release = await this.#verified(() => {
      if (this.release)
        this.agent(this.release, agentType);
    }, signal), agent2 = this.agent(release, agentType);
    const definition = object(parseDocumentJson(this.document(release, agent2.path).content), agent2.path);
    const binding2 = object(definition.resources, agent2.path + ".resources");
    const refs = this.file(release, agent2.path).references;
    const paths2 = refs.filter((ref) => ref.relation === "provider-common-injection" || ref.relation === "provider-todos");
    paths2.push({ path: String(binding2.instructionPath), relation: "instruction" });
    for (const path2 of binding2.instructionResourcePaths ?? [])
      paths2.push({ path: path2, relation: "instructionResourcePaths" });
    for (const ref of refs.filter((ref2) => ref2.relation === "provider-control-behavior-summary"))
      paths2.push({ path: ref.path, relation: ref.relation });
    const seen = /* @__PURE__ */ new Set();
    const fragments = paths2.filter((item) => {
      if (seen.has(item.path))
        return false;
      seen.add(item.path);
      return true;
    }).map((item) => {
      requireValue(refs.some((ref) => ref.path === item.path && ref.relation === item.relation), "UnboundInstruction", item.path);
      return { relation: item.relation, document: this.document(release, item.path) };
    });
    const preloads = (binding2.preloadedResourcePaths ?? []).map((path2) => {
      requireValue(refs.some((ref) => ref.path === path2 && ref.relation === "preload"), "UnboundPreload", path2);
      return this.index(this.file(release, path2));
    });
    const exposure = definition.toolExposure;
    let toolExposure;
    if (exposure && exposure.enabled !== false) {
      const path2 = builderResourcePath(exposure.inputSchemaPath);
      requireValue(refs.some((ref) => ref.path === path2 && ref.relation === "tool-input-schema"), "UnboundToolInputSchema", path2);
      const document = this.document(release, path2), inputSchemaJson = document.content.charCodeAt(0) === 65279 ? document.content.slice(1) : document.content;
      const schema = object(parseDocumentJson(inputSchemaJson), path2);
      requireValue(schema.type === "object", "AgentToolInputSchemaMustBeObject", path2);
      toolExposure = {
        enabled: true,
        name: exposure.name,
        displayName: exposure.displayName,
        description: exposure.description,
        inputSchemaPath: path2,
        inputSchemaJson,
        inputSchemaHash: resourceDigest(inputSchemaJson)
      };
    }
    return deepFreeze({
      agentType,
      role: String(binding2.role),
      allowedScopes: agent2.allowedResourceScopes,
      fragments,
      preloads,
      binding: {
        source: this.index(this.file(release, agent2.path)),
        outputMode: String(definition.outputMode),
        artifactType: String(definition.outputArtifactType),
        schemaVersion: String(definition.outputSchemaVersion),
        toolNames: definition.toolNames ?? [],
        ...toolExposure ? { exposedTool: toolExposure.name, toolExposure } : {},
        children: (definition.childAgents ?? []).filter((child3) => child3.enabled !== false).map((child3) => child3.agentType),
        modelRoles: agent2.modelSchemas.map((schema) => schema.role)
      }
    });
  }
  /** Native rendering, separate from Host routing/profile adaptation. Schema projection text retains this publication's identity. */
  async resolveBuilderInstructions(agentType, signal) {
    const snapshot = await this.resolveBuilderSnapshot(agentType, signal);
    return { instructions: snapshot.instructions, stateBackedInstructions: snapshot.stateBackedInstructions };
  }
  /** Native Provider snapshot from one fixed publication; independent of Host profile adaptation. */
  async resolveBuilderSnapshot(agentType, signal) {
    const release = await this.#verified(() => {
      if (this.release)
        this.agent(this.release, agentType);
    }, signal);
    const agent2 = this.agent(release, agentType), declaration = this.document(release, agent2.path);
    const definition = object(parseDocumentJson(declaration.content), agent2.path), binding2 = object(definition.resources, "resources");
    requireValue(binding2.instructionResourceProjection == null, "UnsupportedInstructionProjection", agent2.path);
    const refs = this.file(release, agent2.path).references;
    const paths2 = /* @__PURE__ */ new Map();
    const add2 = (path2, kind2) => {
      resourcePath(path2);
      paths2.set(ordinalIgnoreCaseKey(path2), { path: path2, kind: kind2 });
    };
    for (const ref of refs.filter((ref2) => ["provider-common-injection", "provider-todos"].includes(ref2.relation)))
      add2(ref.path, "Prompt");
    add2(binding2.instructionPath, "Prompt");
    for (const role of ["outcome", "plan", "result"]) {
      const model = agent2.modelSchemas.find((schema) => schema.role === role);
      if (model)
        add2(model.sourcePath, "Schema");
    }
    for (const path2 of binding2.preloadedResourcePaths ?? []) {
      const kind2 = catalogKind(path2);
      requireValue(kind2, "UnsupportedPreload", path2);
      add2(path2, kind2);
    }
    const preloads = new Set((binding2.preloadedResourcePaths ?? []).map(ordinalIgnoreCaseKey));
    for (const path2 of binding2.instructionResourcePaths ?? [])
      if (!preloads.has(ordinalIgnoreCaseKey(path2))) {
        add2(path2, "Prompt");
        preloads.add(ordinalIgnoreCaseKey(path2));
      }
    for (const ref of refs.filter((ref2) => ref2.relation === "provider-control-behavior-summary"))
      add2(ref.path, "Prompt");
    const schemaJson = /* @__PURE__ */ new Map();
    for (const role of ["plan", "result", "outcome"]) {
      const model = agent2.modelSchemas.find((schema) => schema.role === role);
      if (!model)
        continue;
      const dependencies = /* @__PURE__ */ new Set();
      const collect = (path2) => {
        if (dependencies.has(path2))
          return;
        dependencies.add(path2);
        for (const ref of this.file(release, path2).references)
          if (ref.relation === "$ref")
            collect(ref.path);
      };
      collect(model.sourcePath);
      const available = [...dependencies].map((path2) => ({ relativePath: path2, content: this.document(release, path2).content }));
      const projected = projectProviderSchema(model.sourcePath, available);
      for (const path2 of projected.resourcePaths)
        if (!paths2.has(ordinalIgnoreCaseKey(path2)))
          add2(path2, "Schema");
      schemaJson.set(role, projected.schemaJson);
    }
    const documents = [...paths2.values()].map(({ path: path2, kind: kind2 }) => {
      const document = this.document(release, path2);
      const content = document.content.charCodeAt(0) === 65279 ? document.content.slice(1) : document.content;
      requireValue(!isBuilderWhitespace(content), "EmptyResource", path2);
      return { ...document, kind: kind2, content };
    });
    const instructions = buildBuilderInstructions({
      role: binding2.role,
      instructionPath: binding2.instructionPath,
      instructionResourcePaths: binding2.instructionResourcePaths ?? [],
      preloadedResourcePaths: binding2.preloadedResourcePaths ?? [],
      toolNames: definition.toolNames ?? [],
      includeSharedExecutionInstructions: binding2.includeSharedExecutionInstructions !== false
    }, documents, schemaJson.get("outcome") ?? null);
    const resources = documents.sort((a, b) => a.relativePath < b.relativePath ? -1 : a.relativePath > b.relativePath ? 1 : 0).map((document) => ({
      kind: document.kind,
      relativePath: document.relativePath,
      mediaType: document.kind === "Schema" ? "application/schema+json" : document.relativePath.toLowerCase().endsWith(".json") ? "application/json" : "text/markdown",
      content: document.content.charCodeAt(0) === 65279 ? document.content.slice(1) : document.content,
      contentHash: resourceDigest(document.content.charCodeAt(0) === 65279 ? document.content.slice(1) : document.content)
    }));
    signal?.throwIfAborted();
    return deepFreeze({
      snapshotId: resourceDigest(resources.map((document) => document.relativePath + "|" + document.contentHash).join("\n")),
      agentType,
      ...instructions,
      planSchemaJson: schemaJson.get("plan") ?? null,
      outputSchemaJson: schemaJson.get("outcome") ?? null,
      resultSchemaJson: schemaJson.get("result") ?? null,
      resources
    });
  }
  async resolveSchema(requestInput, scopes, signal) {
    const request = { ...requestInput };
    let release, path2, sourcePath;
    if (request.usage === "original") {
      path2 = sourcePath = resourcePath(request.relativePath);
      release = await this.#verified(this.permission(path2, scopes), signal);
      requireValue(catalogKind(path2) === "Schema", "NotSchema", path2);
    } else if (request.usage === "filter-output") {
      requireValue(["ListLayoutAgent", "FilterPlanningAgent"].includes(request.agentType), "UnboundHardValidator", "agentType");
      release = await this.#verified(() => {
      }, signal);
      this.agent(release, request.agentType);
      const binding2 = release.manifest.filterEmbedding;
      requireValue(binding2.sourcePath === "schemas/data-filter/schema.json" && binding2.consumerPath === "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/Filter/FilterMutationEngine.cs" && binding2.logicalName === "Akmii.AIBuilder.Engine.Resources.DataFilterSchema.json" && release.manifest.schemaUsage.hardValidator.some((entry) => entry.sourcePath === binding2.sourcePath && entry.consumerPath === binding2.consumerPath), "UnboundHardValidator", "filter-output");
      path2 = sourcePath = binding2.sourcePath;
    } else {
      requireValue(request.usage === "model", "InvalidSchemaUsage", "schema");
      normalizedScopes(scopes);
      release = await this.#verified(() => {
        if (this.release)
          this.agent(this.release, request.agentType);
      }, signal);
      const model = this.agent(release, request.agentType).modelSchemas.find((schema) => schema.role === request.role);
      requireValue(model, "MissingModelSchema", request.agentType);
      path2 = model.projectionPath;
      sourcePath = model.sourcePath;
    }
    const document = this.document(release, path2), key2 = document.contentHash;
    let json25 = this.parsed.get(key2);
    if (json25 === void 0) {
      json25 = deepFreeze(parseDocumentJson(document.content));
      this.parsed.set(key2, json25, document.length);
    }
    const embedded = release.manifest.schemaUsage.hardValidator.find((schema) => schema.sourcePath === sourcePath);
    return deepFreeze({
      usage: request.usage === "original" && path2.startsWith("schemas/datalist/layout/") ? "layout-metadata" : request.usage,
      document,
      json: json25,
      sourcePath,
      sourceHash: sha256(this.file(release, sourcePath).sha256),
      ...embedded ? { embeddedSource: { consumerPath: embedded.consumerPath, lifecycle: embedded.lifecycle } } : {}
    });
  }
  async compileSchema(request, scopes, compiler, signal) {
    const schema = await this.resolveSchema(request, scopes, signal);
    requireValue(schema.usage !== "layout-metadata", "LayoutMetadataIsNotJsonSchema", schema.document.relativePath);
    let compilerId = this.compilerIds.get(compiler);
    if (compilerId === void 0) {
      compilerId = ++this.compilerCount;
      this.compilerIds.set(compiler, compilerId);
    }
    const key2 = [this.lock.resourceVersion, schema.document.contentHash, schema.usage, compilerId, compiler.id].join(":");
    const start = performance4.now(), finish3 = this.fileCache.telemetry.stage("compile");
    try {
      const previous = this.compiled.get(key2);
      let value = previous, cache = "compiled-hit";
      if (previous === void 0) {
        let flight = this.compiling.get(key2);
        cache = flight ? "compiled-reuse" : "compiled-miss";
        if (!flight) {
          flight = Promise.resolve().then(() => compiler.compile(schema));
          this.compiling.set(key2, flight);
          void flight.finally(() => this.compiling.delete(key2)).catch(() => {
          });
        }
        value = await flight;
        requireValue(value !== void 0, "CompilerReturnedNoArtifact", compiler.id);
        this.compiled.set(key2, value, schema.document.length);
      }
      signal?.throwIfAborted();
      this.fileCache.telemetry.record({ phase: "compile", durationMs: performance4.now() - start, entries: 1, bytes: schema.document.length, cache }, { initializations: cache === "compiled-miss" ? 1 : 0, reuses: cache === "compiled-miss" ? 0 : 1 }, finish3);
      return value;
    } catch (error2) {
      this.fileCache.telemetry.failed("compile", finish3, "SchemaCompilationFailed");
      throw error2;
    }
  }
};

// dist/runtime/current-resource-authority.js
async function openCurrentResourceAuthority(catalog, signal) {
  signal?.throwIfAborted();
  requireValue(catalog instanceof LocalResourceCatalog, "VerifiedResourceCatalogRequired", "catalog");
  const release = catalog.lock, releaseDirectory = catalog.releaseDirectory;
  const checkBinding2 = () => requireValue(catalog.lock === release && catalog.releaseDirectory === releaseDirectory, "MixedResourceRelease", "catalog");
  const manifest = await LocalResourceCatalog.prototype.getReleaseManifest.call(catalog, signal);
  checkBinding2();
  const inventory = manifest.sourceInventory?.resources;
  requireValue(inventory, "CompleteCurrentResourcePublicationRequired", "resources");
  requireValue(manifest.resourceVersion === release.resourceVersion && manifest.source.revision === release.sourceRevision && resourceDigest(canonicalReleaseJson(manifest)) === release.manifestSha256, "MixedResourceRelease", "catalog");
  const sourceByPath = new Map(inventory.map((file) => [file.path, file]));
  return deepFreeze({ release, manifest, async read(relativePath, allowedScopes, readSignal = signal) {
    readSignal?.throwIfAborted();
    const path2 = resourcePath(relativePath), kind2 = catalogKind(path2), scopes = Object.freeze([...allowedScopes]);
    requireValue(kind2 && scopeAllows(path2, normalizedScopes(scopes)), "ResourceScopeDenied", path2);
    checkBinding2();
    const source2 = sourceByPath.get(path2);
    requireValue(source2, "MissingRequiredResource", path2);
    const document = await LocalResourceCatalog.prototype.get.call(catalog, path2, scopes, readSignal);
    readSignal?.throwIfAborted();
    checkBinding2();
    requireValue(document.relativePath === path2 && document.kind === kind2 && document.length === source2.length && Buffer.byteLength(document.content) === source2.length && document.contentHash === source2.sha256 && resourceDigest(document.content) === source2.sha256, "FixedResourceIdentityMismatch", path2);
    return document;
  } });
}

// dist/runtime/data-report-resources.js
function dataReportScopes(allowedScopes, signal) {
  signal?.throwIfAborted();
  requireValue(Array.isArray(allowedScopes) && allowedScopes.every((scope2) => typeof scope2 === "string"), "DataReportAllowedScopesRequired", "allowedScopes");
  const fixed = deepFreeze([...allowedScopes]), normalized = normalizedScopes(fixed);
  for (const [path2] of DATA_REPORT_RESOURCE_REQUIREMENTS)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  return fixed;
}
async function dataReportResources(resourceCatalog, allowedScopes, signal) {
  const scopes = dataReportScopes(allowedScopes, signal), source2 = await openCurrentResourceAuthority(resourceCatalog, signal);
  const resources = [];
  for (const [path2, kind2] of DATA_REPORT_RESOURCE_REQUIREMENTS) {
    const document = await source2.read(path2, scopes, signal);
    requireValue(document.kind === kind2, "DataReportResourceMetadataMismatch", path2);
    resources.push({ relativePath: path2, content: document.content, contentHash: document.contentHash, kind: kind2 });
  }
  validateDataReportResources(resources);
  return deepFreeze(resources);
}
async function prepareCurrentDataReportGraph(catalog, input2, allowedScopes, signal) {
  assertJson(input2);
  const fixed = structuredClone(input2);
  exact(fixed, ["graph", "sourceConditionFields"], ["throughNodeId"], "dataReportGraphInput");
  requireValue(Array.isArray(fixed.graph?.childshapes), "InvalidDataReportGraph", "graph.childshapes");
  for (const [index, shape] of fixed.graph.childshapes.entries()) {
    const path2 = `graph.childshapes/${index}`, node = object(shape, path2);
    requireValue(typeof object(node.stencil, path2 + "/stencil").id === "string", "InvalidDataReportGraph", path2 + "/stencil/id");
    object(node.properties, path2 + "/properties");
  }
  requireValue(Object.values(object(fixed.sourceConditionFields, "sourceConditionFields")).every((fields) => Array.isArray(fields) && fields.every((field) => typeof field === "string")), "InvalidDataReportGraphSourceFields", "sourceConditionFields");
  if (fixed.throughNodeId !== void 0)
    requireValue(typeof fixed.throughNodeId === "string" && fixed.graph.childshapes.some((shape) => shape.id === fixed.throughNodeId && shape.stencil.id !== "SequenceFlow"), "InvalidDataReportGraph", "throughNodeId");
  const authority = await openCurrentResourceAuthority(catalog, signal);
  const resources = await Promise.all(DATA_REPORT_GRAPH_REQUIREMENTS.map(async (path2) => {
    const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(path2, allowedScopes, signal);
    return { relativePath, content, contentHash: contentHash2, kind: kind2 };
  }));
  signal?.throwIfAborted();
  try {
    return { valid: true, ...prepareCompleteDataReportGraph(fixed.graph, resources, fixed.sourceConditionFields, fixed.throughNodeId) };
  } catch (error2) {
    if (!(error2 instanceof DataReportValidationError))
      throw error2;
    return { valid: false, message: error2.message };
  }
}
async function prepareCurrentDataReportGraphSave(catalog, input2, allowedScopes, signal) {
  assertJson(input2);
  const fixed = deepFreeze(structuredClone(input2)), scopes = dataReportScopes(allowedScopes, signal);
  const requirements2 = dataReportGraphSaveRequirements(fixed);
  const normalized = normalizedScopes(scopes);
  for (const [path2] of requirements2)
    requireValue(scopeAllows(path2, normalized), "ResourceScopeDenied", path2);
  const authority = await openCurrentResourceAuthority(catalog, signal);
  const resources = await Promise.all(requirements2.map(async ([path2, expectedKind]) => {
    const { relativePath, content, contentHash: contentHash2, kind: kind2 } = await authority.read(path2, scopes, signal);
    requireValue(kind2 === expectedKind, "DataReportResourceMetadataMismatch", path2);
    return { relativePath, content, contentHash: contentHash2, kind: kind2 };
  }));
  signal?.throwIfAborted();
  const prepared2 = prepareDataReportGraphSaveDefinition(fixed, resources);
  const schema = data_report_native_schema_generated_default.Schema;
  const proposed = fixed.baseline ? projectDataReportGraphUpdate(prepared2.definition, fixed.baseline.definition, fixed.baseline.carrier, schema, fixed.schedule !== void 0) : projectDataReportParent(prepared2);
  if (!fixed.baseline && fixed.schedule === void 0) {
    delete proposed.Model.Schedules;
    delete proposed.Model.ScheduleTimes;
  }
  const detail2 = decodeDataReportCarrier(proposed, schema);
  const request = { applicationId: fixed.target.applicationId, componentType: "DataReport", deleteMissing: false, detail: detail2 };
  return deepFreeze({
    ...prepared2,
    request,
    requestHash: contentHash(request),
    resources,
    saveSemantics: "Unconfirmed",
    nativeSubmit: false,
    formalIdentity: null
  });
}

// dist/runtime/data-report-draft.js
var json5 = (v) => {
  assertJson(v);
  return v;
};
var same7 = (a, b) => canonicalJson(json5(a)) === canonicalJson(json5(b));
var DATA_REPORT_DRAFT_BINDING = "codex-native-data-report-t23-draft-v1";
var dataReportDraftContractHash = contentHash({ binding: DATA_REPORT_DRAFT_BINDING, schema: native_data_report_generated_default.nativeContractHash, listStatus: 1, refresh: false });
function isNativeDataReportDraftInput(value) {
  return value?.objectKind === "DataReport" && "definition" in value && value.definition?.kind === "NativeDataReportDraftCandidate";
}
async function dataReportDraftResources(catalog, allowedScopes, signal) {
  return dataReportResources(catalog, allowedScopes, signal);
}
function prepareDataReportDraft(construction, resources) {
  assertJson(construction);
  exact(construction, construction.kind === "DataReportDraftCreate" ? ["kind", "input", "allocation", "components"] : ["kind", "input", "baselineRead", "confirmedCreate"], [], "construction");
  requireValue(construction.kind === "DataReportDraftCreate" || construction.kind === "DataReportDraftRename", "DataReportDraftConstructionInvalid", "kind");
  requireValue(construction.input.kind === (construction.kind === "DataReportDraftCreate" ? "DataReportParentCreate" : "DataReportParentRename"), "DataReportDraftConstructionInvalid", "input");
  const domain = prepareDataReportDraftDomain(construction, resources);
  requireValue(domain.source.proof === "McpListMetadata", "DataReportDraftRealSourceRequired", "source");
  let detail2;
  if (construction.kind === "DataReportDraftCreate") {
    const p = construction.input.input, a = construction.allocation;
    exact(a, ["registeredToolName", "rawResponse", "responseHash"], [], "allocation");
    const raw2 = a.rawResponse, b = object(raw2.structuredContent, "allocation");
    const ids = [
      p.target.reportId,
      ...p.fieldIds,
      p.viewId,
      ...p.nodeIds.map((id3) => id3.replace(/^s_/, "")),
      ...p.flowIds.map((id3) => id3.replace(/^s_/, "")),
      ...p.selections.map((s) => s.componentFieldId.replace(/^f_/, "")),
      ...p.selections.filter((s) => s.kind === "IdentityExpression").map((s) => s.outputFieldId.replace(/^f_/, ""))
    ];
    requireValue(a.registeredToolName === registeredTool("utils_generate_ids") && raw2.isError !== true && a.responseHash === contentHash(a.rawResponse) && same7(b.result, ids) && same7(parseMcpBody({ content: raw2.content ?? [] }), ids) && new Set(ids).size === ids.length, "DataReportDraftAllocationMismatch", "allocation");
    for (const id3 of ids) {
      int64(id3);
      requireValue(id3.length >= 16 && id3 !== domain.target.applicationId && id3 !== domain.source.listId, "DataReportDraftAllocationMismatch", "ids");
    }
    const c = construction.components;
    exact(c, ["applicationId", "componentType", "rawResponse"], [], "components");
    const body = object(parseMcpBody(c.rawResponse), "components");
    requireValue(c.applicationId === p.target.applicationId && c.componentType === "DataReport" && c.rawResponse.isError !== true && body.Status === 0 && Array.isArray(body.Data), "DataReportDraftComponentsMismatch", "components");
    for (const raw3 of body.Data) {
      const entry = object(raw3, "entry");
      requireValue(entry.ID !== p.target.reportId && String(entry.Name).trim().toLowerCase() !== p.name.trim().toLowerCase(), "DataReportDraftAlreadyExists", "components");
    }
    detail2 = projectDataReportParent(domain);
  } else {
    const raw2 = construction.baselineRead, b = object(parseMcpBody(raw2), "baselineRead");
    requireValue(raw2.isError !== true && b.Status === 0 && same7(b.Data, construction.input.baseline.carrier), "DataReportDraftBaselineReadMismatch", "baseline");
    const normalized = inspectDataReportDraftBaseline(construction.input.baseline.carrier, data_report_native_schema_generated_default.Schema);
    bindDataReportNativeBaseline(construction.input.baseline.definition, normalized, data_report_native_schema_generated_default.Schema, true);
    detail2 = structuredClone(construction.input.baseline.carrier);
    detail2.Model.Name = construction.input.name;
    detail2.List.Title = construction.input.name;
    requireValue(!same7(detail2, construction.input.baseline.carrier), "DataReportDraftRenameUnchanged", "Name");
    detail2.List.IsItemPerm = domain.definition.listInfo.IsItemPerm;
  }
  const validated = construction.kind === "DataReportDraftCreate" ? decodeDataReportCarrier(detail2, data_report_native_schema_generated_default.Schema) : inspectDataReportDraftBaseline(detail2, data_report_native_schema_generated_default.Schema);
  requireValue(validated.Model.Status === 1 && validated.List.Status === 1 && validated.Model.Ver === 1 && (construction.kind !== "DataReportDraftCreate" || validated.Model.Settings === "{}") && detail2.List.IsItemPerm === true, "DataReportDraftDefaultsMismatch", "parent");
  const request = {
    applicationId: domain.target.applicationId,
    componentType: "DataReport",
    deleteMissing: false,
    detail: detail2
  };
  return deepFreeze({
    kind: "NativeDataReportDraftCandidate",
    operation: domain.operation,
    target: domain.target,
    construction: structuredClone(construction),
    domain,
    request,
    requestHash: contentHash(request),
    wireOmissions: [
      ...domain.definition.fields.map((_, i) => "/fields/" + i + "/IsFilter"),
      ...domain.definition.views.map((_, i) => "/views/" + i + "/Read")
    ],
    saveContractHash: dataReportDraftContractHash,
    saveSemantics: "CompletedDataReportSaveAndPreservedRequest",
    formalIdentity: null,
    nativeSubmit: true
  });
}
function dataReportDraftExecutionArguments(value) {
  const input2 = checkedDataReportExecutionInput(value), pub = input2.publication;
  assertResourceReleaseIdentity(input2.resourceRelease);
  exact(pub, [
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
  exact(pub.parameters, ["appId"], [], "parameters");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  text(pub.pluginVersion, "pluginVersion");
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && Number.isInteger(pub.parameters.appId) && pub.parameters.appId > 0 && pub.parameters.appId <= 999 && input2.target.applicationId === input2.target.listSetId && input2.target.appId === pub.parameters.appId && input2.nativeFactsHash === native_data_report_generated_default.nativeContractHash, "DataReportDraftPublicationMismatch", "publication/release");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const r of input2.resources)
    requireValue(scopeAllows(r.relativePath, scopes), "ResourceScopeDenied", r.relativePath);
  const rebuilt = prepareDataReportDraft(input2.definition.construction, input2.resources);
  requireValue(same7(rebuilt, input2.definition), "DataReportDraftCandidateMismatch", "candidate");
  return json5(rebuilt.request);
}
function dataReportDraftSaveResponse(input2, requestHash, rawResponse) {
  dataReportDraftExecutionArguments(input2);
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: {
      code: "DataReportDraftSaveNotConfirmed",
      paths: [],
      source: "Transport",
      disposition: "manual"
    }
  };
  try {
    const raw2 = rawResponse, b = object(parseMcpBody(raw2), "response");
    if (typeof b.Status === "number" || typeof b.Status === "string")
      result.actualStatus = b.Status;
    exact(b, ["Status", "Data"], ["Message", "TotalCount"], "response");
    if (raw2.isError !== true && b.Status === 0 && b.Data === true) {
      const t = input2.target;
      result.status = "Succeeded";
      delete result.error;
      result.receipt = {
        kind: "DataReportSaveAcknowledgement",
        source: "CompletedDataReportSaveAndPreservedRequest",
        applicationId: int64(t.applicationId),
        listSetId: int64(t.listSetId),
        appId: t.appId,
        workspaceId: t.workspaceId,
        reportId: int64(t.reportId),
        listType: 64,
        requestHash: sha256(requestHash),
        responseHash: contentHash(rawResponse),
        saveContractHash: dataReportDraftContractHash
      };
    }
  } catch {
  }
  return deepFreeze({
    result,
    dataReportDraftResponse: {
      kind: "DataReportDraftSaveResponse",
      rawResponse: structuredClone(rawResponse),
      responseHash: contentHash(rawResponse)
    }
  });
}
function validateDataReportDraftResult(input2, requestHash, result) {
  dataReportDraftExecutionArguments(input2);
  const r = result.receipt, t = input2.target;
  requireValue(result.partialReceipts.length === 0 && (!r || r.kind === "DataReportSaveAcknowledgement"), "DataReportDraftReceiptMismatch", "receipt");
  if (r?.kind === "DataReportSaveAcknowledgement")
    requireValue(r.source === "CompletedDataReportSaveAndPreservedRequest" && r.listType === 64 && r.applicationId === t.applicationId && r.listSetId === t.listSetId && r.appId === t.appId && r.workspaceId === t.workspaceId && r.reportId === t.reportId && r.requestHash === requestHash && r.saveContractHash === dataReportDraftContractHash, "DataReportDraftReceiptMismatch", "receipt");
  requireValue(result.status !== "Succeeded" || result.actualStatus === 0 && r?.kind === "DataReportSaveAcknowledgement", "DataReportDraftReceiptRequired", "result");
}
function validateDataReportDraftResponse(input2, requestHash, result, response2) {
  requireValue(response2, "DataReportDraftResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = dataReportDraftSaveResponse(input2, requestHash, response2.rawResponse);
  requireValue(same7(result, rebuilt.result) && same7(response2, rebuilt.dataReportDraftResponse), "DataReportDraftResponseMismatch", "response");
  validateDataReportDraftResult(input2, requestHash, result);
}
function validateDataReportDraftParent(input2, own) {
  if (input2.operation === "Create")
    return;
  const c = input2.definition.construction;
  requireValue(c.kind === "DataReportDraftRename", "DataReportDraftOwnCreateRequired", "construction");
  const p = c.confirmedCreate;
  exact(p, ["stepKey", "attempt", "requestHash"], [], "confirmedCreate");
  text(p.stepKey, "stepKey");
  sha256(p.requestHash);
  requireValue(own && own.definition.operation === "Create" && own.definition.objectKind === "DataReport" && own.definition.stepKey === p.stepKey && own.attempt === p.attempt && own.requestHash === p.requestHash && same7(own.definition.target, input2.target) && same7(own.confirmedIds, [input2.target.reportId]), "DataReportDraftOwnCreateRequired", "parent");
  const prior = own.sourceSchema;
  requireValue(prior.kind === "NativeDataReportDraftCandidate" && prior.saveContractHash === dataReportDraftContractHash, "DataReportDraftOwnBaselineMismatch", "prior");
  requireValue(same7(c.input.baseline.definition, dataReportDraftBaselineDefinition(prior.domain, c.input.baseline.carrier, data_report_native_schema_generated_default.Schema)), "DataReportDraftOwnBaselineMismatch", "domain");
}

// dist/runtime/data-report-parent.js
deepFreeze(data_report_native_schema_generated_default);
var DATA_REPORT_PARENT_BINDING = "codex-local-data-report-parent-t23-v1";
var same8 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function renameCarrier(p, domain) {
  const carrier = bindDataReportNativeBaseline(p.baseline.definition, p.baseline.carrier, data_report_native_schema_generated_default.Schema, true);
  carrier.Model.Name = domain.definition.datareport.Name;
  carrier.List.Title = domain.definition.listInfo.Title;
  carrier.List.IsItemPerm = domain.definition.listInfo.IsItemPerm;
  return carrier;
}
function prepareDataReportParent(preparation, resources) {
  const domain = prepareDataReportParentDomain(preparation, resources);
  const detail2 = decodeDataReportCarrier(preparation.kind === "DataReportParentCreate" ? projectDataReportParent(domain) : renameCarrier(preparation, domain), data_report_native_schema_generated_default.Schema);
  const request = { applicationId: domain.target.applicationId, componentType: "DataReport", deleteMissing: false, detail: detail2 };
  const unmappedDomainPaths = [
    ...domain.definition.fields.flatMap((f, i) => Object.hasOwn(f, "IsFilter") ? ["/fields/" + i + "/IsFilter"] : []),
    ...domain.definition.views.flatMap((v, i) => Object.hasOwn(v, "Read") ? ["/views/" + i + "/Read"] : [])
  ];
  return deepFreeze({
    kind: "DataReportParentCandidate",
    operation: domain.operation,
    target: domain.target,
    construction: structuredClone(preparation),
    domain,
    request,
    requestHash: contentHash(request),
    constructionMetadata: { display: "Type0OutputColumns", wireMapping: "SupportedPropertiesWithDomainSidecar", unmappedDomainPaths },
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false
  });
}
function validateDataReportParent(value) {
  assertJson(value);
  exact(value, ["kind", "operation", "target", "construction", "domain", "request", "requestHash", "constructionMetadata", "saveSemantics", "formalIdentity", "nativeSubmit"], [], "parent");
  object(value.domain, "domain");
  validateDataReportParentDomain(value.construction, value.domain);
  requireValue(same8(prepareDataReportParent(value.construction, value.domain.resources), value), "DataReportParentCandidateMismatch", "parent");
}

// dist/runtime/catalog-binding.js
function checkedResourceReleaseLock(value) {
  assertResourceReleaseIdentity(value);
  return deepFreeze(structuredClone(value));
}
function captureCatalogLock(resourceCatalog, changedCode, signal) {
  const original = resourceCatalog.lock, release = checkedResourceReleaseLock(original);
  const bytes = canonicalJson(release);
  const check2 = () => {
    signal?.throwIfAborted();
    requireValue(resourceCatalog.lock === original && canonicalJson(resourceCatalog.lock) === bytes, changedCode, "catalog.lock");
  };
  check2();
  return { release, check: check2 };
}

// dist/runtime/form-report-execution.js
var same9 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var FORM_REPORT_EXECUTION_BINDING = "codex-local-form-report-t22-v1";
var formReportSaveToolHash = sha256(native_form_report_generated_default.tools.appbuilder_component_save.declarationHash);
var formReportNativeFactsHash = contentHash(native_form_report_generated_default.contract);
function encodeFormReportUpdate(prepared2, baseline, schema) {
  validateOfflineFormReportCandidate(prepared2);
  return encodeValidatedUpdate(prepared2, baseline, schema);
}
function encodeRealSourceFormReportUpdate(preparation, resources) {
  requireValue(preparation.kind === "RealSourceUpdate", "ReportRealUpdateRequired", "preparation");
  return encodeValidatedUpdate(prepareRealSourceFormReport(preparation, resources), preparation.input.baseline, realSourceFormReportSchema(resources));
}
function projectFormReportBackingField(listId, field) {
  return {
    ListID: listId,
    FieldID: field.FieldID,
    FieldName: field.FieldName,
    FieldType: field.FieldType,
    FieldIndex: field.FieldIndex,
    DisplayName: field.DisplayName,
    InternalName: field.InternalName,
    Type: field.Type,
    Status: field.Status,
    IsSystem: field.IsSystem,
    IsUnique: field.IsUnique,
    Rules: canonicalJson(field.Rules)
  };
}
function encodeValidatedUpdate(prepared2, baseline, schema) {
  requireValue(prepared2.operation === "Update" && prepared2.baseline, "ReportUpdateBaselineRequired", "prepared");
  const d = decodeFormReportCarrier(baseline, schema), prior = prepared2.baseline.definition;
  object(prior, "baseline/definition");
  object(prior.formreport, "baseline/formreport");
  object(prior.listInfo, "baseline/listInfo");
  requireValue(Array.isArray(prepared2.diff) && Array.isArray(prior.fields) && Array.isArray(prior.views), "ReportUpdateBaselineRequired", "baseline/diff/children");
  requireValue(canonicalJson(d.Model) === canonicalJson(prior.formreport) && d.List.ListID === prior.listInfo.ListID && d.List.Title === prior.listInfo.Title && d.List.Description === prior.listInfo.Description, "ReportNativeBaselineMismatch", "Model/List");
  requireValue(d.Fields.length === prior.fields.length, "ReportNativeChildMismatch", "Fields");
  const appendsFields = prepared2.definition.fields.length > prior.fields.length;
  for (const original of prior.fields) {
    const matches6 = d.Fields.filter((f) => f.FieldID === original.FieldID);
    requireValue(matches6.length === 1, "ReportNativeChildMismatch", "Fields/FieldID");
    const field = matches6[0];
    for (const key2 of ["FieldName", "FieldType", "InternalName", "Type", "DisplayName"])
      requireValue(field[key2] === original[key2], "ReportNativeBaselineMismatch", "Fields/" + original.FieldID + "/" + key2);
    if (appendsFields)
      requireValue(field.FieldIndex === original.FieldIndex, "ReportNativeBaselineMismatch", "Fields/" + original.FieldID + "/FieldIndex");
    requireValue(canonicalJson(JSON.parse(text(field.Rules, "Fields/Rules"))) === canonicalJson(original.Rules), "ReportNativeBaselineMismatch", "Fields/Rules");
  }
  for (const original of prior.views) {
    const matches6 = d.Layouts.filter((v) => v.LayoutID === original.LayoutID);
    requireValue(matches6.length === 1 && matches6[0].Type === original.Type && matches6[0].Title === original.Title, "ReportNativeBaselineMismatch", "Layouts/" + original.LayoutID);
  }
  let settingsChanged = false;
  for (const diff of prepared2.diff) {
    object(diff, "diff");
    text(diff.path, "diff/path");
    if (diff.path === "/formreport/Settings") {
      settingsChanged = true;
      continue;
    }
    const property = /^\/fields\/(\d+)\/(Rules|Type)$/.exec(diff.path);
    if (property) {
      const original = prior.fields[Number(property[1])], field2 = d.Fields.find((f) => f.FieldID === original.FieldID);
      requireValue(field2, "ReportNativeChildMismatch", diff.path);
      if (property[2] === "Rules")
        field2.Rules = canonicalJson(diff.after);
      else
        field2.Type = text(diff.after, diff.path);
      continue;
    }
    if (/^\/formreport\/Settings\/Fields\/\d+$/.test(diff.path)) {
      settingsChanged = true;
      continue;
    }
    const appendedField = /^\/fields\/(\d+)$/.exec(diff.path);
    if (appendedField) {
      const index = Number(appendedField[1]), field2 = prepared2.definition.fields[index];
      requireValue(field2 && index === d.Fields.length && !d.Layouts.some((layout) => layout.LayoutID === field2.FieldID), "ReportNativeChildMismatch", diff.path);
      d.Fields.push(projectFormReportBackingField(prior.listInfo.ListID, field2));
      continue;
    }
    const model = /^\/formreport\/(Name|Description)$/.exec(diff.path), list = /^\/listInfo\/(Title|Description)$/.exec(diff.path);
    const field = /^\/fields\/(\d+)\/DisplayName$/.exec(diff.path), view = /^\/views\/(\d+)\/Title$/.exec(diff.path);
    const label3 = /^\/formreport\/Settings\/Fields\/(\d+)\/Label$/.exec(diff.path);
    if (model?.[1] === "Description" || list?.[1] === "Description")
      requireValue(typeof diff.after === "string", "InvalidString", "diff/after");
    else
      text(diff.after, "diff/after");
    let carrier, key2;
    if (label3) {
      settingsChanged = true;
      continue;
    }
    if (model) {
      carrier = d.Model;
      key2 = model[1];
    } else if (list) {
      carrier = d.List;
      key2 = list[1];
    } else if (field || view) {
      const index = Number((field ?? view)[1]), originals = field ? prior.fields : prior.views;
      const original = object(originals[index], "baseline/child");
      const idKey = field ? "FieldID" : "LayoutID", entries = field ? d.Fields : d.Layouts;
      const matches6 = entries.filter((v) => v[idKey] === original[idKey]);
      requireValue(matches6.length === 1, "ReportNativeChildMismatch", diff.path);
      carrier = matches6[0];
      key2 = field ? "DisplayName" : "Title";
    } else {
      requireValue(false, "ReportNativeEditNotExpressible", diff.path);
    }
    requireValue(canonicalJson(carrier[key2]) === canonicalJson(diff.before), "ReportNativeBaselineMismatch", diff.path);
    carrier[key2] = diff.after;
  }
  if (settingsChanged)
    d.Model.Settings = prepared2.definition.formreport.Settings;
  return encodeFormReportCarrier(d, schema);
}
function prepareNativeFormReportUpdate(prepared2, baseline) {
  return packageFormReportUpdate(prepared2.target, baseline, encodeFormReportUpdate(prepared2, baseline, native_form_report_generated_default.contract.Schema));
}
function prepareScopedFormReportUpdate(input2, baseline) {
  requireValue(input2.source.proof === "McpSavedApprovalMetadata", "ReportRealSourceBindingMismatch", "source");
  const prepared2 = prepareFormReportUpdate(input2);
  const detail2 = encodeValidatedUpdate(prepared2, baseline, native_form_report_generated_default.contract.Schema);
  return { prepared: prepared2, candidate: packageFormReportUpdate(prepared2.target, baseline, detail2) };
}
function prepareScopedFormReportListView(target2, baseline, input2, layoutId, resources) {
  const batch = prepareScopedFormReportViews(target2, baseline, [input2], [layoutId], resources);
  return { prepared: batch.prepared[0], candidate: batch.candidate };
}
function prepareScopedFormReportViews(target2, baseline, inputs, layoutIds, resources) {
  requireValue(inputs.length > 0 && inputs.length === layoutIds.length, "ReportLayoutAllocationMismatch", "layouts");
  const report = { ...baseline, Layouts: [...baseline.Layouts] };
  const prepared2 = inputs.map((input2, index) => {
    const view = buildFormReportListView(report, input2, layoutIds[index], resources);
    report.Layouts.push({
      ListID: target2.reportId,
      LayoutID: view.LayoutID,
      Type: view.Type,
      Title: view.Title,
      LayoutView: JSON.stringify(view.LayoutView),
      Ext1: JSON.stringify(view.Ext1),
      IsDefault: false,
      IsItemPerm: false
    });
    return view;
  });
  const detail2 = encodeFormReportCarrier(report, native_form_report_generated_default.contract.Schema);
  return { prepared: prepared2, candidate: packageFormReportUpdate(target2, baseline, detail2) };
}
function appendColumnMappings(report, selections, context) {
  const { source: source2, resources, fieldIds } = context;
  requireValue(source2.proof === "McpSavedApprovalMetadata" && source2.identity.key === report.Model.DefKey && selections.length === fieldIds.length, "ReportRealSourceBindingMismatch", "appendMappings");
  const settings = JSON.parse(report.Model.Settings);
  const paths2 = [];
  if (settings.Filters === null) {
    delete settings.Filters;
    paths2.push("/Model/Settings/Filters");
  }
  for (const [index, field] of settings.Fields.entries()) {
    const path2 = "/Model/Settings/Fields/" + index;
    requireValue(field && typeof field === "object" && !Array.isArray(field), "ReportSettingsInvalid", path2);
    if (field.Attr === null) {
      delete field.Attr;
      paths2.push(path2 + "/Attr");
    }
    if (!Object.hasOwn(field, "Error")) {
      field.Error = {};
      paths2.push(path2 + "/Error");
    }
    requireValue(typeof field.Label === "string", "ReportSettingsInvalid", path2 + "/Label");
  }
  for (const [i, selection] of selections.entries()) {
    const entry = prepareFormReportMapping(selection, source2, { resources });
    requireValue(entry.Key !== "RequestTitle" && (!entry.PropName || settings.SubListID === "vlist_" + entry.ID), "ReportMappingOutsideScope", "appendMappings");
    requireValue(!settings.Fields.some((old) => old.Key === entry.Key || old.Label.toLowerCase() === entry.Label.toLowerCase()) && !report.Fields.some((old) => old.InternalName === entry.Key || text(old.DisplayName, "DisplayName").toLowerCase() === entry.Label.toLowerCase()), "DuplicateReportMapping", "appendMappings");
    const field = allocateReportBackingField(() => fieldIds[i], {
      internalName: entry.Key,
      displayName: entry.Label,
      type: entry.L_Type,
      fieldType: reportStorageType(entry.L_Type, false),
      rules: formReportBackingRules(entry, entry.L_Type)
    }, report.Fields);
    paths2.push("/Model/Settings/Fields/" + settings.Fields.length, "/Fields/" + report.Fields.length);
    settings.Fields.push(entry);
    report.Fields.push(projectFormReportBackingField(report.Model.ID, field));
  }
  const validation2 = validateCompleteFormReportSettings(settings, resources);
  requireValue(validation2.valid, "ReportSettingsInvalid", "/Model/Settings" + (validation2.issues[0]?.path ?? ""));
  report.Model.Settings = JSON.stringify(settings);
  return paths2;
}
function prepareScopedFormReportViewColumns(target2, baseline, input2, resources, context) {
  exact(input2, ["viewId", "columnFieldIds"], ["title", "appendMappings", "restoreImplicit"], "updateListView");
  requireValue(Array.isArray(input2.columnFieldIds), "ReportViewColumnsInvalid", "columnFieldIds");
  const index = baseline.Layouts.findIndex((view2) => view2.LayoutID === input2.viewId);
  requireValue(index >= 0 && baseline.Layouts.filter((view2) => view2.LayoutID === input2.viewId).length === 1, "ReportViewMissing", "viewId");
  const view = baseline.Layouts[index];
  requireValue(Number(view.Type) === 0, "ReportViewTypeInvalid", "viewId");
  const original = view.LayoutView == null || view.LayoutView === "" ? {} : object(JSON.parse(text(view.LayoutView, "Layouts/LayoutView")), "Layouts/LayoutView");
  const report = structuredClone(baseline);
  const changedPaths = ["/Layouts/" + index + "/LayoutView/layout"];
  const columnFieldIds = [...input2.columnFieldIds];
  if (input2.restoreImplicit !== void 0) {
    requireValue(input2.restoreImplicit === true && !columnFieldIds.length && input2.appendMappings === void 0 && input2.title === void 0 && Array.isArray(original.layout), "ReportImplicitRestoreInvalid", "restoreImplicit");
    delete original.layout;
  } else {
    if (input2.appendMappings !== void 0) {
      requireValue(context && Array.isArray(input2.appendMappings) && input2.appendMappings.length > 0, "ReportMappingsInvalid", "appendMappings");
      changedPaths.push(...appendColumnMappings(report, input2.appendMappings, context));
      columnFieldIds.push(...context.fieldIds);
    }
    const built = buildFormReportListView(report, { title: "__column_validation__", columnFieldIds }, "9223372036854775807", resources);
    const existing = Array.isArray(original.layout) ? original.layout.map((c) => object(c, "column")) : [];
    const layout = object(built.LayoutView, "LayoutView");
    original.layout = layout.layout.map((column, i) => {
      const fresh = object(column, "column");
      const prior = existing.find((c) => c.FieldID === fresh.FieldID);
      return prior ? { ...prior, Order: i + 1, Show: true } : fresh;
    });
  }
  const layouts = report.Layouts;
  const title = input2.title === void 0 ? void 0 : text(input2.title, "title").trim();
  if (title !== void 0)
    requireValue(title && !layouts.some((other, i) => i !== index && String(other.Title ?? "").trim().toLowerCase() === title.toLowerCase()), "ReportViewTitleInvalid", "title");
  layouts[index] = { ...view, ...title !== void 0 ? { Title: title } : {}, LayoutView: JSON.stringify(original) };
  if (title !== void 0)
    changedPaths.push("/Layouts/" + index + "/Title");
  const detail2 = encodeFormReportCarrier(report, native_form_report_generated_default.contract.Schema);
  return { changedPaths, prepared: { viewId: input2.viewId, columnFieldIds }, candidate: packageFormReportUpdate(target2, baseline, detail2) };
}
function packageFormReportUpdate(target2, baseline, detail2) {
  const request = { applicationId: target2.applicationId, componentType: "FormNewReport", deleteMissing: false, detail: detail2 };
  return deepFreeze({
    kind: "NativeFormReportUpdateCandidate",
    operation: "Update",
    target: structuredClone(target2),
    baseline: structuredClone(baseline),
    request,
    requestHash: contentHash(request),
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false
  });
}
function formReportExecutionArguments(value) {
  const input2 = checkedFormReportExecutionInput(value), pub = input2.publication;
  assertResourceReleaseIdentity(input2.resourceRelease);
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && input2.nativeFactsHash === formReportNativeFactsHash, "ReportExecutionPublicationMismatch", "publication/release/facts");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const [path2] of FORM_REPORT_RESOURCE_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  const rebuilt = prepareNativeFormReportUpdate(input2.preparation, input2.definition.baseline);
  requireValue(same9(rebuilt, input2.definition), "ReportNativeCandidateMismatch", "definition");
  return rebuilt.request;
}
function formReportSimulationResponse(rawResponse) {
  assertJson(rawResponse);
  const b = object(rawResponse, "response");
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: { code: "FormReportIdentityReceiptUnconfirmed", paths: [], source: "Transport", disposition: "manual" },
    ...typeof b.Status === "number" || typeof b.Status === "string" ? { actualStatus: b.Status } : {}
  };
  return deepFreeze({ result, formReportResponse: { kind: "FormReportSimulationResponse", rawResponse: structuredClone(rawResponse), responseHash: contentHash(rawResponse) } });
}
function validateFormReportResult(result) {
  requireValue(result.status !== "Succeeded" && result.receipt === void 0 && result.partialReceipts.length === 0, "FormReportIdentityReceiptUnconfirmed", "result");
}
function validateFormReportSimulationResponse(result, response2) {
  requireValue(response2, "ReportSimulationResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = formReportSimulationResponse(response2.rawResponse);
  requireValue(same9(rebuilt.result, result) && same9(rebuilt.formReportResponse, response2), "ReportSimulationResponseMismatch", "response");
}

// dist/runtime/form-report-real-source.js
var same10 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var REAL_SOURCE_FORM_REPORT_BINDING = "codex-local-form-report-t22-real-source-v1";
var realSourceFormReportFactsHash = formReportNativeFactsHash;
function prepareNativeRealSourceFormReport(preparation, resources) {
  const domain = prepareRealSourceFormReport(preparation, resources), schema = realSourceFormReportSchema(resources), d = domain.definition;
  let detail2;
  if (preparation.kind === "RealSourceUpdate")
    detail2 = encodeRealSourceFormReportUpdate(preparation, resources);
  else
    detail2 = encodeFormReportCarrier({
      Model: structuredClone(d.formreport),
      List: { ...structuredClone(d.listInfo), LayoutView: canonicalJson(d.listInfo.LayoutView) },
      Fields: d.fields.map((field) => projectFormReportBackingField(d.listInfo.ListID, field)),
      Layouts: d.views.map((v) => ({
        ListID: d.listInfo.ListID,
        LayoutID: v.LayoutID,
        Type: v.Type,
        Title: v.Title,
        LayoutView: canonicalJson(v.LayoutView),
        Ext1: canonicalJson(v.Ext1),
        IsDefault: v.IsDefault,
        IsItemPerm: v.IsItemPerm
      }))
    }, schema);
  const request = { applicationId: domain.target.applicationId, componentType: "FormNewReport", deleteMissing: false, detail: detail2 };
  return deepFreeze({
    kind: "NativeRealSourceFormReportCandidate",
    operation: domain.operation,
    target: structuredClone(domain.target),
    source: domain.source,
    domain,
    request,
    requestHash: contentHash(request),
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false,
    baselineAuthority: preparation.kind === "RealSourceUpdate" ? "LocalPreparedParent" : "None",
    nativeBaselineRead: false,
    unmappedDomainProperties: ["fields.IsFilter", "views.Read"]
  });
}
function anyFormReportExecutionArguments(value) {
  if (value.definition.kind === "NativeFormReportUpdateCandidate")
    return formReportExecutionArguments(value);
  const input2 = checkedFormReportExecutionInput(value);
  checkedResourceReleaseLock(input2.resourceRelease);
  requireValue(input2.definition.kind === "NativeRealSourceFormReportCandidate" && input2.preparation.kind !== "FormReportCandidate", "ReportRealExecutionMismatch", "input");
  const pub = input2.publication;
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "pluginVersion");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && isNativeHost(pub.host) && matchesMcpEndpoint(pub) && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0" && Number.isInteger(pub.parameters.appId) && pub.parameters.appId > 0 && pub.parameters.appId <= 999 && input2.nativeFactsHash === realSourceFormReportFactsHash, "ReportRealPublicationMismatch", "publication/release/facts");
  const scopes = normalizedScopes(input2.allowedScopes);
  for (const [path2] of REAL_SOURCE_FORM_REPORT_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  const createInput = input2.preparation.kind === "RealSourceCreate" ? input2.preparation.input : input2.preparation.input.createInput;
  requireValue(pub.parameters.appId === formReportSourceAppId(input2.resources, createInput.sourceMetadata), "ReportRealPublicationMismatch", "source/AppId");
  const rebuilt = prepareNativeRealSourceFormReport(input2.preparation, input2.resources);
  requireValue(same10(rebuilt, input2.definition), "ReportRealCandidateMismatch", "definition");
  return rebuilt.request;
}

// dist/runtime/form-report-draft.js
var json6 = (value) => {
  assertJson(value);
  return value;
};
var same11 = (a, b) => canonicalJson(json6(a)) === canonicalJson(json6(b));
var FormReportParentStatusError = class extends ProtocolError {
  expectedStatus;
  actualStatus;
  constructor(expectedStatus, actual) {
    super("ReportDraftParentMismatch", "/List/Status");
    this.expectedStatus = expectedStatus;
    this.actualStatus = typeof actual === "number" || typeof actual === "string" && /^[0-9]{1,10}$/.test(actual) ? actual : null;
  }
};
var FORM_REPORT_DRAFT_BINDING = "codex-native-form-report-t22-draft-v1";
var FORM_REPORT_STATUS_REPAIR_BINDING = "codex-native-form-report-t22-status-repair-v1";
var formReportStatusRepairContractHash = contentHash({ binding: FORM_REPORT_STATUS_REPAIR_BINDING, schema: realSourceFormReportFactsHash, fromStatus: 0, toStatus: 1 });
var isFormReportNativeBinding = (binding2) => [FORM_REPORT_DRAFT_BINDING, FORM_REPORT_STATUS_REPAIR_BINDING].includes(binding2);
var formReportNativeBinding = (input2) => input2.preparation.kind === "FormReportStatusRepair" ? FORM_REPORT_STATUS_REPAIR_BINDING : FORM_REPORT_DRAFT_BINDING;
var formReportDraftContractHash = contentHash({ binding: FORM_REPORT_DRAFT_BINDING, schema: realSourceFormReportFactsHash, listStatus: 0, listItemPermissions: true });
function isNativeFormReportDraftInput(input2) {
  return input2?.objectKind === "FormReport" && "formReportDraftContractHash" in input2 && (input2.formReportDraftContractHash === formReportDraftContractHash || input2.formReportDraftContractHash === formReportStatusRepairContractHash);
}
function publication(pub) {
  exact(pub, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(pub.parameters, ["appId"], [], "parameters");
  text(pub.pluginVersion, "value");
  sha256(pub.manifestHash);
  sha256(pub.configurationHash);
  requireValue(pub.kind === "AppPluginPublication" && pub.formatVersion === "1.0" && matchesMcpEndpoint(pub) && isNativeHost(pub.host) && Number.isInteger(pub.parameters.appId) && pub.parameters.appId > 0 && pub.parameters.appId <= 999 && pub.sdkVersion === "0.1.0" && pub.protocolVersion === "1.0", "ReportDraftPublicationMismatch", "publication");
}
function validateFormReportDraftAllocation(a, ids) {
  exact(a, ["registeredToolName", "rawResponse", "responseHash"], [], "allocation");
  requireValue(a.registeredToolName === registeredTool("utils_generate_ids") && a.responseHash === contentHash(a.rawResponse), "ReportDraftAllocationMismatch", "allocation");
  const raw2 = a.rawResponse, b = object(raw2.structuredContent, "allocation");
  requireValue(raw2.isError !== true && same11(b.result, ids) && ids.length > 0 && new Set(ids).size === ids.length && same11(parseMcpBody({ content: raw2.content ?? [] }), ids), "ReportDraftAllocationMismatch", "ids");
  for (const id3 of ids) {
    int64(id3);
    requireValue(id3.length >= 16, "ReportDraftAllocationMismatch", "ids");
  }
}
function validateParent(detail2, target2, source2, resources, status = 0) {
  const model = object(detail2.Model, "Model"), list = object(detail2.List, "List");
  for (const [valid, path2] of [
    [model.ID === target2.reportId, "/Model/ID"],
    [list.ListID === target2.reportId, "/List/ListID"],
    [list.Type === 32 || list.Type === "32", "/List/Type"],
    [model.DefKey === source2.identity.key, "/Model/DefKey"],
    [model.Name === list.Title, "/Model/Name"],
    [list.IsItemPerm === true, "/List/IsItemPerm"]
  ])
    requireValue(valid, "ReportDraftParentMismatch", path2);
  if (list.Status !== status && list.Status !== String(status))
    throw new FormReportParentStatusError(status, list.Status);
  text(model.Name, "value");
  const settings = object(JSON.parse(text(model.Settings, "Settings")), "Settings");
  requireValue(Array.isArray(settings.Fields) && settings.Fields.length > 0 && typeof settings.SubListID === "string", "ReportDraftMappingMismatch", "Settings");
  const mappings = settings.Fields.map((raw2) => object(raw2, "mapping"));
  const required3 = resources.filter((r) => FORM_REPORT_RESOURCE_REQUIREMENTS.some(([path2]) => path2 === r.relativePath));
  const keys = /* @__PURE__ */ new Set();
  for (const m of mappings) {
    const expected = prepareFormReportMapping(m.IsSystem ? { kind: "System", key: m.Key, label: String(m.Label) } : { kind: "Variable", variableId: String(m.ID), label: String(m.Label), ...m.PropName ? { childId: String(m.PropName) } : {} }, source2, { resources: required3 });
    requireValue(!keys.has(String(m.Key)) && Object.entries(expected).every(([key2, value]) => same11(m[key2], value)), "ReportDraftMappingMismatch", "Settings/Fields");
    keys.add(String(m.Key));
  }
  requireValue(mappings.some((m) => m.Key === "FormID" && m.ID === "FormID" && m.IsSystem === true && m.Required === true), "ReportDraftMappingMismatch", "Settings/Fields");
  requireValue(Array.isArray(detail2.Fields) && detail2.Fields.length > 0 && Array.isArray(detail2.Layouts) && detail2.Layouts.length > 0, "ReportDraftChildrenRequired", "children");
  const ids = /* @__PURE__ */ new Set([target2.reportId]), names = /* @__PURE__ */ new Set();
  for (const f of detail2.Fields) {
    object(f, "field");
    const id3 = int64(f.FieldID);
    text(f.InternalName, "value");
    requireValue(f.ListID === target2.reportId && !ids.has(id3) && !names.has(String(f.InternalName)), "ReportDraftChildMismatch", "Fields");
    ids.add(id3);
    names.add(String(f.InternalName));
  }
  for (const m of mappings) {
    const matches6 = detail2.Fields.filter((f) => f.InternalName === m.Key);
    requireValue(matches6.length === 1 && matches6[0].DisplayName === m.Label && matches6[0].Type === m.L_Type && matches6[0].FieldType === reportStorageType(String(m.L_Type), false), "ReportDraftBackingMismatch", "Fields");
  }
  const title = detail2.Fields.filter((f) => f.InternalName === "RequestTitle");
  requireValue(title.length === 1 && title[0].FieldName === "Title" && title[0].Type === "input" && title[0].FieldType === "Text" && title[0].IsSystem === true, "ReportDraftBackingMismatch", "Title");
  for (const v of detail2.Layouts) {
    object(v, "layout");
    const id3 = int64(v.LayoutID);
    requireValue(v.ListID === target2.reportId && !ids.has(id3) && v.IsItemPerm === false, "ReportDraftChildMismatch", "Layouts");
    ids.add(id3);
  }
}
function prepareFormReportDraft(preparation, pub, resources) {
  assertJson(preparation);
  publication(pub);
  const repair2 = preparation.kind === "FormReportStatusRepair", original = validateFormReportDraftResources(repair2 ? validateFormReportStatusRepairResources(resources) : resources), source2 = fixedFormReportSource(original, preparation.kind === "FormReportDraftCreate" ? preparation.input.sourceMetadata : preparation.sourceMetadata), schema = realSourceFormReportSchema(original);
  exact(preparation, preparation.kind === "FormReportDraftCreate" ? ["kind", "input", "components", "allocation"] : repair2 ? ["kind", "target", "baseline", "baselineRead", "confirmedSaved"] : ["kind", "target", "baseline", "name", "baselineRead", "confirmedCreate"], ["sourceMetadata"], "preparation");
  requireValue(pub.parameters.appId === formReportSourceAppId(original, preparation.kind === "FormReportDraftCreate" ? preparation.input.sourceMetadata : preparation.sourceMetadata), "ReportDraftPublicationMismatch", "source/AppId");
  let target2, parent, domainSidecar;
  if (preparation.kind === "FormReportDraftCreate") {
    const base2 = prepareNativeRealSourceFormReport({ kind: "RealSourceCreate", input: preparation.input }, original);
    target2 = base2.target;
    validateFormReportDraftAllocation(preparation.allocation, [target2.reportId, ...preparation.input.fieldIds, ...base2.domain.definition.views.map((view) => view.LayoutID)]);
    const read3 = exact(preparation.components, ["applicationId", "componentType", "rawResponse"], [], "components"), raw2 = read3.rawResponse, b = object(parseMcpBody(raw2), "components");
    requireValue(read3.applicationId === target2.applicationId && read3.componentType === "FormNewReport" && raw2.isError !== true && b.Status === 0 && Array.isArray(b.Data), "ReportDraftComponentsMismatch", "components");
    for (const entry of b.Data) {
      const c = object(entry, "component");
      requireValue(c.ID !== target2.reportId && String(c.Name).trim().toLowerCase() !== preparation.input.name.trim().toLowerCase(), "ReportDraftAlreadyExists", "components");
    }
    parent = structuredClone(base2.request.detail);
    parent.List.Status = 0;
    domainSidecar = structuredClone(base2.domain);
    domainSidecar.definition.listInfo.Status = 0;
    domainSidecar.diff = [{ path: "/FormReport", after: domainSidecar.definition }];
    parent.Fields.forEach((f, i) => {
      f.IsFilter = domainSidecar.definition.fields[i].IsFilter;
    });
    parent.Layouts.forEach((v, i) => {
      v.Read = domainSidecar.definition.views[i].Read;
    });
  } else {
    requireValue(preparation.kind === "FormReportDraftRename" || preparation.kind === "FormReportStatusRepair", "ReportDraftPreparationMismatch", "kind");
    target2 = preparation.target;
    const raw2 = preparation.baselineRead, b = object(parseMcpBody(raw2), "baselineRead");
    requireValue(raw2.isError !== true && b.Status === 0 && same11(b.Data, preparation.baseline), "ReportDraftBaselineReadMismatch", "baseline");
    exact(target2, ["applicationId", "listSetId", "reportId"], [], "target");
    requireValue(target2.applicationId === source2.identity.applicationId && target2.listSetId === source2.identity.listSetId, "ReportDraftSourceMismatch", "target");
    int64(target2.reportId);
    parent = structuredClone(preparation.baseline);
    validateParent(parent, target2, source2, original);
    if (preparation.kind === "FormReportStatusRepair") {
      parent.List.Status = typeof preparation.baseline.List.Status === "string" ? "1" : 1;
      requireValue(same11({ ...parent, List: { ...parent.List, Status: preparation.baseline.List.Status } }, preparation.baseline), "ReportRepairChangeOutsideScope", "parent");
    } else {
      text(preparation.name, "Name");
      requireValue(preparation.name !== parent.Model.Name, "ReportDraftRenameUnchanged", "Name");
      parent.Model.Name = preparation.name;
      parent.List.Title = preparation.name;
      requireValue(same11({ ...parent, Model: { ...parent.Model, Name: preparation.baseline.Model.Name }, List: { ...parent.List, Title: preparation.baseline.List.Title } }, preparation.baseline), "ReportDraftChangeOutsideScope", "parent");
    }
  }
  const projection = formReportDraftWireProjection(parent, schema, preparation.kind === "FormReportDraftCreate" ? "Create" : "Update");
  validateParent(projection.detail, target2, source2, original, repair2 ? 1 : 0);
  const request = { applicationId: target2.applicationId, componentType: "FormNewReport", deleteMissing: false, detail: projection.detail };
  return deepFreeze({
    kind: "NativeFormReportDraftCandidate",
    operation: preparation.kind === "FormReportDraftCreate" ? "Create" : "Update",
    target: structuredClone(target2),
    source: source2,
    request,
    ...domainSidecar ? { domainSidecar } : {},
    wireOmissions: projection.omissions,
    requestHash: contentHash(request),
    saveSemantics: "CompletedFormReportSaveAndPreservedRequest",
    nativeSubmit: true,
    saveContractHash: repair2 ? formReportStatusRepairContractHash : formReportDraftContractHash
  });
}
function formReportDraftExecutionArguments(value) {
  const input2 = checkedFormReportExecutionInput(value), scopes = normalizedScopes(input2.allowedScopes);
  const repair2 = input2.preparation.kind === "FormReportStatusRepair";
  checkedResourceReleaseLock(input2.resourceRelease);
  for (const [path2] of repair2 ? FORM_REPORT_STATUS_REPAIR_REQUIREMENTS : FORM_REPORT_DRAFT_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  requireValue(input2.nativeFactsHash === realSourceFormReportFactsHash && input2.formReportDraftContractHash === (repair2 ? formReportStatusRepairContractHash : formReportDraftContractHash), "ReportDraftReleaseMismatch", "release");
  const rebuilt = prepareFormReportDraft(input2.preparation, input2.publication, input2.resources);
  const { kind: _kind, workspaceId: _workspace, appId: _app, ...target2 } = input2.target;
  requireValue(same11(rebuilt, input2.definition) && same11(rebuilt.target, target2), "ReportDraftCandidateMismatch", "candidate");
  return json6(rebuilt.request);
}
function formReportDraftSaveResponse(input2, requestHash, rawResponse) {
  formReportDraftExecutionArguments(input2);
  const result = { status: "Unknown", partialReceipts: [], error: { code: "FormReportDraftSaveNotConfirmed", paths: [], source: "Transport", disposition: "manual" } };
  try {
    const raw2 = rawResponse, b = object(parseMcpBody(raw2), "response");
    if (typeof b.Status === "number" || typeof b.Status === "string")
      result.actualStatus = b.Status;
    exact(b, ["Status"], ["Data", "Message", "TotalCount", "Receipt", "PartialReceipts"], "response");
    if (raw2.isError !== true && b.Status === 0 && (b.Data === void 0 || b.Data === true) && b.Receipt === void 0 && (b.PartialReceipts === void 0 || Array.isArray(b.PartialReceipts) && b.PartialReceipts.length === 0)) {
      result.status = "Succeeded";
      delete result.error;
      const t = input2.target;
      result.receipt = {
        kind: "FormReportSaveAcknowledgement",
        source: "CompletedFormReportSaveAndPreservedRequest",
        applicationId: t.applicationId,
        listSetId: t.listSetId,
        appId: t.appId,
        workspaceId: t.workspaceId,
        reportId: t.reportId,
        listType: 32,
        requestHash: sha256(requestHash),
        responseHash: contentHash(rawResponse),
        saveContractHash: input2.formReportDraftContractHash
      };
    }
  } catch {
  }
  const formReportDraftResponse = { kind: "FormReportDraftSaveResponse", rawResponse: structuredClone(rawResponse), responseHash: contentHash(rawResponse) };
  return { result, formReportDraftResponse };
}
function validateFormReportDraftResult(input2, requestHash, result) {
  formReportDraftExecutionArguments(input2);
  const r = result.receipt, t = input2.target;
  requireValue(result.partialReceipts.length === 0 && (!r || r.kind === "FormReportSaveAcknowledgement"), "ReportDraftReceiptMismatch", "receipt");
  if (r?.kind === "FormReportSaveAcknowledgement")
    requireValue(r.source === "CompletedFormReportSaveAndPreservedRequest" && r.applicationId === t.applicationId && r.listSetId === t.listSetId && r.reportId === t.reportId && r.appId === t.appId && r.workspaceId === t.workspaceId && r.listType === 32 && r.requestHash === requestHash && r.saveContractHash === input2.formReportDraftContractHash, "ReportDraftReceiptMismatch", "receipt");
  requireValue(result.status !== "Succeeded" || result.actualStatus === 0 && r?.kind === "FormReportSaveAcknowledgement", "ReportDraftReceiptRequired", "result");
}
function validateFormReportDraftResponse(input2, requestHash, result, response2) {
  requireValue(response2, "ReportDraftResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = formReportDraftSaveResponse(input2, requestHash, response2.rawResponse);
  requireValue(same11(result, rebuilt.result) && same11(response2, rebuilt.formReportDraftResponse), "ReportDraftResponseMismatch", "response");
  validateFormReportDraftResult(input2, requestHash, result);
}
function validateFormReportDraftParent(input2, own) {
  if (input2.operation === "Create")
    return;
  if (input2.preparation.kind === "FormReportStatusRepair") {
    const p2 = input2.preparation.confirmedSaved;
    exact(p2, ["stepKey", "attempt", "requestHash"], [], "parent");
    text(p2.stepKey, "value");
    sha256(p2.requestHash);
    requireValue(Number.isInteger(p2.attempt) && p2.attempt > 0 && own && own.definition.operation === "Update" && own.definition.objectKind === "FormReport" && own.definition.stepKey === p2.stepKey && own.attempt === p2.attempt && own.requestHash === p2.requestHash && same11(own.definition.target, input2.target) && same11(own.confirmedIds, [input2.target.reportId]), "ReportRepairOwnSavedRequired", "parent");
    const prior2 = own.sourceSchema;
    requireValue(prior2.kind === "NativeFormReportDraftCandidate" && prior2.saveContractHash === formReportDraftContractHash && same11(prior2.request.detail, input2.preparation.baseline), "ReportRepairOwnBaselineMismatch", "baseline");
    return;
  }
  requireValue(input2.preparation.kind === "FormReportDraftRename", "ReportDraftOwnCreateRequired", "preparation");
  const p = input2.preparation.confirmedCreate;
  exact(p, ["stepKey", "attempt", "requestHash"], [], "parent");
  text(p.stepKey, "value");
  sha256(p.requestHash);
  requireValue(Number.isInteger(p.attempt) && p.attempt > 0, "ReportDraftOwnCreateRequired", "attempt");
  requireValue(own && own.definition.operation === "Create" && own.definition.objectKind === "FormReport" && own.definition.stepKey === p.stepKey && own.attempt === p.attempt && own.requestHash === p.requestHash && same11(own.definition.target, input2.target) && same11(own.confirmedIds, [input2.target.reportId]) && object(own.sourceSchema, "sourceSchema").kind === "NativeFormReportDraftCandidate", "ReportDraftOwnCreateRequired", "parent");
  const prior = own.sourceSchema, b = input2.preparation.baseline;
  for (const key2 of ["ID", "DefKey", "Name"])
    requireValue(same11(b.Model[key2], prior.request.detail.Model[key2]), "ReportDraftOwnBaselineMismatch", "Model/" + key2);
  requireValue(same11(b.Fields.map((f) => f.FieldID), prior.request.detail.Fields.map((f) => f.FieldID)) && same11(b.Layouts.map((v) => v.LayoutID), prior.request.detail.Layouts.map((v) => v.LayoutID)), "ReportDraftOwnBaselineMismatch", "children");
  requireValue(same11(JSON.parse(text(b.Model.Settings, "Settings")), JSON.parse(text(prior.request.detail.Model.Settings, "Settings"))), "ReportDraftOwnBaselineMismatch", "Settings");
}
function permitsFormReportStatusRepairSnapshots(left, right, leftRelease, rightRelease) {
  const a = left, b = right;
  if (!isNativeFormReportDraftInput(a) || !isNativeFormReportDraftInput(b))
    return false;
  const repair2 = a.preparation.kind === "FormReportStatusRepair" ? a : b.preparation.kind === "FormReportStatusRepair" ? b : void 0;
  const original = repair2 === a ? b : a;
  if (!repair2 || original.preparation.kind === "FormReportStatusRepair" || !same11(a.target, b.target))
    return false;
  formReportDraftExecutionArguments(a);
  formReportDraftExecutionArguments(b);
  return same11(leftRelease, a.resourceRelease) && same11(rightRelease, b.resourceRelease);
}

// dist/contracts/native-scheduled-workflow.generated.js
var pins4 = {
  "task": "T21",
  "date": "2026-11-07",
  "endpoint": "disabled:test-endpoint",
  "connector": "yeeflow_mcp",
  "applicationId": "2115949048789471233",
  "contract": {
    "Type": "ScheduleForm",
    "PayloadProperty": "detail",
    "PayloadType": "ProcessFormInfo",
    "Schema": {
      "Type": "object",
      "Properties": {
        "Category": {
          "Type": "string",
          "Format": "String"
        },
        "Name": {
          "Type": "string",
          "Format": "String"
        },
        "Key": {
          "Type": "string",
          "Format": "String",
          "Description": "Process form key containing 1–200 letters, digits, underscores, or hyphens; pattern: [a-zA-Z0-9_-]{1,200}."
        },
        "IsItemPerm": {
          "Type": "boolean"
        },
        "AppID": {
          "Type": "number",
          "Format": "Int32"
        },
        "ListID": {
          "Type": "string",
          "Format": "Int64"
        },
        "ProcModelID": {
          "Type": "string",
          "Format": "Int64",
          "Description": "ID generated using the Snowflake algorithm."
        },
        "Description": {
          "Type": "string",
          "Format": "String"
        },
        "Ext": {
          "Type": "string",
          "Format": "String"
        },
        "DefResourceID": {
          "Type": "string",
          "Format": "Int64"
        },
        "DefResource": {
          "Type": "string",
          "Format": "byte",
          "ContentEncoding": "base64",
          "ContentMediaType": "application/octet-stream",
          "Description": "Base64-encoded Brotli definition. Use 'utils_compress_resource' to create it and 'utils_decompress_resource' to read it."
        },
        "Status": {
          "Type": "number",
          "Format": "Int32"
        },
        "DeployedDefID": {
          "Type": "string",
          "Format": "Int64"
        },
        "WorkflowType": {
          "Type": "number",
          "Format": "Int32",
          "Description": "Workflow type: 0 = manual adjustment, 1 = list workflow, 2 = approval workflow, 3 = scheduled workflow."
        },
        "Settings": {
          "Type": "string",
          "Format": "String"
        },
        "Deployed": {
          "Type": "boolean"
        },
        "NoRule": {
          "Type": "object",
          "Properties": {
            "Prefix": {
              "Type": "string",
              "Format": "String"
            },
            "StartIndex": {
              "Type": "number",
              "Format": "Int32"
            },
            "CustomLength": {
              "Type": "number",
              "Format": "Int32"
            },
            "AutoIncrement": {
              "Type": "number",
              "Format": "Int32"
            }
          }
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
        }
      }
    }
  },
  "contractHash": "d35c455ec1abb18fa709c15c14b72d8d98df8825d9f2ef71a612e1b25706cbe7",
  "tools": {
    "appbuilder_component_contract": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_contract(args: { componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ PayloadProperty: string | null; PayloadType: string | null; Schema: unknown; Type: string | null; }>>; };',
      "declarationHash": "b1e480d9c33e9f97f0f56c34715c841e8c60a811c63f709db163da2f09d185d5"
    },
    "appbuilder_component_list": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_list(args: { applicationId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: Array<{\n  // Component ID.\n  ID?: string;\n  // Component name.\n  Name?: string | null;\n}> | null; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };',
      "declarationHash": "d6aa221bb72ee8de59d7be4daeb554ce22eb8313f3c023d12a09e3abfebadee5"
    },
    "appbuilder_component_publish": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_publish(args: { applicationId: string; kind: "Workflow" | "DataReport" | "AIAgent" | "Copilot" | "CustomService"; resourceId: string; }): Promise<CallToolResult<{ Code?: string | null; Message?: string | null; ResourceId: string | null; Status: "Published" | "Failed" | "Unknown"; }>>; };',
      "declarationHash": "28d28325b58805819935d506ae3d679be4f96443432cfe4bf2ab5c0df637f40b"
    },
    "appbuilder_component_save": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_save(args: {\n  applicationId: string;\n  componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService";\n  deleteMissing?: boolean;\n  // Component definition. Fields must be a non-empty array for DataList, Document, FormNewReport, and DataReport.\n  detail: { [key: string]: unknown; };\n}): Promise<CallToolResult<{ Data?: boolean; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };',
      "declarationHash": "83efc9d1e81cd459b1dc33c742a6860802cf24e774111dd093c757cad8e0c276"
    },
    "appbuilder_component_types": {
      "declaration": "declare const tools: { mcp__yeeflow_mcp__appbuilder_component_types(args: { [key: string]: unknown; }): Promise<CallToolResult<{ result: Array<string>; }>>; };",
      "declarationHash": "c9acc432ee7acea7e156f65d9b12ed40cc5f8a996112de99ae841caddb732989"
    },
    "appbuilder_workflow_key_check": {
      "declaration": "declare const tools: { mcp__yeeflow_mcp__appbuilder_workflow_key_check(args: { applicationId: string; key: string; }): Promise<CallToolResult<{\n  // Tenant-level conflict check; no foreign application details are returned. A lookup failure never means available.\n  Exists: boolean;\n  Key: string | null;\n}>>; };",
      "declarationHash": "d16a8c2dd46febe49581da47e1817cf66bf2b3f9da4a5131699d1d536d034907"
    },
    "appbuilder_workflow_metadata_get": {
      "declaration": "declare const tools: { mcp__yeeflow_mcp__appbuilder_workflow_metadata_get(args: { applicationId: string; key: string; }): Promise<CallToolResult<{ AppId: number; Forms: Array<{ Id: string | null; Name: string | null; Type: number; }> | null; Key: string | null; ListId: string | null; ListSetId: string | null; Name: string | null; ProcessModelId: string | null; Published: boolean; Variables: unknown; WorkflowType: number; WorkflowTypeName: string | null; }>>; };",
      "declarationHash": "96d3b7f310cfe36e35349d1840bf2188f6bbb70b505c7e7a4a2f1bad2442a17a"
    },
    "appbuilder_component_get": {
      "declaration": 'declare const tools: { mcp__yeeflow_mcp__appbuilder_component_get(args: { applicationId: string; componentId: string; componentType: "ApprovalForm" | "ScheduleForm" | "Dashboard" | "DataList" | "Document" | "DataReport" | "FormNewReport" | "Knowledge" | "AIAgent" | "Copilot" | "CustomService"; }): Promise<CallToolResult<{ Data?: unknown; Message?: string | null; Status?: number; TotalCount?: number | null; }>>; };',
      "declarationHash": "eb3aaefa77542e5e4c6cd86ccfa60b908e674542cb882e2e284afa9e14213d9e"
    }
  },
  "release": {
    "formatVersion": "1.0",
    "resourceVersion": "historical-03d6b3f46d3053055451191ac7375dd98083643a96653a9d64e1e17e053ebc66",
    "packageSha256": "1809462c765493d8ca988556e1c9bf0ef208ea37e254840b8a8197058a44a38e",
    "manifestSha256": "75980dee82061c463c5788b45c81b2afe51d31ffac681aeb5f9aa74d7cb77c36",
    "sourceRevision": "4c840cdd42359875095ee1ed535ebe3546c47047",
    "sdkVersion": "0.1.0",
    "protocolVersion": "1.0"
  },
  "resourceHashes": {
    "samples/workflow/node/EndNoneEvent/without-email.json": "3e2d70df51532e295ff71f06d5ce38310d2bbb7d671f520a8c38f97abcd0d41d",
    "samples/workflow/node/SequenceFlow/default.json": "5e4bae8f4029e92fc00bfdcb13059860101b3bdee09c8ea37c805e9775b4d34d",
    "samples/workflow/node/StartNoneEvent/default.json": "7bb310b5a9f9218f63a99bc08cab8bb5a63a5368c0648df81b87d8af4318a179",
    "schemas/workflow/node/EndNoneEvent/schema.json": "5de495f60757a1e03b8cfed33f8db9de3626c43ec7ed4c919e6e99fb5a06d16d",
    "schemas/workflow/node/SequenceFlow/schema.json": "410123f6dc11d8ae860200d7b307793881c576b8830ead64c5f12879c97cfeba",
    "schemas/workflow/node/StartNoneEvent/schema.json": "9ac5ff46b9a2377d3c7ad86bd4a6026d9bb3a5d2766a8dd161aba63fe08fa8a7",
    "schemas/workflow/scheduled-settings/schema.json": "a9eaf441ddf8a973e2f47c83f0f6ad0a10ea44189aa82e9be6b99d182da3698a",
    "schemas/workflow/variables/schema.json": "ccea5f4ee60955f693b00b9a543bfc478e9dbc1bc1277ce83e34b0337978cf7e",
    "timezone/timezone.json": "0d2a7f903d3d7f26deb6f398e2f4a46bc41724ec109f231d9428fd89a02fbcae"
  },
  "saveSemantics": {
    "scheduledDraftOnly": "unconfirmed",
    "compressedDefinitionMapping": "unconfirmed",
    "formalIdentityReceipt": "unconfirmed",
    "scheduleEnablement": "unconfirmed",
    "definitionPublication": "separate component_publish; not authorized in T21"
  }
};
var native_scheduled_workflow_generated_default = pins4;

// dist/contracts/scheduled-workflow-construction.generated.js
var pins5 = {
  "task": "T21",
  "date": "2026-11-10",
  "endpoint": "disabled:test-endpoint",
  "contractHash": "d35c455ec1abb18fa709c15c14b72d8d98df8825d9f2ef71a612e1b25706cbe7",
  "factPath": "sdk/workflow/scheduled-construction-facts.json",
  "factDoc": "docs/plugins/shared-builder/Scheduled-workflow-construction-facts.20261110.json",
  "release": {
    "formatVersion": "1.0",
    "resourceVersion": "historical-d7ef1b68d1e530605f6ba57927cf28045101b64de2f707d45a1d08dd27745c49",
    "packageSha256": "f2a331b7ad6684f5e802197bf074410c37bc2a7cfcb9859c45dd715311079c72",
    "manifestSha256": "b5d38e1adc3d2e55691edf28b606785b6c1c98fae74620d062aee210e131a335",
    "sourceRevision": "2d9aed04e3cc14135a754f36c7737a964494d14a",
    "sdkVersion": "0.1.0",
    "protocolVersion": "1.0"
  },
  "resourceHashes": {
    "samples/workflow/node/EndNoneEvent/without-email.json": "3e2d70df51532e295ff71f06d5ce38310d2bbb7d671f520a8c38f97abcd0d41d",
    "samples/workflow/node/SequenceFlow/default.json": "5e4bae8f4029e92fc00bfdcb13059860101b3bdee09c8ea37c805e9775b4d34d",
    "samples/workflow/node/StartNoneEvent/default.json": "7bb310b5a9f9218f63a99bc08cab8bb5a63a5368c0648df81b87d8af4318a179",
    "schemas/workflow/node/EndNoneEvent/schema.json": "5de495f60757a1e03b8cfed33f8db9de3626c43ec7ed4c919e6e99fb5a06d16d",
    "schemas/workflow/node/SequenceFlow/schema.json": "410123f6dc11d8ae860200d7b307793881c576b8830ead64c5f12879c97cfeba",
    "schemas/workflow/node/StartNoneEvent/schema.json": "9ac5ff46b9a2377d3c7ad86bd4a6026d9bb3a5d2766a8dd161aba63fe08fa8a7",
    "schemas/workflow/scheduled-settings/schema.json": "a9eaf441ddf8a973e2f47c83f0f6ad0a10ea44189aa82e9be6b99d182da3698a",
    "schemas/workflow/variables/schema.json": "ccea5f4ee60955f693b00b9a543bfc478e9dbc1bc1277ce83e34b0337978cf7e",
    "sdk/workflow/scheduled-construction-facts.json": "6184de43444f8e5730d1ea1fc2c5288908cb641c09c22903816a41b6bc80f728",
    "timezone/timezone.json": "0d2a7f903d3d7f26deb6f398e2f4a46bc41724ec109f231d9428fd89a02fbcae"
  }
};
var scheduled_workflow_construction_generated_default = pins5;

// dist/runtime/workflow-resource-container.js
import { brotliCompressSync, brotliDecompressSync } from "node:zlib";
var WORKFLOW_RESOURCE_MARKER = "::brotli::";
var maximum = 2e6;
function workflowResourceBytes(encoded, signal) {
  signal?.throwIfAborted();
  requireValue(typeof encoded === "string" && encoded.length > 0 && encoded.length <= 3e6 && encoded.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(encoded), "WorkflowNativeEncoding", "DefResource");
  const bytes = Buffer.from(encoded, "base64");
  requireValue(bytes.toString("base64") === encoded, "WorkflowNativeEncoding", "DefResource");
  return bytes;
}
function compressMarkedWorkflowResource(text26, signal) {
  signal?.throwIfAborted();
  const bytes = Buffer.from(text26, "utf8");
  requireValue(bytes.length <= maximum, "WorkflowNativeResourceTooLarge", "DefResource");
  const encoded = Buffer.concat([Buffer.from(WORKFLOW_RESOURCE_MARKER, "ascii"), brotliCompressSync(bytes)]).toString("base64");
  signal?.throwIfAborted();
  return encoded;
}
function decompressMarkedWorkflowResource(encoded, signal) {
  const bytes = workflowResourceBytes(encoded, signal), marker = Buffer.from(WORKFLOW_RESOURCE_MARKER, "ascii");
  requireValue(bytes.subarray(0, marker.length).equals(marker), "WorkflowNativeMarker", "DefResource");
  const compressed = bytes.subarray(marker.length);
  const options = { info: true, maxOutputLength: maximum };
  let decoded;
  try {
    decoded = brotliDecompressSync(compressed, options);
  } catch (error2) {
    const tooLarge = error2.code === "ERR_BUFFER_TOO_LARGE";
    throw new ProtocolError(tooLarge ? "WorkflowNativeResourceTooLarge" : "WorkflowNativeBrotli", "DefResource");
  }
  requireValue(decoded.engine.bytesWritten === compressed.length, "WorkflowNativeTrailingBytes", "DefResource");
  let text26;
  try {
    text26 = new TextDecoder("utf-8", { fatal: true }).decode(decoded.buffer);
  } catch {
    throw new ProtocolError("WorkflowNativeUtf8", "DefResource");
  }
  signal?.throwIfAborted();
  return text26;
}
function readWorkflowResource(encoded, signal) {
  const bytes = workflowResourceBytes(encoded, signal);
  if (bytes.subarray(0, WORKFLOW_RESOURCE_MARKER.length).toString("ascii") === WORKFLOW_RESOURCE_MARKER)
    return { encoding: "MarkedBrotli", text: decompressMarkedWorkflowResource(encoded, signal) };
  requireValue(bytes.length <= maximum, "WorkflowNativeResourceTooLarge", "DefResource");
  let text26;
  try {
    text26 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new ProtocolError("WorkflowNativeUtf8", "DefResource");
  }
  signal?.throwIfAborted();
  return { encoding: "Base64Utf8Json", text: text26 };
}

// dist/runtime/scheduled-workflow-native-codec.js
var same12 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
deepFreeze(native_scheduled_workflow_generated_default);
var scheduledNativeContractHash = sha256(native_scheduled_workflow_generated_default.contractHash);
function validateScheduledWorkflowPublication(publication2) {
  exact(publication2, ["kind", "formatVersion", "environment", "endpoint", "host", "pluginVersion", "sdkVersion", "protocolVersion", "manifestHash", "configurationHash", "parameters"], [], "publication");
  exact(publication2.parameters, ["appId"], [], "parameters");
  requireValue(publication2.kind === "AppPluginPublication" && publication2.formatVersion === "1.0" && isNativeHost(publication2.host) && matchesMcpEndpoint(publication2) && publication2.sdkVersion === "0.1.0" && publication2.protocolVersion === "1.0" && Number.isInteger(publication2.parameters.appId) && publication2.parameters.appId >= 1 && publication2.parameters.appId <= 999, "ScheduledPublicationMismatch", "publication");
  text(publication2.pluginVersion, "pluginVersion");
  sha256(publication2.manifestHash);
  sha256(publication2.configurationHash);
}
function prepareNativeScheduledRename(baseline, name, target2, publication2, resources, signal) {
  signal?.throwIfAborted();
  assertJson(baseline);
  object(baseline, "baseline");
  checkScheduledWorkflowTarget(target2);
  validateScheduledWorkflowResources(resources);
  validateScheduledWorkflowPublication(publication2);
  for (const key2 of ["AppID", "ListID", "ProcModelID", "Name", "Key", "WorkflowType", "Settings", "DefResource", "Deployed"])
    requireValue(Object.hasOwn(baseline, key2), "IncompleteScheduledCarrier", key2);
  int64(baseline.ListID, "ListID");
  requireValue(baseline.AppID === publication2.parameters.appId && baseline.ProcModelID === target2.workflowId && baseline.Key === target2.key && baseline.WorkflowType === 3, "ScheduledNativeBindingMismatch", "AppID/ProcModelID/Key/WorkflowType");
  const detail2 = renameScheduledComponentCarrier(baseline, name, native_scheduled_workflow_generated_default.contract.Schema);
  text(detail2.DefResource, "DefResource");
  requireValue(same12({ ...detail2, Name: baseline.Name }, baseline), "ScheduledNativeRenameOutsideScope", "detail");
  const request = { applicationId: target2.applicationId, componentType: "ScheduleForm", deleteMissing: false, detail: detail2 };
  signal?.throwIfAborted();
  return deepFreeze({
    kind: "NativeScheduledRenameCandidate",
    operation: "Rename",
    target: structuredClone(target2),
    baseline: structuredClone(baseline),
    request,
    requestHash: contentHash(request),
    opaqueDefinitionHash: bytesHash(detail2.DefResource),
    settingsHash: bytesHash(detail2.Settings),
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false
  });
}
var SCHEDULED_WORKFLOW_EXECUTION_BINDING = "codex-local-scheduled-workflow-t21-v1";
var scheduledWorkflowSaveToolHash = sha256(native_scheduled_workflow_generated_default.tools.appbuilder_component_save.declarationHash);
function scheduledWorkflowExecutionArguments(input2) {
  const fixed = checkedWorkflowExecutionInput(input2), scopes = normalizedScopes(fixed.allowedScopes);
  for (const [path2] of SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  const { kind: _kind, workspaceId: _workspaceId, appId: _appId, ...target2 } = fixed.target;
  const rebuilt = prepareNativeScheduledRename(fixed.preparation.baseline, fixed.preparation.name, target2, fixed.publication, fixed.resources);
  requireValue(same12(rebuilt, fixed.definition) && fixed.nativeFactsHash === scheduledNativeContractHash, "ScheduledNativeCandidateMismatch", "definition/facts");
  return rebuilt.request;
}

// dist/runtime/scheduled-workflow-construction.js
var same13 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function validateScheduledCreateReads(reads, target2, name = SCHEDULED_WORKFLOW_NAME) {
  exact(reads, ["contract", "components", "keyCheck"], [], "reads");
  checkScheduledWorkflowTarget(target2);
  const contract4 = object(parseMcpBody(reads.contract), "contract");
  requireValue(reads.contract.isError !== true && contract4.Type === "ScheduleForm", "ScheduledCreateContractMismatch", "contract.Type");
  const components2 = object(parseMcpBody(reads.components), "components");
  requireValue(components2.Status === 0 && Array.isArray(components2.Data), "ScheduledComponentsUnavailable", "components");
  for (const item of components2.Data) {
    const value = object(item, "component");
    int64(value.ID, "component/ID");
    requireValue(value.ID !== target2.workflowId && String(value.Name).trim().toLowerCase() !== name.trim().toLowerCase(), "DedicatedScheduledWorkflowAlreadyExists", "components");
  }
  const check2 = exact(parseMcpBody(reads.keyCheck), ["Exists", "Key"], [], "keyCheck");
  requireValue(check2.Key === target2.key && check2.Exists === false, "ScheduledKeyUnavailable", "keyCheck");
}
deepFreeze(scheduled_workflow_construction_generated_default);
var SCHEDULED_WORKFLOW_CONSTRUCTION_BINDING = "codex-local-scheduled-workflow-t21-construction-v1";
var scheduledConstructionFactsHash = scheduled_workflow_construction_generated_default.contractHash;
function decodeScheduledDefinition(encoded, resources, signal) {
  validateScheduledWorkflowConstructionResources(resources);
  const decoded = object(JSON.parse(readWorkflowResource(encoded, signal).text), "definitionJson");
  assertJson(decoded);
  requireValue(decoded.workflowType === 3 && decoded.graphver === 2 && Array.isArray(decoded.pageurls) && Array.isArray(decoded.childshapes), "ScheduledDefinitionRootMismatch", "definitionJson");
  object(decoded.variables, "variables");
  for (const node of decoded.childshapes)
    object(node, "node");
  signal?.throwIfAborted();
  return deepFreeze(structuredClone(decoded));
}
function finish(operation4, target2, detail2, signal) {
  validateScheduledComponentCarrier(detail2, native_scheduled_workflow_generated_default.contract.Schema);
  const encoded = text(detail2.DefResource, "DefResource"), settings = text(detail2.Settings, "Settings");
  text(detail2.Name, "Name");
  const request = { applicationId: target2.applicationId, componentType: "ScheduleForm", deleteMissing: false, detail: detail2 };
  signal?.throwIfAborted();
  return deepFreeze({
    kind: "NativeScheduledConstructionCandidate",
    operation: operation4,
    target: structuredClone(target2),
    request,
    requestHash: contentHash(request),
    definitionHash: bytesHash(encoded),
    settingsHash: bytesHash(settings),
    definitionAuthority: "ProductSchemaOnly",
    nativeRootMapping: "Unconfirmed",
    saveSemantics: "Unconfirmed",
    formalIdentity: null,
    nativeSubmit: false
  });
}
function prepareNativeScheduledCreate(source2, pub, resources, signal) {
  signal?.throwIfAborted();
  assertJson(source2);
  exact(source2, ["input", "controls"], [], "source");
  exact(source2.input, ["target", "settings"], ["nodeIds", "name", "description", "definitionJson"], "input");
  checkScheduledWorkflowTarget(source2.input.target);
  validateScheduledWorkflowPublication(pub);
  exact(source2.controls, ["DefResourceID", "Status", "Deployed", "DeployedDefID"], ["ListID"], "controls");
  int64(source2.controls.DefResourceID, "DefResourceID");
  requireValue(source2.controls.DefResourceID !== source2.input.target.workflowId, "ScheduledDefinitionIdentityMismatch", "DefResourceID");
  const prepared2 = prepareScheduledWorkflow({ ...source2.input, resources: validateScheduledWorkflowConstructionResources(resources) });
  const definition = prepared2.definition;
  const encoded = compressMarkedWorkflowResource(JSON.stringify(definition.definitionJson, null, 2) + "\n", signal);
  requireValue(same13(decodeScheduledDefinition(encoded, resources, signal), definition.definitionJson), "ScheduledDefinitionRoundtripMismatch", "definitionJson");
  const detail2 = {
    ...structuredClone(source2.controls),
    AppID: pub.parameters.appId,
    ProcModelID: source2.input.target.workflowId,
    Name: definition.Name,
    Description: definition.Description,
    Key: source2.input.target.key,
    WorkflowType: 3,
    Settings: encodeScheduledWorkflowSettings(definition.Settings),
    DefResource: encoded
  };
  return finish("Create", source2.input.target, detail2, signal);
}
function prepareNativeScheduledCarrierRename(source2, pub, resources, signal) {
  signal?.throwIfAborted();
  assertJson(source2);
  exact(source2, ["target", "baseline", "name"], [], "source");
  validateScheduledWorkflowConstructionResources(resources);
  validateScheduledWorkflowPublication(pub);
  checkScheduledWorkflowTarget(source2.target);
  object(source2.baseline, "baseline");
  text(source2.name, "Name");
  for (const k of ["AppID", "ProcModelID", "Name", "Key", "WorkflowType", "Settings", "DefResource", "Deployed"])
    requireValue(Object.hasOwn(source2.baseline, k), "IncompleteScheduledCarrier", k);
  const baseline = source2.baseline;
  requireValue(baseline.AppID === pub.parameters.appId && baseline.ProcModelID === source2.target.workflowId && baseline.Key === source2.target.key && baseline.WorkflowType === 3, "ScheduledNativeBindingMismatch", "baseline");
  validateScheduledComponentCarrier(baseline, native_scheduled_workflow_generated_default.contract.Schema);
  return finish("Rename", source2.target, { ...structuredClone(baseline), Name: source2.name }, signal);
}
function scheduledConstructionExecutionArguments(input2) {
  const fixed = checkedWorkflowExecutionInput(input2), scopes = normalizedScopes(fixed.allowedScopes);
  for (const [path2] of SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  if (fixed.preparation.kind === "ScheduledCreate")
    validateScheduledCreateReads(fixed.preparation.reads, fixed.preparation.source.input.target, fixed.preparation.source.input.name);
  const rebuilt = fixed.preparation.kind === "ScheduledCreate" ? prepareNativeScheduledCreate(fixed.preparation.source, fixed.publication, fixed.resources) : prepareNativeScheduledCarrierRename(fixed.preparation.source, fixed.publication, fixed.resources);
  requireValue(same13(rebuilt.target, { applicationId: fixed.target.applicationId, workflowId: fixed.target.workflowId, key: fixed.target.key, workflowType: 3 }) && same13(rebuilt, fixed.definition) && fixed.nativeFactsHash === scheduledConstructionFactsHash, "ScheduledNativeCandidateMismatch", "definition/facts/target");
  return rebuilt.request;
}

// dist/runtime/scheduled-workflow-draft.js
var json7 = (value) => {
  assertJson(value);
  return value;
};
var same14 = (a, b) => canonicalJson(json7(a)) === canonicalJson(json7(b));
var SCHEDULED_WORKFLOW_DRAFT_BINDING = "codex-native-scheduled-workflow-t21-disabled-draft-v1";
function isNativeScheduledDraftInput(input2) {
  return input2?.objectKind === "Workflow" && "scheduledDraftContractHash" in input2 && input2.scheduledDraftContractHash === scheduledDraftContractHash;
}
function validateScheduledDraftAllocation(allocation, workflowId, definitionId) {
  exact(allocation, ["registeredToolName", "rawResponse", "responseHash"], [], "allocation");
  requireValue(allocation.registeredToolName === registeredTool("utils_generate_ids") && allocation.responseHash === contentHash(allocation.rawResponse), "ScheduledAllocationMismatch", "allocation");
  const raw2 = allocation.rawResponse;
  const structured = raw2.structuredContent;
  const ids = Array.isArray(structured) ? structured : object(structured, "allocation.structuredContent").result;
  requireValue(raw2.isError !== true && Array.isArray(ids) && ids.length === 2 && ids[0] === workflowId && ids[1] === definitionId && workflowId !== definitionId && workflowId !== "900000000021", "ScheduledAllocationMismatch", "ids");
  int64(workflowId, "workflowId");
  int64(definitionId, "definitionId");
  if (raw2.content !== void 0 && raw2.content.length !== 0) {
    requireValue(same14(parseMcpBody({ content: raw2.content }), ids), "ScheduledAllocationResponseMismatch", "content");
  }
}
function finish2(base2) {
  return deepFreeze({
    ...base2,
    kind: "NativeScheduledDraftCandidate",
    saveSemantics: "CompletedScheduledDraftSaveAndPreservedRequest",
    nativeSubmit: true,
    draftContractHash: scheduledDraftContractHash
  });
}
function prepareScheduledDraftCreate(source2, allocation, pub, resources, signal) {
  signal?.throwIfAborted();
  assertJson(source2);
  const construction = validateScheduledWorkflowDraftResources(resources);
  requireValue(source2.controls.Deployed === false && source2.controls.Status === 0 && source2.controls.DeployedDefID === "0", "ScheduledDisabledDraftRequired", "controls");
  validateScheduledDraftAllocation(allocation, source2.input.target.workflowId, source2.controls.DefResourceID);
  const candidate3 = prepareNativeScheduledCreate(source2, pub, construction, signal);
  return finish2(candidate3);
}
function readScheduledDraftBaseline(read3, target2, pub, existing = false) {
  validateScheduledWorkflowPublication(pub);
  checkScheduledWorkflowTarget(target2);
  const body = object(parseMcpBody(read3), "baselineRead");
  requireValue(read3.isError !== true && body.Status === 0, "ScheduledBaselineReadMismatch", "baseline");
  const b = object(body.Data, "baseline");
  assertJson(b);
  for (const k of ["AppID", "ProcModelID", "Name", "Key", "WorkflowType", "Settings", "DefResource", "DefResourceID", "Deployed"])
    requireValue(Object.hasOwn(b, k), "IncompleteScheduledCarrier", k);
  requireValue(String(b.AppID) === String(pub.parameters.appId) && b.ProcModelID === target2.workflowId && b.Key === target2.key && String(b.WorkflowType) === "3" && (existing ? typeof b.Deployed === "boolean" : b.Deployed === false), "ScheduledNativeBindingMismatch", "baseline");
  int64(b.DefResourceID, "DefResourceID");
  const schema = object(native_scheduled_workflow_generated_default.contract.Schema, "Schema"), properties3 = object(schema.Properties, "properties");
  requireValue(Object.keys(b).every((k) => Object.hasOwn(properties3, k)), "ScheduledUnknownCarrierField", "baseline");
  return { baseline: b, Name: text(b.Name, "baseline.Name"), Settings: text(b.Settings, "Settings"), DefResource: text(b.DefResource, "DefResource") };
}
function prepareScheduledDraftRename(source2, baselineRead, pub, resources, signal) {
  signal?.throwIfAborted();
  assertJson(source2);
  exact(source2, ["target", "baseline", "name"], [], "source");
  validateScheduledWorkflowDraftResources(resources);
  const { baseline: b, Name, Settings, DefResource } = readScheduledDraftBaseline(baselineRead, source2.target, pub);
  requireValue(same14(b, source2.baseline), "ScheduledBaselineReadMismatch", "baseline");
  text(source2.name, "Name");
  requireValue(source2.name !== Name, "ScheduledRenameUnchanged", "Name");
  const detail2 = { ...structuredClone(source2.baseline), Name: source2.name };
  requireValue(same14({ ...detail2, Name }, b), "ScheduledRenameOutsideScope", "detail");
  const request = { applicationId: source2.target.applicationId, componentType: "ScheduleForm", deleteMissing: false, detail: detail2 };
  signal?.throwIfAborted();
  return finish2({
    operation: "Rename",
    target: structuredClone(source2.target),
    request,
    requestHash: contentHash(request),
    definitionHash: bytesHash(DefResource),
    settingsHash: bytesHash(Settings),
    definitionAuthority: "ProductSchemaOnly",
    nativeRootMapping: "Unconfirmed",
    formalIdentity: null
  });
}
function prepareScheduledDraftEdit(input2, pub, resources, signal, existing = false) {
  signal?.throwIfAborted();
  assertJson(input2);
  exact(input2, ["target", "baselineRead"], ["name", "description", "settings", "nodes", "variables", "pageurls"], "input");
  const { target: target2, baselineRead, settings, nodes, variables, pageurls } = structuredClone(input2);
  const sources = { resources: validateScheduledWorkflowDraftResources(resources) };
  const { baseline, Name, Settings, DefResource } = readScheduledDraftBaseline(baselineRead, target2, pub, existing);
  if (existing)
    requireValue(baseline.DefResourceID !== target2.workflowId && baseline.DefResourceID !== target2.applicationId, "ScheduledDefinitionIdentityMismatch", "DefResourceID");
  if (existing && baseline.DeployedDefID !== "0") {
    int64(baseline.DeployedDefID, "DeployedDefID");
    requireValue([0, 1, 2, "0", "1", "2"].includes(baseline.Status), "ScheduledPublishedStateMismatch", "Status");
  } else
    requireValue(baseline.Deployed === false && baseline.DeployedDefID === "0" && String(baseline.Status) === "0", "ScheduledDisabledDraftRequired", "baseline");
  const name = input2.name === void 0 ? Name : text(input2.name, "Name");
  requireValue(input2.description === void 0 || typeof input2.description === "string", "InvalidDescription", "Description");
  requireValue((nodes === void 0 || Array.isArray(nodes)) && variables !== null, "InvalidScheduledGraph", "definitionJson");
  const original = decodeScheduledDefinition(DefResource, resources, signal);
  const originalSettings = decodeScheduledWorkflowSettings(Settings);
  const configured = settings === void 0 ? void 0 : configureScheduledWorkflowSettings(json7(settings), resources);
  if (configured)
    requireValue(configured.configured, configured.configured ? "" : configured.code, configured.configured ? "Settings" : configured.message);
  const newSettings = configured?.settings ?? originalSettings;
  if (configured)
    requireValue(Object.keys(originalSettings).every((key2) => ["TimeZone", "Times", "StartDate", "EndDate", "Frequency", "Interval", "Values", "IsWorkday"].includes(key2)), "ScheduledTriggerExtensionsUnconfirmed", "Settings");
  if (pageurls !== void 0) {
    requireValue(Array.isArray(pageurls), "InvalidWorkflowForms", "pageurls");
    requireValue(Array.isArray(original.pageurls), "InvalidWorkflowForms", "baseline.pageurls");
    const prior = new Map(original.pageurls.map((value) => {
      const page = object(value, "baseline.pageurls");
      return [text(page.id, "baseline.pageurls.id"), page.type];
    }));
    const ids = /* @__PURE__ */ new Set();
    for (const page of pageurls) {
      const id3 = parseNativeGuidExact(text(page?.id, "pageurls.id"), "D");
      requireValue(id3 && id3 !== "00000000-0000-0000-0000-000000000000", "InvalidWorkflowFormId", page.id);
      requireValue(!ids.has(id3), "DuplicateWorkflowForm", page.id);
      ids.add(id3);
      requireValue((!prior.has(page.id) || prior.get(page.id) === page.type) && page.formdef?.pagetype === page.type, "InvalidWorkflowFormType", page.id);
      prior.delete(page.id);
    }
    requireValue(!prior.size, "WorkflowFormRemovalUnsupported", "pageurls");
  }
  const definitionJson = { ...original, pageurls: pageurls ?? original.pageurls, childshapes: nodes ?? original.childshapes, variables: variables ?? original.variables };
  validateScheduledWorkflow({
    id: target2.workflowId,
    key: target2.key,
    Name: name,
    Description: input2.description ?? String(baseline.Description ?? ""),
    workflowType: 3,
    Settings: newSettings,
    definitionJson
  }, target2, sources);
  if (variables !== void 0)
    validateEditedVariableBindings(definitionJson.pageurls, original.variables, variables);
  const detail2 = {
    ...baseline,
    Name: name,
    Deployed: false,
    ...input2.description === void 0 ? {} : { Description: input2.description },
    Settings: configured ? encodeScheduledWorkflowSettings(newSettings, Settings) : Settings,
    DefResource: same14(definitionJson, original) ? DefResource : compressMarkedWorkflowResource(JSON.stringify(definitionJson, null, 2) + "\n", signal)
  };
  const changedPaths = ["Name", "Description", "Settings", "DefResource"].filter((k) => detail2[k] !== baseline[k]).map((k) => `/${k}`);
  requireValue(changedPaths.length > 0, "ScheduledEditUnchanged", "definition");
  const request = { applicationId: target2.applicationId, componentType: "ScheduleForm", deleteMissing: false, detail: detail2 };
  signal?.throwIfAborted();
  return deepFreeze({
    kind: "ScheduledDraftDefinitionEdit",
    operation: "Update",
    target: target2,
    changedPaths,
    request,
    requestHash: contentHash(request),
    baselineReadHash: contentHash(json7(baselineRead)),
    nativeSubmit: false
  });
}
function encodeScheduledDraftSettingsEdit(input2, pub, resources, signal) {
  const prepared2 = prepareScheduledDraftEdit(input2, pub, resources, signal);
  requireValue(same14(prepared2.changedPaths, ["/Settings"]), "ScheduledGraphWriteContractUnconfirmed", "changedPaths");
  return encodeEdit(prepared2, pub);
}
function encodeExistingSchedule(input2, pub, resources, signal) {
  const prepared2 = prepareScheduledDraftEdit(input2, pub, resources, signal, true);
  return { definition: encodeEdit(prepared2, pub), changedPaths: prepared2.changedPaths };
}
function encodeEdit(prepared2, pub) {
  const { ListID, ...detail2 } = prepared2.request.detail;
  requireValue(ListID === "0", "ScheduledDisabledDraftRequired", "ListID");
  const projection = { ...detail2, AppID: pub.parameters.appId, WorkflowType: 3, Status: Number(detail2.Status) };
  for (const name of ["Category", "Description", "Ext", "NoRule", "Perms"])
    if (projection[name] === null)
      delete projection[name];
  validateScheduledComponentCarrier(projection, native_scheduled_workflow_generated_default.contract.Schema);
  return finish2({
    operation: "DraftEdit",
    target: prepared2.target,
    request: prepared2.request,
    requestHash: prepared2.requestHash,
    definitionHash: bytesHash(text(prepared2.request.detail.DefResource, "DefResource")),
    settingsHash: bytesHash(text(prepared2.request.detail.Settings, "Settings")),
    definitionAuthority: "ProductSchemaOnly",
    nativeRootMapping: "Unconfirmed",
    formalIdentity: null
  });
}
function scheduledDraftExecutionArguments(value) {
  const input2 = checkedWorkflowExecutionInput(value), scopes = normalizedScopes(input2.allowedScopes);
  for (const [path2] of SCHEDULED_WORKFLOW_DRAFT_REQUIREMENTS)
    requireValue(scopeAllows(path2, scopes), "ResourceScopeDenied", path2);
  let rebuilt;
  if (input2.preparation.kind === "ScheduledCreate") {
    requireValue(input2.allocation, "ScheduledAllocationRequired", "allocation");
    validateScheduledCreateReads(input2.preparation.reads, input2.preparation.source.input.target, input2.preparation.source.input.name);
    rebuilt = prepareScheduledDraftCreate(input2.preparation.source, input2.allocation, input2.publication, input2.resources);
  } else if (input2.preparation.kind === "ScheduledDraftEdit" && "changes" in input2.preparation) {
    exact(input2.preparation.changes, [], ["name", "description", "settings", "nodes", "variables", "pageurls"], "changes");
    const result = encodeExistingSchedule({
      ...input2.preparation.changes,
      target: input2.definition.target,
      baselineRead: input2.baselineRead
    }, input2.publication, input2.resources);
    requireValue(same14(result.changedPaths, input2.changedPaths), "ScheduledCandidateMismatch", "changedPaths");
    rebuilt = result.definition;
  } else {
    requireValue(input2.confirmedCreate && input2.baselineRead !== void 0, "ScheduledOwnCreateRequired", "confirmedCreate");
    exact(input2.confirmedCreate, ["stepKey", "attempt", "requestHash"], [], "confirmedCreate");
    text(input2.confirmedCreate.stepKey, "stepKey");
    sha256(input2.confirmedCreate.requestHash);
    requireValue(Number.isInteger(input2.confirmedCreate.attempt) && input2.confirmedCreate.attempt > 0, "ScheduledOwnCreateRequired", "attempt");
    rebuilt = input2.preparation.kind === "ScheduledDraftEdit" ? encodeScheduledDraftSettingsEdit({
      target: input2.definition.target,
      baselineRead: input2.baselineRead,
      settings: input2.preparation.settings
    }, input2.publication, input2.resources) : prepareScheduledDraftRename(input2.preparation.source, input2.baselineRead, input2.publication, input2.resources);
  }
  requireValue(same14(rebuilt, input2.definition) && same14(rebuilt.target, {
    applicationId: input2.target.applicationId,
    workflowId: input2.target.workflowId,
    key: input2.target.key,
    workflowType: 3
  }) && input2.nativeFactsHash === scheduledConstructionFactsHash, "ScheduledNativeCandidateMismatch", "definition/facts/target");
  return json7(rebuilt.request);
}
function scheduledDraftSaveResponse(input2, requestHash, rawResponse) {
  const args = scheduledDraftExecutionArguments(input2), detail2 = object(args.detail, "detail");
  const result = {
    status: "Unknown",
    partialReceipts: [],
    error: { code: "ScheduledDraftSaveNotConfirmed", paths: [], source: "Transport", disposition: "manual" }
  };
  try {
    const raw2 = rawResponse, body = object(parseMcpBody(raw2), "response");
    if (typeof body.Status === "number" || typeof body.Status === "string")
      result.actualStatus = body.Status;
    if (raw2.isError !== true && body.Status === 0 && (body.Data === void 0 || body.Data === true) && (input2.preparation.kind !== "ScheduledDraftEdit" || Object.keys(body).every((key2) => ["Status", "Data", "Message", "PartialReceipts", "TotalCount"].includes(key2))) && body.Receipt === void 0 && (body.PartialReceipts === void 0 || Array.isArray(body.PartialReceipts) && body.PartialReceipts.length === 0)) {
      result.status = "Succeeded";
      delete result.error;
      const t = input2.target;
      result.receipt = {
        kind: "ScheduledWorkflowSaveAcknowledgement",
        source: "CompletedScheduledDraftSaveAndPreservedRequest",
        applicationId: t.applicationId,
        appId: t.appId,
        workspaceId: t.workspaceId,
        workflowId: t.workflowId,
        key: t.key,
        workflowType: 3,
        definitionResourceId: String(detail2.DefResourceID),
        requestHash: sha256(requestHash),
        responseHash: contentHash(rawResponse),
        saveContractHash: scheduledDraftContractHash
      };
    }
    if (typeof raw2.serverRequestId === "string" && (raw2.serverRequestId.length > 0 || input2.preparation.kind !== "ScheduledDraftEdit"))
      result.serverRequestId = raw2.serverRequestId;
  } catch {
  }
  const scheduledSaveResponse = { kind: "ScheduledDraftSaveResponse", rawResponse: structuredClone(rawResponse), responseHash: contentHash(rawResponse) };
  return { result, scheduledSaveResponse };
}
function validateScheduledDraftResult(input2, requestHash, result) {
  const args = scheduledDraftExecutionArguments(input2), t = input2.target, r = result.receipt;
  requireValue(result.partialReceipts.length === 0 && (!r || r.kind === "ScheduledWorkflowSaveAcknowledgement"), "ScheduledDraftReceiptMismatch", "receipt");
  if (r?.kind === "ScheduledWorkflowSaveAcknowledgement")
    requireValue(r.source === "CompletedScheduledDraftSaveAndPreservedRequest" && r.applicationId === t.applicationId && r.appId === t.appId && r.workspaceId === t.workspaceId && r.workflowId === t.workflowId && r.key === t.key && r.workflowType === 3 && r.definitionResourceId === object(args.detail, "detail").DefResourceID && r.requestHash === requestHash && r.saveContractHash === scheduledDraftContractHash, "ScheduledDraftReceiptMismatch", "receipt");
  requireValue(result.status !== "Succeeded" || result.actualStatus === 0 && r?.kind === "ScheduledWorkflowSaveAcknowledgement", "ScheduledDraftReceiptRequired", "result");
}
function validateScheduledDraftSaveResponse(input2, requestHash, result, response2) {
  requireValue(response2, "ScheduledDraftResponseRequired", "response");
  exact(response2, ["kind", "rawResponse", "responseHash"], [], "response");
  const rebuilt = scheduledDraftSaveResponse(input2, requestHash, response2.rawResponse);
  requireValue(same14(result, rebuilt.result) && same14(response2, rebuilt.scheduledSaveResponse), "ScheduledDraftResponseMismatch", "response/result");
  validateScheduledDraftResult(input2, requestHash, result);
}
function validateScheduledDraftParent(input2, own) {
  if (input2.operation === "Create")
    return;
  const parent = input2.confirmedCreate;
  requireValue(parent && (input2.preparation.kind === "ScheduledCarrierRename" || input2.preparation.kind === "ScheduledDraftEdit") && own && own.definition.operation === "Create" && own.definition.objectKind === "Workflow" && own.requestHash === parent.requestHash && own.attempt === parent.attempt && own.definition.stepKey === parent.stepKey && same14(own.definition.target, input2.target) && same14(own.confirmedIds, [input2.target.workflowId]) && object(own.sourceSchema, "sourceSchema").kind === "NativeScheduledDraftCandidate", "ScheduledOwnCreateRequired", "parent");
  const detail2 = own.sourceSchema.request.detail;
  if (input2.preparation.kind === "ScheduledDraftEdit") {
    const baseline = readScheduledDraftBaseline(input2.baselineRead, input2.definition.target, input2.publication).baseline;
    requireValue(baseline.ListID === "0", "ScheduledOwnBaselineMismatch", "ListID");
    for (const key2 of ["ProcModelID", "Key", "DefResourceID", "Deployed", "DeployedDefID"])
      requireValue(same14(baseline[key2], detail2[key2]), "ScheduledOwnBaselineMismatch", key2);
    return;
  }
  for (const key2 of ["ProcModelID", "Key", "DefResourceID", "DefResource", "Settings", "Deployed", "Name"])
    requireValue(same14(input2.preparation.source.baseline[key2], detail2[key2]), "ScheduledOwnBaselineMismatch", key2);
}

// dist/contracts/basic-list-execution.generated.js
var basic_list_execution_generated_default = { "adapterBinding": "codex-native-basic-list-v1", "operationHash": "92aaf1e51fae562a8ba443a6a3c159fba8765f76dec54a7f91e352927da1c5f7", "schemaHash": "4ea441c33ea2c855e701d055d9832003249c36c073ea20e5d8a3bcea3da5e662", "source": "Mcp-contract-baseline.uat.json:listOperationContracts.List.Create", "currentRules": "input.Metadata is required. Create requires Title; Type defaults to 1 (16 for Document Library). Update: null/omitted properties retain current values; empty Description/IconUrl clears. LayoutView is a complete JSON object string, replaced as a unit. Type is immutable. Status, flags, extensions and permissions are preserved. Optional Fields commit atomically; Create only adds. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract.", "scope": "Type1 Create supports explicit native Title or an opt-in server-default system field initialization; business fields are separate steps", "automaticReplay": false, "titleBaseSampleHash": "e7e6e75dff5082c2fb3f91e584755af3440079e8ab202c056874f4f0a03b8066", "confirmedCreateMinimum": { "source": "Human user confirmation in T17 chat, 2026-11-10; backend updated after completed T17 case", "rule": "List Create may omit Fields: the server initializes default system fields including Title. Explicit Title creation remains supported; legacy metadata-only requests are not re-enabled." } };

// dist/contracts/native-basic-list.generated.js
var native_basic_list_generated_default = { "version": "codex-native-basic-list-v1", "endpoint": "disabled:test-endpoint", "createOperation": { "ToolName": "appbuilder_list_write", "Target": "List", "Mode": "Create", "DefinitionMember": "Metadata", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update"] }, "Metadata": { "description": "Metadata patch. Null properties preserve existing values. Status, flags, extensions and permissions are retained on Update.", "type": ["object", "null"], "properties": { "Title": { "description": "Required on Create. Omit or null on Update to retain the current title.", "type": ["string", "null"] }, "Description": { "description": "Omit or null to retain; empty string clears the description.", "type": ["string", "null"] }, "Type": { "description": "Create only: 1 = Data List, 16 = Document Library. Default 1; immutable on Update.", "type": ["integer", "null"] }, "IsVerRecord": { "type": ["boolean", "null"] }, "HasComment": { "type": ["boolean", "null"] }, "IsItemPerm": { "type": ["boolean", "null"] }, "LayoutView": { "description": "Complete LayoutView JSON string. Omit or null to retain. This property is replaced, not deep merged.", "type": ["string", "null"] }, "IconUrl": { "type": ["string", "null"] } }, "additionalProperties": false }, "Fields": { "description": "Optional field changes committed atomically with metadata. Create permits additions only. Upserts are complete field definitions; omitted fields are retained.", "type": ["object", "null"], "properties": { "Upserts": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ListID": { "type": "string", "format": "int64" }, "FieldID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "FieldName": { "description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.", "type": ["string", "null"] }, "FieldType": { "description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime.", "type": ["string", "null"] }, "FieldIndex": { "description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1.", "type": "integer" }, "DisplayName": { "description": "Unique user-facing field name within the list.", "type": ["string", "null"] }, "InternalName": { "description": "Unique field identifier within the list, used by APIs, queries, and mappings.", "type": ["string", "null"] }, "Type": { "description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.", "type": ["string", "null"] }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } } }, "Deletes": { "type": ["array", "null"], "items": { "type": "string" } } } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "input"] }, "Rules": "input.Metadata is required. Create requires Title; Type defaults to 1 (16 for Document Library). Update: null/omitted properties retain current values; empty Description/IconUrl clears. LayoutView is a complete JSON object string, replaced as a unit. Type is immutable. Status, flags, extensions and permissions are preserved. Optional Fields commit atomically; Create only adds. Mode=Create; target must not exist. Generate IDs before calling. Deletes are forbidden. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "updateOperation": { "ToolName": "appbuilder_list_write", "Target": "List", "Mode": "Update", "DefinitionMember": "Metadata", "InputSchema": { "type": "object", "properties": { "applicationId": { "type": "string" }, "listId": { "type": "string" }, "input": { "type": "object", "properties": { "Mode": { "type": "string", "enum": ["Create", "Update"] }, "Metadata": { "description": "Metadata patch. Null properties preserve existing values. Status, flags, extensions and permissions are retained on Update.", "type": ["object", "null"], "properties": { "Title": { "description": "Required on Create. Omit or null on Update to retain the current title.", "type": ["string", "null"] }, "Description": { "description": "Omit or null to retain; empty string clears the description.", "type": ["string", "null"] }, "Type": { "description": "Create only: 1 = Data List, 16 = Document Library. Default 1; immutable on Update.", "type": ["integer", "null"] }, "IsVerRecord": { "type": ["boolean", "null"] }, "HasComment": { "type": ["boolean", "null"] }, "IsItemPerm": { "type": ["boolean", "null"] }, "LayoutView": { "description": "Complete LayoutView JSON string. Omit or null to retain. This property is replaced, not deep merged.", "type": ["string", "null"] }, "IconUrl": { "type": ["string", "null"] } }, "additionalProperties": false }, "Fields": { "description": "Optional field changes committed atomically with metadata. Create permits additions only. Upserts are complete field definitions; omitted fields are retained.", "type": ["object", "null"], "properties": { "Upserts": { "type": ["array", "null"], "items": { "type": "object", "properties": { "ListID": { "type": "string", "format": "int64" }, "FieldID": { "description": "ID generated using the Snowflake algorithm.", "type": "string", "format": "int64" }, "FieldName": { "description": "Unique physical column name within the list, typically in {FieldType}{FieldIndex} format, such as Text1.", "type": ["string", "null"] }, "FieldType": { "description": "Storage type: Bigint, Text, Bit, Decimal, or Datetime.", "type": ["string", "null"] }, "FieldIndex": { "description": "Storage-type-specific index used with FieldType to form FieldName, such as Text1.", "type": "integer" }, "DisplayName": { "description": "Unique user-facing field name within the list.", "type": ["string", "null"] }, "InternalName": { "description": "Unique field identifier within the list, used by APIs, queries, and mappings.", "type": ["string", "null"] }, "Type": { "description": "Field control type using a DefinitionTypeConstants value, such as input, identity-picker, calculated-column, or input_number.", "type": ["string", "null"] }, "Status": { "type": "integer" }, "Category": { "type": "integer" }, "DefaultValue": { "type": ["string", "null"] }, "Rules": { "type": ["string", "null"] }, "IsSort": { "type": "boolean" }, "IsSystem": { "type": "boolean" }, "IsUnique": { "type": "boolean" }, "Ext1": { "type": ["string", "null"] }, "Ext2": { "type": ["string", "null"] }, "Ext3": { "type": ["string", "null"] } } } }, "Deletes": { "type": ["array", "null"], "items": { "type": "string" } } } } }, "required": ["Mode"] } }, "required": ["applicationId", "listId", "input"] }, "Rules": "input.Metadata is required. Create requires Title; Type defaults to 1 (16 for Document Library). Update: null/omitted properties retain current values; empty Description/IconUrl clears. LayoutView is a complete JSON object string, replaced as a unit. Type is immutable. Status, flags, extensions and permissions are preserved. Optional Fields commit atomically; Create only adds. Mode=Update; target must exist. Read before editing and preserve all unedited target properties. Successful saves return Data=true plus an identity/existence read-back Receipt; Receipt does not prove full definition equivalence. If read-back fails the outcome is uncertain; do not automatically retry. Builder Adapter must run domain Hard Validation before submitting definitions. Portal user lists must match the application's bound Portal. Only non-system field changes, View/Form objects and existing root LayoutView bindings are supported; other root properties and account system fields are read-only. Report View/Form reads are supported, but report writes use their parent component contract." }, "safety": { "intermediateState": "unconfirmed", "nativeDefaults": "unconfirmed", "identityReceipt": "contract-only", "issueId": "AUTO-007" }, "tools": { "appbuilder_component_contract": { "registeredName": "mcp__yeeflow_mcp__appbuilder_component_contract", "declarationHash": "5bf64011cb8f07e4979317824ca22098baa3fe00f085aee99e3a0d22be2aae15" }, "appbuilder_component_list": { "registeredName": "mcp__yeeflow_mcp__appbuilder_component_list", "declarationHash": "2404f23a112f14d7fa91acc73d487d9fb1b39feeaede65943c2d5534d1ff657d" }, "appbuilder_list_contract": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_contract", "declarationHash": "8c7f56f19919d8d68b1bb26c1dbb07e4e5ef2e6395ab9a8eb098f593337a81f8" }, "appbuilder_list_write": { "registeredName": "mcp__yeeflow_mcp__appbuilder_list_write", "declarationHash": "24080fe2b0d532d13f7e5d2f3567de5f93506c3f983868aeea29528d69963ee7" } }, "sources": { "src/Akmii.AIBuilder.Engine/Context/Agents/DataList/Definitions/DataListInfoDefinitionValidator.cs": "3234282700f853bb035327595ee4ba06e5f79158f9b9e3a79a2125660c4ec6a1", "src/Akmii.AIBuilder.Engine/Tools/BuiltIn/DataList/ListInitializeTool.cs": "7ca7f40a75943a9ee405cf3f05db20fc1a2a58148bfcfd454f2df8f16de47d73" } };
export { isNativeDataReportDraftInput, dataReportDraftExecutionArguments, validateDataReportParent, DATA_REPORT_DRAFT_BINDING, DATA_REPORT_PARENT_BINDING, WORKFLOW_RESOURCE_MARKER, compressMarkedWorkflowResource, decompressMarkedWorkflowResource, SCHEDULED_WORKFLOW_EXECUTION_BINDING, SCHEDULED_WORKFLOW_CONSTRUCTION_BINDING, SCHEDULED_WORKFLOW_DRAFT_BINDING, isNativeScheduledDraftInput, scheduledDraftExecutionArguments, scheduledWorkflowExecutionArguments, scheduledConstructionExecutionArguments, readWorkflowResource, LocalResourceCatalog, readReleaseText, openCurrentResourceAuthority, native_basic_list_generated_default, basic_list_execution_generated_default, FORM_REPORT_EXECUTION_BINDING, REAL_SOURCE_FORM_REPORT_BINDING, FORM_REPORT_DRAFT_BINDING, FORM_REPORT_STATUS_REPAIR_BINDING, formReportSaveToolHash, scheduledWorkflowSaveToolHash, isNativeFormReportDraftInput, formReportNativeBinding, formReportDraftExecutionArguments, anyFormReportExecutionArguments, isFormReportNativeBinding, validateDataReportDraftResult, validateDataReportDraftResponse, validateFormReportDraftResult, validateFormReportDraftResponse, validateScheduledDraftResult, validateScheduledDraftSaveResponse, validateFormReportResult, validateFormReportSimulationResponse, ExecutionObservation, permitsFormReportStatusRepairSnapshots, validateDataReportDraftParent, validateFormReportDraftParent, validateScheduledDraftParent, native_scheduled_workflow_generated_default, captureCatalogLock, validateScheduledCreateReads, prepareNativeScheduledRename, scheduledNativeContractHash, prepareNativeScheduledCreate, prepareNativeScheduledCarrierRename, prepareScheduledDraftEdit, scheduledConstructionFactsHash, prepareNativeFormReportUpdate, prepareNativeRealSourceFormReport, formReportStatusRepairContractHash, formReportNativeFactsHash, formReportExecutionArguments, realSourceFormReportFactsHash, prepareFormReportDraft, formReportDraftContractHash, formReportDraftSaveResponse, formReportSimulationResponse, dataReportScopes, dataReportResources, prepareDataReportParent, prepareScheduledDraftCreate, prepareScheduledDraftRename, scheduledDraftSaveResponse, dataReportDraftResources, prepareDataReportDraft, dataReportDraftSaveResponse, encodeExistingSchedule, encodeScheduledDraftSettingsEdit, prepareCurrentDataReportGraphSave, prepareScopedFormReportViewColumns, prepareScopedFormReportViews, prepareScopedFormReportUpdate, CatalogTelemetry, ResourceFileCache, prepareCurrentDataReportGraph, dataReportDraftContractHash, encodeFormReportUpdate, encodeRealSourceFormReportUpdate, projectFormReportBackingField, prepareScopedFormReportListView, FormReportParentStatusError, validateFormReportDraftAllocation, workflowResourceBytes, validateScheduledWorkflowPublication, decodeScheduledDefinition, validateScheduledDraftAllocation };
