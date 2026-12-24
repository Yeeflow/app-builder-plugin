// dist/contracts/native-json-storage-data.js
var ranges = [[32, 33], [35, 37], [40, 42], [44, 59], [61, 61], [63, 91], [93, 95], [97, 126], [161, 887], [890, 895], [900, 906], [908, 908], [910, 929], [931, 1327], [1329, 1366], [1369, 1418], [1421, 1423], [1425, 1479], [1488, 1514], [1519, 1524], [1536, 1805], [1807, 1866], [1869, 1969], [1984, 2042], [2045, 2093], [2096, 2110], [2112, 2139], [2142, 2142], [2144, 2154], [2160, 2190], [2192, 2193], [2199, 2435], [2437, 2444], [2447, 2448], [2451, 2472], [2474, 2480], [2482, 2482], [2486, 2489], [2492, 2500], [2503, 2504], [2507, 2510], [2519, 2519], [2524, 2525], [2527, 2531], [2534, 2558], [2561, 2563], [2565, 2570], [2575, 2576], [2579, 2600], [2602, 2608], [2610, 2611], [2613, 2614], [2616, 2617], [2620, 2620], [2622, 2626], [2631, 2632], [2635, 2637], [2641, 2641], [2649, 2652], [2654, 2654], [2662, 2678], [2689, 2691], [2693, 2701], [2703, 2705], [2707, 2728], [2730, 2736], [2738, 2739], [2741, 2745], [2748, 2757], [2759, 2761], [2763, 2765], [2768, 2768], [2784, 2787], [2790, 2801], [2809, 2815], [2817, 2819], [2821, 2828], [2831, 2832], [2835, 2856], [2858, 2864], [2866, 2867], [2869, 2873], [2876, 2884], [2887, 2888], [2891, 2893], [2901, 2903], [2908, 2909], [2911, 2915], [2918, 2935], [2946, 2947], [2949, 2954], [2958, 2960], [2962, 2965], [2969, 2970], [2972, 2972], [2974, 2975], [2979, 2980], [2984, 2986], [2990, 3001], [3006, 3010], [3014, 3016], [3018, 3021], [3024, 3024], [3031, 3031], [3046, 3066], [3072, 3084], [3086, 3088], [3090, 3112], [3114, 3129], [3132, 3140], [3142, 3144], [3146, 3149], [3157, 3158], [3160, 3162], [3165, 3165], [3168, 3171], [3174, 3183], [3191, 3212], [3214, 3216], [3218, 3240], [3242, 3251], [3253, 3257], [3260, 3268], [3270, 3272], [3274, 3277], [3285, 3286], [3293, 3294], [3296, 3299], [3302, 3311], [3313, 3315], [3328, 3340], [3342, 3344], [3346, 3396], [3398, 3400], [3402, 3407], [3412, 3427], [3430, 3455], [3457, 3459], [3461, 3478], [3482, 3505], [3507, 3515], [3517, 3517], [3520, 3526], [3530, 3530], [3535, 3540], [3542, 3542], [3544, 3551], [3558, 3567], [3570, 3572], [3585, 3642], [3647, 3675], [3713, 3714], [3716, 3716], [3718, 3722], [3724, 3747], [3749, 3749], [3751, 3773], [3776, 3780], [3782, 3782], [3784, 3790], [3792, 3801], [3804, 3807], [3840, 3911], [3913, 3948], [3953, 3991], [3993, 4028], [4030, 4044], [4046, 4058], [4096, 4293], [4295, 4295], [4301, 4301], [4304, 4680], [4682, 4685], [4688, 4694], [4696, 4696], [4698, 4701], [4704, 4744], [4746, 4749], [4752, 4784], [4786, 4789], [4792, 4798], [4800, 4800], [4802, 4805], [4808, 4822], [4824, 4880], [4882, 4885], [4888, 4954], [4957, 4988], [4992, 5017], [5024, 5109], [5112, 5117], [5120, 5759], [5761, 5788], [5792, 5880], [5888, 5909], [5919, 5942], [5952, 5971], [5984, 5996], [5998, 6e3], [6002, 6003], [6016, 6109], [6112, 6121], [6128, 6137], [6144, 6169], [6176, 6264], [6272, 6314], [6320, 6389], [6400, 6430], [6432, 6443], [6448, 6459], [6464, 6464], [6468, 6509], [6512, 6516], [6528, 6571], [6576, 6601], [6608, 6618], [6622, 6683], [6686, 6750], [6752, 6780], [6783, 6793], [6800, 6809], [6816, 6829], [6832, 6862], [6912, 6988], [6990, 7155], [7164, 7223], [7227, 7241], [7245, 7306], [7312, 7354], [7357, 7367], [7376, 7418], [7424, 7957], [7960, 7965], [7968, 8005], [8008, 8013], [8016, 8023], [8025, 8025], [8027, 8027], [8029, 8029], [8031, 8061], [8064, 8116], [8118, 8132], [8134, 8147], [8150, 8155], [8157, 8175], [8178, 8180], [8182, 8190], [8203, 8231], [8234, 8238], [8240, 8286], [8288, 8292], [8294, 8305], [8308, 8334], [8336, 8348], [8352, 8384], [8400, 8432], [8448, 8587], [8592, 9257], [9280, 9290], [9312, 11123], [11126, 11157], [11159, 11507], [11513, 11557], [11559, 11559], [11565, 11565], [11568, 11623], [11631, 11632], [11647, 11670], [11680, 11686], [11688, 11694], [11696, 11702], [11704, 11710], [11712, 11718], [11720, 11726], [11728, 11734], [11736, 11742], [11744, 11869], [11904, 11929], [11931, 12019], [12032, 12245], [12272, 12287], [12289, 12351], [12353, 12438], [12441, 12543], [12549, 12591], [12593, 12686], [12688, 12773], [12783, 12830], [12832, 42124], [42128, 42182], [42192, 42539], [42560, 42743], [42752, 42957], [42960, 42961], [42963, 42963], [42965, 42972], [42994, 43052], [43056, 43065], [43072, 43127], [43136, 43205], [43214, 43225], [43232, 43347], [43359, 43388], [43392, 43469], [43471, 43481], [43486, 43518], [43520, 43574], [43584, 43597], [43600, 43609], [43612, 43714], [43739, 43766], [43777, 43782], [43785, 43790], [43793, 43798], [43808, 43814], [43816, 43822], [43824, 43883], [43888, 44013], [44016, 44025], [44032, 55203], [55216, 55238], [55243, 55291], [63744, 64109], [64112, 64217], [64256, 64262], [64275, 64279], [64285, 64310], [64312, 64316], [64318, 64318], [64320, 64321], [64323, 64324], [64326, 64450], [64467, 64911], [64914, 64967], [64975, 64975], [65008, 65049], [65056, 65106], [65108, 65126], [65128, 65131], [65136, 65140], [65142, 65276], [65281, 65470], [65474, 65479], [65482, 65487], [65490, 65495], [65498, 65500], [65504, 65510], [65512, 65518], [65529, 65533]];
var nativeJsonStorageLiteralRanges = Object.freeze(ranges.map((range) => Object.freeze(range)));

