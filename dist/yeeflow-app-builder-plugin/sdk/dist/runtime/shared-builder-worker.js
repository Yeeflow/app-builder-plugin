import {
  executeSharedCoreRequest
} from "../shared/chunk-ON72RV53.js";
import "../shared/chunk-5XPLCNUS.js";
import "../shared/chunk-WLF32XHV.js";
import "../shared/chunk-DNVN4P64.js";
import "../shared/chunk-VKHKTO7P.js";
import "../shared/chunk-U33APPC5.js";
import "../shared/chunk-WUI4AJ6C.js";
import "../shared/chunk-DPIXWNGD.js";
import "../shared/chunk-2D4OKYKS.js";
import "../shared/chunk-LRE6GGZ5.js";
import "../shared/chunk-XFH4Z5FT.js";

// dist/runtime/shared-builder-worker.js
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";
var maxMessageBytes = 16 * 1024 * 1024;
async function runSharedBuilderWorker() {
  const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of lines) {
    let response;
    let request;
    try {
      if (Buffer.byteLength(line, "utf8") > maxMessageBytes)
        response = {
          formatVersion: "1.0",
          id: null,
          ok: false,
          error: { code: "SharedCoreMessageTooLarge", path: "$" }
        };
      else
        request = JSON.parse(line);
    } catch {
      response = { formatVersion: "1.0", id: null, ok: false, error: { code: "MalformedSharedCoreRequest", path: "$" } };
    }
    if (request !== void 0)
      response = executeSharedCoreRequest(request);
    let text = JSON.stringify(response);
    if (Buffer.byteLength(text, "utf8") > maxMessageBytes)
      text = JSON.stringify({
        formatVersion: "1.0",
        id: response.id,
        ok: false,
        error: { code: "SharedCoreMessageTooLarge", path: "$" }
      });
    if (!process.stdout.write(text + "\n"))
      await new Promise((resolve) => process.stdout.once("drain", resolve));
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await runSharedBuilderWorker();
export {
  runSharedBuilderWorker
};
