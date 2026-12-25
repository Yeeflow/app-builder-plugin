import "./chunk-MILB6EIB-part2.js";
import { nativeRegexFormat, nativeDialect, nativeIsString, nativeString, nativeNumber, nativeIsInteger, nativeRecord, nativeEntries, isNativeKeyword, nativeEquivalent, nativeNumberCompare, nativeDivides, nativeCounter, nativePropertyCount, nativeHasOwn, nativeRegex, nativeDuplicates, ProtocolError, canonicalJson, assertJson, checkNativeSchema, readNativeValue, nativeValueText, NativeJsonValueError, NativeSchemaBuildError, requireValue, object, requireFixedResource, int64, deepFreeze, requireFixedResources, text, exact, sha256, contentDigest } from "./chunk-MILB6EIB-part0.js";
import { import__2, import__, import_ajv, json_schema_draft_06_default, import_ajv_formats, createSchemaDiagnostics, validateDirectedAcyclicGraph } from "./chunk-MILB6EIB-part2.js";


// dist/core/json-schema-idn-formats.js
var letter = (c) => new RegExp("^\\p{L}$", "u").test(c);
var nonspacing = (c) => new RegExp("^\\p{Mn}$", "u").test(c);
var transparent = (c) => /^[\p{Mn}\p{Me}\p{Cf}]$/u.test(c);
var rtl = (c) => letter(c) && /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/.test(c);
var ltr = (c) => letter(c) && !rtl(c);
var arabicNumber = (c) => /[\u0600-\u0605\u0660-\u0669\u066b\u066c\u06dd]/.test(c);
var europeanNumber = (c) => /[0-9\u06f0-\u06f9\uff10-\uff19]/.test(c);
var virama = (c) => /[\u094d\u09cd\u0a4d\u0acd\u0b4d\u0bcd\u0c4d\u0ccd\u0d4d\u0dca]/.test(c);
var rightJoining = (c) => /[آ-إاةد-زوٱ-ٳٵ-ٷڈ-ڙۀۃ-ۋۍۏےۓەۮۯݙ-ݛݫݬݱݳݴݸݹܐܕ-ܙܞܨܪܬܯݍ]/.test(c);
function joining(c) {
  if (/[‌‍ءٴ]/.test(c))
    return "U";
  if (transparent(c))
    return "T";
  if (!letter(c))
    return "U";
  if (rightJoining(c))
    return "R";
  return /[ؠ-ۿܐ-ݿߊ-ߪࡠ-ࣉᠠ-ᡸ]/.test(c) ? "D" : "U";
}
function joiningNeighbors(label, index3) {
  let before = index3 - 1, after = index3 + 1;
  while (before >= 0 && joining(label[before]) === "T")
    before--;
  while (after < label.length && joining(label[after]) === "T")
    after++;
  return before >= 0 && /[LD]/.test(joining(label[before])) && after < label.length && /[RD]/.test(joining(label[after]));
}
function allowedCategory(c) {
  if (/[\u00b7\u0375\u05f3\u05f4\u06fd\u06fe\u0f0b\u3007\u30fb]/.test(c))
    return true;
  if (/[\u0640\u07fa\u302e\u302f\u3031-\u3035\u303b]/.test(c))
    return false;
  return !/[\p{P}\p{S}\p{Z}\p{Cc}\p{Co}]/u.test(c);
}
function validLabel(label) {
  if (!label || label.startsWith("-") || label.endsWith("-") || label.slice(2, 4) === "--")
    return false;
  for (let i = 0; i < label.length; i++) {
    const c = label[i], code = label.charCodeAt(i);
    if (code < 128) {
      if (!/^[A-Za-z0-9-]$/.test(c))
        return false;
    } else if (code >= 55296 && code <= 56319) {
      const low2 = label.charCodeAt(++i);
      if (!(low2 >= 56320 && low2 <= 57343))
        return false;
    } else if (code >= 56320 && code <= 57343 || !allowedCategory(c))
      return false;
  }
  if (/^[\p{Mn}\p{Mc}\p{Me}]/u.test(label[0]))
    return false;
  for (let i = 0; i < label.length; i++) {
    const c = label[i];
    if (c === "·" && (label[i - 1] !== "l" || label[i + 1] !== "l"))
      return false;
    if (c === "͵" && !/[\u0370-\u03ff]/.test(label[i + 1] ?? ""))
      return false;
    if (/[׳״]/.test(c) && !/[\u0590-\u05ff]/.test(label[i - 1] ?? ""))
      return false;
    if (c === "・" && ![...label].some((ch) => ch !== "・" && /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9fff]/.test(ch)))
      return false;
    if (/[\u0660-\u0669]/.test(c) && /[\u06f0-\u06f9]/.test(label) || /[\u06f0-\u06f9]/.test(c) && /[\u0660-\u0669]/.test(label))
      return false;
    if (c === "‍" && !(i > 0 && nonspacing(label[i - 1]) && virama(label[i - 1])))
      return false;
    if (c === "‌" && !(i > 0 && virama(label[i - 1])) && !joiningNeighbors(label, i))
      return false;
  }
  return true;
}
function bidi(label) {
  const isRtl = rtl(label[0]);
  if (!isRtl && !ltr(label[0]))
    return false;
  let european = false, arabic = false;
  for (let i = 0; i < label.length; i++) {
    const c = label[i];
    if (isRtl ? ltr(c) : rtl(c) || arabicNumber(c))
      return false;
    european ||= europeanNumber(c);
    arabic ||= arabicNumber(c);
  }
  if (isRtl && european && arabic)
    return false;
  let end = label.length - 1;
  while (end > 0 && /^[\p{Mn}\p{Me}]$/u.test(label[end]))
    end--;
  const last4 = label[end];
  return isRtl ? rtl(last4) || europeanNumber(last4) || arabicNumber(last4) : ltr(last4) || europeanNumber(last4);
}
var threshold = (k, bias) => k <= bias ? 1 : k >= bias + 26 ? 26 : k - bias;
function adapt(delta, count5, first2) {
  delta = Math.floor(delta / (first2 ? 700 : 2));
  delta += Math.floor(delta / count5);
  let k = 0;
  while (delta > 455) {
    delta = Math.floor(delta / 35);
    k += 36;
  }
  return k + Math.floor(36 * delta / (delta + 38));
}
var encodeDigit = (v) => String.fromCharCode(v < 26 ? 97 + v : 48 + v - 26);
var decodeDigit = (c) => /^[0-9]$/.test(c) ? c.charCodeAt(0) - 48 + 26 : /^[a-z]$/i.test(c) ? c.toLowerCase().charCodeAt(0) - 97 : -1;
function encodePunycode(value3) {
  const points = [...value3].map((c) => c.codePointAt(0)), basic = points.filter((p) => p < 128);
  let output2 = basic.map((p) => String.fromCharCode(p)).join("");
  if (basic.length)
    output2 += "-";
  let n3 = 128, delta = 0, bias = 72, handled = basic.length;
  while (handled < points.length) {
    const m = Math.min(...points.filter((p) => p >= n3));
    delta += (m - n3) * (handled + 1);
    n3 = m;
    for (const point of points) {
      if (point < n3)
        delta++;
      if (point !== n3)
        continue;
      let q = delta;
      for (let k = 36; ; k += 36) {
        const t = threshold(k, bias);
        if (q < t)
          break;
        output2 += encodeDigit(t + (q - t) % (36 - t));
        q = Math.floor((q - t) / (36 - t));
      }
      output2 += encodeDigit(q);
      bias = adapt(delta, handled + 1, handled === basic.length);
      delta = 0;
      handled++;
    }
    delta++;
    n3++;
  }
  return output2;
}
function decodePunycode(encoded) {
  const delimiter = encoded.lastIndexOf("-"), points = [];
  for (let i = 0; i < delimiter; i++) {
    const p = encoded.charCodeAt(i);
    if (p >= 128)
      return void 0;
    points.push(p);
  }
  const basicCount = points.length;
  let n3 = 128, index3 = 0, bias = 72;
  for (let position = delimiter > 0 ? delimiter + 1 : 0; position < encoded.length; ) {
    const oldIndex = index3;
    let weight = 1;
    for (let k = 36; ; k += 36) {
      if (position >= encoded.length)
        return void 0;
      const digit3 = decodeDigit(encoded[position++]);
      if (digit3 < 0)
        return void 0;
      index3 += digit3 * weight;
      if (index3 > 2147483647)
        return void 0;
      const t = threshold(k, bias);
      if (digit3 < t)
        break;
      weight *= 36 - t;
      if (weight > 2147483647)
        return void 0;
    }
    if (points.length === 63)
      return void 0;
    bias = adapt(index3 - oldIndex, points.length + 1, oldIndex === 0);
    n3 += Math.floor(index3 / (points.length + 1));
    index3 %= points.length + 1;
    if (n3 > 1114111 || n3 >= 55296 && n3 <= 57343)
      return void 0;
    points.splice(index3, 0, n3);
    index3++;
  }
  if (points.length === basicCount)
    return void 0;
  const decoded3 = String.fromCodePoint(...points);
  return encodePunycode(decoded3).toLowerCase() === encoded.toLowerCase() ? decoded3 : void 0;
}
var ace = (value3) => value3.slice(0, 4).toLowerCase() === "xn--";
var isAscii = (value3) => [...value3].every((c) => c.charCodeAt(0) < 128);
function ulabel(value3) {
  if (!value3 || value3.length > 63)
    return void 0;
  if (ace(value3)) {
    const decoded3 = decodePunycode(value3.slice(4));
    return decoded3 === void 0 ? void 0 : { label: decoded3, aceLength: value3.length };
  }
  if (!isAscii(value3) && /[-－﹣]/.test(value3) && value3.length >= 4) {
    const mapped = value3.normalize("NFKC").toLowerCase();
    if (ace(mapped)) {
      if (mapped.length > 63)
        return void 0;
      const decoded3 = decodePunycode(mapped.slice(4));
      return decoded3 === void 0 ? void 0 : { label: decoded3, aceLength: mapped.length };
    }
  }
  return { label: value3, aceLength: 0 };
}
function mappedLength(value3) {
  const mapped = value3.normalize("NFKC").toLowerCase();
  return ace(mapped) || isAscii(mapped) ? mapped.length : mapped.length > 63 ? 64 : encodePunycode(mapped).length + 4;
}
function nativeIdnHostname(value3) {
  if (!value3 || value3.includes("_") || /^[.。．｡]|[.。．｡]$/.test(value3))
    return false;
  const labels2 = value3.split(/[.。．｡]/), decoded3 = [];
  let length2 = -1, estimated = false;
  for (const label of labels2) {
    const converted = ulabel(label);
    if (!converted || !validLabel(converted.label))
      return false;
    decoded3.push(converted.label);
    let asciiLength = converted.aceLength;
    if (!asciiLength) {
      if (isAscii(label))
        asciiLength = label.length;
      else {
        const encoded = encodePunycode(label);
        if (encoded.length <= 59) {
          asciiLength = encoded.length + 4;
          estimated = true;
        } else
          asciiLength = mappedLength(label);
      }
    }
    if (asciiLength > 63)
      return false;
    length2 += 1 + asciiLength;
  }
  if (length2 > 253 && (!estimated || labels2.reduce((n3, label) => n3 + 1 + (isAscii(label) ? label.length : mappedLength(label)), -1) > 253))
    return false;
  return !decoded3.some((l) => [...l].some((c) => rtl(c) || arabicNumber(c))) || decoded3.every(bidi);
}
function nativeHostname(value3) {
  if (!value3 || value3.length > 255 || value3.includes("_") || value3.startsWith(".") || value3.endsWith("."))
    return false;
  const labels2 = value3.split("."), decoded3 = [];
  for (const label of labels2) {
    if (/[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?/.exec(label)?.[0] !== label)
      return false;
    if (label.slice(2, 4) !== "--") {
      decoded3.push(label);
      continue;
    }
    if (!ace(label))
      return false;
    const converted = decodePunycode(label.slice(4));
    if (!converted || !validLabel(converted))
      return false;
    decoded3.push(converted);
  }
  return !decoded3.some((l) => [...l].some((c) => rtl(c) || arabicNumber(c))) || decoded3.every(bidi);
}

// dist/core/json-schema-uri-formats.js
var ascii = (c) => /^[A-Za-z0-9._~-]$/.test(c);
var exact2 = (pattern2, value3) => pattern2.exec(value3)?.[0] === value3;
var subdelim = (c) => "!$&'()*+,;=".includes(c);
var ucs = (c) => c >= 160 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 64976 && c <= 65007 || c >= 65520 && c <= 65533;
var privateBmp = (c) => c >= 57344 && c <= 63743;
var high = (c) => c >= 55296 && c <= 56319;
var low = (c) => c >= 56320 && c <= 57343;
function characters(text58, allowed2, iri2, privateQuery = false) {
  for (let i = 0; i < text58.length; i++) {
    const c = text58[i], code = text58.charCodeAt(i);
    if (allowed2(c))
      continue;
    if (c === "%" && /^[0-9A-Fa-f]{2}$/.test(text58.slice(i + 1, i + 3))) {
      i += 2;
      continue;
    }
    if (iri2 && (ucs(code) || privateQuery && privateBmp(code)))
      continue;
    if (iri2 && high(code) && low(text58.charCodeAt(i + 1))) {
      i++;
      continue;
    }
    return false;
  }
  return true;
}
function nativeIpv4(value3) {
  const parts2 = value3.split(".");
  return parts2.length === 4 && parts2.every((p) => exact2(/(?:0|[1-9][0-9]{0,2})/, p) && Number(p) <= 255);
}
function nativeIpv6(value3) {
  function count5(part3, trailingIpv4) {
    if (part3 === "")
      return 0;
    let count6 = 0;
    const groups = part3.split(":");
    for (const [i, group4] of groups.entries()) {
      if (trailingIpv4 && i === groups.length - 1 && group4.includes(".")) {
        if (!nativeIpv4(group4))
          return void 0;
        count6 += 2;
      } else {
        if (!exact2(/[a-fA-F0-9]{1,4}/, group4))
          return void 0;
        count6++;
      }
    }
    return count6;
  }
  const compression = value3.indexOf("::");
  if (compression < 0)
    return count5(value3, true) === 8;
  if (value3.indexOf("::", compression + 1) >= 0)
    return false;
  const head = count5(value3.slice(0, compression), false), tail = count5(value3.slice(compression + 2), true);
  return head !== void 0 && tail !== void 0 && head + tail <= 7;
}
function authority(value3, iri2) {
  const at6 = value3.indexOf("@");
  if (at6 >= 0 && !characters(value3.slice(0, at6), (c) => ascii(c) || subdelim(c) || c === ":", iri2))
    return false;
  const hostAndPort = value3.slice(at6 + 1);
  let authorityHost, port;
  if (hostAndPort.startsWith("[")) {
    const close = hostAndPort.indexOf("]");
    if (close < 0)
      return false;
    authorityHost = hostAndPort.slice(0, close + 1);
    if (close + 1 < hostAndPort.length) {
      if (hostAndPort[close + 1] !== ":")
        return false;
      port = hostAndPort.slice(close + 2);
    }
  } else {
    const colon = hostAndPort.indexOf(":");
    authorityHost = colon < 0 ? hostAndPort : hostAndPort.slice(0, colon);
    if (colon >= 0)
      port = hostAndPort.slice(colon + 1);
  }
  if (port !== void 0 && !exact2(/[0-9]*/, port))
    return false;
  if (authorityHost.startsWith("[")) {
    const ip = authorityHost.slice(1, -1);
    if (/^[vV]/.test(ip)) {
      const future = /^[vV][a-fA-F0-9]+\.(.+)$/.exec(ip);
      return !!future && future[0] === ip && [...future[1]].every((c) => ascii(c) || subdelim(c) || c === ":");
    }
    return nativeIpv6(ip);
  }
  return characters(authorityHost, (c) => ascii(c) || subdelim(c), iri2);
}
function nativeUri(value3, absolute, iri2) {
  const fragmentAt = value3.indexOf("#"), fragment = fragmentAt < 0 ? void 0 : value3.slice(fragmentAt + 1);
  const beforeFragment = fragmentAt < 0 ? value3 : value3.slice(0, fragmentAt);
  const queryAt = beforeFragment.indexOf("?"), query = queryAt < 0 ? void 0 : beforeFragment.slice(queryAt + 1);
  let path = queryAt < 0 ? beforeFragment : beforeFragment.slice(0, queryAt);
  const pchar = (c) => ascii(c) || subdelim(c) || c === ":" || c === "@";
  if (query !== void 0 && !characters(query, (c) => pchar(c) || c === "/" || c === "?", iri2, true))
    return false;
  if (fragment !== void 0 && !characters(fragment, (c) => pchar(c) || c === "/" || c === "?", iri2))
    return false;
  const scheme = /^[A-Za-z][A-Za-z0-9+.-]*:/.exec(path);
  if (scheme)
    path = path.slice(scheme[0].length);
  else if (absolute)
    return false;
  if (path.startsWith("//")) {
    const slash = path.indexOf("/", 2), authorityHost = slash < 0 ? path.slice(2) : path.slice(2, slash);
    if (!authority(authorityHost, iri2))
      return false;
    path = slash < 0 ? "" : path.slice(slash);
  } else if (!scheme && !path.startsWith("/") && path.split("/")[0].includes(":"))
    return false;
  return characters(path, (c) => pchar(c) || c === "/", iri2);
}
var forbiddenTemplateCharacters = /* @__PURE__ */ new Set(['"', "<", ">", "\\", "^", "`", "{", "|", "}"]);
function nativeUriTemplate(value3) {
  for (let i = 0; i < value3.length; i++) {
    const c = value3[i], code = value3.charCodeAt(i);
    if (c === "{") {
      const close = value3.indexOf("}", i + 1);
      if (close < 0)
        return false;
      const expression = value3.slice(i + 1, close).replace(/^[+#./;?&=,!@|]/, "");
      const varchar = "(?:[A-Za-z0-9_]|%[A-Fa-f0-9]{2})";
      const varspec = new RegExp("^" + varchar + "+(?:\\." + varchar + "+)*(?::[1-9][0-9]{0,3}|\\*)?$");
      if (!expression.split(",").every((v) => exact2(varspec, v)))
        return false;
      i = close;
      continue;
    }
    if (c === "%") {
      if (!/^[0-9a-fA-F]{2}$/.test(value3.slice(i + 1, i + 3)))
        return false;
      i += 2;
      continue;
    }
    if (code >= 128 && (ucs(code) || privateBmp(code)))
      continue;
    if (high(code) && low(value3.charCodeAt(i + 1))) {
      i++;
      continue;
    }
    if (code > 32 && code < 127 && !forbiddenTemplateCharacters.has(c))
      continue;
    return false;
  }
  return true;
}

// dist/core/json-schema-native-formats.js
var exact3 = (pattern2, value3) => pattern2.exec(value3)?.[0] === value3;
function date(value3) {
  if (!exact3(/[0-9]{4}-[0-9]{2}-[0-9]{2}/, value3))
    return false;
  const year = Number(value3.slice(0, 4)), month = Number(value3.slice(5, 7)), day = Number(value3.slice(8));
  const leap2 = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [0, 31, leap2 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return month >= 1 && month <= 12 && day >= 1 && day <= days[month];
}
function time(value3, allowLeap) {
  let local, offset;
  if (/[zZ]$/.test(value3) && value3.at(-1)?.toLowerCase() === "z") {
    local = value3.slice(0, -1);
    offset = "Z";
  } else {
    const index3 = Math.max(value3.lastIndexOf("+"), value3.lastIndexOf("-"));
    if (index3 <= 0)
      return false;
    local = value3.slice(0, index3);
    offset = value3.slice(index3);
  }
  const fractions = local.split("."), parts2 = fractions[0].split(":");
  if (parts2.length !== 3 || !parts2.every((p) => exact3(/[0-9]{2}/, p)))
    return false;
  if (fractions.length > 1 && !exact3(/[0-9]+/, fractions[1]))
    return false;
  const [hour, minute, second] = parts2.map(Number);
  if (hour > 23 || minute > 59 || second > (allowLeap ? 60 : 59))
    return false;
  let utcMinutes = hour * 60 + minute;
  if (offset !== "Z") {
    if (!exact3(/[+-][0-9]{2}:[0-9]{2}/, offset))
      return false;
    const hours = Number(offset.slice(1, 3)), minutes = Number(offset.slice(4));
    if (hours > 23 || minutes > 59)
      return false;
    utcMinutes += (offset[0] === "+" ? -1 : 1) * (hours * 60 + minutes);
  }
  return second !== 60 || (utcMinutes % 1440 + 1440) % 1440 === 1439;
}
function dateTime(value3, suffix) {
  const suffixAt = value3.indexOf("["), core = suffixAt < 0 ? value3 : value3.slice(0, suffixAt);
  if (!exact3(/[0-9]{4}-[0-9]{2}-[0-9]{2}[Tt_ ][0-9]{2}:[0-9]{2}:[0-9]{2}(?:\.[0-9]+)?(?:[Zz]|[+-][0-9]{2}:[0-9]{2})/, core))
    return false;
  if (!date(core.slice(0, 10)) || !time(core.slice(11), true))
    return false;
  if (suffixAt < 0)
    return true;
  return suffix && exact3(/(?:\[!?(?:(?!\.{1,2}[/\]])[A-Za-z._][A-Za-z0-9._+\-]{0,13}(?:\/(?!\.{1,2}[/\]])[A-Za-z._][A-Za-z0-9._+\-]{0,13})*|[+\-](?:[01][0-9]|2[0-3]):[0-5][0-9])\])?(?:\[!?[a-z_][a-z0-9_\-]*=[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*\])*/, value3.slice(suffixAt));
}
function duration(value3) {
  if (!value3.startsWith("P") || value3.trim() !== value3)
    return false;
  let index3 = 1;
  function component3(unit2) {
    let end = index3;
    while (/[0-9]/.test(value3[end] ?? "") && end < value3.length)
      end++;
    if (value3[end] !== unit2)
      return false;
    index3 = end + 1;
    return true;
  }
  const week = component3("W");
  if (week)
    return index3 === value3.length;
  const year = component3("Y"), month = component3("M"), day = component3("D");
  if (year && day && !month)
    return false;
  if (value3[index3] !== "T")
    return (year || month || day) && index3 === value3.length;
  index3++;
  const hour = component3("H"), minute = component3("M"), second = component3("S");
  return (hour || minute || second) && !(hour && second && !minute) && index3 === value3.length;
}
function addressLiteral(domain) {
  if (!domain.startsWith("[") || !domain.endsWith("]"))
    return false;
  const content = domain.slice(1, -1);
  return /^IPv6:/i.test(content) ? nativeIpv6(content.slice(5)) : nativeIpv4(content);
}
function email(value3) {
  let index3 = 0;
  if (value3.startsWith('"')) {
    index3++;
    while (index3 < value3.length && value3[index3] !== '"') {
      if (value3[index3] === "\\")
        index3++;
      const c = value3.charCodeAt(index3++);
      if (!(c >= 32 && c <= 126))
        return false;
    }
    if (value3[index3++] !== '"')
      return false;
  } else {
    for (; ; ) {
      const start = index3;
      while (index3 < value3.length && /[A-Za-z0-9!#$%&'*+\-/=?^_`{|}~]/.test(value3[index3]))
        index3++;
      if (start === index3)
        return false;
      if (value3[index3] !== ".")
        break;
      index3++;
    }
  }
  if (value3[index3++] !== "@")
    return false;
  const domain = value3.slice(index3);
  if (domain.startsWith("["))
    return addressLiteral(domain);
  return !!domain && domain.split(".").every((label) => label.length <= 63 && exact3(/[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?/, label));
}
function idnEmail(value3) {
  if (!value3.trim())
    return false;
  const at6 = value3.lastIndexOf("@");
  if (at6 <= 0 || at6 === value3.length - 1)
    return false;
  const local = value3.slice(0, at6), domain = value3.slice(at6 + 1);
  if (local.startsWith('"') ? !local.endsWith('"') : local.startsWith(".") || local.endsWith(".") || local.includes(".."))
    return false;
  return domain.startsWith("[") ? addressLiteral(domain) : nativeIdnHostname(domain);
}
var jsonPointer = (value3) => value3 === "" || value3.startsWith("/") && value3.split("/").slice(1).every((p) => !/~(?![01])/.test(p));
function relativePointer(value3) {
  const match2 = /^(0|[1-9][0-9]*)(?:([+-])([0-9]+))?/.exec(value3);
  if (!match2 || Number(match2[1]) > 4294967295 || match2[3] !== void 0 && Number(match2[3]) > 2147483647)
    return false;
  const rest = value3.slice(match2[0].length);
  return rest === "#" || jsonPointer(rest);
}
function installNativeFormats(engine, registryDialect = "v1") {
  const modern = registryDialect === "v1" || /\/v1/.test(registryDialect), leapTime = /draft-07|2019-09|2020-12/.test(registryDialect);
  const formats = {
    date,
    time: (value3) => time(value3, leapTime),
    "date-time": (value3) => dateTime(value3, modern),
    duration,
    email,
    hostname: nativeHostname,
    "idn-hostname": nativeIdnHostname,
    "idn-email": idnEmail,
    ipv4: nativeIpv4,
    ipv6: nativeIpv6,
    uri: (value3) => nativeUri(value3, true, false),
    "uri-reference": (value3) => nativeUri(value3, false, false),
    iri: (value3) => nativeUri(value3, true, true),
    "iri-reference": (value3) => nativeUri(value3, false, true),
    "uri-template": nativeUriTemplate,
    uuid: (value3) => exact3(/[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}/, value3),
    regex: nativeRegexFormat,
    "json-pointer": jsonPointer,
    "relative-json-pointer": relativePointer
  };
  for (const [name, validate2] of Object.entries(formats))
    engine.addFormat(name, { type: "string", validate: validate2 });
}

// dist/core/json-schema-grapheme-data.js
var nativeGraphemeRanges = [[0, 9, 3], [10, 10, 2], [11, 12, 3], [13, 13, 1], [14, 31, 3], [32, 126, 0], [127, 159, 3], [160, 168, 0], [169, 169, 14], [170, 172, 0], [173, 173, 3], [174, 174, 14], [175, 767, 0], [768, 879, 4], [880, 1154, 0], [1155, 1161, 4], [1162, 1424, 0], [1425, 1469, 4], [1470, 1470, 0], [1471, 1471, 4], [1472, 1472, 0], [1473, 1474, 4], [1475, 1475, 0], [1476, 1477, 4], [1478, 1478, 0], [1479, 1479, 4], [1480, 1535, 0], [1536, 1541, 7], [1542, 1551, 0], [1552, 1562, 4], [1563, 1563, 0], [1564, 1564, 3], [1565, 1610, 0], [1611, 1631, 4], [1632, 1647, 0], [1648, 1648, 4], [1649, 1749, 0], [1750, 1756, 4], [1757, 1757, 7], [1758, 1758, 0], [1759, 1764, 4], [1765, 1766, 0], [1767, 1768, 4], [1769, 1769, 0], [1770, 1773, 4], [1774, 1806, 0], [1807, 1807, 7], [1808, 1808, 0], [1809, 1809, 4], [1810, 1839, 0], [1840, 1866, 4], [1867, 1957, 0], [1958, 1968, 4], [1969, 2026, 0], [2027, 2035, 4], [2036, 2044, 0], [2045, 2045, 4], [2046, 2069, 0], [2070, 2073, 4], [2074, 2074, 0], [2075, 2083, 4], [2084, 2084, 0], [2085, 2087, 4], [2088, 2088, 0], [2089, 2093, 4], [2094, 2136, 0], [2137, 2139, 4], [2140, 2191, 0], [2192, 2193, 7], [2194, 2199, 0], [2200, 2207, 4], [2208, 2249, 0], [2250, 2273, 4], [2274, 2274, 7], [2275, 2306, 4], [2307, 2307, 8], [2308, 2361, 0], [2362, 2362, 4], [2363, 2363, 8], [2364, 2364, 4], [2365, 2365, 0], [2366, 2368, 8], [2369, 2376, 4], [2377, 2380, 8], [2381, 2381, 4], [2382, 2383, 8], [2384, 2384, 0], [2385, 2391, 4], [2392, 2401, 0], [2402, 2403, 4], [2404, 2432, 0], [2433, 2433, 4], [2434, 2435, 8], [2436, 2491, 0], [2492, 2492, 4], [2493, 2493, 0], [2494, 2494, 4], [2495, 2496, 8], [2497, 2500, 4], [2501, 2502, 0], [2503, 2504, 8], [2505, 2506, 0], [2507, 2508, 8], [2509, 2509, 4], [2510, 2518, 0], [2519, 2519, 4], [2520, 2529, 0], [2530, 2531, 4], [2532, 2557, 0], [2558, 2558, 4], [2559, 2560, 0], [2561, 2562, 4], [2563, 2563, 8], [2564, 2619, 0], [2620, 2620, 4], [2621, 2621, 0], [2622, 2624, 8], [2625, 2626, 4], [2627, 2630, 0], [2631, 2632, 4], [2633, 2634, 0], [2635, 2637, 4], [2638, 2640, 0], [2641, 2641, 4], [2642, 2671, 0], [2672, 2673, 4], [2674, 2676, 0], [2677, 2677, 4], [2678, 2688, 0], [2689, 2690, 4], [2691, 2691, 8], [2692, 2747, 0], [2748, 2748, 4], [2749, 2749, 0], [2750, 2752, 8], [2753, 2757, 4], [2758, 2758, 0], [2759, 2760, 4], [2761, 2761, 8], [2762, 2762, 0], [2763, 2764, 8], [2765, 2765, 4], [2766, 2785, 0], [2786, 2787, 4], [2788, 2809, 0], [2810, 2815, 4], [2816, 2816, 0], [2817, 2817, 4], [2818, 2819, 8], [2820, 2875, 0], [2876, 2876, 4], [2877, 2877, 0], [2878, 2879, 4], [2880, 2880, 8], [2881, 2884, 4], [2885, 2886, 0], [2887, 2888, 8], [2889, 2890, 0], [2891, 2892, 8], [2893, 2893, 4], [2894, 2900, 0], [2901, 2903, 4], [2904, 2913, 0], [2914, 2915, 4], [2916, 2945, 0], [2946, 2946, 4], [2947, 3005, 0], [3006, 3006, 4], [3007, 3007, 8], [3008, 3008, 4], [3009, 3010, 8], [3011, 3013, 0], [3014, 3016, 8], [3017, 3017, 0], [3018, 3020, 8], [3021, 3021, 4], [3022, 3030, 0], [3031, 3031, 4], [3032, 3071, 0], [3072, 3072, 4], [3073, 3075, 8], [3076, 3076, 4], [3077, 3131, 0], [3132, 3132, 4], [3133, 3133, 0], [3134, 3136, 4], [3137, 3140, 8], [3141, 3141, 0], [3142, 3144, 4], [3145, 3145, 0], [3146, 3149, 4], [3150, 3156, 0], [3157, 3158, 4], [3159, 3169, 0], [3170, 3171, 4], [3172, 3200, 0], [3201, 3201, 4], [3202, 3203, 8], [3204, 3259, 0], [3260, 3260, 4], [3261, 3261, 0], [3262, 3262, 8], [3263, 3263, 4], [3264, 3265, 8], [3266, 3266, 4], [3267, 3268, 8], [3269, 3269, 0], [3270, 3270, 4], [3271, 3272, 8], [3273, 3273, 0], [3274, 3275, 8], [3276, 3277, 4], [3278, 3284, 0], [3285, 3286, 4], [3287, 3297, 0], [3298, 3299, 4], [3300, 3314, 0], [3315, 3315, 8], [3316, 3327, 0], [3328, 3329, 4], [3330, 3331, 8], [3332, 3386, 0], [3387, 3388, 4], [3389, 3389, 0], [3390, 3390, 4], [3391, 3392, 8], [3393, 3396, 4], [3397, 3397, 0], [3398, 3400, 8], [3401, 3401, 0], [3402, 3404, 8], [3405, 3405, 4], [3406, 3406, 7], [3407, 3414, 0], [3415, 3415, 4], [3416, 3425, 0], [3426, 3427, 4], [3428, 3456, 0], [3457, 3457, 4], [3458, 3459, 8], [3460, 3529, 0], [3530, 3530, 4], [3531, 3534, 0], [3535, 3535, 4], [3536, 3537, 8], [3538, 3540, 4], [3541, 3541, 0], [3542, 3542, 4], [3543, 3543, 0], [3544, 3550, 8], [3551, 3551, 4], [3552, 3569, 0], [3570, 3571, 8], [3572, 3632, 0], [3633, 3633, 4], [3634, 3634, 0], [3635, 3635, 8], [3636, 3642, 4], [3643, 3654, 0], [3655, 3662, 4], [3663, 3760, 0], [3761, 3761, 4], [3762, 3762, 0], [3763, 3763, 8], [3764, 3772, 4], [3773, 3783, 0], [3784, 3790, 4], [3791, 3863, 0], [3864, 3865, 4], [3866, 3892, 0], [3893, 3893, 4], [3894, 3894, 0], [3895, 3895, 4], [3896, 3896, 0], [3897, 3897, 4], [3898, 3901, 0], [3902, 3903, 8], [3904, 3952, 0], [3953, 3966, 4], [3967, 3967, 8], [3968, 3972, 4], [3973, 3973, 0], [3974, 3975, 4], [3976, 3980, 0], [3981, 3991, 4], [3992, 3992, 0], [3993, 4028, 4], [4029, 4037, 0], [4038, 4038, 4], [4039, 4140, 0], [4141, 4144, 4], [4145, 4145, 8], [4146, 4151, 4], [4152, 4152, 0], [4153, 4154, 4], [4155, 4156, 8], [4157, 4158, 4], [4159, 4181, 0], [4182, 4183, 8], [4184, 4185, 4], [4186, 4189, 0], [4190, 4192, 4], [4193, 4208, 0], [4209, 4212, 4], [4213, 4225, 0], [4226, 4226, 4], [4227, 4227, 0], [4228, 4228, 8], [4229, 4230, 4], [4231, 4236, 0], [4237, 4237, 4], [4238, 4252, 0], [4253, 4253, 4], [4254, 4351, 0], [4352, 4447, 9], [4448, 4519, 10], [4520, 4607, 11], [4608, 4956, 0], [4957, 4959, 4], [4960, 5905, 0], [5906, 5908, 4], [5909, 5909, 8], [5910, 5937, 0], [5938, 5939, 4], [5940, 5940, 8], [5941, 5969, 0], [5970, 5971, 4], [5972, 6001, 0], [6002, 6003, 4], [6004, 6067, 0], [6068, 6069, 4], [6070, 6070, 8], [6071, 6077, 4], [6078, 6085, 8], [6086, 6086, 4], [6087, 6088, 8], [6089, 6099, 4], [6100, 6108, 0], [6109, 6109, 4], [6110, 6154, 0], [6155, 6157, 4], [6158, 6158, 3], [6159, 6159, 4], [6160, 6276, 0], [6277, 6278, 4], [6279, 6312, 0], [6313, 6313, 4], [6314, 6431, 0], [6432, 6434, 4], [6435, 6438, 8], [6439, 6440, 4], [6441, 6443, 8], [6444, 6447, 0], [6448, 6449, 8], [6450, 6450, 4], [6451, 6456, 8], [6457, 6459, 4], [6460, 6678, 0], [6679, 6680, 4], [6681, 6682, 8], [6683, 6683, 4], [6684, 6740, 0], [6741, 6741, 8], [6742, 6742, 4], [6743, 6743, 8], [6744, 6750, 4], [6751, 6751, 0], [6752, 6752, 4], [6753, 6753, 0], [6754, 6754, 4], [6755, 6756, 0], [6757, 6764, 4], [6765, 6770, 8], [6771, 6780, 4], [6781, 6782, 0], [6783, 6783, 4], [6784, 6831, 0], [6832, 6862, 4], [6863, 6911, 0], [6912, 6915, 4], [6916, 6916, 8], [6917, 6963, 0], [6964, 6970, 4], [6971, 6971, 8], [6972, 6972, 4], [6973, 6977, 8], [6978, 6978, 4], [6979, 6980, 8], [6981, 7018, 0], [7019, 7027, 4], [7028, 7039, 0], [7040, 7041, 4], [7042, 7042, 8], [7043, 7072, 0], [7073, 7073, 8], [7074, 7077, 4], [7078, 7079, 8], [7080, 7081, 4], [7082, 7082, 8], [7083, 7085, 4], [7086, 7141, 0], [7142, 7142, 4], [7143, 7143, 8], [7144, 7145, 4], [7146, 7148, 8], [7149, 7149, 4], [7150, 7150, 8], [7151, 7153, 4], [7154, 7155, 8], [7156, 7203, 0], [7204, 7211, 8], [7212, 7219, 4], [7220, 7221, 8], [7222, 7223, 4], [7224, 7375, 0], [7376, 7378, 4], [7379, 7379, 0], [7380, 7392, 4], [7393, 7393, 8], [7394, 7400, 4], [7401, 7404, 0], [7405, 7405, 4], [7406, 7411, 0], [7412, 7412, 4], [7413, 7414, 0], [7415, 7415, 8], [7416, 7417, 4], [7418, 7615, 0], [7616, 7679, 4], [7680, 8202, 0], [8203, 8203, 3], [8204, 8204, 4], [8205, 8205, 5], [8206, 8207, 3], [8208, 8231, 0], [8232, 8238, 3], [8239, 8251, 0], [8252, 8252, 14], [8253, 8264, 0], [8265, 8265, 14], [8266, 8287, 0], [8288, 8303, 3], [8304, 8399, 0], [8400, 8432, 4], [8433, 8481, 0], [8482, 8482, 14], [8483, 8504, 0], [8505, 8505, 14], [8506, 8595, 0], [8596, 8601, 14], [8602, 8616, 0], [8617, 8618, 14], [8619, 8985, 0], [8986, 8987, 14], [8988, 8999, 0], [9e3, 9e3, 14], [9001, 9095, 0], [9096, 9096, 14], [9097, 9166, 0], [9167, 9167, 14], [9168, 9192, 0], [9193, 9203, 14], [9204, 9207, 0], [9208, 9210, 14], [9211, 9409, 0], [9410, 9410, 14], [9411, 9641, 0], [9642, 9643, 14], [9644, 9653, 0], [9654, 9654, 14], [9655, 9663, 0], [9664, 9664, 14], [9665, 9722, 0], [9723, 9726, 14], [9727, 9727, 0], [9728, 9733, 14], [9734, 9734, 0], [9735, 9746, 14], [9747, 9747, 0], [9748, 9861, 14], [9862, 9871, 0], [9872, 9989, 14], [9990, 9991, 0], [9992, 10002, 14], [10003, 10003, 0], [10004, 10004, 14], [10005, 10005, 0], [10006, 10006, 14], [10007, 10012, 0], [10013, 10013, 14], [10014, 10016, 0], [10017, 10017, 14], [10018, 10023, 0], [10024, 10024, 14], [10025, 10034, 0], [10035, 10036, 14], [10037, 10051, 0], [10052, 10052, 14], [10053, 10054, 0], [10055, 10055, 14], [10056, 10059, 0], [10060, 10060, 14], [10061, 10061, 0], [10062, 10062, 14], [10063, 10066, 0], [10067, 10069, 14], [10070, 10070, 0], [10071, 10071, 14], [10072, 10082, 0], [10083, 10087, 14], [10088, 10132, 0], [10133, 10135, 14], [10136, 10144, 0], [10145, 10145, 14], [10146, 10159, 0], [10160, 10160, 14], [10161, 10174, 0], [10175, 10175, 14], [10176, 10547, 0], [10548, 10549, 14], [10550, 11012, 0], [11013, 11015, 14], [11016, 11034, 0], [11035, 11036, 14], [11037, 11087, 0], [11088, 11088, 14], [11089, 11092, 0], [11093, 11093, 14], [11094, 11502, 0], [11503, 11505, 4], [11506, 11646, 0], [11647, 11647, 4], [11648, 11743, 0], [11744, 11775, 4], [11776, 12329, 0], [12330, 12335, 4], [12336, 12336, 14], [12337, 12348, 0], [12349, 12349, 14], [12350, 12440, 0], [12441, 12442, 4], [12443, 12950, 0], [12951, 12951, 14], [12952, 12952, 0], [12953, 12953, 14], [12954, 42606, 0], [42607, 42610, 4], [42611, 42611, 0], [42612, 42621, 4], [42622, 42653, 0], [42654, 42655, 4], [42656, 42735, 0], [42736, 42737, 4], [42738, 43009, 0], [43010, 43010, 4], [43011, 43013, 0], [43014, 43014, 4], [43015, 43018, 0], [43019, 43019, 4], [43020, 43042, 0], [43043, 43044, 8], [43045, 43046, 4], [43047, 43047, 8], [43048, 43051, 0], [43052, 43052, 4], [43053, 43135, 0], [43136, 43137, 8], [43138, 43187, 0], [43188, 43203, 8], [43204, 43205, 4], [43206, 43231, 0], [43232, 43249, 4], [43250, 43262, 0], [43263, 43263, 4], [43264, 43301, 0], [43302, 43309, 4], [43310, 43334, 0], [43335, 43345, 4], [43346, 43347, 8], [43348, 43359, 0], [43360, 43388, 9], [43389, 43391, 0], [43392, 43394, 4], [43395, 43395, 8], [43396, 43442, 0], [43443, 43443, 4], [43444, 43445, 8], [43446, 43449, 4], [43450, 43451, 8], [43452, 43453, 4], [43454, 43456, 8], [43457, 43492, 0], [43493, 43493, 4], [43494, 43560, 0], [43561, 43566, 4], [43567, 43568, 8], [43569, 43570, 4], [43571, 43572, 8], [43573, 43574, 4], [43575, 43586, 0], [43587, 43587, 4], [43588, 43595, 0], [43596, 43596, 4], [43597, 43597, 8], [43598, 43643, 0], [43644, 43644, 4], [43645, 43695, 0], [43696, 43696, 4], [43697, 43697, 0], [43698, 43700, 4], [43701, 43702, 0], [43703, 43704, 4], [43705, 43709, 0], [43710, 43711, 4], [43712, 43712, 0], [43713, 43713, 4], [43714, 43754, 0], [43755, 43755, 8], [43756, 43757, 4], [43758, 43759, 8], [43760, 43764, 0], [43765, 43765, 8], [43766, 43766, 4], [43767, 44002, 0], [44003, 44004, 8], [44005, 44005, 4], [44006, 44007, 8], [44008, 44008, 4], [44009, 44010, 8], [44011, 44011, 0], [44012, 44012, 8], [44013, 44013, 4], [44014, 44031, 0], [44032, 44032, 12], [44033, 44059, 13], [44060, 44060, 12], [44061, 44087, 13], [44088, 44088, 12], [44089, 44115, 13], [44116, 44116, 12], [44117, 44143, 13], [44144, 44144, 12], [44145, 44171, 13], [44172, 44172, 12], [44173, 44199, 13], [44200, 44200, 12], [44201, 44227, 13], [44228, 44228, 12], [44229, 44255, 13], [44256, 44256, 12], [44257, 44283, 13], [44284, 44284, 12], [44285, 44311, 13], [44312, 44312, 12], [44313, 44339, 13], [44340, 44340, 12], [44341, 44367, 13], [44368, 44368, 12], [44369, 44395, 13], [44396, 44396, 12], [44397, 44423, 13], [44424, 44424, 12], [44425, 44451, 13], [44452, 44452, 12], [44453, 44479, 13], [44480, 44480, 12], [44481, 44507, 13], [44508, 44508, 12], [44509, 44535, 13], [44536, 44536, 12], [44537, 44563, 13], [44564, 44564, 12], [44565, 44591, 13], [44592, 44592, 12], [44593, 44619, 13], [44620, 44620, 12], [44621, 44647, 13], [44648, 44648, 12], [44649, 44675, 13], [44676, 44676, 12], [44677, 44703, 13], [44704, 44704, 12], [44705, 44731, 13], [44732, 44732, 12], [44733, 44759, 13], [44760, 44760, 12], [44761, 44787, 13], [44788, 44788, 12], [44789, 44815, 13], [44816, 44816, 12], [44817, 44843, 13], [44844, 44844, 12], [44845, 44871, 13], [44872, 44872, 12], [44873, 44899, 13], [44900, 44900, 12], [44901, 44927, 13], [44928, 44928, 12], [44929, 44955, 13], [44956, 44956, 12], [44957, 44983, 13], [44984, 44984, 12], [44985, 45011, 13], [45012, 45012, 12], [45013, 45039, 13], [45040, 45040, 12], [45041, 45067, 13], [45068, 45068, 12], [45069, 45095, 13], [45096, 45096, 12], [45097, 45123, 13], [45124, 45124, 12], [45125, 45151, 13], [45152, 45152, 12], [45153, 45179, 13], [45180, 45180, 12], [45181, 45207, 13], [45208, 45208, 12], [45209, 45235, 13], [45236, 45236, 12], [45237, 45263, 13], [45264, 45264, 12], [45265, 45291, 13], [45292, 45292, 12], [45293, 45319, 13], [45320, 45320, 12], [45321, 45347, 13], [45348, 45348, 12], [45349, 45375, 13], [45376, 45376, 12], [45377, 45403, 13], [45404, 45404, 12], [45405, 45431, 13], [45432, 45432, 12], [45433, 45459, 13], [45460, 45460, 12], [45461, 45487, 13], [45488, 45488, 12], [45489, 45515, 13], [45516, 45516, 12], [45517, 45543, 13], [45544, 45544, 12], [45545, 45571, 13], [45572, 45572, 12], [45573, 45599, 13], [45600, 45600, 12], [45601, 45627, 13], [45628, 45628, 12], [45629, 45655, 13], [45656, 45656, 12], [45657, 45683, 13], [45684, 45684, 12], [45685, 45711, 13], [45712, 45712, 12], [45713, 45739, 13], [45740, 45740, 12], [45741, 45767, 13], [45768, 45768, 12], [45769, 45795, 13], [45796, 45796, 12], [45797, 45823, 13], [45824, 45824, 12], [45825, 45851, 13], [45852, 45852, 12], [45853, 45879, 13], [45880, 45880, 12], [45881, 45907, 13], [45908, 45908, 12], [45909, 45935, 13], [45936, 45936, 12], [45937, 45963, 13], [45964, 45964, 12], [45965, 45991, 13], [45992, 45992, 12], [45993, 46019, 13], [46020, 46020, 12], [46021, 46047, 13], [46048, 46048, 12], [46049, 46075, 13], [46076, 46076, 12], [46077, 46103, 13], [46104, 46104, 12], [46105, 46131, 13], [46132, 46132, 12], [46133, 46159, 13], [46160, 46160, 12], [46161, 46187, 13], [46188, 46188, 12], [46189, 46215, 13], [46216, 46216, 12], [46217, 46243, 13], [46244, 46244, 12], [46245, 46271, 13], [46272, 46272, 12], [46273, 46299, 13], [46300, 46300, 12], [46301, 46327, 13], [46328, 46328, 12], [46329, 46355, 13], [46356, 46356, 12], [46357, 46383, 13], [46384, 46384, 12], [46385, 46411, 13], [46412, 46412, 12], [46413, 46439, 13], [46440, 46440, 12], [46441, 46467, 13], [46468, 46468, 12], [46469, 46495, 13], [46496, 46496, 12], [46497, 46523, 13], [46524, 46524, 12], [46525, 46551, 13], [46552, 46552, 12], [46553, 46579, 13], [46580, 46580, 12], [46581, 46607, 13], [46608, 46608, 12], [46609, 46635, 13], [46636, 46636, 12], [46637, 46663, 13], [46664, 46664, 12], [46665, 46691, 13], [46692, 46692, 12], [46693, 46719, 13], [46720, 46720, 12], [46721, 46747, 13], [46748, 46748, 12], [46749, 46775, 13], [46776, 46776, 12], [46777, 46803, 13], [46804, 46804, 12], [46805, 46831, 13], [46832, 46832, 12], [46833, 46859, 13], [46860, 46860, 12], [46861, 46887, 13], [46888, 46888, 12], [46889, 46915, 13], [46916, 46916, 12], [46917, 46943, 13], [46944, 46944, 12], [46945, 46971, 13], [46972, 46972, 12], [46973, 46999, 13], [47e3, 47e3, 12], [47001, 47027, 13], [47028, 47028, 12], [47029, 47055, 13], [47056, 47056, 12], [47057, 47083, 13], [47084, 47084, 12], [47085, 47111, 13], [47112, 47112, 12], [47113, 47139, 13], [47140, 47140, 12], [47141, 47167, 13], [47168, 47168, 12], [47169, 47195, 13], [47196, 47196, 12], [47197, 47223, 13], [47224, 47224, 12], [47225, 47251, 13], [47252, 47252, 12], [47253, 47279, 13], [47280, 47280, 12], [47281, 47307, 13], [47308, 47308, 12], [47309, 47335, 13], [47336, 47336, 12], [47337, 47363, 13], [47364, 47364, 12], [47365, 47391, 13], [47392, 47392, 12], [47393, 47419, 13], [47420, 47420, 12], [47421, 47447, 13], [47448, 47448, 12], [47449, 47475, 13], [47476, 47476, 12], [47477, 47503, 13], [47504, 47504, 12], [47505, 47531, 13], [47532, 47532, 12], [47533, 47559, 13], [47560, 47560, 12], [47561, 47587, 13], [47588, 47588, 12], [47589, 47615, 13], [47616, 47616, 12], [47617, 47643, 13], [47644, 47644, 12], [47645, 47671, 13], [47672, 47672, 12], [47673, 47699, 13], [47700, 47700, 12], [47701, 47727, 13], [47728, 47728, 12], [47729, 47755, 13], [47756, 47756, 12], [47757, 47783, 13], [47784, 47784, 12], [47785, 47811, 13], [47812, 47812, 12], [47813, 47839, 13], [47840, 47840, 12], [47841, 47867, 13], [47868, 47868, 12], [47869, 47895, 13], [47896, 47896, 12], [47897, 47923, 13], [47924, 47924, 12], [47925, 47951, 13], [47952, 47952, 12], [47953, 47979, 13], [47980, 47980, 12], [47981, 48007, 13], [48008, 48008, 12], [48009, 48035, 13], [48036, 48036, 12], [48037, 48063, 13], [48064, 48064, 12], [48065, 48091, 13], [48092, 48092, 12], [48093, 48119, 13], [48120, 48120, 12], [48121, 48147, 13], [48148, 48148, 12], [48149, 48175, 13], [48176, 48176, 12], [48177, 48203, 13], [48204, 48204, 12], [48205, 48231, 13], [48232, 48232, 12], [48233, 48259, 13], [48260, 48260, 12], [48261, 48287, 13], [48288, 48288, 12], [48289, 48315, 13], [48316, 48316, 12], [48317, 48343, 13], [48344, 48344, 12], [48345, 48371, 13], [48372, 48372, 12], [48373, 48399, 13], [48400, 48400, 12], [48401, 48427, 13], [48428, 48428, 12], [48429, 48455, 13], [48456, 48456, 12], [48457, 48483, 13], [48484, 48484, 12], [48485, 48511, 13], [48512, 48512, 12], [48513, 48539, 13], [48540, 48540, 12], [48541, 48567, 13], [48568, 48568, 12], [48569, 48595, 13], [48596, 48596, 12], [48597, 48623, 13], [48624, 48624, 12], [48625, 48651, 13], [48652, 48652, 12], [48653, 48679, 13], [48680, 48680, 12], [48681, 48707, 13], [48708, 48708, 12], [48709, 48735, 13], [48736, 48736, 12], [48737, 48763, 13], [48764, 48764, 12], [48765, 48791, 13], [48792, 48792, 12], [48793, 48819, 13], [48820, 48820, 12], [48821, 48847, 13], [48848, 48848, 12], [48849, 48875, 13], [48876, 48876, 12], [48877, 48903, 13], [48904, 48904, 12], [48905, 48931, 13], [48932, 48932, 12], [48933, 48959, 13], [48960, 48960, 12], [48961, 48987, 13], [48988, 48988, 12], [48989, 49015, 13], [49016, 49016, 12], [49017, 49043, 13], [49044, 49044, 12], [49045, 49071, 13], [49072, 49072, 12], [49073, 49099, 13], [49100, 49100, 12], [49101, 49127, 13], [49128, 49128, 12], [49129, 49155, 13], [49156, 49156, 12], [49157, 49183, 13], [49184, 49184, 12], [49185, 49211, 13], [49212, 49212, 12], [49213, 49239, 13], [49240, 49240, 12], [49241, 49267, 13], [49268, 49268, 12], [49269, 49295, 13], [49296, 49296, 12], [49297, 49323, 13], [49324, 49324, 12], [49325, 49351, 13], [49352, 49352, 12], [49353, 49379, 13], [49380, 49380, 12], [49381, 49407, 13], [49408, 49408, 12], [49409, 49435, 13], [49436, 49436, 12], [49437, 49463, 13], [49464, 49464, 12], [49465, 49491, 13], [49492, 49492, 12], [49493, 49519, 13], [49520, 49520, 12], [49521, 49547, 13], [49548, 49548, 12], [49549, 49575, 13], [49576, 49576, 12], [49577, 49603, 13], [49604, 49604, 12], [49605, 49631, 13], [49632, 49632, 12], [49633, 49659, 13], [49660, 49660, 12], [49661, 49687, 13], [49688, 49688, 12], [49689, 49715, 13], [49716, 49716, 12], [49717, 49743, 13], [49744, 49744, 12], [49745, 49771, 13], [49772, 49772, 12], [49773, 49799, 13], [49800, 49800, 12], [49801, 49827, 13], [49828, 49828, 12], [49829, 49855, 13], [49856, 49856, 12], [49857, 49883, 13], [49884, 49884, 12], [49885, 49911, 13], [49912, 49912, 12], [49913, 49939, 13], [49940, 49940, 12], [49941, 49967, 13], [49968, 49968, 12], [49969, 49995, 13], [49996, 49996, 12], [49997, 50023, 13], [50024, 50024, 12], [50025, 50051, 13], [50052, 50052, 12], [50053, 50079, 13], [50080, 50080, 12], [50081, 50107, 13], [50108, 50108, 12], [50109, 50135, 13], [50136, 50136, 12], [50137, 50163, 13], [50164, 50164, 12], [50165, 50191, 13], [50192, 50192, 12], [50193, 50219, 13], [50220, 50220, 12], [50221, 50247, 13], [50248, 50248, 12], [50249, 50275, 13], [50276, 50276, 12], [50277, 50303, 13], [50304, 50304, 12], [50305, 50331, 13], [50332, 50332, 12], [50333, 50359, 13], [50360, 50360, 12], [50361, 50387, 13], [50388, 50388, 12], [50389, 50415, 13], [50416, 50416, 12], [50417, 50443, 13], [50444, 50444, 12], [50445, 50471, 13], [50472, 50472, 12], [50473, 50499, 13], [50500, 50500, 12], [50501, 50527, 13], [50528, 50528, 12], [50529, 50555, 13], [50556, 50556, 12], [50557, 50583, 13], [50584, 50584, 12], [50585, 50611, 13], [50612, 50612, 12], [50613, 50639, 13], [50640, 50640, 12], [50641, 50667, 13], [50668, 50668, 12], [50669, 50695, 13], [50696, 50696, 12], [50697, 50723, 13], [50724, 50724, 12], [50725, 50751, 13], [50752, 50752, 12], [50753, 50779, 13], [50780, 50780, 12], [50781, 50807, 13], [50808, 50808, 12], [50809, 50835, 13], [50836, 50836, 12], [50837, 50863, 13], [50864, 50864, 12], [50865, 50891, 13], [50892, 50892, 12], [50893, 50919, 13], [50920, 50920, 12], [50921, 50947, 13], [50948, 50948, 12], [50949, 50975, 13], [50976, 50976, 12], [50977, 51003, 13], [51004, 51004, 12], [51005, 51031, 13], [51032, 51032, 12], [51033, 51059, 13], [51060, 51060, 12], [51061, 51087, 13], [51088, 51088, 12], [51089, 51115, 13], [51116, 51116, 12], [51117, 51143, 13], [51144, 51144, 12], [51145, 51171, 13], [51172, 51172, 12], [51173, 51199, 13], [51200, 51200, 12], [51201, 51227, 13], [51228, 51228, 12], [51229, 51255, 13], [51256, 51256, 12], [51257, 51283, 13], [51284, 51284, 12], [51285, 51311, 13], [51312, 51312, 12], [51313, 51339, 13], [51340, 51340, 12], [51341, 51367, 13], [51368, 51368, 12], [51369, 51395, 13], [51396, 51396, 12], [51397, 51423, 13], [51424, 51424, 12], [51425, 51451, 13], [51452, 51452, 12], [51453, 51479, 13], [51480, 51480, 12], [51481, 51507, 13], [51508, 51508, 12], [51509, 51535, 13], [51536, 51536, 12], [51537, 51563, 13], [51564, 51564, 12], [51565, 51591, 13], [51592, 51592, 12], [51593, 51619, 13], [51620, 51620, 12], [51621, 51647, 13], [51648, 51648, 12], [51649, 51675, 13], [51676, 51676, 12], [51677, 51703, 13], [51704, 51704, 12], [51705, 51731, 13], [51732, 51732, 12], [51733, 51759, 13], [51760, 51760, 12], [51761, 51787, 13], [51788, 51788, 12], [51789, 51815, 13], [51816, 51816, 12], [51817, 51843, 13], [51844, 51844, 12], [51845, 51871, 13], [51872, 51872, 12], [51873, 51899, 13], [51900, 51900, 12], [51901, 51927, 13], [51928, 51928, 12], [51929, 51955, 13], [51956, 51956, 12], [51957, 51983, 13], [51984, 51984, 12], [51985, 52011, 13], [52012, 52012, 12], [52013, 52039, 13], [52040, 52040, 12], [52041, 52067, 13], [52068, 52068, 12], [52069, 52095, 13], [52096, 52096, 12], [52097, 52123, 13], [52124, 52124, 12], [52125, 52151, 13], [52152, 52152, 12], [52153, 52179, 13], [52180, 52180, 12], [52181, 52207, 13], [52208, 52208, 12], [52209, 52235, 13], [52236, 52236, 12], [52237, 52263, 13], [52264, 52264, 12], [52265, 52291, 13], [52292, 52292, 12], [52293, 52319, 13], [52320, 52320, 12], [52321, 52347, 13], [52348, 52348, 12], [52349, 52375, 13], [52376, 52376, 12], [52377, 52403, 13], [52404, 52404, 12], [52405, 52431, 13], [52432, 52432, 12], [52433, 52459, 13], [52460, 52460, 12], [52461, 52487, 13], [52488, 52488, 12], [52489, 52515, 13], [52516, 52516, 12], [52517, 52543, 13], [52544, 52544, 12], [52545, 52571, 13], [52572, 52572, 12], [52573, 52599, 13], [52600, 52600, 12], [52601, 52627, 13], [52628, 52628, 12], [52629, 52655, 13], [52656, 52656, 12], [52657, 52683, 13], [52684, 52684, 12], [52685, 52711, 13], [52712, 52712, 12], [52713, 52739, 13], [52740, 52740, 12], [52741, 52767, 13], [52768, 52768, 12], [52769, 52795, 13], [52796, 52796, 12], [52797, 52823, 13], [52824, 52824, 12], [52825, 52851, 13], [52852, 52852, 12], [52853, 52879, 13], [52880, 52880, 12], [52881, 52907, 13], [52908, 52908, 12], [52909, 52935, 13], [52936, 52936, 12], [52937, 52963, 13], [52964, 52964, 12], [52965, 52991, 13], [52992, 52992, 12], [52993, 53019, 13], [53020, 53020, 12], [53021, 53047, 13], [53048, 53048, 12], [53049, 53075, 13], [53076, 53076, 12], [53077, 53103, 13], [53104, 53104, 12], [53105, 53131, 13], [53132, 53132, 12], [53133, 53159, 13], [53160, 53160, 12], [53161, 53187, 13], [53188, 53188, 12], [53189, 53215, 13], [53216, 53216, 12], [53217, 53243, 13], [53244, 53244, 12], [53245, 53271, 13], [53272, 53272, 12], [53273, 53299, 13], [53300, 53300, 12], [53301, 53327, 13], [53328, 53328, 12], [53329, 53355, 13], [53356, 53356, 12], [53357, 53383, 13], [53384, 53384, 12], [53385, 53411, 13], [53412, 53412, 12], [53413, 53439, 13], [53440, 53440, 12], [53441, 53467, 13], [53468, 53468, 12], [53469, 53495, 13], [53496, 53496, 12], [53497, 53523, 13], [53524, 53524, 12], [53525, 53551, 13], [53552, 53552, 12], [53553, 53579, 13], [53580, 53580, 12], [53581, 53607, 13], [53608, 53608, 12], [53609, 53635, 13], [53636, 53636, 12], [53637, 53663, 13], [53664, 53664, 12], [53665, 53691, 13], [53692, 53692, 12], [53693, 53719, 13], [53720, 53720, 12], [53721, 53747, 13], [53748, 53748, 12], [53749, 53775, 13], [53776, 53776, 12], [53777, 53803, 13], [53804, 53804, 12], [53805, 53831, 13], [53832, 53832, 12], [53833, 53859, 13], [53860, 53860, 12], [53861, 53887, 13], [53888, 53888, 12], [53889, 53915, 13], [53916, 53916, 12], [53917, 53943, 13], [53944, 53944, 12], [53945, 53971, 13], [53972, 53972, 12], [53973, 53999, 13], [54e3, 54e3, 12], [54001, 54027, 13], [54028, 54028, 12], [54029, 54055, 13], [54056, 54056, 12], [54057, 54083, 13], [54084, 54084, 12], [54085, 54111, 13], [54112, 54112, 12], [54113, 54139, 13], [54140, 54140, 12], [54141, 54167, 13], [54168, 54168, 12], [54169, 54195, 13], [54196, 54196, 12], [54197, 54223, 13], [54224, 54224, 12], [54225, 54251, 13], [54252, 54252, 12], [54253, 54279, 13], [54280, 54280, 12], [54281, 54307, 13], [54308, 54308, 12], [54309, 54335, 13], [54336, 54336, 12], [54337, 54363, 13], [54364, 54364, 12], [54365, 54391, 13], [54392, 54392, 12], [54393, 54419, 13], [54420, 54420, 12], [54421, 54447, 13], [54448, 54448, 12], [54449, 54475, 13], [54476, 54476, 12], [54477, 54503, 13], [54504, 54504, 12], [54505, 54531, 13], [54532, 54532, 12], [54533, 54559, 13], [54560, 54560, 12], [54561, 54587, 13], [54588, 54588, 12], [54589, 54615, 13], [54616, 54616, 12], [54617, 54643, 13], [54644, 54644, 12], [54645, 54671, 13], [54672, 54672, 12], [54673, 54699, 13], [54700, 54700, 12], [54701, 54727, 13], [54728, 54728, 12], [54729, 54755, 13], [54756, 54756, 12], [54757, 54783, 13], [54784, 54784, 12], [54785, 54811, 13], [54812, 54812, 12], [54813, 54839, 13], [54840, 54840, 12], [54841, 54867, 13], [54868, 54868, 12], [54869, 54895, 13], [54896, 54896, 12], [54897, 54923, 13], [54924, 54924, 12], [54925, 54951, 13], [54952, 54952, 12], [54953, 54979, 13], [54980, 54980, 12], [54981, 55007, 13], [55008, 55008, 12], [55009, 55035, 13], [55036, 55036, 12], [55037, 55063, 13], [55064, 55064, 12], [55065, 55091, 13], [55092, 55092, 12], [55093, 55119, 13], [55120, 55120, 12], [55121, 55147, 13], [55148, 55148, 12], [55149, 55175, 13], [55176, 55176, 12], [55177, 55203, 13], [55204, 55215, 0], [55216, 55238, 10], [55239, 55242, 0], [55243, 55291, 11], [55292, 64285, 0], [64286, 64286, 4], [64287, 65023, 0], [65024, 65039, 4], [65040, 65055, 0], [65056, 65071, 4], [65072, 65278, 0], [65279, 65279, 3], [65280, 65437, 0], [65438, 65439, 4], [65440, 65519, 0], [65520, 65531, 3], [65532, 66044, 0], [66045, 66045, 4], [66046, 66271, 0], [66272, 66272, 4], [66273, 66421, 0], [66422, 66426, 4], [66427, 68096, 0], [68097, 68099, 4], [68100, 68100, 0], [68101, 68102, 4], [68103, 68107, 0], [68108, 68111, 4], [68112, 68151, 0], [68152, 68154, 4], [68155, 68158, 0], [68159, 68159, 4], [68160, 68324, 0], [68325, 68326, 4], [68327, 68899, 0], [68900, 68903, 4], [68904, 69290, 0], [69291, 69292, 4], [69293, 69372, 0], [69373, 69375, 4], [69376, 69445, 0], [69446, 69456, 4], [69457, 69505, 0], [69506, 69509, 4], [69510, 69631, 0], [69632, 69632, 8], [69633, 69633, 4], [69634, 69634, 8], [69635, 69687, 0], [69688, 69702, 4], [69703, 69743, 0], [69744, 69744, 4], [69745, 69746, 0], [69747, 69748, 4], [69749, 69758, 0], [69759, 69761, 4], [69762, 69762, 8], [69763, 69807, 0], [69808, 69810, 8], [69811, 69814, 4], [69815, 69816, 8], [69817, 69818, 4], [69819, 69820, 0], [69821, 69821, 7], [69822, 69825, 0], [69826, 69826, 4], [69827, 69836, 0], [69837, 69837, 7], [69838, 69887, 0], [69888, 69890, 4], [69891, 69926, 0], [69927, 69931, 4], [69932, 69932, 8], [69933, 69940, 4], [69941, 69956, 0], [69957, 69958, 8], [69959, 70002, 0], [70003, 70003, 4], [70004, 70015, 0], [70016, 70017, 4], [70018, 70018, 8], [70019, 70066, 0], [70067, 70069, 8], [70070, 70078, 4], [70079, 70080, 8], [70081, 70081, 0], [70082, 70083, 7], [70084, 70088, 0], [70089, 70092, 4], [70093, 70093, 0], [70094, 70094, 8], [70095, 70095, 4], [70096, 70187, 0], [70188, 70190, 8], [70191, 70193, 4], [70194, 70195, 8], [70196, 70196, 4], [70197, 70197, 8], [70198, 70199, 4], [70200, 70205, 0], [70206, 70206, 4], [70207, 70208, 0], [70209, 70209, 4], [70210, 70366, 0], [70367, 70367, 4], [70368, 70370, 8], [70371, 70378, 4], [70379, 70399, 0], [70400, 70401, 4], [70402, 70403, 8], [70404, 70458, 0], [70459, 70460, 4], [70461, 70461, 0], [70462, 70462, 4], [70463, 70463, 8], [70464, 70464, 4], [70465, 70468, 8], [70469, 70470, 0], [70471, 70472, 8], [70473, 70474, 0], [70475, 70477, 8], [70478, 70486, 0], [70487, 70487, 4], [70488, 70497, 0], [70498, 70499, 8], [70500, 70501, 0], [70502, 70508, 4], [70509, 70511, 0], [70512, 70516, 4], [70517, 70708, 0], [70709, 70711, 8], [70712, 70719, 4], [70720, 70721, 8], [70722, 70724, 4], [70725, 70725, 8], [70726, 70726, 4], [70727, 70749, 0], [70750, 70750, 4], [70751, 70831, 0], [70832, 70832, 4], [70833, 70834, 8], [70835, 70840, 4], [70841, 70841, 8], [70842, 70842, 4], [70843, 70844, 8], [70845, 70845, 4], [70846, 70846, 8], [70847, 70848, 4], [70849, 70849, 8], [70850, 70851, 4], [70852, 71086, 0], [71087, 71087, 4], [71088, 71089, 8], [71090, 71093, 4], [71094, 71095, 0], [71096, 71099, 8], [71100, 71101, 4], [71102, 71102, 8], [71103, 71104, 4], [71105, 71131, 0], [71132, 71133, 4], [71134, 71215, 0], [71216, 71218, 8], [71219, 71226, 4], [71227, 71228, 8], [71229, 71229, 4], [71230, 71230, 8], [71231, 71232, 4], [71233, 71338, 0], [71339, 71339, 4], [71340, 71340, 8], [71341, 71341, 4], [71342, 71343, 8], [71344, 71349, 4], [71350, 71350, 8], [71351, 71351, 4], [71352, 71452, 0], [71453, 71455, 4], [71456, 71457, 0], [71458, 71461, 4], [71462, 71462, 8], [71463, 71467, 4], [71468, 71723, 0], [71724, 71726, 8], [71727, 71735, 4], [71736, 71736, 8], [71737, 71738, 4], [71739, 71983, 0], [71984, 71984, 4], [71985, 71989, 8], [71990, 71990, 0], [71991, 71992, 8], [71993, 71994, 0], [71995, 71996, 4], [71997, 71997, 8], [71998, 71998, 4], [71999, 71999, 7], [72e3, 72e3, 8], [72001, 72001, 7], [72002, 72002, 8], [72003, 72003, 4], [72004, 72144, 0], [72145, 72147, 8], [72148, 72151, 4], [72152, 72153, 0], [72154, 72155, 4], [72156, 72159, 8], [72160, 72160, 4], [72161, 72163, 0], [72164, 72164, 8], [72165, 72192, 0], [72193, 72202, 4], [72203, 72242, 0], [72243, 72248, 4], [72249, 72249, 8], [72250, 72250, 7], [72251, 72254, 4], [72255, 72262, 0], [72263, 72263, 4], [72264, 72272, 0], [72273, 72278, 4], [72279, 72280, 8], [72281, 72283, 4], [72284, 72323, 0], [72324, 72329, 7], [72330, 72342, 4], [72343, 72343, 8], [72344, 72345, 4], [72346, 72750, 0], [72751, 72751, 8], [72752, 72758, 4], [72759, 72759, 0], [72760, 72765, 4], [72766, 72766, 8], [72767, 72767, 4], [72768, 72849, 0], [72850, 72871, 4], [72872, 72872, 0], [72873, 72873, 8], [72874, 72880, 4], [72881, 72881, 8], [72882, 72883, 4], [72884, 72884, 8], [72885, 72886, 4], [72887, 73008, 0], [73009, 73014, 4], [73015, 73017, 0], [73018, 73018, 4], [73019, 73019, 0], [73020, 73021, 4], [73022, 73022, 0], [73023, 73029, 4], [73030, 73030, 7], [73031, 73031, 4], [73032, 73097, 0], [73098, 73102, 8], [73103, 73103, 0], [73104, 73105, 4], [73106, 73106, 0], [73107, 73108, 8], [73109, 73109, 4], [73110, 73110, 8], [73111, 73111, 4], [73112, 73458, 0], [73459, 73460, 4], [73461, 73462, 8], [73463, 73471, 0], [73472, 73473, 4], [73474, 73474, 7], [73475, 73475, 8], [73476, 73523, 0], [73524, 73525, 8], [73526, 73530, 4], [73531, 73533, 0], [73534, 73535, 8], [73536, 73536, 4], [73537, 73537, 8], [73538, 73538, 4], [73539, 78895, 0], [78896, 78911, 3], [78912, 78912, 4], [78913, 78918, 0], [78919, 78933, 4], [78934, 92911, 0], [92912, 92916, 4], [92917, 92975, 0], [92976, 92982, 4], [92983, 94030, 0], [94031, 94031, 4], [94032, 94032, 0], [94033, 94087, 8], [94088, 94094, 0], [94095, 94098, 4], [94099, 94179, 0], [94180, 94180, 4], [94181, 94191, 0], [94192, 94193, 8], [94194, 113820, 0], [113821, 113822, 4], [113823, 113823, 0], [113824, 113827, 3], [113828, 118527, 0], [118528, 118573, 4], [118574, 118575, 0], [118576, 118598, 4], [118599, 119140, 0], [119141, 119141, 4], [119142, 119142, 8], [119143, 119145, 4], [119146, 119148, 0], [119149, 119149, 8], [119150, 119154, 4], [119155, 119162, 3], [119163, 119170, 4], [119171, 119172, 0], [119173, 119179, 4], [119180, 119209, 0], [119210, 119213, 4], [119214, 119361, 0], [119362, 119364, 4], [119365, 121343, 0], [121344, 121398, 4], [121399, 121402, 0], [121403, 121452, 4], [121453, 121460, 0], [121461, 121461, 4], [121462, 121475, 0], [121476, 121476, 4], [121477, 121498, 0], [121499, 121503, 4], [121504, 121504, 0], [121505, 121519, 4], [121520, 122879, 0], [122880, 122886, 4], [122887, 122887, 0], [122888, 122904, 4], [122905, 122906, 0], [122907, 122913, 4], [122914, 122914, 0], [122915, 122916, 4], [122917, 122917, 0], [122918, 122922, 4], [122923, 123022, 0], [123023, 123023, 4], [123024, 123183, 0], [123184, 123190, 4], [123191, 123565, 0], [123566, 123566, 4], [123567, 123627, 0], [123628, 123631, 4], [123632, 124139, 0], [124140, 124143, 4], [124144, 125135, 0], [125136, 125142, 4], [125143, 125251, 0], [125252, 125258, 4], [125259, 126975, 0], [126976, 127231, 14], [127232, 127244, 0], [127245, 127247, 14], [127248, 127278, 0], [127279, 127279, 14], [127280, 127339, 0], [127340, 127345, 14], [127346, 127357, 0], [127358, 127359, 14], [127360, 127373, 0], [127374, 127374, 14], [127375, 127376, 0], [127377, 127386, 14], [127387, 127404, 0], [127405, 127461, 14], [127462, 127487, 6], [127488, 127488, 0], [127489, 127503, 14], [127504, 127513, 0], [127514, 127514, 14], [127515, 127534, 0], [127535, 127535, 14], [127536, 127537, 0], [127538, 127546, 14], [127547, 127547, 0], [127548, 127551, 14], [127552, 127560, 0], [127561, 127994, 14], [127995, 127999, 4], [128e3, 128317, 14], [128318, 128325, 0], [128326, 128591, 14], [128592, 128639, 0], [128640, 128767, 14], [128768, 128883, 0], [128884, 128895, 14], [128896, 128980, 0], [128981, 129023, 14], [129024, 129035, 0], [129036, 129039, 14], [129040, 129095, 0], [129096, 129103, 14], [129104, 129113, 0], [129114, 129119, 14], [129120, 129159, 0], [129160, 129167, 14], [129168, 129197, 0], [129198, 129279, 14], [129280, 129291, 0], [129292, 129338, 14], [129339, 129339, 0], [129340, 129349, 14], [129350, 129350, 0], [129351, 129791, 14], [129792, 130047, 0], [130048, 131069, 14], [131070, 917503, 0], [917504, 917535, 3], [917536, 917631, 4], [917632, 917759, 3], [917760, 917999, 4], [918e3, 921599, 3], [921600, 1114111, 0]];

// dist/core/json-schema-grapheme.js
function nativeGraphemeType(codePoint) {
  let left = 0, right = nativeGraphemeRanges.length - 1;
  while (left <= right) {
    const middle = left + right >>> 1, [start, end, type3] = nativeGraphemeRanges[middle];
    if (codePoint < start)
      right = middle - 1;
    else if (codePoint > end)
      left = middle + 1;
    else
      return type3;
  }
  return 0;
}
function nativeStringLength(value3) {
  const types3 = [...value3].map((character) => nativeGraphemeType(character.codePointAt(0)));
  let index3 = 0, count5 = 0;
  const current = () => types3[index3] ?? 0;
  while (index3 < types3.length) {
    const start = index3;
    count5++;
    while (current() === 7)
      index3++;
    if (index3 > start && [1, 2, 3].includes(current()))
      continue;
    let previous = current();
    index3++;
    if (previous === 1) {
      if (current() === 2)
        index3++;
      continue;
    }
    if (previous === 2 || previous === 3)
      continue;
    if (previous === 9 || previous === 10 || previous === 11 || previous === 12 || previous === 13) {
      while (previous === 9 && [9, 10, 12, 13].includes(current()) || [10, 12].includes(previous) && [10, 11].includes(current()) || [11, 13].includes(previous) && current() === 11) {
        previous = current();
        index3++;
      }
    } else if (previous === 14) {
      for (; ; ) {
        while (current() === 4)
          index3++;
        if (current() !== 5)
          break;
        index3++;
        if (current() !== 14)
          break;
        index3++;
      }
    } else if (previous === 6 && current() === 6)
      index3++;
    while ([4, 5, 8].includes(current()))
      index3++;
  }
  return count5;
}

// dist/core/json-schema-atomic.js
function nativeAtomicEvaluator(options) {
  const formats = /* @__PURE__ */ new Map();
  installNativeFormats({ addFormat(name, format) {
    formats.set(name, format.validate);
  } }, options.defaultDialect);
  return (schema4, value3) => {
    const errors = [], dialect = nativeDialect(nativeIsString(schema4.$schema) ? nativeString(schema4.$schema) : options.defaultDialect);
    const actual = value3 === null ? "null" : Array.isArray(value3) ? "array" : nativeNumber(value3) ? nativeIsInteger(value3) ? "integer" : "number" : nativeRecord(value3) ? "object" : nativeIsString(value3) ? "string" : typeof value3;
    const formatsAsserted = options.assertFormats ?? dialect === "v1";
    for (const [keyword, limit] of nativeEntries(schema4)) {
      if (!isNativeKeyword(dialect, keyword))
        continue;
      let failed = false;
      switch (keyword) {
        case "type":
          failed = !(Array.isArray(limit) ? limit : [limit]).some((type3) => String(type3) === actual || String(type3) === "number" && actual === "integer");
          break;
        case "const":
          failed = !nativeEquivalent(limit, value3);
          break;
        case "enum":
          failed = !limit.some((entry) => nativeEquivalent(entry, value3));
          break;
        case "minimum":
          failed = nativeNumber(value3) && nativeNumberCompare(value3, limit) < 0;
          break;
        case "maximum":
          failed = nativeNumber(value3) && nativeNumberCompare(value3, limit) > 0;
          break;
        case "exclusiveMinimum":
          failed = nativeNumber(value3) && nativeNumberCompare(value3, limit) <= 0;
          break;
        case "exclusiveMaximum":
          failed = nativeNumber(value3) && nativeNumberCompare(value3, limit) >= 0;
          break;
        case "multipleOf":
          failed = nativeNumber(value3) && !nativeDivides(value3, limit);
          break;
        case "minItems":
          failed = Array.isArray(value3) && BigInt(value3.length) < nativeCounter(limit);
          break;
        case "maxItems":
          failed = Array.isArray(value3) && BigInt(value3.length) > nativeCounter(limit);
          break;
        case "minProperties":
          failed = nativeRecord(value3) && BigInt(nativePropertyCount(value3)) < nativeCounter(limit);
          break;
        case "maxProperties":
          failed = nativeRecord(value3) && BigInt(nativePropertyCount(value3)) > nativeCounter(limit);
          break;
        case "minLength":
          failed = nativeIsString(value3) && BigInt(nativeStringLength(nativeString(value3))) < nativeCounter(limit);
          break;
        case "maxLength":
          failed = nativeIsString(value3) && BigInt(nativeStringLength(nativeString(value3))) > nativeCounter(limit);
          break;
        case "required":
          failed = nativeRecord(value3) && limit.some((name) => !nativeHasOwn(value3, String(name)));
          break;
        case "dependentRequired":
          failed = nativeRecord(value3) && nativeEntries(limit).some(([name, requirements]) => nativeHasOwn(value3, name) && requirements.some((key2) => !nativeHasOwn(value3, String(key2))));
          break;
        case "pattern":
          failed = nativeIsString(value3) && !nativeRegex(String(limit)).test(nativeString(value3));
          break;
        case "format": {
          const format = formats.get(String(limit));
          failed = formatsAsserted && nativeIsString(value3) && !(format?.(nativeString(value3)) ?? true);
          break;
        }
        case "uniqueItems":
          failed = limit === true && Array.isArray(value3) && nativeDuplicates(value3).length > 0;
          break;
      }
      if (failed)
        errors.push({ keyword });
    }
    return errors;
  };
}

// dist/core/json-schema.js
var JsonSchemaValidationError = class extends ProtocolError {
  issues;
  constructor(issues) {
    super(issues[0].code, issues[0].path);
    this.issues = issues;
  }
};
var same2 = (a, b) => a !== void 0 && b !== void 0 && canonicalJson(a) === canonicalJson(b);
var escape2 = (key2) => key2.replace(/~/g, "~0").replace(/\//g, "~1");
function at(value3, pointer2) {
  for (const key2 of pointer2.split("/").slice(1)) {
    if (value3 === null || value3 === void 0 || typeof value3 !== "object")
      return void 0;
    const name = key2.replace(/~1/g, "/").replace(/~0/g, "~");
    value3 = Array.isArray(value3) ? value3[Number(name)] : Object.hasOwn(value3, name) ? value3[name] : void 0;
  }
  return value3;
}
function decimal(value3) {
  const [coefficient, exponent = "0"] = String(value3).toLowerCase().split("e");
  return [BigInt(coefficient.replace(".", "")), Number(exponent) - (coefficient.split(".")[1]?.length ?? 0)];
}
function multipleOf(divisor, value3) {
  if (!(divisor > 0))
    return false;
  const [n3, np] = decimal(value3), [d, dp] = decimal(divisor), power = np - dp;
  return power >= 0 ? n3 * 10n ** BigInt(power) % d === 0n : n3 % (d * 10n ** BigInt(-power)) === 0n;
}
var codes = {
  type: "AppSchemaType",
  required: "AppSchemaRequired",
  additionalProperties: "AppSchemaUnknownChange",
  unevaluatedProperties: "AppSchemaUnknownChange",
  const: "AppSchemaConst",
  enum: "AppSchemaEnum",
  minLength: "AppSchemaLength",
  maxLength: "AppSchemaLength",
  pattern: "AppSchemaPattern",
  minimum: "AppSchemaMinimum",
  maximum: "AppSchemaMaximum",
  multipleOf: "AppSchemaMultiple",
  minItems: "AppSchemaItems",
  maxItems: "AppSchemaItems",
  uniqueItems: "AppSchemaDuplicate",
  minProperties: "AppSchemaProperties",
  maxProperties: "AppSchemaProperties",
  oneOf: "AppSchemaBranch",
  anyOf: "AppSchemaBranch",
  "false schema": "AppSchemaFalse"
};
var diagnosticConst = (value3) => value3 === null || typeof value3 === "boolean" || typeof value3 === "number" && Number.isFinite(value3);
function issue(error2, value3) {
  const property7 = error2.keyword === "additionalProperties" ? error2.params.additionalProperty : error2.keyword === "unevaluatedProperties" ? error2.params.unevaluatedProperty : error2.keyword === "required" ? error2.params.missingProperty : void 0;
  const actual = error2.keyword === "const" ? at(value3, error2.instancePath) : void 0;
  const expected2 = error2.params.allowedValue;
  return {
    code: codes[error2.keyword] ?? "JsonSchema_" + error2.keyword,
    path: error2.instancePath + (typeof property7 === "string" ? "/" + escape2(property7) : ""),
    schemaPath: error2.schemaPath,
    keyword: error2.keyword,
    message: error2.message ?? "",
    ...error2.keyword === "const" && diagnosticConst(expected2) && diagnosticConst(actual) ? { expectedConst: expected2, actualConst: actual } : {}
  };
}
function compileValidator(schema4, options) {
  assertJson(schema4, "schema");
  const root2 = typeof schema4 === "object" && schema4 !== null && !Array.isArray(schema4) ? schema4 : {};
  const defaultDialect = options.defaultDialect ?? "https://json-schema.org/draft/2020-12/schema";
  const dialect = String(root2.$schema ?? defaultDialect).replace(/#$/, "");
  const assertFormats = options.assertFormats ?? dialect.includes("2020-12");
  const settings3 = {
    allErrors: true,
    strictSchema: true,
    strictTypes: false,
    strictTuples: false,
    strictRequired: false,
    strictNumbers: true,
    allowUnionTypes: true,
    validateFormats: assertFormats,
    useDefaults: false,
    coerceTypes: false,
    removeAdditional: false,
    logger: false,
    $data: false,
    code: { regExp: Object.assign((pattern2) => nativeRegex(pattern2), { code: "nativeRegex" }) }
  };
  let engine;
  if (/^https?:\/\/json-schema.org\/draft\/2020-12\/schema$/.test(dialect))
    engine = new import__2.Ajv2020(settings3);
  else if (/^https?:\/\/json-schema.org\/draft\/2019-09\/schema$/.test(dialect))
    engine = new import__.Ajv2019(settings3);
  else if (/^https?:\/\/json-schema.org\/draft-0[67]\/schema$/.test(dialect)) {
    engine = new import_ajv.Ajv(settings3);
    if (dialect.includes("draft-06"))
      engine.addMetaSchema(json_schema_draft_06_default);
  } else
    throw new ProtocolError("UnsupportedJsonSchemaDialect", dialect);
  for (const keyword of ["nullable", "$async", ...dialect.includes("2020-12") ? ["definitions", "dependencies"] : []])
    engine.removeKeyword(keyword);
  const addFormats = import_ajv_formats.default;
  addFormats(engine);
  function prepare(input2) {
    if (typeof input2 !== "object" || input2 === null || Array.isArray(input2))
      return input2;
    const next = structuredClone(input2);
    for (const keyword of ["nullable", "$async", "$vocabulary"])
      if (Object.hasOwn(next, keyword))
        throw new ProtocolError("UnsupportedAppSchemaKeyword", keyword);
    if (typeof next.format === "string" && !Object.hasOwn(engine.formats, next.format))
      engine.addFormat(next.format, true);
    if (Array.isArray(next.required))
      next.required = [...new Set(next.required)];
    if (Array.isArray(next.type) && next.type.length === 0 || Array.isArray(next.enum) && next.enum.length === 0) {
      delete next.type;
      delete next.enum;
      next.allOf = [...Array.isArray(next.allOf) ? next.allOf : [], false];
    }
    for (const keyword of ["$defs", "definitions", "properties", "patternProperties", "dependentSchemas"]) {
      const map = next[keyword];
      if (map && typeof map === "object" && !Array.isArray(map))
        for (const key2 of Object.keys(map))
          map[key2] = prepare(map[key2]);
    }
    const dependencies = next.dependencies;
    if (dependencies && typeof dependencies === "object" && !Array.isArray(dependencies)) {
      for (const key2 of Object.keys(dependencies))
        if (!Array.isArray(dependencies[key2]))
          dependencies[key2] = prepare(dependencies[key2]);
    }
    for (const keyword of ["allOf", "anyOf", "oneOf", "prefixItems"])
      if (Array.isArray(next[keyword]))
        next[keyword] = next[keyword].map(prepare);
    for (const keyword of ["items", "additionalItems", "additionalProperties", "unevaluatedItems", "unevaluatedProperties", "contains", "not", "if", "then", "else", "propertyNames", "contentSchema"]) {
      const value3 = next[keyword];
      if (value3 !== void 0)
        next[keyword] = Array.isArray(value3) ? value3.map(prepare) : prepare(value3);
    }
    return next;
  }
  engine.removeKeyword("multipleOf");
  engine.addKeyword({
    keyword: "multipleOf",
    type: "number",
    schemaType: "number",
    validate: multipleOf,
    metaSchema: { type: "number", exclusiveMinimum: 0 }
  });
  let validate2;
  try {
    for (const [id11, reference] of Object.entries(options.references ?? {})) {
      assertJson(reference, id11);
      engine.addSchema(prepare(reference), id11);
    }
    const prepared = prepare(schema4);
    if (options.baseUri && typeof prepared === "object" && prepared !== null && !Array.isArray(prepared) && prepared.$id === void 0)
      prepared.$id = options.baseUri;
    validate2 = engine.compile(prepared);
  } catch (error2) {
    if (error2 instanceof ProtocolError)
      throw error2;
    const message2 = error2 instanceof Error ? error2.message : String(error2);
    const unknown2 = /unknown keyword: "([^"]+)"/.exec(message2);
    throw new ProtocolError(unknown2 ? "UnsupportedAppSchemaKeyword" : /resolve reference|no schema with key/.test(message2) ? "UnsupportedAppSchemaRef" : "InvalidJsonSchema", unknown2?.[1] ?? message2);
  }
  return validate2;
}
var compiledSchemas = /* @__PURE__ */ new Map();
var compiledSchemaLimit = 64;
function compileJsonSchema(schemaInput, optionsInput = {}) {
  assertJson(schemaInput, "schema");
  const schema4 = structuredClone(schemaInput), options = structuredClone(optionsInput);
  const key2 = canonicalJson({
    schema: schema4,
    references: options.references ?? {},
    assertFormats: options.assertFormats ?? null,
    baseUri: options.baseUri ?? null,
    defaultDialect: options.defaultDialect ?? null
  });
  let validate2 = compiledSchemas.get(key2);
  if (validate2)
    compiledSchemas.delete(key2);
  else
    validate2 = compileValidator(schema4, options);
  compiledSchemas.set(key2, validate2);
  if (compiledSchemas.size > compiledSchemaLimit)
    compiledSchemas.delete(compiledSchemas.keys().next().value);
  const evaluateSchema = validate2;
  let diagnostics;
  const nativeDiagnostics = () => diagnostics ??= compileNativeJsonSchema(schema4, options);
  function evaluate(value3, baseline) {
    assertJson(value3);
    if (baseline !== void 0)
      assertJson(baseline);
    if (same2(value3, baseline))
      return { valid: true, issues: [] };
    evaluateSchema(value3);
    const originalErrors = evaluateSchema.errors ?? [];
    let errors = originalErrors.filter((error2) => {
      if (baseline === void 0)
        return true;
      const path = error2.keyword === "additionalProperties" || error2.keyword === "unevaluatedProperties" ? issue(error2).path : error2.instancePath;
      return !same2(at(value3, path), at(baseline, path));
    });
    if (baseline !== void 0) {
      const compositions = originalErrors.filter((error2) => error2.keyword === "anyOf" || error2.keyword === "oneOf").sort((a, b) => b.schemaPath.length - a.schemaPath.length);
      for (const composition of compositions) {
        const hash = composition.schemaPath.indexOf("#");
        const document = hash === 0 ? schema4 : options.references?.[composition.schemaPath.slice(0, hash)];
        const branches = at(document, composition.schemaPath.slice(hash + 1));
        if (!Array.isArray(branches))
          continue;
        const withinInstance = (error2) => error2.instancePath === composition.instancePath || error2.instancePath.startsWith(composition.instancePath + "/");
        const matches7 = branches.filter((_, index3) => !errors.some((error2) => withinInstance(error2) && error2.schemaPath.startsWith(composition.schemaPath + "/" + index3 + "/"))).length;
        if (composition.keyword === "anyOf" ? matches7 > 0 : matches7 === 1)
          errors = errors.filter((error2) => !withinInstance(error2) || error2.schemaPath !== composition.schemaPath && !error2.schemaPath.startsWith(composition.schemaPath + "/"));
      }
    }
    return { valid: errors.length === 0, issues: errors.map((error2) => issue(error2, value3)) };
  }
  return {
    evaluate,
    evaluateList(value3) {
      assertJson(value3);
      return nativeDiagnostics().evaluateList(value3);
    },
    evaluateHierarchy(value3) {
      assertJson(value3);
      return nativeDiagnostics().evaluateHierarchy(value3);
    },
    validate(value3, baseline) {
      const result3 = evaluate(value3, baseline);
      if (!result3.valid)
        throw new JsonSchemaValidationError(result3.issues);
    }
  };
}
function compileNativeJsonSchema(schemaInput, optionsInput = {}) {
  assertJson(schemaInput, "schema");
  const schema4 = structuredClone(schemaInput), options = structuredClone(optionsInput);
  const inherited = nativeDialect(options.defaultDialect);
  checkNativeSchema(schema4, inherited);
  for (const reference of Object.values(options.references ?? {}))
    checkNativeSchema(reference, inherited);
  const diagnostics = createSchemaDiagnostics(schema4, options, nativeAtomicEvaluator(options));
  return {
    evaluateList(value3) {
      assertJson(value3);
      return diagnostics.evaluateList(value3);
    },
    evaluateHierarchy(value3) {
      assertJson(value3);
      return diagnostics.evaluateHierarchy(value3);
    }
  };
}
function compileNativeJsonSchemaRaw(schemaText, optionsInput = {}) {
  const schema4 = readNativeValue(schemaText), { references: texts2, ...settings3 } = structuredClone(optionsInput);
  const references2 = Object.fromEntries(Object.entries(texts2 ?? {}).map(([key2, text58]) => [key2, readNativeValue(text58)]));
  const options = { ...settings3, references: references2 }, inherited = nativeDialect(options.defaultDialect);
  checkNativeSchema(schema4, inherited);
  for (const reference of Object.values(references2))
    checkNativeSchema(reference, inherited);
  const diagnostics = createSchemaDiagnostics(schema4, options, nativeAtomicEvaluator(options));
  function hierarchyJson(valueText) {
    const hierarchy = diagnostics.evaluateHierarchy(readNativeValue(valueText));
    try {
      return nativeValueText(hierarchy);
    } catch (error2) {
      if (error2 instanceof NativeJsonValueError)
        throw new NativeSchemaBuildError("JsonSchemaSerialization", "annotations", "The object or value could not be serialized. Path: $.annotations.", "JsonException");
      throw error2;
    }
  }
  return {
    evaluateListText(valueText) {
      return diagnostics.evaluateList(readNativeValue(valueText));
    },
    evaluateHierarchyText(valueText) {
      return diagnostics.evaluateHierarchy(readNativeValue(valueText));
    },
    evaluateListJson(valueText) {
      return nativeValueText(diagnostics.evaluateList(readNativeValue(valueText)));
    },
    evaluateHierarchyJson: hierarchyJson
  };
}

// dist/core/field-index.js
var limits = { Bigint: 300, Text: 300, Bit: 50, Datetime: 100, Decimal: 200 };
function nextFieldIndex(fields2, storage) {
  requireValue(Object.hasOwn(limits, storage), "UnsupportedStorageType", storage);
  const values3 = fields2.map((f) => object(f, "field"));
  for (let i = 1; i <= limits[storage]; i++)
    if (!values3.some((f) => f.FieldName === `${storage}${i}` || f.IsSystem === false && f.FieldType === storage && f.FieldIndex === i))
      return i;
  throw new Error("FieldStorageExhausted");
}

// dist/core/domains/data-report/errors.js
var DataReportValidationError = class extends Error {
};

// dist/core/domains/data-report/graph.js
var files = {
  input: "datasource",
  join: "merge",
  append: "append",
  group: "group-by",
  filter: "data-filter",
  map: "field-settings",
  distinct: "remove-duplicate",
  output: "data-output",
  SequenceFlow: "sequence-flow"
};
function componentSchemaPath(file2) {
  return `datareport/components/${file2}.schema.json`;
}
var DATA_REPORT_GRAPH_REQUIREMENTS = [
  "schemas/datareport/resource.schema.json",
  "schemas/data-filter/schema.json",
  ...Object.values(files).map((file2) => {
    return "schemas/" + componentSchemaPath(file2);
  })
];
var object2 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var json = (value3) => value3;
var fail = (message2) => {
  throw new DataReportValidationError(message2);
};
function text2(value3, key2) {
  return object2(value3) && typeof value3[key2] === "string" && value3[key2].trim() ? value3[key2] : fail(`Required string '${key2}' is missing.`);
}
function prefix(value3, start, kind3) {
  if (!value3.startsWith(start) || value3.length === start.length)
    fail(`${kind3} ID '${value3}' must begin with '${start}'.`);
}
function dataReportControlType(field3) {
  return field3.type === "number" ? object2(field3.rules) && field3.rules.percentage === true ? "percent" : "input_number" : field3.type === "datetime" ? "datepicker" : field3.type === "boolean" ? "switch" : field3.type;
}
function readFields(fields2) {
  return fields2.map((field3) => {
    const id11 = text2(field3, "id");
    prefix(id11, "f_", "Data Report field");
    let type3 = text2(field3, "type"), rules3 = {};
    if (type3 === "calculated") {
      type3 = text2(field3.rules.calculated_result, "type");
      rules3 = structuredClone(field3.rules.calculated_result.attrs ?? {});
    }
    return { id: id11, name: text2(field3, "name"), type: type3, rules: rules3, definition: structuredClone(field3) };
  });
}
function inherit(field3) {
  const result3 = { id: field3.id, name: field3.name, type: dataReportControlType(field3) };
  for (const key2 of ["fieldName", "source", "src", "func", "value_as"])
    if (Object.hasOwn(field3.definition, key2))
      result3[key2] = structuredClone(field3.definition[key2]);
  return result3;
}
function graphSchemas(resources3) {
  const base = "https://schemas.yeeflow.com/ai-builder/", schemas = {};
  function clean(value3) {
    if (object2(value3)) {
      delete value3.isFormula;
      for (const child2 of Object.values(value3))
        clean(child2);
    } else if (Array.isArray(value3))
      for (const child2 of value3)
        clean(child2);
  }
  for (const path of DATA_REPORT_GRAPH_REQUIREMENTS) {
    const schema4 = JSON.parse(requireFixedResource(resources3, path, "Schema").content);
    schema4.$id ??= base + path.slice(8);
    clean(schema4);
    schemas[base + path.slice(8)] = schema4;
  }
  const compiled = /* @__PURE__ */ new Map();
  const evaluate = (path, value3) => {
    const uri2 = base + path, references2 = { ...schemas };
    delete references2[uri2];
    if (!compiled.has(uri2))
      compiled.set(uri2, compileJsonSchema(schemas[uri2], { references: references2 }));
    return compiled.get(uri2).evaluate(json(value3));
  };
  function describe(result3, value3, prefix4, skipComponentItems = false) {
    return result3.issues.flatMap((issue4) => {
      if (skipComponentItems && issue4.path.startsWith("/childshapes/") || issue4.schemaPath.includes("/if/") || ["properties", "items", "oneOf", "anyOf", "allOf", "if", "then"].includes(issue4.keyword))
        return [];
      let fieldContext = "";
      const parts2 = issue4.path.split("/"), shape2 = value3;
      if (parts2[1] === "properties" && ["fields", "groups", "metrics", "dimensions"].includes(parts2[2] ?? "") && /^\d+$/.test(parts2[3] ?? "")) {
        const fields2 = shape2.properties?.[parts2[2]], field3 = fields2?.[Number(parts2[3])];
        if (field3) {
          if (shape2.stencil?.id === "map" && issue4.schemaPath.includes(field3.type === "calculated" ? "/oneOf/1/" : "/oneOf/0/"))
            return [];
          fieldContext = `, field '${field3.id ?? ""}' (${field3.name ?? ""})`;
        }
      }
      const owner = prefix4 ? `component '${shape2.id ?? ""}' (${shape2.properties?.name ?? ""}, ${shape2.stencil?.id ?? ""})` : "Resource";
      return [`${owner}${fieldContext}, ${prefix4}${issue4.path} [${issue4.keyword}]: ${issue4.message}`];
    });
  }
  function componentIssues(value3, index3) {
    const prefix4 = `/childshapes/${index3}`, file2 = files[value3.stencil?.id];
    if (!file2)
      return [`${prefix4}/stencil/id: unknown component type '${value3.stencil?.id ?? ""}'.`];
    return describe(evaluate(componentSchemaPath(file2), value3), value3, prefix4);
  }
  const reject9 = (issues) => fail("Data Report Resource does not match its Schema: " + [...new Set(issues)].slice(0, 20).join("; "));
  return { resource: (value3) => {
    const result3 = evaluate("datareport/resource.schema.json", value3);
    if (result3.valid)
      return;
    const issues = [...Array.isArray(value3.childshapes) ? value3.childshapes.flatMap(componentIssues) : [], ...describe(result3, value3, "", true)];
    reject9(issues.length ? issues : describe(result3, value3, ""));
  }, component: (value3, index3) => {
    const issues = componentIssues(value3, index3);
    if (issues.length)
      reject9(issues);
  } };
}
function conditionFields(conditions, fields2, owner) {
  for (const condition of conditions) {
    if (object2(condition) && Array.isArray(condition.conditions) && condition.conditions.length) {
      conditionFields(condition.conditions, fields2, owner);
      continue;
    }
    const left = text2(condition, "left");
    if (!fields2.has(left))
      fail(`${owner} condition left '${left}' is not an available field.`);
  }
}
function validateDataReportFormulaFields(value3, upstreamIds) {
  if (Array.isArray(value3))
    for (const child2 of value3)
      validateDataReportFormulaFields(child2, upstreamIds);
  else if (object2(value3)) {
    if (value3.type === "expr") {
      if (text2(value3, "exprType") !== "list_field")
        fail("Data Report formulas can reference only immediate-upstream list_field outputs.");
      const id11 = text2(value3, "id");
      if (!upstreamIds.has(id11))
        fail(`Data Report formula field '${id11}' is not emitted by its upstream component.`);
    }
    for (const child2 of Object.values(value3))
      validateDataReportFormulaFields(child2, upstreamIds);
  }
}
function sourceMap(field3, sources2, upstream, requireEvery = false) {
  if (!object2(field3.src))
    fail(`Field '${text2(field3, "id")}' requires an upstream source map.`);
  for (const [index3, source3] of sources2.entries()) {
    if (!Object.hasOwn(field3.src, source3)) {
      if (requireEvery)
        fail(`Field '${text2(field3, "id")}' is not mapped from '${source3}'.`);
      continue;
    }
    if (typeof field3.src[source3] !== "string" || !upstream[index3].some((f) => f.id === field3.src[source3]))
      fail(`Field '${text2(field3, "id")}' maps an unknown output of '${source3}'.`);
  }
  if (Object.keys(field3.src).some((source3) => !sources2.includes(source3)))
    fail(`Field '${text2(field3, "id")}' maps a non-upstream component.`);
}
function deriveLineage(fields2, sources2, upstream) {
  for (const field3 of fields2) {
    if (!object2(field3.src))
      continue;
    const mapped = sources2.flatMap((source3, index3) => upstream[index3].filter((f) => f.id === field3.src[source3]));
    if (!mapped.length)
      continue;
    const primary = mapped.find((f) => typeof f.definition.source === "string" && f.definition.source === field3.source) ?? mapped[0];
    if (typeof primary.definition.source === "string")
      field3.source = primary.definition.source;
  }
}
function appendFields(fields2, sources2, upstream) {
  return fields2.map((field3) => {
    sourceMap(field3, sources2, upstream, true);
    const mapped = sources2.map((source3, index3) => upstream[index3].find((f) => f.id === text2(field3.src, source3)));
    const type3 = dataReportControlType(mapped[0]), mismatch = mapped.findIndex((f) => dataReportControlType(f) !== type3);
    if (mismatch >= 0)
      fail(`Append field '${text2(field3, "id")}' maps incompatible upstream types: '${sources2[0]}#${mapped[0].id}' is '${type3}', '${sources2[mismatch]}#${mapped[mismatch].id}' is '${dataReportControlType(mapped[mismatch])}'. Normalize the inputs with Field Settings before appending.`);
    const lineage = text2(field3, "source"), primary = mapped.find((f) => f.definition.source === lineage) ?? mapped[0];
    return { id: text2(field3, "id"), name: text2(field3, "name"), type: primary.type, rules: structuredClone(primary.rules), definition: structuredClone(field3) };
  });
}
function runtimeFilters(conditions, filters) {
  if (conditions.some((c) => object2(c) && Array.isArray(c.conditions) && c.conditions.length))
    fail("Grouped Data Filter conditions cannot be projected to runtime filters yet.");
  if (conditions.length !== filters.length)
    fail("Data Filter conditions and runtime filters must have the same count.");
  for (const [index3, condition] of conditions.entries()) {
    const filter2 = filters[index3];
    if (text2(filter2, "WhereName") !== text2(condition, "left") || !object2(filter2) || !Number.isInteger(filter2.Type) || String(filter2.Type) !== text2(condition, "op") || text2(filter2, "Pre") !== text2(condition, "pre"))
      fail("Data Filter runtime filters do not match their editable conditions.");
    if (!object2(condition) || !object2(filter2))
      return fail("Required string 'left' is missing.");
    if (Object.hasOwn(condition, "right") !== Object.hasOwn(filter2, "Value") || Object.hasOwn(condition, "right") && canonicalJson(condition.right) !== canonicalJson(filter2.Value))
      fail("Data Filter runtime filter Value does not match condition.right.");
  }
}
var GraphResolver = class {
  graph;
  sourceConditionFields;
  byId = /* @__PURE__ */ new Map();
  incoming = /* @__PURE__ */ new Map();
  resolved = /* @__PURE__ */ new Map();
  visiting = /* @__PURE__ */ new Set();
  constructor(graph, sourceConditionFields) {
    this.graph = graph;
    this.sourceConditionFields = sourceConditionFields;
    for (const shape2 of graph.childshapes) {
      const id11 = text2(shape2, "id");
      if (this.byId.has(id11))
        fail(`An item with the same key has already been added. Key: ${id11}`);
      this.byId.set(id11, shape2);
    }
    for (const shape2 of graph.childshapes)
      if (shape2.stencil.id === "SequenceFlow") {
        const id11 = text2(shape2.target, "id");
        this.incoming.set(id11, [...this.incoming.get(id11) ?? [], text2(shape2.source, "id")]);
      }
  }
  resolve(id11) {
    if (this.resolved.has(id11))
      return this.resolved.get(id11);
    if (this.visiting.has(id11))
      fail("Data Report graph must be acyclic.");
    this.visiting.add(id11);
    const node3 = this.byId.get(id11);
    if (!node3)
      fail(`Unknown upstream Data Report component '${id11}'.`);
    const type3 = node3.stencil.id, p = node3.properties, sources2 = this.incoming.get(id11) ?? [];
    const count5 = (min, max) => {
      if (sources2.length < min || sources2.length > max)
        fail(`Component '${type3}' has invalid incoming source count.`);
    };
    let fields2;
    switch (type3) {
      case "input":
        fields2 = readFields(p.fields);
        break;
      case "map":
        count5(1, 1);
        fields2 = readFields(p.fields);
        break;
      case "group":
        count5(1, 1);
        fields2 = [...readFields(p.groups), ...p.metrics.map((field3) => {
          prefix(text2(field3, "id"), "f_", "Data Report field");
          return { id: field3.id, name: text2(field3, "name"), type: "input_number", rules: {}, definition: { ...structuredClone(field3), source: id11 + "#" + field3.id } };
        })];
        break;
      case "append":
        count5(2, Infinity);
        fields2 = appendFields(p.fields, sources2, sources2.map((source3) => this.resolve(source3)));
        break;
      case "filter":
      case "output":
        count5(1, 1);
        fields2 = this.resolve(sources2[0]);
        break;
      case "distinct": {
        count5(1, 1);
        const upstream = this.resolve(sources2[0]);
        const keys = p.dimensions.map((f) => text2(f, "id"));
        for (const key2 of keys)
          if (!upstream.some((f) => f.id === key2))
            fail(`Remove Duplicate dimension '${key2}' is not emitted by its upstream component.`);
        fields2 = [...keys.map((key2) => upstream.find((f) => f.id === key2)), ...upstream].filter((f, i, a) => a.findIndex((v) => v.id === f.id) === i);
        break;
      }
      case "join": {
        count5(2, 2);
        const order = p.dataSort ?? sources2;
        if (order.length !== 2 || new Set(order).size !== 2 || order.some((source3) => !sources2.includes(source3)))
          fail("Merge dataSort must contain its two incoming node IDs exactly once.");
        const rightKeys = new Set(p.relation.map((r) => r[order[1]])), left = this.resolve(order[0]), right = this.resolve(order[1]);
        fields2 = [...left, ...right.filter((f) => !p.mergeFields || !rightKeys.has(f.id))].filter((f, i, a) => a.findIndex((v) => v.id === f.id) === i);
        if (p.join === "inner" || p.join === "right" || p.join === "full" && p.mergeFields) {
          const names3 = /* @__PURE__ */ new Set();
          fields2 = fields2.map((f) => {
            let name = f.name;
            for (let suffix = 1; names3.has(name); suffix++)
              name = f.name + "_" + suffix;
            names3.add(name);
            return { ...f, name };
          });
        }
        break;
      }
      default:
        return fail(`Unsupported Data Report stencil '${type3}'.`);
    }
    if (type3 === "input") {
      for (const field3 of p.fields)
        if (text2(field3, "source") !== `${id11}#${text2(field3, "id")}`)
          fail(`Data Source field '${field3.id}' has invalid lineage.`);
      conditionFields(p.conditions, new Set(this.sourceConditionFields?.[id11] ?? p.fields.map((f) => text2(f, "fieldName"))), "Data Source");
    } else {
      const upstream = sources2.map((source3) => this.resolve(source3)), upstreamIds = new Set(upstream.flat().map((f) => f.id));
      if (type3 === "filter") {
        conditionFields(p.conditions, upstreamIds, "Data Filter");
        validateDataReportFormulaFields(p.conditions, upstreamIds);
        runtimeFilters(p.conditions, p.filters);
      } else if (type3 === "map")
        for (const field3 of p.fields) {
          if (field3.type === "calculated") {
            if (text2(field3, "source") !== `${id11}#${text2(field3, "id")}`)
              fail(`Field Settings calculated field '${field3.id}' has invalid self lineage.`);
            validateDataReportFormulaFields(field3.rules.calculated, upstreamIds);
          } else if (!upstreamIds.has(field3.id))
            fail(`Field Settings inherited field '${field3.id}' is not emitted by its upstream component.`);
        }
      else if (type3 === "group")
        for (const field3 of [...p.groups, ...p.metrics]) {
          if (upstreamIds.has(field3.id))
            fail(`Group output field '${field3.id}' must use a new generated field ID.`);
          sourceMap(field3, sources2, upstream, true);
          const sourceType = dataReportControlType(upstream[0].find((f) => f.id === text2(field3.src, sources2[0])));
          if (text2(field3, "type") !== sourceType)
            fail(`Group output field '${field3.id}' type must match its upstream field type '${sourceType}'.`);
        }
      else if (type3 === "distinct")
        for (const field3 of p.dimensions) {
          if (!upstreamIds.has(field3.id))
            fail(`Component '${type3}' field '${field3.id}' is not emitted by its upstream component.`);
          sourceMap(field3, sources2, upstream);
        }
      else if (type3 === "join") {
        for (const relation of p.relation)
          for (const [index3, source3] of sources2.entries())
            if (typeof relation[source3] !== "string" || !upstream[index3].some((f) => f.id === relation[source3]))
              fail(`Merge relation does not reference an output field of '${source3}'.`);
      }
      if (new Set(fields2.map((f) => f.id)).size !== fields2.length)
        fail(`Component '${id11}' emits duplicate field IDs.`);
    }
    this.visiting.delete(id11);
    this.resolved.set(id11, fields2);
    return fields2;
  }
};
function resolveGraph(graph, schemas, sourceConditionFields) {
  schemas.resource(graph);
  const resolver = new GraphResolver(graph, sourceConditionFields), outgoing = /* @__PURE__ */ new Map();
  for (const shape2 of graph.childshapes)
    prefix(text2(shape2, "id"), "s_", "Data Report shape");
  const nodes2 = graph.childshapes.filter((s) => s.stencil.id !== "SequenceFlow"), output2 = nodes2.filter((s) => s.stencil.id === "output");
  for (const flow of graph.childshapes.filter((s) => s.stencil.id === "SequenceFlow")) {
    const source3 = text2(flow.source, "id"), target6 = text2(flow.target, "id"), sourceNode = resolver.byId.get(source3), targetNode = resolver.byId.get(target6);
    if (!sourceNode || sourceNode.stencil.id === "SequenceFlow")
      fail(`Sequence Flow '${flow.id}' source '${source3}' is not a node.`);
    if (!targetNode || targetNode.stencil.id === "SequenceFlow")
      fail(`Sequence Flow '${flow.id}' target '${target6}' is not a node.`);
    if (sourceNode.stencil.id === "input" && targetNode.stencil.id === "output")
      fail(`Data Source '${source3}' cannot connect directly to Data output '${target6}'; add a transform component between them.`);
    outgoing.set(source3, [...outgoing.get(source3) ?? [], target6]);
    for (const [node3, property7] of [[sourceNode, "outgoing"], [targetNode, "incoming"]])
      if (!node3[property7].some((ref) => text2(ref, "id") === flow.id))
        fail(`Node '${node3.id}' does not reference Sequence Flow '${flow.id}' in ${property7}.`);
  }
  for (const node3 of nodes2) {
    if ((resolver.incoming.get(node3.id)?.length ?? 0) !== node3.incoming.length)
      fail(`Node '${node3.id}' incoming references do not match Sequence Flows.`);
    if ((outgoing.get(node3.id)?.length ?? 0) !== node3.outgoing.length)
      fail(`Node '${node3.id}' outgoing references do not match Sequence Flows.`);
  }
  const outputFields = resolver.resolve(output2[0].id);
  if (!outputFields.length)
    fail("Data Report output must expose at least one field.");
  if (new Set(outputFields.map((f) => f.id)).size !== outputFields.length)
    fail("Data Report output field IDs must be unique.");
  const ancestors = /* @__PURE__ */ new Set(), pending = [output2[0].id];
  while (pending.length) {
    const id11 = pending.pop();
    if (ancestors.has(id11))
      continue;
    ancestors.add(id11);
    pending.push(...resolver.incoming.get(id11) ?? []);
  }
  const disconnected = nodes2.filter((node3) => !ancestors.has(node3.id)).map((node3) => node3.id);
  if (disconnected.length)
    fail("Every Data Report node must contribute to Data output. Disconnected: " + disconnected.join(", "));
  return { outputFields: structuredClone(outputFields), nodeFields: Object.fromEntries(resolver.resolved) };
}
function validateCompleteDataReportGraph(graph, resources3, sourceConditionFields) {
  return resolveGraph(graph, graphSchemas(resources3), sourceConditionFields);
}
function prepareCompleteDataReportGraph(input2, resources3, sourceConditionFields, throughNodeId) {
  const resource8 = structuredClone(input2), schemas = graphSchemas(resources3), resolver = new GraphResolver(resource8, sourceConditionFields), visiting = /* @__PURE__ */ new Set();
  const prepare = (id11) => {
    if (resolver.resolved.has(id11))
      return;
    if (visiting.has(id11))
      fail("Data Report graph must be acyclic.");
    visiting.add(id11);
    const node3 = resolver.byId.get(id11);
    if (!node3)
      fail(`Unknown upstream Data Report component '${id11}'.`);
    const index3 = resource8.childshapes.indexOf(node3);
    if (node3.stencil.id === "SequenceFlow") {
      schemas.component(node3, index3);
      visiting.delete(id11);
      return;
    }
    const sources2 = resolver.incoming.get(id11) ?? [];
    for (const source3 of sources2)
      prepare(source3);
    const p = node3.properties, type3 = node3.stencil.id;
    if (type3 === "map" && sources2.length === 1 && Array.isArray(p.fields)) {
      const upstream = resolver.resolved.get(sources2[0]);
      p.fields = p.fields.map((field3, fieldIndex) => {
        if (field3.type === "calculated")
          return field3;
        const original = upstream.find((f) => f.id === field3.id);
        if (!original)
          fail(`Component '${id11}' (${type3}), /childshapes/${index3}/properties/fields/${fieldIndex}/id: inherited field '${field3.id}' is not emitted by its upstream component.`);
        const inherited = inherit(original);
        if (Object.hasOwn(field3, "name"))
          inherited.name = field3.name;
        return inherited;
      });
    }
    if (type3 === "append" && Array.isArray(p.fields)) {
      const upstream = sources2.map((source3) => resolver.resolved.get(source3));
      deriveLineage(p.fields, sources2, upstream);
      const inherited = appendFields(p.fields, sources2, upstream);
      p.fields.forEach((field3, index4) => {
        field3.type = dataReportControlType(inherited[index4]);
      });
    } else if (type3 === "group" || type3 === "distinct") {
      const upstream = sources2.map((source3) => resolver.resolved.get(source3));
      for (const fields2 of type3 === "group" ? [p.groups, p.metrics] : [p.dimensions])
        deriveLineage(fields2, sources2, upstream);
    }
    schemas.component(node3, index3);
    resolver.resolve(id11);
    visiting.delete(id11);
  };
  if (throughNodeId !== void 0) {
    prepare(throughNodeId);
    return { resource: resource8, graph: { outputFields: structuredClone(resolver.resolved.get(throughNodeId)), nodeFields: Object.fromEntries(resolver.resolved) } };
  }
  for (const id11 of resolver.byId.keys())
    prepare(id11);
  return { resource: resource8, graph: resolveGraph(resource8, schemas, sourceConditionFields) };
}
function validateDataReportSourceSuccessors(graph) {
  const byId = new Map(graph.childshapes.map((shape2) => [shape2.id, shape2]));
  for (const flow of graph.childshapes.filter((shape2) => shape2.stencil.id === "SequenceFlow")) {
    const source3 = byId.get(text2(flow.source, "id")), target6 = byId.get(text2(flow.target, "id"));
    if (source3.stencil.id !== "input")
      continue;
    if (target6.stencil.id === "filter")
      fail("Data Source cannot connect directly to Data Filter; put source-field predicates in Data Source conditions.");
    if (target6.stencil.id === "map" && !target6.properties.fields.some((f) => f.type === "calculated"))
      fail("Field Settings directly after Data Source must contain at least one calculated field; inherited-only selection is not allowed there.");
  }
}

// dist/core/domains/form-report/errors.js
var FormReportValidationError = class extends Error {
};

// dist/core/domains/form-report/settings.js
var object3 = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
var read = (v, key2) => object3(v) ? Object.entries(v).find(([k]) => k.toLowerCase() === key2.toLowerCase() && typeof v[k] === "string")?.[1] : void 0;
var system = {
  FormID: ["Form ID", "input", true, null],
  TrackingNo: ["Tracking No.", "input", false, null],
  RequestTitle: ["Request title", "input", false, null],
  EmployeeNo: ["Employee No.", "input", false, null],
  Applicant: ["Applicant", "identity-picker", false, { multiple: false }],
  Submitter: ["Submitter", "identity-picker", false, { multiple: false }],
  LineManager: ["Line Manager", "identity-picker", false, { multiple: false }],
  Department: ["Department", "organization-picker", false, { multiple: false, treeselect: true }],
  Submitted: ["Submission Date", "datepicker", false, { showtime: true, dateformat: "0" }],
  LastModified: ["Modified Time", "datepicker", false, { showtime: true, dateformat: "0" }],
  Status: ["Flow status", "radio", false, { displayStyle: "dropdown", choices: ["In process", "Completed", "Rejected", "Error", "Recalled", "Canceled"] }]
};
function normalizeFormReportSystemSettings(input2) {
  const settings3 = structuredClone(input2);
  if (!Array.isArray(settings3.Fields))
    return settings3;
  for (const field3 of settings3.Fields) {
    if (!object3(field3))
      continue;
    const key2 = typeof field3.Key === "string" ? field3.Key : void 0;
    if (key2 && Object.hasOwn(system, key2)) {
      const [name, type3, required12, rules3] = system[key2];
      Object.assign(field3, {
        Name: name,
        Label: typeof field3.Label === "string" && field3.Label.trim() ? field3.Label : name,
        ID: key2,
        Key: key2,
        Type: type3,
        IsSystem: true,
        Required: required12,
        PropName: "",
        L_Type: type3,
        Rules: structuredClone(rules3),
        Error: {}
      });
    }
  }
  return settings3;
}
function normalizeFormReportSourceSettings(input2, variables6) {
  const settings3 = structuredClone(input2);
  if (!Array.isArray(settings3.Fields))
    return settings3;
  for (const field3 of settings3.Fields) {
    if (!object3(field3))
      continue;
    const key2 = typeof field3.Key === "string" ? field3.Key : void 0;
    if (!variables6 || key2 && Object.hasOwn(system, key2))
      continue;
    const basic = variables6.basic ?? [], refs2 = variables6.listref ?? [], id11 = typeof field3.ID === "string" ? field3.ID : void 0;
    const variable5 = basic.find((v) => read(v, "id") === id11) ?? basic.find((v) => {
      const variableId2 = read(v, "id") ?? "";
      return key2 === "v_" + variableId2 || key2 === "vlist_" + variableId2 || key2?.startsWith("vlist_" + variableId2 + "_");
    });
    if (!variable5)
      throw new FormReportValidationError(`Report field '${key2 ?? id11 ?? "<unknown>"}' does not match an authoritative Workflow variable.`);
    const required12 = (v, property7) => read(v, property7) ?? (() => {
      throw new FormReportValidationError(`Workflow metadata property '${property7}' is required.`);
    })();
    const variableId = required12(variable5, "id"), propertyName2 = typeof field3.PropName === "string" ? field3.PropName : "";
    let name = required12(variable5, "name"), type3 = required12(variable5, "type");
    if (propertyName2) {
      if (type3 !== "list" || typeof variable5.value !== "string")
        throw new FormReportValidationError(`Report field '${key2 ?? propertyName2}' specifies PropName but its source is not a Workflow list variable.`);
      const child2 = refs2.filter((ref) => read(ref, "id") === variable5.value).flatMap((ref) => ref.fields ?? []).find((v) => read(v, "id") === propertyName2);
      if (!child2)
        throw new FormReportValidationError(`Report field '${key2 ?? propertyName2}' does not match an authoritative Workflow list child.`);
      name = required12(child2, "name");
      type3 = required12(child2, "type");
      field3.Key = `vlist_${variableId}_${propertyName2}`;
    } else
      field3.Key = type3 === "list" ? "vlist_" + variableId : "v_" + variableId;
    Object.assign(field3, {
      Name: name,
      Label: typeof field3.Label === "string" && field3.Label.trim() ? field3.Label : name,
      ID: variableId,
      Type: type3,
      IsSystem: false,
      Required: false,
      PropName: propertyName2,
      Error: {}
    });
    if (type3 === "img") {
      field3.L_Type = "icon-upload";
      field3.Rules = null;
    }
  }
  for (const field3 of settings3.Fields)
    if (object3(field3) && ["input_number", "currency", "percent"].includes(field3.L_Type) && object3(field3.Rules))
      normalizeReportRoundedTo(field3.Rules);
  return settings3;
}
function normalizeCompleteFormReportSettings(input2, variables6) {
  return normalizeFormReportSourceSettings(normalizeFormReportSystemSettings(input2), variables6);
}
function normalizeReportRoundedTo(rules3) {
  const value3 = rules3["rounded-to"];
  if (value3 == null)
    return;
  const number3 = typeof value3 === "number" && Number.isInteger(value3) ? value3 : typeof value3 === "string" && /^\d+$/.test(value3) ? Number(value3) : NaN;
  if (!Number.isInteger(number3) || number3 < 0 || number3 > 10)
    throw new FormReportValidationError("rules.rounded-to must be a string or number from 0 to 10. (Parameter 'rules.rounded-to')");
  rules3["rounded-to"] = String(number3);
}
function formReportBackingRules(field3, fieldType2) {
  if (!object3(field3.Rules) || fieldType2 === "textarea" && field3.Type === "list")
    return {};
  const rules3 = structuredClone(field3.Rules);
  if (fieldType2 && ["input_number", "currency", "percent"].includes(fieldType2))
    normalizeReportRoundedTo(rules3);
  if (fieldType2 === "currency" && Object.hasOwn(rules3, "")) {
    delete rules3[""];
    rules3.displayFormat = "symbol";
  }
  if (fieldType2 === "organization-picker" && Object.hasOwn(rules3, "treeselect")) {
    rules3["metadata-treeselect"] = rules3.treeselect;
    delete rules3.treeselect;
  }
  return rules3;
}
function validateCompleteFormReportSettings(settings3, resources3) {
  const schema4 = JSON.parse(requireFixedResource(resources3, "schemas/workflow/formreport/schema.json", "Schema").content);
  const fields2 = JSON.parse(requireFixedResource(resources3, "schemas/workflow/formreport/fields/schema.json", "Schema").content);
  const filters = JSON.parse(requireFixedResource(resources3, "schemas/workflow/formreport/filters/schema.json", "Schema").content);
  const root2 = { ...schema4, $ref: "#/$defs/formReportSettings" };
  delete root2.properties;
  delete root2.required;
  delete root2.additionalProperties;
  return compileJsonSchema(root2, { references: { "fields/schema.json": fields2, "filters/schema.json": filters } }).evaluate(settings3);
}
function guidHex(value3) {
  value3 = value3.trim();
  if (/^[a-f0-9]{32}$/i.test(value3))
    return value3.toLowerCase();
  const dashed = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
  if (dashed.test(value3))
    return value3.replace(/-/g, "").toLowerCase();
  if ((value3.startsWith("{") && value3.endsWith("}") || value3.startsWith("(") && value3.endsWith(")")) && dashed.test(value3.slice(1, -1)))
    return value3.slice(1, -1).replace(/-/g, "").toLowerCase();
  const parts2 = /^\{0x([a-f0-9]+),0x([a-f0-9]+),0x([a-f0-9]+),\{0x([a-f0-9]+),0x([a-f0-9]+),0x([a-f0-9]+),0x([a-f0-9]+),0x([a-f0-9]+),0x([a-f0-9]+),0x([a-f0-9]+),0x([a-f0-9]+)\}\}$/i.exec(value3.replace(/\s/g, ""));
  if (!parts2)
    return void 0;
  const widths = [8, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2], result3 = [];
  for (const [index3, part3] of parts2.slice(1).entries()) {
    const canonical = BigInt("0x" + part3).toString(16);
    if (canonical.length > widths[index3])
      return void 0;
    result3.push(canonical.padStart(widths[index3], "0"));
  }
  return result3.join("");
}
function normalizeFormReportFilterKeys(settings3, nextGuid) {
  const result3 = structuredClone(settings3), used = /* @__PURE__ */ new Set();
  const visit3 = (conditions) => {
    for (const condition of conditions)
      if (object3(condition)) {
        if (condition.key == null || typeof condition.key === "string") {
          let id11 = typeof condition.key === "string" ? guidHex(condition.key) : void 0;
          if (!id11 || used.has(id11)) {
            do {
              id11 = guidHex(nextGuid());
              if (!id11)
                throw new Error("The ID allocator must return a valid GUID.");
            } while (used.has(id11));
          }
          used.add(id11);
          condition.key = `${id11.slice(0, 8)}-${id11.slice(8, 12)}-${id11.slice(12, 16)}-${id11.slice(16, 20)}-${id11.slice(20)}`;
        }
        if (Array.isArray(condition.conditions))
          visit3(condition.conditions);
      }
  };
  if (Array.isArray(result3.Filters))
    visit3(result3.Filters);
  return result3;
}

// dist/core/domains/report/backing-list.js
function createReportListInfo(reportId, name, description, reportType, allowViewDetails = true, existing) {
  return existing ? { ...structuredClone(existing), Title: name.trim(), Description: description.trim(), IsVerRecord: false, HasComment: false, IsItemPerm: true } : {
    ListID: reportId,
    Title: name.trim(),
    Description: description.trim(),
    Status: 1,
    Flags: 1,
    Type: reportType,
    LayoutView: { isViewDetail: allowViewDetails, isExport: true },
    IsVerRecord: false,
    HasComment: false,
    IsItemPerm: true
  };
}
function createReportTitle(nextId, internalName, displayName, rules3) {
  return {
    Type: "input",
    DisplayName: displayName,
    FieldID: int64(nextId()),
    FieldName: "Title",
    FieldType: "Text",
    FieldIndex: 0,
    InternalName: internalName,
    IsFilter: false,
    IsSystem: true,
    IsUnique: false,
    Status: 1,
    Rules: structuredClone(rules3 ?? {})
  };
}
function createReportBackingFields(nextId, title, outputs, existingFields) {
  const created = [structuredClone(title)];
  for (const output2 of outputs) {
    if (output2.internalName === title.InternalName) {
      created[0] = { ...created[0], Type: output2.type, DisplayName: output2.displayName, Rules: structuredClone(output2.rules ?? {}) };
      continue;
    }
    const existing = existingFields?.find((f) => f.InternalName === output2.internalName);
    if (existing) {
      created.push({
        ...structuredClone(existing),
        Type: output2.type,
        DisplayName: output2.displayName,
        FieldType: output2.fieldType,
        IsFilter: false,
        IsSystem: false,
        IsUnique: false,
        Status: 1,
        Rules: structuredClone(output2.rules ?? {})
      });
      continue;
    }
    const allocated = [...created, ...existingFields ?? []].filter((field3, i, all) => all.findIndex((f) => f.FieldID === field3.FieldID) === i);
    created.push(allocateReportBackingField(nextId, output2, allocated));
  }
  return created;
}
function allocateReportBackingField(nextId, output2, allocated) {
  const index3 = nextFieldIndex(allocated, output2.fieldType);
  return {
    Type: output2.type,
    DisplayName: output2.displayName,
    FieldID: int64(nextId()),
    FieldName: output2.fieldType + index3,
    FieldType: output2.fieldType,
    FieldIndex: index3,
    InternalName: output2.internalName,
    IsFilter: false,
    IsSystem: false,
    IsUnique: false,
    Status: 1,
    Rules: structuredClone(output2.rules ?? {})
  };
}
function reportStorageType(type3, dataReport = true) {
  return ["input_number", "currency", "percent"].includes(type3) ? "Decimal" : ["datepicker", "time", ...dataReport ? ["datetime"] : []].includes(type3) ? "Datetime" : ["switch", ...dataReport ? ["boolean"] : []].includes(type3) ? "Bit" : type3 === "metadata" ? "Bigint" : "Text";
}
function createCompleteFormReportFields(nextId, settings3, existingFields) {
  const requestTitle = settings3.Fields.find((f) => f.Key === "RequestTitle"), existingTitle = existingFields?.find((f) => f.FieldName === "Title");
  const title = existingTitle ? {
    ...structuredClone(existingTitle),
    DisplayName: requestTitle?.Label ?? existingTitle.DisplayName,
    Rules: requestTitle ? formReportBackingRules(requestTitle) : existingTitle.Rules
  } : createReportTitle(nextId, "RequestTitle", requestTitle?.Label ?? "Request title", requestTitle ? formReportBackingRules(requestTitle) : {});
  return createReportBackingFields(nextId, title, settings3.Fields.filter((f) => f.Key !== "RequestTitle").map((f) => ({
    internalName: f.Key,
    displayName: f.Label,
    type: f.L_Type,
    fieldType: reportStorageType(f.L_Type, false),
    rules: formReportBackingRules(f, f.L_Type)
  })), existingFields);
}
function dataReportRules(controlType2, rules3) {
  if (!rules3 || typeof rules3 !== "object" || Array.isArray(rules3))
    return {};
  const normalized = structuredClone(rules3);
  if (controlType2 === "datepicker" && Object.hasOwn(normalized, "showTime")) {
    normalized.showtime = normalized.showTime;
    delete normalized.showTime;
  }
  return normalized;
}
function createCompleteDataReportFields(nextId, outputFields, existingFields) {
  const existingTitle = existingFields?.find((f) => f.FieldName === "Title");
  const titleOutput = existingTitle ? outputFields.find((f) => f.id === existingTitle.InternalName) : outputFields.find((f) => dataReportControlType(f) === "input");
  const title = existingTitle ?? createReportTitle(nextId, titleOutput?.id ?? "RequestTitle", titleOutput?.name ?? "Request title", titleOutput ? dataReportRules("input", titleOutput.rules) : {});
  const created = createReportBackingFields(nextId, title, outputFields.map((output2) => ({
    internalName: output2.id,
    displayName: output2.name,
    type: dataReportControlType(output2),
    fieldType: reportStorageType(dataReportControlType(output2)),
    rules: dataReportRules(dataReportControlType(output2), output2.rules)
  })), existingFields);
  return titleOutput ? outputFields.map((output2) => created.find((f) => f.InternalName === output2.id)) : created;
}
function validateCompleteDataReportBackingFields(fields2, output2, isCreate) {
  const fail12 = (message2) => {
    throw new DataReportValidationError(message2);
  };
  const titles = fields2.filter((f) => f.FieldName === "Title");
  if (titles.length > 1)
    fail12("Sequence contains more than one matching element");
  const title = titles[0];
  if (!title)
    return fail12("Data Report backing fields must include Title.");
  const expected2 = [...output2.map((f) => f.id), ...title.InternalName === "RequestTitle" ? ["RequestTitle"] : []].sort(), actual = fields2.map((f) => f.InternalName).sort();
  if (expected2.length !== actual.length || expected2.some((id11, i) => id11 !== actual[i]))
    fail12("Data Report output fields do not match the backing List fields.");
  if (!title.IsSystem || title.Type !== "input" || title.FieldType !== "Text")
    fail12("Data Report Title must be a system single-line text field.");
  if (isCreate && title.InternalName !== (output2.find((f) => dataReportControlType(f) === "input")?.id ?? "RequestTitle"))
    fail12("Data Report Title must bind to the first single-line output, or remain separate when none exists.");
  const allocated = [{ FieldType: "Text", FieldIndex: 0, IsSystem: true, FieldName: "Title" }];
  for (const column2 of output2) {
    const field3 = fields2.find((f) => f.InternalName === column2.id), storage = reportStorageType(dataReportControlType(column2));
    if (field3.Type !== dataReportControlType(column2) || field3.FieldType !== storage || field3.DisplayName !== column2.name)
      fail12(`Data Report backing field '${column2.id}' has a different name or type from its graph output.`);
    if (!isCreate || field3.FieldName === "Title")
      continue;
    const index3 = nextFieldIndex(allocated, storage), name = storage + index3;
    if (field3.FieldName !== name || field3.FieldIndex !== index3 || field3.IsSystem)
      fail12(`Data Report backing field '${column2.id}' must bind to '${name}' in graph output order.`);
    allocated.push({ FieldType: storage, FieldIndex: index3, IsSystem: false, FieldName: name });
  }
}

// dist/core/domains/data-report/data-report.js
var DATA_REPORT_RESOURCE_PATHS = ["schemas/datareport/schema.json", ...DATA_REPORT_GRAPH_REQUIREMENTS];
deepFreeze(DATA_REPORT_RESOURCE_PATHS);
var DATA_REPORT_RESOURCE_REQUIREMENTS = deepFreeze(DATA_REPORT_RESOURCE_PATHS.map((path) => [path, "Schema"]));
function validateDataReportResources(resources3) {
  requireFixedResources(resources3, DATA_REPORT_RESOURCE_REQUIREMENTS);
  requireValue(resources3.length === DATA_REPORT_RESOURCE_REQUIREMENTS.length, "DataReportResourceSetMismatch", "resources");
}
var equal = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
function identifier(id11, prefix4, legacy) {
  const value3 = text(id11, "graph/id");
  requireValue(value3.startsWith(prefix4) && value3.length > 2, "DataReportIdentityInvalid", "graph/id");
  if (!legacy)
    int64(value3.slice(2), "graph/id");
}
function binding(target6) {
  exact(target6, ["applicationId", "listSetId", "reportId"], [], "target");
  Object.values(target6).forEach((id11) => int64(id11));
}
var graphStorageTypes = /* @__PURE__ */ new Map([
  ["input", "Text"],
  ["input_number", "Decimal"],
  ["lookup", "Text"],
  ["radio", "Text"],
  ["datepicker", "Datetime"]
]);
function dataReportGraphStorageType(type3) {
  return graphStorageTypes.get(type3);
}
function validateDataReportSource(source3, target6) {
  validateSource(source3, target6, "report");
}
function validateDataReportGraphSource(source3, target6) {
  validateSource(source3, target6, "graph");
}
var dashboardChartFieldTypes = /* @__PURE__ */ new Map([
  ["currency", "Decimal"],
  ["percent", "Decimal"],
  ["rate", "Decimal"],
  ["organization-picker", "Text"],
  ["identity-picker", "Text"],
  ["textarea", "Text"],
  ["switch", "Bit"]
]);
var calculatedFieldTypes = /* @__PURE__ */ new Map([
  ["input", { controlType: "input", storageType: "Text" }],
  ["text", { controlType: "input", storageType: "Text" }],
  ["number", { controlType: "input_number", storageType: "Decimal" }],
  ["currency", { controlType: "currency", storageType: "Decimal" }],
  ["datetime", { controlType: "datepicker", storageType: "Datetime" }],
  ["boolean", { controlType: "switch", storageType: "Bit" }]
]);
function dataReportCalculatedSourceType(field3) {
  if (field3.Type !== "calculated-column" || typeof field3.Rules !== "string")
    return void 0;
  try {
    return calculatedFieldTypes.get(JSON.parse(field3.Rules)?.calculated_result?.type);
  } catch {
    return void 0;
  }
}
function isActiveDataReportSourceField(field3) {
  return field3.Status === 1 || field3.Type === "calculated-column" && field3.Status === 3;
}
var dashboardSystemFields = /* @__PURE__ */ new Map([
  ["-1", ["ListDataID", "input", "Bigint"]],
  ["-2", ["CreatedBy", "identity-picker", "Bigint"]],
  ["-3", ["ModifiedBy", "identity-picker", "Bigint"]],
  ["-4", ["Created", "datepicker", "Datetime"]],
  ["-5", ["Modified", "datepicker", "Datetime"]]
]);
function isDashboardSystemField(field3) {
  const spec = typeof field3.FieldID === "string" && dashboardSystemFields.get(field3.FieldID);
  return !!spec && field3.ListID === "0" && field3.FieldIndex === 0 && field3.Status === 2 && field3.FieldName === spec[0] && field3.InternalName === spec[0] && field3.Type === spec[1] && field3.FieldType === spec[2];
}
function dashboardStorageType(field3) {
  return dataReportGraphStorageType(field3.Type) ?? dataReportCalculatedSourceType(field3)?.storageType ?? dashboardChartFieldTypes.get(String(field3.Type));
}
function validateDashboardChartSource(source3, target6) {
  validateSource(source3, target6, "dashboard-chart");
}
function validateDashboardTableSource(source3, target6) {
  validateSource(source3, target6, "dashboard-table");
}
function validateSource(source3, target6, mode) {
  assertJson(source3);
  object(source3, "source");
  exact(target6, ["applicationId", "listSetId"], ["reportId"], "target");
  Object.values(target6).forEach((id11) => int64(id11));
  exact(source3, ["kind", "applicationId", "listSetId", "appId", "listId", "listType", "proof", "schemaHash", "fields"], ["conditionFieldNames"], "source");
  int64(source3.listId);
  sha256(source3.schemaHash);
  requireValue(source3.kind === "DataReportSource" && source3.applicationId === target6.applicationId && source3.listSetId === target6.listSetId && source3.listId !== target6.reportId && Number.isInteger(source3.listType) && source3.listType >= -2147483648 && source3.listType <= 2147483647 && Number.isInteger(source3.appId) && source3.appId > 0 && source3.appId <= 999 && ["OfflineFixture", "McpListMetadata"].includes(source3.proof) && Array.isArray(source3.fields) && source3.fields.length > 0, "DataReportSourceMismatch", "source");
  const schemaHash = source3.schemaHash;
  if (source3.conditionFieldNames !== void 0)
    requireValue(mode === "graph" && Array.isArray(source3.conditionFieldNames) && source3.conditionFieldNames.every((name) => typeof name === "string" && name.length > 0) && new Set(source3.conditionFieldNames).size === source3.conditionFieldNames.length && source3.fields.every((field3) => source3.conditionFieldNames.includes(field3.FieldName)), "DataReportSourceMismatch", "source/conditionFieldNames");
  const material = {
    applicationId: source3.applicationId,
    listSetId: source3.listSetId,
    appId: source3.appId,
    listId: source3.listId,
    listType: source3.listType,
    fields: source3.fields,
    ...source3.conditionFieldNames === void 0 ? {} : { conditionFieldNames: source3.conditionFieldNames }
  };
  requireValue(contentDigest(canonicalJson(material)) === schemaHash, "DataReportSourceHashMismatch", "source/schemaHash");
  const ids = /* @__PURE__ */ new Set(), names3 = /* @__PURE__ */ new Set(), internal = /* @__PURE__ */ new Set();
  for (const f of source3.fields) {
    exact(f, ["FieldID", "ListID", "FieldName", "FieldType", "FieldIndex", "InternalName", "DisplayName", "Type", "Rules", "Status"], [], "source/field");
    text(f.InternalName, "InternalName");
    text(f.DisplayName, "DisplayName");
    object(JSON.parse(f.Rules), "Rules");
    const system2 = (mode === "dashboard-table" || mode === "dashboard-chart" || mode === "graph" && f.FieldID === "-1") && isDashboardSystemField(f);
    if (!system2)
      int64(f.FieldID);
    const fieldType2 = mode === "dashboard-chart" || mode === "dashboard-table" ? dashboardStorageType(f) : mode === "graph" ? dataReportGraphStorageType(f.Type) ?? dataReportCalculatedSourceType(f)?.storageType : f.Type === "input" ? "Text" : f.Type === "input_number" ? "Decimal" : void 0;
    const title = mode !== "report" && f.FieldName === "Title" && f.InternalName === "Title" && f.Type === "input";
    const active = mode === "report" ? f.Status === 1 : isActiveDataReportSourceField(f);
    const physical = f.ListID === source3.listId && active && fieldType2 !== void 0 && f.FieldType === fieldType2 && Number.isInteger(f.FieldIndex) && (f.FieldIndex > 0 || mode === "dashboard-table" && title && f.FieldIndex === 0) && (title || f.FieldName === f.FieldType + f.FieldIndex);
    requireValue((system2 || physical) && !ids.has(f.FieldID) && !names3.has(f.FieldName) && !internal.has(f.InternalName), "DataReportSourceFieldInvalid", "source/field");
    ids.add(f.FieldID);
    names3.add(f.FieldName);
    internal.add(f.InternalName);
  }
}
function validateDataReportGraph(graph, source3, legacy = false) {
  object(source3, "source");
  validateDataReportSource(source3, { applicationId: source3.applicationId, listSetId: source3.listSetId });
  assertJson(graph);
  object(graph, "graph");
  requireValue(Array.isArray(graph.childshapes) && ["normal", "rounded", "smooth"].includes(graph.lineType), "DataReportGraphInvalid", "graph");
  if (!legacy)
    exact(graph, ["childshapes", "lineType"], [], "graph");
  const ids = /* @__PURE__ */ new Map();
  for (const n3 of graph.childshapes) {
    object(n3, "node");
    object(n3.stencil, "stencil");
    object(n3.properties, "properties");
    identifier(n3.id, "s_", legacy);
    requireValue(!ids.has(n3.id), "DuplicateDataReportNode", n3.id);
    if (!legacy)
      exact(n3.stencil, ["id"], [], "stencil");
    requireValue(["input", "map", "output", "SequenceFlow"].includes(n3.stencil.id), "DataReportOperationNotMigrated", n3.id);
    ids.set(n3.id, n3);
    if (!legacy)
      exact(n3, n3.stencil.id === "SequenceFlow" ? ["id", "stencil", "properties", "source", "target"] : ["id", "stencil", "properties", "position", "incoming", "outgoing"], n3.stencil.id === "SequenceFlow" ? ["vertices"] : [], "node");
    text(n3.properties.name, "name");
    requireValue(typeof n3.properties.desc === "string", "DataReportGraphInvalid", "desc");
  }
  const nodes2 = graph.childshapes.filter((n3) => n3.stencil.id !== "SequenceFlow");
  const flows = graph.childshapes.filter((n3) => n3.stencil.id === "SequenceFlow");
  const inputs = nodes2.filter((n3) => n3.stencil.id === "input");
  requireValue(inputs.length === 1 && nodes2.filter((n3) => n3.stencil.id === "output").length === 1 && nodes2.some((n3) => n3.stencil.id === "map"), "DataReportTerminalsInvalid", "graph");
  const nodeReference2 = (ref) => {
    object(ref, "reference");
    if (!legacy)
      exact(ref, ["id"], [], "reference");
    const n3 = ids.get(ref.id);
    requireValue(n3 && n3.stencil.id !== "SequenceFlow", "DanglingDataReportFlow", "reference");
    return n3;
  };
  const pairs = /* @__PURE__ */ new Set();
  for (const f of flows) {
    const from = nodeReference2(f.source), to = nodeReference2(f.target), pair = JSON.stringify([from.id, to.id]);
    requireValue(from.id !== to.id && from.stencil.id !== "output" && to.stencil.id !== "input" && !pairs.has(pair) && !(from.stencil.id === "input" && to.stencil.id === "output") && f.properties.linetype === graph.lineType, "IllegalDataReportFlow", f.id);
    pairs.add(pair);
    if (!legacy)
      exact(f.properties, ["name", "desc", "linetype"], [], "flow/properties");
    for (const v of f.vertices ?? []) {
      exact(v, ["x", "y"], [], "vertex");
      requireValue(typeof v.x === "number" && typeof v.y === "number", "DataReportPositionInvalid", "vertex");
    }
  }
  for (const n3 of nodes2) {
    requireValue(typeof n3.position?.x === "number" && typeof n3.position.y === "number", "DataReportPositionInvalid", n3.id);
    if (!legacy)
      exact(n3.position, ["x", "y"], [], "position");
    for (const direction of ["incoming", "outgoing"]) {
      const refs2 = n3[direction];
      requireValue(Array.isArray(refs2), "DataReportReferencesInvalid", n3.id);
      refs2.forEach((r) => object(r, "reference"));
      if (!legacy)
        refs2.forEach((r) => exact(r, ["id"], [], "reference"));
      const actual = refs2.map((r) => r.id), expected2 = flows.filter((f) => (direction === "incoming" ? f.target : f.source).id === n3.id).map((f) => f.id);
      requireValue(new Set(actual).size === actual.length && actual.length === expected2.length && expected2.every((id11) => actual.includes(id11)), "NonReciprocalDataReportFlow", n3.id);
    }
    requireValue(n3.stencil.id === "input" ? !n3.incoming.length && n3.outgoing.length > 0 : n3.stencil.id === "output" ? n3.incoming.length === 1 && !n3.outgoing.length : n3.incoming.length === 1 && n3.outgoing.length > 0, "DataReportDependenciesInvalid", n3.id);
  }
  validateDirectedAcyclicGraph({ nodes: nodes2.map((n3) => n3.id), roots: [inputs[0].id], edges: flows.map((f) => ({ source: f.source.id, target: f.target.id })) }, { cycle: "DataReportCycle", unreachable: "DataReportDisconnected", path: "graph" });
  const resolved = /* @__PURE__ */ new Map(), created = /* @__PURE__ */ new Set();
  const resolve3 = (node3) => {
    if (resolved.has(node3.id))
      return resolved.get(node3.id);
    let fields2;
    if (node3.stencil.id === "input") {
      const p = node3.properties;
      if (!legacy)
        exact(p, ["name", "desc", "appId", "listSetId", "listId", "fields", "conditions"], [], "input/properties");
      requireValue(p.appId === source3.appId && p.listSetId === source3.listSetId && p.listId === source3.listId && Array.isArray(p.conditions) && p.conditions.length === 0 && Array.isArray(p.fields) && p.fields.length > 0, "DataReportSourceBindingInvalid", node3.id);
      fields2 = p.fields.map((f) => {
        object(f, "input/field");
        if (!legacy)
          exact(f, ["id", "fieldName", "name", "type", "source"], [], "input/field");
        identifier(f.id, "f_", legacy);
        const found = source3.fields.filter((s) => s.FieldName === f.fieldName);
        requireValue(found.length === 1 && found[0].Type === f.type && found[0].DisplayName === f.name && f.source === node3.id + "#" + f.id && !created.has(f.id), "DataReportSourceFieldMismatch", f.id);
        created.add(f.id);
        return { id: f.id, name: f.name, controlType: f.type, rules: {}, sourceFieldId: found[0].FieldID };
      });
    } else {
      const upstreamNode = nodeReference2(flows.find((f) => f.target.id === node3.id).source), upstream = resolve3(upstreamNode);
      if (node3.stencil.id === "output") {
        if (!legacy)
          exact(node3.properties, ["name", "desc"], [], "output/properties");
        fields2 = upstream;
      } else {
        const p = node3.properties;
        if (!legacy)
          exact(p, ["name", "desc", "fields"], [], "map/properties");
        requireValue(Array.isArray(p.fields), "DataReportMapRequiresCalculation", node3.id);
        p.fields.forEach((f) => object(f, "map/field"));
        requireValue(Array.isArray(p.fields) && p.fields.length > 0 && (upstreamNode.stencil.id !== "input" || p.fields.some((f) => f.type === "calculated")), "DataReportMapRequiresCalculation", node3.id);
        fields2 = p.fields.map((f) => {
          identifier(f.id, "f_", legacy);
          text(f.name, "field/name");
          if (f.type === "calculated") {
            const c = f;
            object(c.rules, "rules");
            object(c.rules.calculated_result, "result");
            if (!legacy)
              exact(c, ["id", "name", "type", "source", "rules"], [], "calculated");
            if (!legacy) {
              exact(c.rules, ["calculated_result", "calculated"], [], "rules");
              exact(c.rules.calculated_result, ["type", "attrs"], [], "result");
            }
            requireValue(Array.isArray(c.rules.calculated) && c.rules.calculated.length === 1 && equal(c.rules.calculated_result.attrs, {}), "DataReportExpressionNotMigrated", c.id);
            const expr = c.rules.calculated[0];
            object(expr, "expression");
            if (!legacy)
              exact(expr, ["id", "exprType", "type", "name"], [], "expression");
            const origin2 = upstream.find((u) => u.id === expr.id);
            requireValue(origin2 && expr.exprType === "list_field" && expr.type === "expr" && expr.name === origin2.name && c.rules.calculated_result.type === (origin2.controlType === "input" ? "input" : "number") && c.source === node3.id + "#" + c.id && !created.has(c.id), "DataReportExpressionReferenceInvalid", c.id);
            created.add(c.id);
            return { ...origin2, id: c.id, name: c.name, rules: {} };
          }
          if (!legacy)
            exact(f, ["id", "name", "type", "source"], ["fieldName"], "inherited");
          const origin = upstream.find((u) => u.id === f.id), prior = upstreamNode.properties.fields.find((u) => u.id === f.id);
          requireValue(origin && prior && f.type === origin.controlType && f.source === prior.source && (f.fieldName === void 0 || f.fieldName === prior.fieldName), "DataReportInheritedFieldInvalid", f.id);
          return { ...origin, name: f.name };
        });
      }
    }
    requireValue(new Set(fields2.map((f) => f.id)).size === fields2.length && new Set(fields2.map((f) => f.name.toLowerCase())).size === fields2.length, "DuplicateDataReportOutput", node3.id);
    resolved.set(node3.id, fields2);
    return fields2;
  };
  const result3 = resolve3(nodes2.find((n3) => n3.stencil.id === "output"));
  requireValue(resolved.size === nodes2.length, "DataReportDisconnected", "graph");
  return result3;
}
function matrix(definition2, source3, outputs) {
  const graph = JSON.parse(definition2.datareport.Resource), input2 = graph.childshapes.find((n3) => n3.stencil.id === "input");
  return outputs.map((o) => {
    const s = source3.fields.find((f) => f.FieldID === o.sourceFieldId), component3 = input2.properties.fields.find((f) => f.fieldName === s.FieldName), target6 = definition2.fields.find((f) => f.InternalName === o.id);
    return {
      sourceListId: source3.listId,
      sourceFieldId: s.FieldID,
      sourceFieldName: s.FieldName,
      componentFieldId: component3.id,
      outputFieldId: o.id,
      targetReportId: definition2.datareport.ID,
      targetFieldId: target6.FieldID,
      targetFieldName: target6.FieldName,
      operation: component3.id === o.id ? "Inherited" : "IdentityExpression"
    };
  });
}
function validateDataReport(definition2, target6, source3, resources3, baseline) {
  assertJson(definition2);
  object(definition2, "definition");
  validateDataReportSource(source3, target6);
  validateDataReportResources(resources3);
  const schema4 = JSON.parse(requireFixedResource(resources3, DATA_REPORT_RESOURCE_PATHS[0], "Schema").content);
  const previous = baseline;
  if (previous !== void 0)
    assertJson(previous);
  compileJsonSchema(schema4).validate(definition2, previous);
  binding(target6);
  const d = definition2.datareport, l = definition2.listInfo;
  object(d, "datareport");
  object(l, "listInfo");
  requireValue(Number.isInteger(d.Status) && Number.isInteger(l.Status) && Number.isInteger(l.Flags) && typeof l.IsVerRecord === "boolean" && typeof l.HasComment === "boolean" && l.IsItemPerm === true && Object.hasOwn(l, "LayoutView"), "DataReportIncomplete", "datareport/listInfo");
  object(d.Attr, "Attr");
  requireValue(typeof d.Attr.isExport === "boolean", "DataReportIncomplete", "Attr/isExport");
  const schedule = d.Schedules;
  object(schedule, "Schedules");
  object(schedule.Frequency, "Frequency");
  object(schedule.Notify, "Notify");
  const strings10 = (value3) => Array.isArray(value3) && value3.every((item3) => typeof item3 === "string");
  requireValue(typeof schedule.Refresh === "boolean" && typeof schedule.TimeZone === "string" && strings10(schedule.Times) && [1, 2].includes(schedule.Frequency.Type) && strings10(schedule.Frequency.Value) && typeof schedule.Notify.Admin === "boolean" && typeof schedule.Notify.EnableOther === "boolean" && strings10(schedule.Notify.Others) && (d.ScheduleTimes === void 0 || Array.isArray(d.ScheduleTimes)), "DataReportIncomplete", "Schedules");
  requireValue(d.ID === target6.reportId && l.ListID === target6.reportId && l.Type === 64 && d.Name === l.Title && d.Description === l.Description, "DataReportIdentityMismatch", "definition");
  text(d.Name, "Name");
  requireValue(typeof d.Description === "string", "DataReportIncomplete", "Description");
  if (!baseline) {
    exact(definition2, ["listInfo", "fields", "views", "datareport"], [], "definition");
    exact(l, ["ListID", "Type", "Title", "Description", "Status", "Flags", "LayoutView", "IsVerRecord", "HasComment", "IsItemPerm"], [], "listInfo");
    exact(d, ["ID", "Name", "Description", "Status", "Attr", "Schedules", "ScheduleTimes", "Resource"], [], "datareport");
    requireValue(l.Status === 1 && l.Flags === 1 && l.IsVerRecord === false && l.HasComment === false && equal(l.LayoutView, { isViewDetail: true, isExport: true }) && d.Status === 1 && equal(d.Attr, { isExport: true }) && equal(d.Schedules, { Refresh: false, TimeZone: "China Standard Time", Times: ["12:00AM"], Frequency: { Type: 1, Value: [] }, Notify: { Admin: false, EnableOther: false, Others: [] } }) && equal(d.ScheduleTimes, ["00:00:00"]), "DataReportOfflineDefaultsInvalid", "definition");
  }
  const graph = JSON.parse(d.Resource), outputs = validateDataReportGraph(graph, source3, !!baseline);
  if (!baseline || d.Resource !== baseline.datareport.Resource)
    validateCompleteDataReportGraph(graph, resources3);
  requireValue(Array.isArray(definition2.fields) && Array.isArray(definition2.views), "DataReportIncomplete", "definition");
  const seen = /* @__PURE__ */ new Set(), names3 = /* @__PURE__ */ new Set();
  for (const field3 of definition2.fields) {
    object(field3, "field");
    requireValue(Number.isInteger(field3.Status) && Number.isInteger(field3.FieldIndex) && ["IsFilter", "IsSystem", "IsUnique"].every((key2) => typeof field3[key2] === "boolean") && Object.hasOwn(field3, "Rules"), "DataReportIncomplete", "field");
    text(field3.InternalName, "field/InternalName");
    text(field3.DisplayName, "field/DisplayName");
    int64(field3.FieldID);
    requireValue(field3.FieldID !== target6.reportId && field3.FieldID !== source3.listId && !source3.fields.some((s) => s.FieldID === field3.FieldID) && (field3.ListID === void 0 || field3.ListID === target6.reportId) && !seen.has(field3.FieldID) && !names3.has(field3.FieldName), "DataReportBackingIdentityInvalid", "fields");
    seen.add(field3.FieldID);
    names3.add(field3.FieldName);
    if (!baseline) {
      exact(field3, ["FieldID", "Type", "DisplayName", "FieldName", "FieldType", "FieldIndex", "InternalName", "IsFilter", "IsSystem", "IsUnique", "Status", "Rules"], [], "field");
      requireValue(field3.Status === 1 && field3.IsFilter === false && field3.IsUnique === false && Number.isInteger(field3.FieldIndex) && (field3.FieldName === "Title" ? field3.FieldIndex === 0 : field3.FieldIndex > 0 && field3.FieldName === field3.FieldType + field3.FieldIndex && field3.IsSystem === false), "DataReportBackingFieldInvalid", "field");
    }
  }
  const title = definition2.fields.filter((f) => f.FieldName === "Title");
  requireValue(title.length === 1 && title[0].Type === "input" && title[0].FieldType === "Text" && title[0].IsSystem && (baseline ? title[0].InternalName === "RequestTitle" || outputs.some((f) => f.id === title[0].InternalName && f.controlType === "input") : title[0].InternalName === (outputs.find((f) => f.controlType === "input")?.id ?? "RequestTitle")), "DataReportTitleBindingInvalid", "fields");
  requireValue(definition2.fields.length === outputs.length + (title[0].InternalName === "RequestTitle" ? 1 : 0), "DataReportOutputMappingInvalid", "fields");
  for (const o of outputs) {
    const fs = definition2.fields.filter((f2) => f2.InternalName === o.id), f = fs[0];
    requireValue(fs.length === 1 && f && f.DisplayName === o.name && f.Type === o.controlType && f.FieldType === (o.controlType === "input" ? "Text" : "Decimal"), "DataReportOutputMappingInvalid", o.id);
    if (!baseline)
      requireValue(equal(f.Rules, o.rules), "DataReportBackingRulesInvalid", o.id);
  }
  requireValue(definition2.views.length > 0, "DataReportViewMissing", "views");
  for (const v of definition2.views) {
    object(v, "view");
    requireValue(Number.isInteger(v.Type) && typeof v.Title === "string" && Object.hasOwn(v, "LayoutView") && typeof v.IsDefault === "boolean" && typeof v.IsItemPerm === "boolean", "DataReportIncomplete", "view");
    int64(v.LayoutID);
    requireValue(!seen.has(v.LayoutID) && v.LayoutID !== target6.reportId && v.LayoutID !== source3.listId && !source3.fields.some((f) => f.FieldID === v.LayoutID) && (v.ListID === void 0 || v.ListID === target6.reportId), "DataReportViewIdentityInvalid", "views");
    seen.add(v.LayoutID);
    if (!baseline) {
      exact(v, ["LayoutID", "Type", "Title", "LayoutView", "Ext1", "IsDefault", "IsItemPerm", "Read"], [], "view");
      requireValue(v.Type === 0 && v.Title === "All Items" && equal(v.LayoutView, {}) && equal(v.Ext1, { Url: "all-items" }) && v.IsDefault === true && v.IsItemPerm === false && equal(v.Read, []) && definition2.views.length === 1, "DataReportDefaultViewMismatch", "views");
    }
  }
  return outputs;
}
function prepareDataReport(input2) {
  exact(input2, ["target", "source", "name", "description", "nodeIds", "flowIds", "selections", "fieldIds", "viewId", "resources"], [], "input");
  assertJson(input2);
  validateDataReportSource(input2.source, input2.target);
  validateDataReportResources(input2.resources);
  requireValue(input2.nodeIds.length === 3 && input2.flowIds.length === 2 && input2.selections.length > 0, "DataReportInputInvalid", "input");
  const [inputId, mapId, outputId] = input2.nodeIds, [first2, second] = input2.flowIds;
  const inherited = [], selected = [];
  for (const s of input2.selections) {
    exact(s, ["sourceFieldId", "componentFieldId", "outputFieldId", "kind"], [], "selection");
    const f = input2.source.fields.find((f2) => f2.FieldID === s.sourceFieldId);
    requireValue(f, "DataReportSourceFieldMissing", "selection");
    const origin = { id: s.componentFieldId, fieldName: f.FieldName, name: f.DisplayName, type: f.Type, source: inputId + "#" + s.componentFieldId };
    inherited.push(origin);
    if (s.kind === "Inherited") {
      requireValue(s.outputFieldId === s.componentFieldId, "DataReportInheritedIdentityChanged", "selection");
      selected.push(structuredClone(origin));
    } else {
      requireValue(s.kind === "IdentityExpression", "DataReportSelectionNotMigrated", "selection");
      selected.push({
        id: s.outputFieldId,
        name: f.DisplayName,
        type: "calculated",
        source: mapId + "#" + s.outputFieldId,
        rules: { calculated_result: { type: f.Type === "input" ? "input" : "number", attrs: {} }, calculated: [{ id: s.componentFieldId, exprType: "list_field", type: "expr", name: f.DisplayName }] }
      });
    }
  }
  const sourceNode = { id: inputId, stencil: { id: "input" }, properties: { name: "Source", desc: "", appId: input2.source.appId, listSetId: input2.source.listSetId, listId: input2.source.listId, fields: inherited, conditions: [] }, position: { x: 100, y: 200 }, incoming: [], outgoing: [{ id: first2 }] };
  const mapNode = { id: mapId, stencil: { id: "map" }, properties: { name: "Projection", desc: "", fields: selected }, position: { x: 400, y: 200 }, incoming: [{ id: first2 }], outgoing: [{ id: second }] };
  const outputNode = { id: outputId, stencil: { id: "output" }, properties: { name: "Output", desc: "" }, position: { x: 700, y: 200 }, incoming: [{ id: second }], outgoing: [] };
  const flow = (id11, source3, target6) => ({ id: id11, stencil: { id: "SequenceFlow" }, properties: { name: "Flow", desc: "", linetype: "normal" }, source: { id: source3 }, target: { id: target6 } });
  const graph = { childshapes: [sourceNode, mapNode, outputNode, flow(first2, inputId, mapId), flow(second, mapId, outputId)], lineType: "normal" };
  const outputs = input2.selections.map((s, i) => ({
    id: s.outputFieldId,
    name: inherited[i].name,
    controlType: inherited[i].type,
    rules: {},
    sourceFieldId: s.sourceFieldId
  }));
  const count5 = outputs.length + (outputs.some((f) => f.controlType === "input") ? 0 : 1);
  requireValue(input2.fieldIds.length === count5, "DataReportFieldIdsInvalid", "fieldIds");
  let nextId = 0;
  const { outputFields } = validateCompleteDataReportGraph(graph, input2.resources);
  const fields2 = createCompleteDataReportFields(() => int64(input2.fieldIds[nextId++]), outputFields);
  const listInfo = createReportListInfo(input2.target.reportId, text(input2.name, "name"), input2.description, 64);
  const definition2 = {
    listInfo,
    fields: fields2,
    views: [{ LayoutID: int64(input2.viewId), Type: 0, Title: "All Items", LayoutView: {}, Ext1: { Url: "all-items" }, IsDefault: true, IsItemPerm: false, Read: [] }],
    datareport: {
      ID: input2.target.reportId,
      Name: listInfo.Title,
      Description: listInfo.Description,
      Status: 1,
      Attr: { isExport: true },
      Schedules: { Refresh: false, TimeZone: "China Standard Time", Times: ["12:00AM"], Frequency: { Type: 1, Value: [] }, Notify: { Admin: false, EnableOther: false, Others: [] } },
      ScheduleTimes: ["00:00:00"],
      Resource: canonicalJson(graph)
    }
  };
  validateDataReport(definition2, input2.target, input2.source, input2.resources);
  return deepFreeze({
    kind: "DataReportCandidate",
    operation: "Create",
    target: structuredClone(input2.target),
    source: structuredClone(input2.source),
    definition: definition2,
    matrix: matrix(definition2, input2.source, outputs),
    resources: structuredClone(input2.resources),
    diff: [{ path: "/DataReport", after: definition2 }]
  });
}
function prepareDataReportUpdate(input2) {
  exact(input2, ["target", "source", "baseline", "edits", "resources"], [], "input");
  assertJson(input2);
  exact(input2.baseline, ["definition", "sourceSchemaHash", "proof"], [], "baseline");
  requireValue(input2.baseline.proof === "OfflineFixture" && input2.baseline.sourceSchemaHash === input2.source.schemaHash, "DataReportSourceSchemaChanged", "baseline");
  const d = structuredClone(input2.baseline.definition);
  const diff = [];
  if (d.listInfo?.IsItemPerm === false) {
    d.listInfo.IsItemPerm = true;
    diff.push({ path: "/listInfo/IsItemPerm", before: false, after: true });
  }
  validateDataReport(d, input2.target, input2.source, input2.resources, input2.baseline.definition);
  const paths3 = /* @__PURE__ */ new Set(), graph = JSON.parse(d.datareport.Resource);
  requireValue(Array.isArray(input2.edits) && input2.edits.length > 0, "EmptyDataReportUpdate", "edits");
  const change = (obj5, key2, value3, path) => {
    requireValue(typeof value3 === "string" && !paths3.has(path) && obj5[key2] !== value3, "DataReportEditInvalid", path);
    diff.push({ path, before: obj5[key2], after: value3 });
    paths3.add(path);
    obj5[key2] = value3;
  };
  for (const e of input2.edits) {
    exact(e, ["kind", "value"], e.kind === "NodeDescription" ? ["nodeId"] : [], "edit");
    if (e.kind === "Name" || e.kind === "Description") {
      requireValue(typeof e.value === "string", "DataReportEditInvalid", e.kind);
      const normalized = e.kind === "Name" ? text(e.value, "Name").trim() : e.value.trim();
      change(d.datareport, e.kind, normalized, "/datareport/" + e.kind);
      change(d.listInfo, e.kind === "Name" ? "Title" : "Description", normalized, "/listInfo/" + (e.kind === "Name" ? "Title" : "Description"));
    } else {
      requireValue(e.kind === "NodeDescription", "DataReportEditNotMigrated", "kind");
      const i = graph.childshapes.findIndex((n3) => n3.id === e.nodeId);
      requireValue(i >= 0, "DataReportEditNodeMissing", "nodeId");
      change(graph.childshapes[i].properties, "desc", e.value, "/datareport/Resource/childshapes/" + i + "/properties/desc");
    }
  }
  if (input2.edits.some((e) => e.kind === "NodeDescription"))
    d.datareport.Resource = JSON.stringify(graph);
  const outputs = validateDataReport(d, input2.target, input2.source, input2.resources, input2.baseline.definition);
  return deepFreeze({
    kind: "DataReportCandidate",
    operation: "Update",
    target: structuredClone(input2.target),
    source: structuredClone(input2.source),
    definition: d,
    matrix: matrix(d, input2.source, outputs),
    resources: structuredClone(input2.resources),
    baseline: structuredClone(input2.baseline),
    diff
  });
}
var DataReportFacade = class {
  prepareCreate(input2) {
    return prepareDataReport(input2);
  }
  prepareUpdate(input2) {
    return prepareDataReportUpdate(input2);
  }
};
function validateOfflineDataReportCandidate(p) {
  assertJson(p);
  exact(p, ["kind", "operation", "target", "source", "definition", "matrix", "resources", "diff"], ["baseline"], "candidate");
  object(p.target, "target");
  object(p.source, "source");
  requireValue(p.kind === "DataReportCandidate" && ["Create", "Update"].includes(p.operation) && p.target.applicationId === p.target.listSetId, "DataReportCandidateInvalid", "candidate");
  validateDataReportSource(p.source, p.target);
  object(p.definition, "definition");
  object(p.definition.datareport, "datareport");
  requireValue(Array.isArray(p.matrix) && Array.isArray(p.diff), "DataReportCandidateInvalid", "matrix/diff");
  validateDataReportResources(p.resources);
  let expected2;
  if (p.operation === "Create") {
    requireValue(p.baseline === void 0, "DataReportCandidateInvalid", "baseline");
    validateDataReport(p.definition, p.target, p.source, p.resources);
    const graph = object(JSON.parse(p.definition.datareport.Resource), "graph"), nodes2 = graph.childshapes;
    const fieldIds = [p.definition.fields.find((f) => f.FieldName === "Title"), ...p.definition.fields.filter((f) => f.FieldName !== "Title")].map((f) => f.FieldID);
    expected2 = prepareDataReport({
      target: p.target,
      source: p.source,
      name: p.definition.datareport.Name,
      description: p.definition.datareport.Description,
      nodeIds: ["input", "map", "output"].map((t) => nodes2.find((n3) => n3.stencil.id === t).id),
      flowIds: nodes2.filter((n3) => n3.stencil.id === "SequenceFlow").map((n3) => n3.id),
      selections: p.matrix.map((r) => {
        object(r, "matrix/row");
        return { sourceFieldId: r.sourceFieldId, componentFieldId: r.componentFieldId, outputFieldId: r.outputFieldId, kind: r.operation };
      }),
      fieldIds,
      viewId: p.definition.views[0].LayoutID,
      resources: p.resources
    });
  } else {
    requireValue(p.baseline?.proof === "OfflineFixture", "DataReportCandidateInvalid", "baseline");
    object(p.baseline.definition, "baseline/definition");
    object(p.baseline.definition.datareport, "baseline/datareport");
    const edits = [];
    const graph = object(JSON.parse(p.baseline.definition.datareport.Resource), "baseline/graph");
    for (const d of p.diff) {
      object(d, "diff");
      if (d.path === "/datareport/Name" || d.path === "/datareport/Description")
        edits.push({ kind: d.path.endsWith("Name") ? "Name" : "Description", value: d.after });
      const m = /^\/datareport\/Resource\/childshapes\/(\d+)\/properties\/desc$/.exec(d.path);
      if (m) {
        requireValue(Array.isArray(graph.childshapes) && graph.childshapes[Number(m[1])], "DataReportCandidateInvalid", "diff/node");
        edits.push({ kind: "NodeDescription", nodeId: object(graph.childshapes[Number(m[1])], "baseline/node").id, value: d.after });
      }
    }
    expected2 = prepareDataReportUpdate({ target: p.target, source: p.source, baseline: p.baseline, edits, resources: p.resources });
  }
  requireValue(equal(expected2, p), "DataReportCandidateDiffMismatch", "candidate");
}
export { compileJsonSchema, validateDataReportSource, validateDashboardTableSource, validateDashboardChartSource, prepareDataReportUpdate, validateOfflineDataReportCandidate, prepareDataReport, validateDataReport, validateDataReportResources, compileNativeJsonSchema, nextFieldIndex, compileNativeJsonSchemaRaw, normalizeFormReportFilterKeys, reportStorageType, formReportBackingRules, createCompleteFormReportFields, DataReportValidationError, dataReportControlType, DATA_REPORT_RESOURCE_REQUIREMENTS, dataReportCalculatedSourceType, validateDataReportGraphSource, prepareCompleteDataReportGraph, validateDataReportSourceSuccessors, createCompleteDataReportFields, validateCompleteDataReportBackingFields, createReportListInfo, validateCompleteDataReportGraph, FormReportValidationError, normalizeFormReportSystemSettings, normalizeFormReportSourceSettings, JsonSchemaValidationError, DATA_REPORT_GRAPH_REQUIREMENTS, validateDataReportFormulaFields, normalizeCompleteFormReportSettings, normalizeReportRoundedTo, validateCompleteFormReportSettings, createReportTitle, createReportBackingFields, allocateReportBackingField, DATA_REPORT_RESOURCE_PATHS, dataReportGraphStorageType, isActiveDataReportSourceField, isDashboardSystemField, dashboardStorageType, validateDataReportGraph, DataReportFacade };