// dist/contracts/provider-json.js
var NativeJsonParseError = class extends Error {
  lineNumber;
  bytePositionInLine;
  exceptionType = "JsonReaderException";
  path = null;
  nativeMessage;
  constructor(message, lineNumber, bytePositionInLine) {
    super(`${message} LineNumber: ${lineNumber} | BytePositionInLine: ${bytePositionInLine}.`);
    this.lineNumber = lineNumber;
    this.bytePositionInLine = bytePositionInLine;
    this.nativeMessage = this.message;
    Object.defineProperty(this, "source", { value: nativeJsonAssemblyExceptionSource, enumerable: false });
  }
};
var nativeJsonAssemblyExceptionSource = "System.Text.Json";
var nativeJsonRethrowableExceptionSource = "System.Text.Json.Rethrowable";
var NativeJsonValueError = class extends Error {
  exceptionType;
  source;
  parameterName;
  path = null;
  lineNumber = null;
  bytePositionInLine = null;
  nativeMessage;
  constructor(exceptionType, message, source, parameterName) {
    super(message);
    this.exceptionType = exceptionType;
    this.nativeMessage = message;
    Object.defineProperty(this, "source", { value: source, enumerable: false });
    Object.defineProperty(this, "parameterName", { value: parameterName, enumerable: false });
  }
};
var endDepth = "Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed.";
var endValue = "Expected a value, but instead reached end of data.";
var endString = "Expected end of string, but instead reached end of data.";
var endDigit = "Expected a digit ('0'-'9'), but instead reached end of data.";
var digit = (c) => c !== void 0 && c >= "0" && c <= "9";
function normalizeNativeJsonString(text) {
  return text.replace(/[\ud800-\udfff]/g, (s, index, whole) => {
    const n = s.charCodeAt(0);
    return n <= 56319 && whole.charCodeAt(index + 1) >= 56320 && whole.charCodeAt(index + 1) <= 57343 || n >= 56320 && whole.charCodeAt(index - 1) >= 55296 && whole.charCodeAt(index - 1) <= 56319 ? s : "�";
  });
}
function validateNativeJsonText(text) {
  if (text == null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'json')");
  if (normalizeNativeJsonString(text) !== text)
    throw new NativeJsonValueError("ArgumentException", "Cannot transcode invalid UTF-16 string to UTF-8 JSON text.");
}
function firstByte(code) {
  if (code >= 55296 && code <= 57343)
    code = 65533;
  return code < 128 ? code : code < 2048 ? 192 | code >> 6 : code < 65536 ? 224 | code >> 12 : 240 | code >> 18;
}
function nativeJsonPosition(text, offset) {
  let lineNumber = 0, bytePositionInLine = 0;
  for (let i = 0; i < offset; i++) {
    const c = text.charCodeAt(i);
    if (c === 10) {
      lineNumber++;
      bytePositionInLine = 0;
    } else if (c < 128)
      bytePositionInLine++;
    else if (c < 2048)
      bytePositionInLine += 2;
    else if (c >= 55296 && c <= 56319 && text.charCodeAt(i + 1) >= 56320 && text.charCodeAt(i + 1) <= 57343) {
      bytePositionInLine += 4;
      i++;
    } else
      bytePositionInLine += 3;
  }
  return { lineNumber, bytePositionInLine };
}
function readNativeJson(text, options, onToken, singleValue = false) {
  const maxDepth = options.maxDepth || 64;
  if (!Number.isInteger(maxDepth) || maxDepth < 1)
    throw new RangeError("Max depth must be positive.");
  let at = 0;
  const emit = (type, start, depth, value2, stringEnd) => {
    onToken?.({ type, start, end: at, depth, ...value2 === void 0 ? {} : { value: value2 }, ...stringEnd === void 0 ? {} : { stringEnd } });
  };
  function fail(message) {
    const position = nativeJsonPosition(text, at);
    throw new NativeJsonParseError(message, position.lineNumber, position.bytePositionInLine);
  }
  const character = () => {
    const code = text.codePointAt(at);
    return code >= 32 && code < 127 ? text[at] : "0x" + firstByte(code).toString(16).toUpperCase().padStart(2, "0");
  };
  const space = () => {
    while (at < text.length && " 	\r\n".includes(text[at]))
      at++;
  };
  function string() {
    const start = at++;
    while (at < text.length) {
      const c = text[at];
      if (c === '"') {
        at++;
        const literal = normalizeNativeJsonString(text.slice(start, at));
        return JSON.parse(literal);
      }
      if (text.charCodeAt(at) < 32)
        fail(`'${character()}' is invalid within a JSON string. The string should be correctly escaped.`);
      if (c === "\\") {
        at++;
        if (at === text.length)
          fail(endString);
        if (text[at] === "u") {
          at++;
          for (let i = 0; i < 4; i++, at++) {
            if (at === text.length)
              fail(endString);
            if (!/[0-9a-fA-F]/.test(text[at]))
              fail(`'${character()}' is not a hex digit following '\\u' within a JSON string. The string should be correctly escaped.`);
          }
          continue;
        }
        if (!'"\\/bfnrt'.includes(text[at]))
          fail(`'${character()}' is an invalid escapable character within a JSON string. The string should be correctly escaped.`);
      }
      at++;
    }
    fail(endString);
  }
  function number(depth) {
    const start = at;
    function digits(context) {
      if (at === text.length)
        fail(endDigit);
      if (!digit(text[at]))
        fail(`'${character()}' is invalid within a number, ${context}. Expected a digit ('0'-'9').`);
      while (digit(text[at]))
        at++;
    }
    if (text[at] === "-") {
      at++;
      if (at === text.length)
        fail(endDigit);
      if (!digit(text[at]))
        fail(`'${character()}' is invalid within a number, immediately after a sign character ('+' or '-'). Expected a digit ('0'-'9').`);
    }
    if (text[at] === "0") {
      at++;
      if (digit(text[at]))
        fail(`Invalid leading zero before '${character()}'.`);
    } else
      digits("immediately after a sign character ('+' or '-')");
    const delimiter = () => at === text.length || " 	\r\n,]}/".includes(text[at]);
    if (text[at] === ".") {
      at++;
      digits("immediately after a decimal point ('.')");
      if (!delimiter() && text[at] !== "e" && text[at] !== "E")
        fail(`'${character()}' is an invalid end of a number. Expected 'E' or 'e'.`);
    }
    if (text[at] === "e" || text[at] === "E") {
      at++;
      if (text[at] === "+" || text[at] === "-")
        at++;
      digits("immediately after a sign character ('+' or '-')");
    }
    if (at === text.length && depth > 0)
      fail(`'${text[at - 1]}' is an invalid end of a number. Expected a delimiter.`);
    if (!delimiter())
      fail(`'${character()}' is an invalid end of a number. Expected a delimiter.`);
    const result = { number: text.slice(start, at) };
    emit("Number", start, depth, result);
    return result;
  }
  function value(depth, afterToken = false) {
    space();
    if (at === text.length)
      fail(endDepth);
    const c = text[at];
    if (afterToken && c === "/")
      fail("'/' is invalid after a value. Expected either ',', '}', or ']'.");
    if (c === '"') {
      const start = at, result = string();
      emit("String", start, depth, result);
      return result;
    }
    if (c === "[" || c === "{") {
      const object = c === "{", end = object ? "}" : "]";
      if (depth >= maxDepth)
        fail(`The maximum configured depth of ${maxDepth} has been exceeded. Cannot read next JSON ${object ? "object" : "array"}.`);
      const start = at++;
      emit(object ? "StartObject" : "StartArray", start, depth);
      space();
      const items = [], properties = [];
      if (text[at] === end) {
        const start2 = at++;
        emit(object ? "EndObject" : "EndArray", start2, depth);
        return object ? { properties } : items;
      }
      let firstItem = true;
      for (; ; ) {
        if (at === text.length)
          fail(endDepth);
        if (object) {
          if (firstItem && text[at] === "/")
            fail("'/' is invalid after a value. Expected either ',', '}', or ']'.");
          if (text[at] !== '"')
            fail(`'${character()}' is an invalid start of a property name. Expected a '"'.`);
          const keyStart = at, key = string(), stringEnd = at;
          space();
          if (at === text.length)
            fail(endValue);
          if (text[at] !== ":")
            fail(`'${character()}' is invalid after a property name. Expected a ':'.`);
          at++;
          emit("PropertyName", keyStart, depth + 1, key, stringEnd);
          properties.push([key, value(depth + 1, true)]);
        } else
          items.push(value(depth + 1, firstItem));
        space();
        if (at === text.length)
          fail(endDepth);
        if (text[at] === end) {
          const start2 = at++;
          emit(object ? "EndObject" : "EndArray", start2, depth);
          return object ? { properties } : items;
        }
        if (text[at] !== ",")
          fail(`'${character()}' is invalid after a value. Expected either ',', '}', or ']'.`);
        const comma = at++;
        space();
        if (at === text.length) {
          at = comma;
          fail("Expected start of a property name or value, but instead reached end of data.");
        }
        if (text[at] === end)
          fail(`The JSON ${object ? "object" : "array"} contains a trailing comma at the end which is not supported in this mode. Change the reader options.`);
        firstItem = false;
      }
    }
    if (c === "-" || digit(c))
      return number(depth);
    for (const [literal, result] of [["true", true], ["false", false], ["null", null]])
      if (c === literal[0]) {
        const start = at;
        for (const expected of literal) {
          if (text[at] !== expected)
            fail(`'${normalizeNativeJsonString(text.slice(start))}' is an invalid JSON literal. Expected the literal '${literal}'.`);
          at++;
        }
        emit(result === null ? "Null" : result ? "True" : "False", start, depth, result);
        return result;
      }
    fail(`'${character()}' is an invalid start of a value.`);
  }
  space();
  if (at === text.length)
    fail("The input does not contain any JSON tokens. Expected the input to start with a valid JSON token, when isFinalBlock is true.");
  const node = value(0);
  if (singleValue)
    return node;
  space();
  if (at !== text.length)
    fail(`'${character()}' is invalid after a single JSON value. Expected end of data.`);
  return node;
}
function parseNativeJson(text, options = {}) {
  return readNativeJson(text, options);
}
function scanNativeJson(text, onToken, options = {}) {
  return readNativeJson(text, options, onToken);
}
function scanNativeJsonValue(text, onToken, options = {}) {
  return readNativeJson(text, options, onToken, true);
}
function readString(value) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code >= 55296 && code <= 56319) {
      if (i + 1 === value.length)
        throw new NativeJsonValueError("InvalidOperationException", "Cannot read incomplete UTF-16 JSON text as string with missing low surrogate.", nativeJsonRethrowableExceptionSource);
      const next = value.charCodeAt(++i);
      if (next >= 56320 && next <= 57343)
        continue;
      throw new NativeJsonValueError("InvalidOperationException", `Cannot read invalid UTF-16 JSON text as string. Invalid surrogate value: '0x${next.toString(16).toUpperCase()}'.`, nativeJsonRethrowableExceptionSource);
    }
    if (code >= 56320 && code <= 57343)
      throw new NativeJsonValueError("InvalidOperationException", `Cannot read invalid UTF-16 JSON text as string. Invalid surrogate value: '0x${code.toString(16).toUpperCase()}'.`, nativeJsonRethrowableExceptionSource);
  }
  return value;
}
function getNativeJsonString(rawLiteral) {
  const raw = normalizeNativeJsonString(rawLiteral);
  const invalid = (code) => {
    throw new NativeJsonValueError("InvalidOperationException", `Cannot read invalid UTF-16 JSON text as string. Invalid surrogate value: '0x${code.toString(16).toUpperCase()}'.`, nativeJsonRethrowableExceptionSource);
  };
  for (let at = 1; at < raw.length - 1; at++) {
    if (raw[at] !== "\\")
      continue;
    if (raw[++at] !== "u")
      continue;
    const code = parseInt(raw.slice(at + 1, at + 5), 16);
    at += 4;
    if (code >= 56320 && code <= 57343)
      invalid(code);
    if (code < 55296 || code > 56319)
      continue;
    if (raw.slice(at + 1, at + 3) !== "\\u")
      throw new NativeJsonValueError("InvalidOperationException", "Cannot read incomplete UTF-16 JSON text as string with missing low surrogate.", nativeJsonRethrowableExceptionSource);
    const low = parseInt(raw.slice(at + 3, at + 7), 16);
    if (low < 56320 || low > 57343)
      invalid(low);
    at += 6;
  }
  return JSON.parse(raw);
}
function nativeJsonStringValueEquals(rawLiteral, text) {
  if (normalizeNativeJsonString(text) !== text)
    return false;
  const raw = rawLiteral.slice(1, -1), escape = raw.indexOf("\\"), bytes = (value) => new TextEncoder().encode(value).length;
  const rawBytes = bytes(raw), textBytes = bytes(text);
  if (textBytes > rawBytes)
    return false;
  if (escape < 0)
    return raw === text;
  if (textBytes < Math.floor(rawBytes / 6) || !text.startsWith(raw.slice(0, escape)))
    return false;
  return getNativeJsonString(rawLiteral) === text;
}
function nativeJsonRawStringsEqual(left, right) {
  const escapedLeft = left.includes("\\"), escapedRight = right.includes("\\");
  if (escapedLeft && escapedRight)
    return getNativeJsonString(left) === getNativeJsonString(right);
  if (escapedRight)
    [left, right] = [right, left];
  return nativeJsonStringValueEquals(left, right.slice(1, -1));
}
function materializeProviderJson(node) {
  if (typeof node === "string")
    return readString(node);
  if (Array.isArray(node))
    return node.map(materializeProviderJson);
  if (node && typeof node === "object" && "properties" in node) {
    const result = /* @__PURE__ */ new Map();
    for (const [key] of node.properties) {
      readString(key);
      if (result.has(key))
        throw new NativeJsonValueError("ArgumentException", `An item with the same key has already been added. Key: ${key} (Parameter 'key')`, void 0, "key");
      result.set(key, null);
    }
    for (const [key, value] of node.properties)
      result.set(key, materializeProviderJson(value));
    return result;
  }
  return node;
}
function parseProviderJson(text) {
  return materializeProviderJson(parseNativeJson(text.charCodeAt(0) === 65279 ? text.slice(1) : text));
}
var characterEscapes = { 8: "\\b", 9: "\\t", 10: "\\n", 12: "\\f", 13: "\\r", 92: "\\\\" };
function storageLiteral(code) {
  let low = 0, high = nativeJsonStorageLiteralRanges.length - 1;
  while (low <= high) {
    const mid = low + high >>> 1, range = nativeJsonStorageLiteralRanges[mid];
    if (code < range[0])
      high = mid - 1;
    else if (code > range[1])
      low = mid + 1;
    else
      return true;
  }
  return false;
}
function quote(text, encoder, typed = false) {
  let result = '"';
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (typed && (c >= 55296 && c <= 56319 && !(text.charCodeAt(i + 1) >= 56320 && text.charCodeAt(i + 1) <= 57343) || c >= 56320 && c <= 57343 && !(text.charCodeAt(i - 1) >= 55296 && text.charCodeAt(i - 1) <= 56319)))
      result += "\\uFFFD";
    else if (encoder === "unsafe-relaxed" && c === 34)
      result += '\\"';
    else if (characterEscapes[c])
      result += characterEscapes[c];
    else if (encoder !== "basic-latin" ? !storageLiteral(c) && !(encoder === "unsafe-relaxed" && [38, 39, 43, 60, 62, 96].includes(c)) : c < 32 || c > 126 || [34, 38, 39, 43, 60, 62, 96].includes(c))
      result += "\\u" + c.toString(16).toUpperCase().padStart(4, "0");
    else
      result += text[i];
  }
  return result + '"';
}
function serializeNativeJsonString(text, encoder = "basic-latin") {
  return quote(text, encoder, true);
}
function serializeProviderJsonNode(node, encoder = "basic-latin") {
  if (node instanceof Map)
    return "{" + [...node].map(([key, value]) => quote(key, encoder) + ":" + serializeProviderJsonNode(value, encoder)).join(",") + "}";
  if (Array.isArray(node))
    return "[" + node.map((value) => serializeProviderJsonNode(value, encoder)).join(",") + "]";
  if (typeof node === "string")
    return quote(node, encoder);
  if (node && typeof node === "object")
    return node.number;
  return String(node);
}

export {
  NativeJsonParseError,
  nativeJsonAssemblyExceptionSource,
  nativeJsonRethrowableExceptionSource,
  NativeJsonValueError,
  normalizeNativeJsonString,
  validateNativeJsonText,
  nativeJsonPosition,
  parseNativeJson,
  scanNativeJson,
  scanNativeJsonValue,
  getNativeJsonString,
  nativeJsonStringValueEquals,
  nativeJsonRawStringsEqual,
  materializeProviderJson,
  parseProviderJson,
  serializeNativeJsonString,
  serializeProviderJsonNode
};
