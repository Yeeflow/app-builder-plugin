import "./chunk-MILB6EIB-part6.js";
import { NativeJsonValueError, ordinalIgnoreCaseKey, NativeJsonDecimalValue, NativeJsonElement, NativeJsonDateTimeOffsetValue, nativeJsonRethrowableExceptionSource, scanNativeJson, validateNativeJsonText, NativeJsonParseError, nativeJsonPosition, serializeNativeJsonString, nativeJsonRawStringsEqual, assertJson, parseProviderJson, isBuilderWhitespace, trimBuilderWhitespace, text, requireValue, ProtocolError, object, requireFixedResources, deepFreeze, exact, int64, canonicalJson, requireFixedResource, validateResourceContents } from "./chunk-MILB6EIB-part0.js";
import { resolveNativeJsonSerializerPolicy, serializeNativeJson, NativeJsonSerializerError, compareNativeJsonDecimal, tryGetNativeJsonElementDecimal, tryGetNativeJsonElementDateTimeOffset, deserializeNativeJson, hasNativeFormText, trimNativeFormText, requireFormMutation, FormMutationError, formControlReferences, validateCompactControlSubtree, canonicalFormControlType, validateCompactWorkflowForm, evaluateWorkflowNodeFinalStages, prepareWorkflowTerminalGraph } from "./chunk-MILB6EIB-part6.js";
import { nativeJsonNodeDeepEquals, cloneNativeJsonNode, nativeNodeObject, writeNativeJsonNode } from "./chunk-MILB6EIB-part4.js";
import { normalizeNewFormDefinition, validateFormControlStructure, validateWorkflowVariables } from "./chunk-MILB6EIB-part5.js";
import { compileJsonSchema, compileNativeJsonSchema } from "./chunk-MILB6EIB-part3.js";


// dist/core/native-json-dom-collections.js
var NativeJsonDomDependencyError = class extends Error {
  api;
  constructor(api) {
    super(`Original Source implementation is required for ${api}.`);
    this.api = api;
  }
};
var NativeJsonDomCollection = class {
  items;
  sourceCount;
  constructor(items, sourceCount) {
    this.items = items;
    this.sourceCount = sourceCount;
  }
  get count() {
    const count5 = this.sourceCount();
    domInt32(count5);
    return count5;
  }
  [Symbol.iterator]() {
    return this.items[Symbol.iterator]();
  }
};
function domFailure(type3, message2, parameterName) {
  throw new NativeJsonValueError(type3, message2, void 0, parameterName);
}
function domNull(value3, parameter) {
  if (value3 === null || value3 === void 0)
    domFailure("ArgumentNullException", `Value cannot be null. (Parameter '${parameter}')`, parameter);
}
function domInt32(value3) {
  if (!Number.isInteger(value3) || value3 < -2147483648 || value3 > 2147483647)
    throw new TypeError("A code-side CLR Int32 value is required.");
}
function versionFailure(ordered2 = false) {
  return domFailure("InvalidOperationException", ordered2 ? "Collection was modified after the enumerator was instantiated." : "Collection was modified; enumeration operation may not execute.");
}
function orderedIndex(index3, count5, insert = false) {
  domInt32(index3);
  if (index3 < 0 || (insert ? index3 > count5 : index3 >= count5))
    domFailure("ArgumentOutOfRangeException", "Specified argument was out of the range of valid values. (Parameter 'index')", "index");
}
function listIndex(index3, count5, insert = false) {
  domInt32(index3);
  if (index3 < 0 || (insert ? index3 > count5 : index3 >= count5))
    domFailure("ArgumentOutOfRangeException", (insert ? "Index must be within the bounds of the List." : "Index was out of range. Must be non-negative and less than the size of the collection.") + " (Parameter 'index')", "index");
}
function domNonNegative(value3, parameter) {
  domInt32(value3);
  if (value3 < 0)
    domFailure("ArgumentOutOfRangeException", `Non-negative number required. (Parameter '${parameter}')`, parameter);
}
function domNodeNonNegative(value3, parameter) {
  domInt32(value3);
  if (value3 < 0)
    domFailure("ArgumentOutOfRangeException", `{0} ('{1}') must be a non-negative value. (Parameter '${parameter}')`, parameter);
}
function domOrderedNonNegative(value3, parameter) {
  domInt32(value3);
  if (value3 < 0)
    domFailure("ArgumentOutOfRangeException", `${parameter} ('${value3}') must be a non-negative value. (Parameter '${parameter}')
Actual value was ${value3}.`, parameter);
}
function domIterator(enumerator) {
  return { next: () => enumerator.moveNext() ? { done: false, value: enumerator.current } : { done: true, value: void 0 }, [Symbol.iterator]() {
    return this;
  } };
}
var primes = [3, 7, 11, 17, 23, 29, 37, 47, 59, 71, 89, 107, 131, 163, 197, 239, 293, 353, 431, 521, 631, 761, 919, 1103, 1327, 1597, 1931, 2333, 2801, 3371, 4049, 4861, 5839, 7013, 8419, 10103, 12143, 14591, 17519, 21023, 25229, 30293, 36353, 43627, 52361, 62851, 75431, 90523, 108631, 130363, 156437, 187751, 225307, 270371, 324449, 389357, 467237, 560689, 672827, 807403, 968897, 1162687, 1395263, 1674319, 2009191, 2411033, 2893249, 3471899, 4166287, 4999559, 5999471, 7199369];
function prime(minimum) {
  for (const value3 of primes)
    if (value3 >= minimum)
      return value3;
  for (let candidate2 = minimum | 1; candidate2 < 2147483647; candidate2 += 2) {
    let isPrime = true;
    for (let divisor = 3, limit = Math.floor(Math.sqrt(candidate2)); divisor <= limit; divisor += 2)
      if (candidate2 % divisor === 0) {
        isPrime = false;
        break;
      }
    if (isPrime && (candidate2 - 1) % 101 !== 0)
      return candidate2;
  }
  return minimum;
}
function nativeJsonDomStringHash(text58, seed) {
  if (typeof seed !== "bigint" || seed < 0n || seed > 0xffffffffffffffffn)
    throw new TypeError("The actual SourceHost CLR UInt64 Marvin.DefaultSeed is required.");
  let p0 = Number(seed & 0xffffffffn), p1 = Number(seed >> 32n & 0xffffffffn);
  const rotate = (value3, shift) => (value3 << shift | value3 >>> 32 - shift) >>> 0;
  const block = () => {
    p1 = (p1 ^ p0) >>> 0;
    p0 = rotate(p0, 20);
    p0 = p0 + p1 >>> 0;
    p1 = rotate(p1, 9);
    p1 = (p1 ^ p0) >>> 0;
    p0 = rotate(p0, 27);
    p0 = p0 + p1 >>> 0;
    p1 = rotate(p1, 19);
  };
  let at6 = 0;
  for (; at6 + 1 < text58.length; at6 += 2) {
    p0 = p0 + (text58.charCodeAt(at6) | text58.charCodeAt(at6 + 1) << 16) >>> 0;
    block();
  }
  p0 = p0 + (at6 < text58.length ? 8388608 | text58.charCodeAt(at6) : 128) >>> 0;
  block();
  block();
  return p0 ^ p1;
}
var NativeJsonDomOrdinalIgnoreCaseContext = class {
  #uppercase;
  #equals;
  constructor(uppercase, equals) {
    if (typeof uppercase !== "function" || typeof equals !== "function")
      throw new TypeError("Actual SourceHost CLR ordinal callbacks are required.");
    this.#uppercase = uppercase;
    this.#equals = equals;
  }
  uppercase(text58) {
    return this.#uppercase(text58);
  }
  equals(left, right) {
    return this.#equals(left, right);
  }
};
function ascii2(text58) {
  for (let at6 = 0; at6 < text58.length; at6++)
    if (text58.charCodeAt(at6) > 127)
      return false;
  return true;
}
var NativeJsonDomHashContext = class {
  ordinalIgnoreCase;
  #seed;
  constructor(seed, ordinalIgnoreCase) {
    this.ordinalIgnoreCase = ordinalIgnoreCase;
    if (typeof seed !== "bigint" || seed < 0n || seed > 0xffffffffffffffffn)
      throw new TypeError("The actual SourceHost CLR UInt64 Marvin.DefaultSeed is required.");
    this.#seed = seed;
    if (ordinalIgnoreCase !== void 0 && !(ordinalIgnoreCase instanceof NativeJsonDomOrdinalIgnoreCaseContext))
      throw new TypeError("An actual SourceHost nominal CLR ordinal context is required.");
  }
  uppercase(text58) {
    if (ascii2(text58))
      return ordinalIgnoreCaseKey(text58);
    if (this.ordinalIgnoreCase === void 0)
      throw new NativeJsonDomDependencyError("SourceHost Globalization.Ordinal.ToUpperOrdinal Unicode context");
    const result3 = this.ordinalIgnoreCase.uppercase(text58);
    if (typeof result3 !== "string" || result3.length !== text58.length)
      throw new TypeError("Actual CLR ordinal uppercase must preserve UTF16 length.");
    return result3;
  }
  hash(text58, caseInsensitive) {
    return nativeJsonDomStringHash(caseInsensitive ? this.uppercase(text58) : text58, this.#seed);
  }
  keysEqual(left, right, caseInsensitive) {
    if (!caseInsensitive)
      return left === right;
    if (ascii2(left) && ascii2(right))
      return ordinalIgnoreCaseKey(left) === ordinalIgnoreCaseKey(right);
    if (this.ordinalIgnoreCase === void 0)
      throw new NativeJsonDomDependencyError("SourceHost StringComparer.OrdinalIgnoreCase Unicode context");
    const equal8 = this.ordinalIgnoreCase.equals(left, right);
    if (typeof equal8 !== "boolean")
      throw new TypeError("An actual CLR OrdinalIgnoreCase Boolean result is required.");
    return equal8;
  }
};
var NativeJsonDomOrderedDictionary = class {
  defaultValue;
  hashContext;
  caseInsensitive;
  #entries = [];
  #buckets = [];
  #count = 0;
  #version = 0;
  #keysEqual;
  constructor(defaultValue2, hashContext, caseInsensitive = false, capacity = 0) {
    this.defaultValue = defaultValue2;
    this.hashContext = hashContext;
    this.caseInsensitive = caseInsensitive;
    if (!(hashContext instanceof NativeJsonDomHashContext))
      throw new TypeError("The actual SourceHost NativeJsonDomHashContext is required; no fallback seed is used.");
    domOrderedNonNegative(capacity, "capacity");
    this.#keysEqual = (left, right) => hashContext.keysEqual(left, right, caseInsensitive);
    if (capacity > 0)
      this.#resize(prime(capacity));
  }
  get count() {
    return this.#count;
  }
  get capacity() {
    return this.#entries.length;
  }
  #keyCheck(key2) {
    domNull(key2, "key");
    if (typeof key2 !== "string")
      throw new TypeError("A code-side CLR String key is required.");
  }
  #find(key2) {
    this.#keyCheck(key2);
    const hash = this.hashContext.hash(key2, this.caseInsensitive) >>> 0;
    if (!this.#buckets.length)
      return { index: -1, hash };
    let index3 = this.#buckets[hash % this.#buckets.length] - 1, collisions = 0;
    while (index3 >= 0 && index3 < this.#entries.length) {
      const entry = this.#entries[index3];
      if (entry.hash === hash && this.#keysEqual(entry.key, key2))
        return { index: index3, hash };
      index3 = entry.next;
      if (++collisions > this.#entries.length)
        domFailure("InvalidOperationException", "Operations that change non-concurrent collections must have exclusive access. A concurrent update was performed on this collection and corrupted its state. The collection's state is no longer correct.");
    }
    return { index: -1, hash };
  }
  indexOf(key2) {
    return this.#find(key2).index;
  }
  tryGetValue(key2) {
    const index3 = this.indexOf(key2);
    return { found: index3 >= 0, value: index3 < 0 ? this.defaultValue : this.#entries[index3].value, index: index3 };
  }
  getAt(index3) {
    orderedIndex(index3, this.#count);
    const entry = this.#entries[index3];
    return [entry.key, entry.value];
  }
  #push(entry, index3) {
    const bucket = entry.hash % this.#buckets.length;
    entry.next = this.#buckets[bucket] - 1;
    this.#buckets[bucket] = index3 + 1;
  }
  #resize(capacity) {
    const entries2 = new Array(capacity), buckets = new Array(capacity).fill(0);
    for (let index3 = 0; index3 < this.#count; index3++)
      entries2[index3] = { ...this.#entries[index3] };
    this.#buckets = buckets;
    for (let index3 = 0; index3 < this.#count; index3++)
      this.#push(entries2[index3], index3);
    this.#entries = entries2;
  }
  #repair(index3, shift, remove2 = false) {
    const entry = this.#entries[index3], bucket = entry.hash % this.#buckets.length;
    if (this.#buckets[bucket] === index3 + 1) {
      this.#buckets[bucket] = remove2 ? entry.next + 1 : this.#buckets[bucket] + shift;
      return;
    }
    let previous = this.#buckets[bucket] - 1, collisions = 0;
    while (true) {
      const item3 = this.#entries[previous];
      if (item3.next === index3) {
        item3.next = remove2 ? entry.next : item3.next + shift;
        return;
      }
      previous = item3.next;
      if (++collisions > this.#entries.length)
        domFailure("InvalidOperationException", "Operations that change non-concurrent collections must have exclusive access.");
    }
  }
  #insert(index3, key2, value3, behavior2) {
    const found = this.#find(key2);
    if (found.index >= 0) {
      if (behavior2 === "throw")
        domFailure("ArgumentException", `An item with the same key has already been added. Key: ${key2} (Parameter 'key')`, "key");
      return { added: false, index: found.index };
    }
    if (index3 < 0)
      index3 = this.#count;
    if (!this.#buckets.length)
      this.#resize(prime(0));
    if (this.#count === this.capacity)
      this.#resize(this.capacity * 2 > 2147483587 && this.capacity < 2147483587 ? 2147483587 : prime(this.capacity * 2));
    for (let at6 = this.#count - 1; at6 >= index3; at6--) {
      this.#entries[at6 + 1] = { ...this.#entries[at6] };
      this.#repair(at6, 1);
    }
    const entry = { key: key2, value: value3, hash: found.hash, next: -1 };
    this.#entries[index3] = entry;
    this.#push(entry, index3);
    this.#count++;
    this.#version++;
    return { added: true, index: index3 };
  }
  add(key2, value3) {
    this.#insert(-1, key2, value3, "throw");
  }
  tryAdd(key2, value3) {
    return this.#insert(-1, key2, value3, "skip");
  }
  insert(index3, key2, value3) {
    orderedIndex(index3, this.#count, true);
    this.#insert(index3, key2, value3, "throw");
  }
  setAt(index3, value3) {
    orderedIndex(index3, this.#count);
    this.#entries[index3].value = value3;
  }
  setPairAt(index3, key2, value3) {
    orderedIndex(index3, this.#count);
    this.#keyCheck(key2);
    const entry = this.#entries[index3];
    if (this.#keysEqual(entry.key, key2)) {
      entry.value = value3;
      return;
    }
    const found = this.#find(key2);
    if (found.index >= 0)
      domFailure("ArgumentException", `An item with the same key has already been added. Key: ${key2} (Parameter 'key')`, "key");
    this.#repair(index3, 0, true);
    entry.hash = found.hash;
    entry.key = key2;
    entry.value = value3;
    this.#push(entry, index3);
    this.#version++;
  }
  removeAt(index3) {
    orderedIndex(index3, this.#count);
    this.#repair(index3, 0, true);
    for (let at6 = index3 + 1; at6 < this.#count; at6++) {
      this.#entries[at6 - 1] = { ...this.#entries[at6] };
      this.#repair(at6, -1);
    }
    this.#entries[--this.#count] = void 0;
    this.#version++;
  }
  remove(key2) {
    const item3 = this.tryGetValue(key2);
    if (item3.found)
      this.removeAt(item3.index);
    return { removed: item3.found, value: item3.value };
  }
  clear() {
    if (this.#count) {
      this.#buckets.fill(0);
      this.#entries.fill(void 0, 0, this.#count);
      this.#count = 0;
      this.#version++;
    }
  }
  copyTo(array19, index3) {
    domNull(array19, "array");
    domOrderedNonNegative(index3, "arrayIndex");
    if (array19.length - index3 < this.#count)
      domFailure("ArgumentException", "Destination array is not long enough to copy all the items in the collection. Check array index and length.");
    for (let at6 = 0; at6 < this.#count; at6++)
      array19[index3++] = this.getAt(at6);
  }
  getEnumerator() {
    const dictionary5 = this, version2 = this.#version;
    let index3 = 0, current = [null, this.defaultValue];
    const check = () => {
      if (version2 !== dictionary5.#version)
        versionFailure(true);
    };
    return {
      moveNext() {
        check();
        if (index3 < dictionary5.#count) {
          current = dictionary5.getAt(index3++);
          return true;
        }
        current = [null, dictionary5.defaultValue];
        return false;
      },
      get current() {
        return current;
      },
      get checkedCurrent() {
        return current;
      },
      reset() {
        check();
        index3 = 0;
        current = [null, dictionary5.defaultValue];
      },
      dispose() {
      }
    };
  }
  entries() {
    return domIterator(this.getEnumerator());
  }
};
var NativeJsonDomList = class {
  defaultValue;
  #items = [];
  #size = 0;
  #version = 0;
  constructor(defaultValue2, items, capacity = 0) {
    this.defaultValue = defaultValue2;
    domNonNegative(capacity, "capacity");
    if (items !== void 0) {
      this.#items = [...items];
      this.#size = items.length;
    } else
      this.#items = new Array(capacity).fill(defaultValue2);
  }
  get count() {
    return this.#size;
  }
  #grow(minimum) {
    let capacity = this.#items.length ? this.#items.length * 2 : 4;
    if (capacity > 2147483591)
      capacity = 2147483591;
    if (capacity < minimum)
      capacity = minimum;
    while (this.#items.length < capacity)
      this.#items.push(this.defaultValue);
  }
  get(index3) {
    listIndex(index3, this.#size);
    return this.#items[index3];
  }
  set(index3, value3) {
    listIndex(index3, this.#size);
    this.#items[index3] = value3;
    this.#version++;
  }
  add(value3) {
    this.#version++;
    if (this.#size === this.#items.length)
      this.#grow(this.#size + 1);
    this.#items[this.#size++] = value3;
  }
  insert(index3, value3) {
    listIndex(index3, this.#size, true);
    if (this.#size === this.#items.length)
      this.#grow(this.#size + 1);
    for (let at6 = this.#size; at6 > index3; at6--)
      this.#items[at6] = this.#items[at6 - 1];
    this.#items[index3] = value3;
    this.#size++;
    this.#version++;
  }
  indexOf(value3) {
    for (let at6 = 0; at6 < this.#size; at6++)
      if (this.#items[at6] === value3)
        return at6;
    return -1;
  }
  remove(value3) {
    const index3 = this.indexOf(value3);
    if (index3 < 0)
      return false;
    this.removeAt(index3);
    return true;
  }
  removeAt(index3) {
    listIndex(index3, this.#size);
    this.#size--;
    for (let at6 = index3; at6 < this.#size; at6++)
      this.#items[at6] = this.#items[at6 + 1];
    this.#items[this.#size] = this.defaultValue;
    this.#version++;
  }
  removeAll(match2) {
    domNull(match2, "match");
    let free = 0;
    while (free < this.#size && !match2(this.#items[free]))
      free++;
    if (free >= this.#size)
      return 0;
    let current = free + 1;
    while (current < this.#size) {
      while (current < this.#size && match2(this.#items[current]))
        current++;
      if (current < this.#size)
        this.#items[free++] = this.#items[current++];
    }
    for (let at6 = free; at6 < this.#size; at6++)
      this.#items[at6] = this.defaultValue;
    const removed = this.#size - free;
    this.#size = free;
    this.#version++;
    return removed;
  }
  removeRange(index3, count5) {
    domNonNegative(index3, "index");
    domNonNegative(count5, "count");
    if (this.#size - index3 < count5)
      domFailure("ArgumentException", "Offset and length were out of bounds for the array or count is greater than the number of elements from index to the end of the source collection.");
    if (!count5)
      return;
    this.#size -= count5;
    for (let at6 = index3; at6 < this.#size; at6++)
      this.#items[at6] = this.#items[at6 + count5];
    this.#version++;
    for (let at6 = this.#size; at6 < this.#size + count5; at6++)
      this.#items[at6] = this.defaultValue;
  }
  clear() {
    this.#version++;
    this.#items.fill(this.defaultValue, 0, this.#size);
    this.#size = 0;
  }
  copyTo(array19, index3) {
    domNull(array19, "destinationArray");
    domInt32(index3);
    if (index3 < 0)
      domFailure("ArgumentOutOfRangeException", `destinationIndex ('${index3}') must be greater than or equal to '0'. (Parameter 'destinationIndex')
Actual value was ${index3}.`, "destinationIndex");
    if (index3 + this.#size > array19.length)
      domFailure("ArgumentException", "Destination array was not long enough. Check the destination index, length, and the array's lower bounds. (Parameter 'destinationArray')", "destinationArray");
    for (let at6 = 0; at6 < this.#size; at6++)
      array19[index3++] = this.#items[at6];
  }
  toArray() {
    return this.#items.slice(0, this.#size);
  }
  getEnumerator() {
    const list8 = this, version2 = this.#version;
    let index3 = 0, current = this.defaultValue;
    const check = () => {
      if (version2 !== list8.#version)
        versionFailure();
    };
    return {
      moveNext() {
        check();
        if (index3 < list8.#size) {
          current = list8.#items[index3++];
          return true;
        }
        index3 = list8.#size + 1;
        current = list8.defaultValue;
        return false;
      },
      get current() {
        return current;
      },
      get checkedCurrent() {
        if (index3 === 0 || index3 === list8.#size + 1)
          domFailure("InvalidOperationException", "Enumeration has either not started or has already finished.");
        return current;
      },
      reset() {
        check();
        index3 = 0;
        current = list8.defaultValue;
      },
      dispose() {
      }
    };
  }
  values() {
    return domIterator(this.getEnumerator());
  }
};

// dist/core/native-json-dom.js
function dependency(api) {
  throw new NativeJsonDomDependencyError(api);
}
function wrong(type3) {
  return domFailure("InvalidOperationException", `The node must be of type '${type3}'.`);
}
function nodeOptions(options) {
  if (options === void 0)
    return void 0;
  if (!options || Reflect.ownKeys(options).some((name) => name !== "propertyNameCaseInsensitive") || typeof options.propertyNameCaseInsensitive !== "boolean")
    throw new TypeError("Original JsonNodeOptions metadata is required.");
  return Object.freeze({ ...options });
}
function nodeInput(node3) {
  if (node3 !== null && !(node3 instanceof NativeJsonDomNode))
    throw new TypeError("A NativeJsonDomNode or CLR null is required.");
}
function propertyName(name) {
  domNull(name, "propertyName");
  if (typeof name !== "string")
    throw new TypeError("A code-side CLR String propertyName is required.");
}
var pathSpecialCharacters2 = /* @__PURE__ */ new Set([8, 9, 10, 12, 13, 32, 34, 39, 40, 41, 46, 47, 91, 92, 93, 133, 8232, 8233]);
function pathProperty(name) {
  for (let at6 = 0; at6 < name.length; at6++)
    if (pathSpecialCharacters2.has(name.charCodeAt(at6)))
      return `['${name}']`;
  return "." + name;
}
var primitiveKinds = Object.freeze({
  "System.String": "String",
  "System.Char": "String",
  "System.Boolean": "Undefined",
  "System.SByte": "Number",
  "System.Byte": "Number",
  "System.Int16": "Number",
  "System.UInt16": "Number",
  "System.Int32": "Number",
  "System.UInt32": "Number",
  "System.Int64": "Number",
  "System.UInt64": "Number",
  "System.Single": "Number",
  "System.Double": "Number",
  "System.Decimal": "Number",
  "System.DateTime": "String",
  "System.DateTimeOffset": "String",
  "System.TimeSpan": "String",
  "System.DateOnly": "String",
  "System.TimeOnly": "String",
  "System.Guid": "String",
  "System.Uri": "String",
  "System.Version": "String",
  "System.Half": "Number",
  "System.UInt128": "Number",
  "System.Int128": "Number"
});
var primitiveSerializerKinds = Object.freeze({
  "System.String": "string",
  "System.Char": "string",
  "System.Boolean": "boolean",
  "System.Int32": "int32",
  "System.Int64": "int64",
  "System.Double": "double",
  "System.Decimal": "decimal",
  "System.DateTimeOffset": "date-time-offset"
});
var nativeJsonDomTypes = Object.freeze({
  string: Object.freeze({ clrType: "System.String", jsonType: { kind: "string" } }),
  boolean: Object.freeze({ clrType: "System.Boolean", jsonType: { kind: "boolean" } }),
  int32: Object.freeze({ clrType: "System.Int32", jsonType: { kind: "int32" } }),
  int64: Object.freeze({ clrType: "System.Int64", jsonType: { kind: "int64" } }),
  double: Object.freeze({ clrType: "System.Double", jsonType: { kind: "double" } }),
  decimal: Object.freeze({ clrType: "System.Decimal", jsonType: { kind: "decimal" } }),
  element: Object.freeze({ clrType: "System.Text.Json.JsonElement", jsonType: { kind: "json-element" } }),
  dateTimeOffset: Object.freeze({ clrType: "System.DateTimeOffset", jsonType: { kind: "date-time-offset" } })
});
function clr(request) {
  return typeof request === "string" ? request : request.clrType;
}
function requestDescriptor(request) {
  if (typeof request !== "string")
    return request.jsonType;
  return Object.values(nativeJsonDomTypes).find((info) => info.clrType === request)?.jsonType;
}
function valueDefault(request) {
  if (typeof request !== "string" && request.nullableUnderlyingClrType !== void 0)
    return null;
  if (typeof request !== "string" && request.defaultValue !== void 0)
    return request.defaultValue;
  const type3 = clr(request);
  if (type3 === "System.Boolean")
    return false;
  if (type3 === "System.Char")
    return "\0";
  if (type3 === "System.Int64" || type3 === "System.UInt64")
    return 0n;
  if (type3 === "System.Decimal")
    return new NativeJsonDecimalValue(0n);
  if (primitiveKinds[type3] === "Number") {
    if (!["System.Int32", "System.Int16", "System.UInt16", "System.SByte", "System.Byte", "System.UInt32", "System.Double", "System.Single"].includes(type3))
      dependency(`CLR default(${type3}) unique value representation`);
    return 0;
  }
  if (type3 === "System.Text.Json.JsonElement")
    return new NativeJsonElement();
  if (type3 === "System.DateTimeOffset")
    return new NativeJsonDateTimeOffsetValue(0n);
  if (primitiveKinds[type3] === "String" && !["System.String", "System.Uri", "System.Version"].includes(type3))
    dependency(`CLR default(${type3}) actual nominal value`);
  if (typeof request !== "string" && request.isValueType)
    dependency(`CLR default(${type3}) actual nominal value`);
  if (!["System.String", "System.Object", "System.Uri", "System.Version"].includes(type3) && (typeof request === "string" || request.isValueType === void 0))
    dependency(`CLR default(${type3}) actual value/reference type metadata`);
  return null;
}
function writeContext(options) {
  if (Reflect.ownKeys(options).some((key2) => !["encoder", "maxDepth", "indented", "serializerOptions"].includes(String(key2))))
    dependency("JsonWriterOptions option");
  const policy = options.serializerOptions === void 0 ? void 0 : resolveNativeJsonSerializerPolicy(options.serializerOptions);
  const maxDepth = options.maxDepth ?? policy?.maxDepth ?? 1e3;
  if (!Number.isInteger(maxDepth) || maxDepth < 0 || maxDepth > 2147483647)
    throw new TypeError("A code-side CLR non-negative Int32 MaxDepth is required.");
  return { encoder: options.encoder ?? policy?.encoder ?? "basic-latin", maxDepth: maxDepth || 1e3, indented: options.indented ?? false, serializerOptions: options.serializerOptions };
}
function startContainer(context3, depth) {
  if (depth >= context3.maxDepth)
    throw new NativeJsonValueError("InvalidOperationException", `CurrentDepth (${depth}) is equal to or larger than the maximum allowed depth of ${context3.maxDepth}. Cannot write the next JSON object or array.`, nativeJsonRethrowableExceptionSource);
}
function indentJson(text58, depth, maxDepth) {
  const tokens2 = [];
  scanNativeJson(text58, (token2) => tokens2.push(token2), { maxDepth });
  const stack = [];
  let result3 = "";
  const prefix4 = () => {
    const parent = stack.at(-1);
    if (parent && !parent.object) {
      if (parent.count++)
        result3 += ",";
      result3 += "\n" + "  ".repeat(depth + stack.length);
    }
  };
  for (const token2 of tokens2) {
    if (token2.type === "PropertyName") {
      const parent = stack.at(-1);
      if (parent.count++)
        result3 += ",";
      result3 += "\n" + "  ".repeat(depth + stack.length) + text58.slice(token2.start, token2.stringEnd) + ": ";
    } else if (token2.type === "StartObject" || token2.type === "StartArray") {
      prefix4();
      result3 += token2.type === "StartObject" ? "{" : "[";
      stack.push({ object: token2.type === "StartObject", count: 0 });
    } else if (token2.type === "EndObject" || token2.type === "EndArray") {
      const parent = stack.pop();
      if (parent.count)
        result3 += "\n" + "  ".repeat(depth + stack.length);
      result3 += token2.type === "EndObject" ? "}" : "]";
    } else {
      prefix4();
      result3 += text58.slice(token2.start, token2.end);
    }
  }
  return result3;
}
function writeElement(element18, context3, depth) {
  const text58 = element18.write(context3.encoder, { maxDepth: context3.maxDepth, initialDepth: depth });
  return context3.indented ? indentJson(text58, depth, context3.maxDepth) : text58;
}
function writeChild(node3, context3, depth) {
  return node3 === null ? "null" : node3.writeCore(context3, depth);
}
var NativeJsonDomNode = class _NativeJsonDomNode {
  #parent = null;
  #options;
  #hashContext;
  constructor(options, hashContext) {
    this.#options = nodeOptions(options);
    this.#hashContext = hashContext;
    if (hashContext !== void 0 && !(hashContext instanceof NativeJsonDomHashContext))
      throw new TypeError("An actual SourceHost NativeJsonDomHashContext is required.");
  }
  get parent() {
    return this.#parent;
  }
  get options() {
    if (this.#options === void 0 && this.#parent !== null)
      this.#options = this.#parent.options;
    return this.#options;
  }
  get hashContext() {
    return this.#hashContext ?? this.#parent?.hashContext;
  }
  get root() {
    let node3 = this;
    while (node3.parent !== null)
      node3 = node3.parent;
    return node3;
  }
  get underlyingElement() {
    return void 0;
  }
  asObject() {
    return this instanceof NativeJsonDomObject ? this : wrong("JsonObject");
  }
  asArray() {
    return this instanceof NativeJsonDomArray ? this : wrong("JsonArray");
  }
  asValue() {
    return this instanceof NativeJsonDomValue ? this : wrong("JsonValue");
  }
  getValue(_request) {
    return wrong("JsonValue");
  }
  get(key2) {
    return typeof key2 === "string" ? this.asObject().get(key2) : this instanceof NativeJsonDomArray ? this.getAt(key2) : this instanceof NativeJsonDomObject ? this.getAt(key2)[1] : wrong("JsonArray, JsonObject");
  }
  set(key2, node3) {
    if (typeof key2 === "string")
      this.asObject().set(key2, node3);
    else if (this instanceof NativeJsonDomArray)
      this.setAt(key2, node3);
    else if (this instanceof NativeJsonDomObject)
      this.setAt(key2, node3);
    else
      wrong("JsonArray, JsonObject");
  }
  /** Internal original Parent setter used by materialization/detach, not a new public adoption rule. */
  setParentCore(parent) {
    this.#parent = parent;
  }
  assignParentCore(parent) {
    if (this.parent !== null)
      domFailure("InvalidOperationException", "The node already has a parent.");
    for (let ancestor = parent; ancestor !== null; ancestor = ancestor.parent)
      if (ancestor === this)
        domFailure("InvalidOperationException", "A node cycle was detected.");
    this.#parent = parent;
  }
  getPath() {
    return this.parent === null ? "$" : this.parent.pathForChildCore(this);
  }
  pathForChildCore(_child) {
    return this.getPath();
  }
  getPropertyName() {
    if (!(this.parent instanceof NativeJsonDomObject))
      domFailure("InvalidOperationException", "The node must have a parent node of type 'JsonObject'.");
    return this.parent.propertyNameCore(this);
  }
  getElementIndex() {
    if (!(this.parent instanceof NativeJsonDomArray))
      domFailure("InvalidOperationException", "The node must have a parent node of type 'JsonArray'.");
    return this.parent.indexOf(this);
  }
  replaceWith(node3) {
    if (this.parent instanceof NativeJsonDomObject)
      this.parent.set(this.getPropertyName(), node3);
    else if (this.parent instanceof NativeJsonDomArray)
      this.parent.setAt(this.getElementIndex(), node3);
  }
  replaceWithValue(value3, typeInfo) {
    if (this.parent === null)
      return;
    this.replaceWith(_NativeJsonDomNode.convertFromValue(value3, typeInfo));
  }
  toJsonString(options) {
    return this.write(options === void 0 ? {} : { serializerOptions: options });
  }
  toString() {
    return this.write({ indented: true });
  }
  write(options = {}) {
    return this.writeCore(writeContext(options), 0);
  }
  static deepEquals(left, right) {
    return left === null ? right === null : right === null ? false : left.deepEqualsCore(right);
  }
  static fromElement(element18, options, hashContext) {
    switch (element18.valueKind) {
      case "Null":
        return null;
      case "Object":
        return NativeJsonDomObject.fromElement(element18, options, hashContext);
      case "Array":
        return NativeJsonDomArray.fromElement(element18, options, hashContext);
      default:
        return new NativeJsonDomElementValue(element18, options, hashContext);
    }
  }
  static parse(json6, options, documentOptions = {}, hashContext) {
    domNull(json6, "json");
    if (Reflect.ownKeys(documentOptions).some((key2) => key2 !== "maxDepth"))
      dependency("JsonDocumentOptions comments/trailing commas/duplicate policy");
    return this.fromElement(new NativeJsonElement(json6, documentOptions), options, hashContext);
  }
  static convertFromValue(value3, typeInfo, options, hashContext) {
    if (value3 === null)
      return null;
    if (value3 instanceof _NativeJsonDomNode)
      return value3;
    if (value3 instanceof NativeJsonElement)
      return this.fromElement(value3, options, hashContext);
    if (!typeInfo)
      dependency("JsonNode.ConvertFromValue<T> actual JsonTypeInfo<T>");
    return NativeJsonDomValue.create(value3, typeInfo, options, hashContext);
  }
  static serializeToNode(value3, typeInfo, hashContext) {
    domNull(typeInfo, "jsonTypeInfo");
    if (typeInfo.converterIsInternal === false)
      dependency("JsonSerializer.SerializeToNode original custom CLR converter");
    const policy = resolveNativeJsonSerializerPolicy(typeInfo.serializerOptions ?? "default");
    const raw3 = new NativeJsonElement(serializeNativeJson(value3, typeInfo.jsonType, policy), { maxDepth: policy.maxDepth });
    const options = { propertyNameCaseInsensitive: policy.propertyNameCaseInsensitive };
    return this.fromElement(raw3, options, hashContext);
  }
  /** JsonNodeConverter.Read uses copied primitive payloads; WriteNode/Parse uses Element values. */
  static deserialize(json6, options, hashContext) {
    const policy = resolveNativeJsonSerializerPolicy(options ?? "default");
    const nodeOptions2 = { propertyNameCaseInsensitive: policy.propertyNameCaseInsensitive };
    validateNativeJsonText(json6);
    let firstToken, result3 = null;
    try {
      scanNativeJson(json6, (token2) => {
        if (firstToken !== void 0)
          return;
        firstToken = token2;
        if (token2.type === "String" || token2.type === "Number" || token2.type === "True" || token2.type === "False") {
          result3 = new NativeJsonDomJsonPrimitiveValue(new NativeJsonElement(json6.slice(token2.start, token2.end)), nodeOptions2, hashContext);
        }
      }, { maxDepth: policy.maxDepth });
    } catch (failure) {
      let converted;
      if (failure instanceof NativeJsonParseError) {
        converted = new NativeJsonSerializerError("JsonException", failure.message.replace(" LineNumber:", " Path: $ | LineNumber:"), "$", failure.lineNumber, failure.bytePositionInLine);
      } else if (failure instanceof NativeJsonValueError && failure.source === nativeJsonRethrowableExceptionSource && (failure.exceptionType === "InvalidOperationException" || failure.exceptionType === "FormatException")) {
        const position = nativeJsonPosition(json6, firstToken.end);
        converted = new NativeJsonSerializerError("JsonException", `The JSON value could not be converted to System.Text.Json.Nodes.JsonNode. Path: $ | LineNumber: ${position.lineNumber} | BytePositionInLine: ${position.bytePositionInLine}.`, "$", position.lineNumber, position.bytePositionInLine);
      } else
        throw failure;
      Object.defineProperty(converted, "innerException", { value: failure, enumerable: false });
      throw converted;
    }
    return firstToken?.type === "StartObject" || firstToken?.type === "StartArray" ? this.fromElement(new NativeJsonElement(json6, { maxDepth: policy.maxDepth }), nodeOptions2, hashContext) : result3;
  }
};
var NativeJsonDomObject = class _NativeJsonDomObject extends NativeJsonDomNode {
  #element;
  #dictionary;
  #keys;
  #values;
  constructor(properties3, options, hashContext) {
    super(options, hashContext);
    if (properties3 !== void 0) {
      const dictionary5 = this.newDictionaryCore(properties3 instanceof NativeJsonDomCollection ? properties3.count : 0);
      for (const [name, node3] of properties3) {
        nodeInput(node3);
        dictionary5.add(name, node3);
        node3?.assignParentCore(this);
      }
      this.#dictionary = dictionary5;
    }
  }
  static fromElement(element18, options, hashContext) {
    if (element18.valueKind === "Null")
      return null;
    if (element18.valueKind !== "Object")
      domFailure("InvalidOperationException", "The element must be of type 'Object'");
    const node3 = new _NativeJsonDomObject(void 0, options, hashContext);
    node3.#element = element18;
    return node3;
  }
  newDictionaryCore(capacity = 0) {
    const options = this.options, context3 = this.hashContext;
    if (context3 === void 0)
      dependency("JsonObject original SourceHost StringComparer hash context");
    return new NativeJsonDomOrderedDictionary(null, context3, options?.propertyNameCaseInsensitive ?? false, capacity);
  }
  get dictionary() {
    if (this.#dictionary !== void 0)
      return this.#dictionary;
    const dictionary5 = this.newDictionaryCore();
    if (this.#element !== void 0)
      for (const property7 of this.#element.enumerateObject()) {
        const node3 = NativeJsonDomNode.fromElement(property7.value, this.options, this.hashContext);
        node3?.setParentCore(this);
        dictionary5.add(property7.name, node3);
      }
    this.#dictionary = dictionary5;
    this.#element = void 0;
    return dictionary5;
  }
  get underlyingElement() {
    return this.#element;
  }
  get count() {
    return this.dictionary.count;
  }
  getValueKind() {
    return "Object";
  }
  get(name) {
    if (typeof name === "number")
      return this.getAt(name)[1];
    propertyName(name);
    return this.dictionary.tryGetValue(name).value;
  }
  tryGetPropertyValue(name) {
    propertyName(name);
    return this.dictionary.tryGetValue(name);
  }
  containsKey(name) {
    propertyName(name);
    return this.dictionary.indexOf(name) >= 0;
  }
  indexOf(name) {
    propertyName(name);
    return this.dictionary.indexOf(name);
  }
  getAt(index3) {
    return this.dictionary.getAt(index3);
  }
  set(name, node3) {
    if (typeof name === "number") {
      this.setAt(name, node3);
      return;
    }
    propertyName(name);
    nodeInput(node3);
    const dictionary5 = this.dictionary, added = dictionary5.tryAdd(name, node3);
    if (!added.added) {
      const existing = dictionary5.getAt(added.index)[1];
      if (node3 === existing)
        return;
      existing?.setParentCore(null);
      dictionary5.setAt(added.index, node3);
    }
    node3?.assignParentCore(this);
  }
  add(name, node3) {
    propertyName(name);
    nodeInput(node3);
    this.dictionary.add(name, node3);
    node3?.assignParentCore(this);
  }
  tryAdd(name, node3) {
    propertyName(name);
    nodeInput(node3);
    const result3 = this.dictionary.tryAdd(name, node3);
    if (result3.added)
      node3?.assignParentCore(this);
    return result3;
  }
  setAt(index3, node3) {
    nodeInput(node3);
    const dictionary5 = this.dictionary, existing = dictionary5.getAt(index3)[1];
    dictionary5.setAt(index3, node3);
    existing?.setParentCore(null);
    node3?.assignParentCore(this);
  }
  setPairAt(index3, name, node3) {
    propertyName(name);
    nodeInput(node3);
    const dictionary5 = this.dictionary, existing = dictionary5.getAt(index3)[1];
    dictionary5.setPairAt(index3, name, node3);
    existing?.setParentCore(null);
    node3?.assignParentCore(this);
  }
  insert(index3, name, node3) {
    propertyName(name);
    nodeInput(node3);
    this.dictionary.insert(index3, name, node3);
    node3?.assignParentCore(this);
  }
  remove(name) {
    propertyName(name);
    const removed = this.dictionary.remove(name);
    if (removed.removed)
      removed.value?.setParentCore(null);
    return removed.removed;
  }
  removePair(name, _node) {
    return this.remove(name);
  }
  removeAt(index3) {
    const dictionary5 = this.dictionary, node3 = dictionary5.getAt(index3)[1];
    dictionary5.removeAt(index3);
    node3?.setParentCore(null);
  }
  clear() {
    if (this.#dictionary === void 0) {
      this.#element = void 0;
      return;
    }
    for (const [, node3] of this.#dictionary.entries())
      node3?.setParentCore(null);
    this.#dictionary.clear();
  }
  containsPair(name, node3) {
    const dictionary5 = this.dictionary;
    domNull(name, "item");
    const found = dictionary5.tryGetValue(name);
    return found.found && found.value === node3;
  }
  indexOfPair(name, node3) {
    const found = this.dictionary.tryGetValue(name);
    return found.found && found.value === node3 ? found.index : -1;
  }
  copyTo(array19, index3) {
    this.dictionary.copyTo(array19, index3);
  }
  getEnumerator() {
    return this.dictionary.getEnumerator();
  }
  entries() {
    return this.dictionary.entries();
  }
  get keys() {
    const dictionary5 = this.dictionary;
    return this.#keys ??= new NativeJsonDomReadOnlyCollection(dictionary5, (pair) => pair[0], (name) => dictionary5.indexOf(name));
  }
  get values() {
    return this.#values ??= new NativeJsonDomReadOnlyCollection(this.dictionary, (pair) => pair[1]);
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  propertyNameCore(node3) {
    for (const [name, value3] of this.dictionary.entries())
      if (value3 === node3)
        return name;
    return "";
  }
  pathForChildCore(child2) {
    for (const [name, value3] of this.dictionary.entries())
      if (value3 === child2)
        return this.getPath() + pathProperty(name);
    return domFailure("InvalidOperationException", "Nullable object must have a value.");
  }
  deepClone() {
    if (this.#dictionary === void 0)
      return this.#element === void 0 ? new _NativeJsonDomObject(void 0, this.options, this.hashContext) : _NativeJsonDomObject.fromElement(this.#element.clone(), this.options, this.hashContext);
    const clone2 = new _NativeJsonDomObject(void 0, this.options, this.hashContext);
    clone2.#dictionary = clone2.newDictionaryCore(this.#dictionary.count);
    for (const [name, node3] of this.#dictionary.entries())
      clone2.add(name, node3?.deepClone() ?? null);
    return clone2;
  }
  deepEqualsCore(other) {
    if (other instanceof NativeJsonDomArray)
      return false;
    if (other instanceof NativeJsonDomValue)
      return other.deepEqualsCore(this);
    if (!(other instanceof _NativeJsonDomObject))
      return false;
    const current = this.dictionary, compared = other.dictionary;
    if (current.count !== compared.count)
      return false;
    for (const [name, node3] of current.entries()) {
      const found = compared.tryGetValue(name);
      if (!found.found || !NativeJsonDomNode.deepEquals(node3, found.value))
        return false;
    }
    return true;
  }
  writeCore(context3, depth) {
    if (this.#dictionary === void 0 && this.#element !== void 0)
      return writeElement(this.#element, context3, depth);
    startContainer(context3, depth);
    const entries2 = this.dictionary.entries(), parts2 = [];
    for (const [name, node3] of entries2)
      parts2.push(serializeNativeJsonString(name, context3.encoder) + (context3.indented ? ": " : ":") + writeChild(node3, context3, depth + 1));
    return containerText("{", "}", parts2, context3, depth);
  }
};
var NativeJsonDomReadOnlyCollection = class {
  dictionary;
  select;
  find;
  constructor(dictionary5, select2, find5) {
    this.dictionary = dictionary5;
    this.select = select2;
    this.find = find5;
  }
  get count() {
    return this.dictionary.count;
  }
  get isReadOnly() {
    return true;
  }
  getAt(index3) {
    return this.select(this.dictionary.getAt(index3));
  }
  indexOf(value3) {
    if (this.find)
      return this.find(value3);
    for (let at6 = 0; at6 < this.count; at6++)
      if (this.getAt(at6) === value3)
        return at6;
    return -1;
  }
  contains(value3) {
    return this.indexOf(value3) >= 0;
  }
  copyTo(array19, index3) {
    domNull(array19, "array");
    domOrderedNonNegative(index3, "arrayIndex");
    if (array19.length - index3 < this.count)
      domFailure("ArgumentException", "Destination array is not long enough to copy all the items in the collection. Check array index and length. (Parameter 'array')", "array");
    for (let at6 = 0; at6 < this.count; at6++)
      array19[index3++] = this.getAt(at6);
  }
  getEnumerator() {
    const original = this.dictionary.getEnumerator(), select2 = this.select;
    return { moveNext: () => original.moveNext(), get current() {
      return select2(original.current);
    }, get checkedCurrent() {
      return select2(original.checkedCurrent);
    }, reset: () => original.reset(), dispose: () => original.dispose() };
  }
  [Symbol.iterator]() {
    if (this.count === 0)
      return { next: () => ({ done: true, value: void 0 }), [Symbol.iterator]() {
        return this;
      } };
    return domIterator(this.getEnumerator());
  }
  readOnly() {
    throw new NativeJsonSerializerError("NotSupportedException", "Specified method is not supported.", null, null, null);
  }
  add(_value) {
    this.readOnly();
  }
  clear() {
    this.readOnly();
  }
  remove(_value) {
    return this.readOnly();
  }
  insert(_index, _value) {
    this.readOnly();
  }
  removeAt(_index) {
    this.readOnly();
  }
  setAt(_index, _value) {
    this.readOnly();
  }
};
var NativeJsonDomArray = class _NativeJsonDomArray extends NativeJsonDomNode {
  #element;
  #list;
  constructor(items, options, hashContext) {
    super(options, hashContext);
    if (items !== void 0) {
      domNull(items, "collection");
      const list8 = new NativeJsonDomList(null, items);
      for (const node3 of list8.toArray()) {
        nodeInput(node3);
        node3?.assignParentCore(this);
      }
      this.#list = list8;
    }
  }
  static fromElement(element18, options, hashContext) {
    if (element18.valueKind === "Null")
      return null;
    if (element18.valueKind !== "Array")
      domFailure("InvalidOperationException", "The element must be of type 'Array'");
    const node3 = new _NativeJsonDomArray(void 0, options, hashContext);
    node3.#element = element18;
    return node3;
  }
  get list() {
    if (this.#list !== void 0)
      return this.#list;
    const list8 = new NativeJsonDomList(null, void 0, this.#element?.getArrayLength() ?? 0);
    if (this.#element !== void 0)
      for (const element18 of this.#element.enumerateArray()) {
        const node3 = NativeJsonDomNode.fromElement(element18, this.options, this.hashContext);
        node3?.assignParentCore(this);
        list8.add(node3);
      }
    this.#list = list8;
    this.#element = void 0;
    return list8;
  }
  get underlyingElement() {
    return this.#element;
  }
  get count() {
    return this.list.count;
  }
  getValueKind() {
    return "Array";
  }
  getAt(index3) {
    return this.list.get(index3);
  }
  setAt(index3, node3) {
    nodeInput(node3);
    node3?.assignParentCore(this);
    const list8 = this.list;
    list8.get(index3)?.setParentCore(null);
    list8.set(index3, node3);
  }
  add(node3) {
    nodeInput(node3);
    node3?.assignParentCore(this);
    this.list.add(node3);
  }
  addValue(value3, typeInfo) {
    this.add(NativeJsonDomNode.convertFromValue(value3, typeInfo, this.options, this.hashContext));
  }
  insert(index3, node3) {
    nodeInput(node3);
    node3?.assignParentCore(this);
    this.list.insert(index3, node3);
  }
  contains(node3) {
    return this.list.indexOf(node3) >= 0;
  }
  indexOf(node3) {
    return this.list.indexOf(node3);
  }
  remove(node3) {
    const removed = this.list.remove(node3);
    if (removed)
      node3?.setParentCore(null);
    return removed;
  }
  removeAt(index3) {
    const list8 = this.list, node3 = list8.get(index3);
    list8.removeAt(index3);
    node3?.setParentCore(null);
  }
  removeAll(match2) {
    domNull(match2, "match");
    return this.list.removeAll((node3) => {
      if (!match2(node3))
        return false;
      node3?.setParentCore(null);
      return true;
    });
  }
  removeRange(index3, count5) {
    domNodeNonNegative(index3, "index");
    domNodeNonNegative(count5, "count");
    const list8 = this.list;
    if (list8.count - index3 < count5)
      domFailure("ArgumentException", "Offset and length were out of bounds for the array or count is greater than the number of elements from index to the end of the source collection.");
    if (count5 > 0) {
      for (let at6 = 0; at6 < count5; at6++)
        list8.get(index3 + at6)?.setParentCore(null);
      list8.removeRange(index3, count5);
    }
  }
  clear() {
    if (this.#list === void 0) {
      this.#element = void 0;
      return;
    }
    for (let at6 = 0; at6 < this.#list.count; at6++)
      this.#list.get(at6)?.setParentCore(null);
    this.#list.clear();
  }
  copyTo(array19, index3) {
    this.list.copyTo(array19, index3);
  }
  toArray() {
    return this.list.toArray();
  }
  getEnumerator() {
    return this.list.getEnumerator();
  }
  [Symbol.iterator]() {
    return this.list.values();
  }
  *getValues(request) {
    for (const node3 of this.list.values()) {
      if (node3 === null) {
        if (!["System.String", "System.Object"].includes(clr(request)) && !(typeof request !== "string" && request.nullableUnderlyingClrType !== void 0))
          dependency("GetValues<T> CLR null unboxing");
        yield null;
      } else
        yield node3.getValue(request);
    }
  }
  pathForChildCore(child2) {
    return this.getPath() + `[${this.list.indexOf(child2) >>> 0}]`;
  }
  deepClone() {
    if (this.#list === void 0)
      return this.#element === void 0 ? new _NativeJsonDomArray(void 0, this.options, this.hashContext) : _NativeJsonDomArray.fromElement(this.#element.clone(), this.options, this.hashContext);
    const clone2 = new _NativeJsonDomArray(void 0, this.options, this.hashContext);
    clone2.#list = new NativeJsonDomList(null, void 0, this.#list.count);
    for (let at6 = 0; at6 < this.#list.count; at6++)
      clone2.add(this.#list.get(at6)?.deepClone() ?? null);
    return clone2;
  }
  deepEqualsCore(other) {
    if (other instanceof NativeJsonDomObject)
      return false;
    if (other instanceof NativeJsonDomValue)
      return other.deepEqualsCore(this);
    if (!(other instanceof _NativeJsonDomArray))
      return false;
    const current = this.list, compared = other.list;
    if (current.count !== compared.count)
      return false;
    for (let at6 = 0; at6 < current.count; at6++)
      if (!NativeJsonDomNode.deepEquals(current.get(at6), compared.get(at6)))
        return false;
    return true;
  }
  writeCore(context3, depth) {
    if (this.#list === void 0 && this.#element !== void 0)
      return writeElement(this.#element, context3, depth);
    startContainer(context3, depth);
    const parts2 = [];
    for (const node3 of this.list.values())
      parts2.push(writeChild(node3, context3, depth + 1));
    return containerText("[", "]", parts2, context3, depth);
  }
};
function containerText(start, end, parts2, context3, depth) {
  if (!parts2.length)
    return start + end;
  return context3.indented ? start + "\n" + "  ".repeat(depth + 1) + parts2.join(",\n" + "  ".repeat(depth + 1)) + "\n" + "  ".repeat(depth) + end : start + parts2.join(",") + end;
}
var NativeJsonDomValue = class extends NativeJsonDomNode {
  deepEqualsCore(other) {
    if (this.getValueKind() !== other.getValueKind())
      return false;
    return elementEquals(toComparisonElement(this), toComparisonElement(other));
  }
  static create(value3, typeInfo, options, hashContext) {
    if (value3 === null)
      return null;
    if (value3 instanceof NativeJsonDomNode)
      domFailure("ArgumentException", "A JsonNode cannot be used as a value. (Parameter 'value')", "value");
    if (value3 instanceof NativeJsonElement && typeInfo?.converterIsInternal !== false) {
      if (value3.valueKind === "Null")
        return null;
      if (value3.valueKind === "Object" || value3.valueKind === "Array")
        domFailure("InvalidOperationException", "The element cannot be an object or array.");
      return new NativeJsonDomElementValue(value3, options, hashContext);
    }
    if (!typeInfo)
      dependency("JsonValue.Create<T> actual JsonTypeInfo<T>");
    const policy = resolveNativeJsonSerializerPolicy(typeInfo.serializerOptions ?? "default");
    return primitiveKinds[typeInfo.nullableUnderlyingClrType ?? typeInfo.clrType] !== void 0 && typeInfo.converterIsInternal !== false && !(policy.numberHandling & 2) ? new NativeJsonDomPrimitiveValue(value3, typeInfo, options, hashContext) : new NativeJsonDomCustomizedValue(value3, typeInfo, options, hashContext);
  }
  static createWithTypeInfo(value3, typeInfo, options, hashContext) {
    domNull(typeInfo, "jsonTypeInfo");
    return this.create(value3, typeInfo, options, hashContext);
  }
};
var NativeJsonDomElementValue = class _NativeJsonDomElementValue extends NativeJsonDomValue {
  value;
  constructor(value3, options, hashContext) {
    super(options, hashContext);
    this.value = value3;
  }
  get underlyingElement() {
    return this.value;
  }
  getValueKind() {
    return this.value.valueKind;
  }
  deepClone() {
    return new _NativeJsonDomElementValue(this.value.clone(), this.options, this.hashContext);
  }
  toString() {
    return this.value.valueKind === "String" ? this.value.getString() : super.toString();
  }
  tryGetValue(request) {
    const type3 = typeof request === "string" ? request : request.nullableUnderlyingClrType ?? request.clrType;
    if (type3 === "System.Object" || type3 === "System.ValueType" || type3 === "System.Text.Json.JsonElement")
      return { success: true, value: this.value };
    return tryElementValue(this.value, request);
  }
  getValue(request) {
    const result3 = this.tryGetValue(request);
    if (!result3.success)
      domFailure("InvalidOperationException", `An element of type '${this.value.valueKind}' cannot be converted to a '${clr(request)}'.`);
    return result3.value;
  }
  deepEqualsCore(other) {
    if (other.underlyingElement !== void 0)
      return elementEquals(this.value, other.underlyingElement);
    if (other instanceof NativeJsonDomValue)
      return other.deepEqualsCore(this);
    return super.deepEqualsCore(other);
  }
  writeCore(context3, depth) {
    return writeElement(this.value, context3, depth);
  }
};
var NativeJsonDomTypedValue = class extends NativeJsonDomValue {
  value;
  typeInfo;
  constructor(value3, typeInfo, options, hashContext) {
    super(options, hashContext);
    this.value = value3;
    this.typeInfo = typeInfo;
    domNull(typeInfo, "jsonTypeInfo");
  }
  tryGetValue(request) {
    const target6 = typeof request === "string" ? request : request.nullableUnderlyingClrType ?? request.clrType;
    const runtime = this.typeInfo.runtimeClrType ?? this.typeInfo.nullableUnderlyingClrType ?? this.typeInfo.clrType;
    if (target6 === "System.Object" || runtime === target6 || this.typeInfo.assignableTo?.includes(target6))
      return { success: true, value: this.value };
    if (this.typeInfo.assignableTo === void 0 && !["System.String", "System.Boolean", "System.Char", "System.Int32", "System.Int64", "System.Double", "System.Decimal", "System.DateTimeOffset", "System.Text.Json.JsonElement"].includes(target6))
      dependency(`CLR Is(${target6}) actual runtime base/interface metadata`);
    return { success: false, value: valueDefault(request) };
  }
  getValue(request) {
    const result3 = this.tryGetValue(request);
    if (!result3.success)
      domFailure("InvalidOperationException", `A value of type '${this.typeInfo.clrType}' cannot be converted to a '${clr(request)}'.`);
    return result3.value;
  }
  serializeValueCore(context3) {
    if (this.typeInfo.converterIsInternal === false)
      dependency("JsonValue customized original CLR converter");
    const actualType = this.typeInfo.nullableUnderlyingClrType ?? this.typeInfo.clrType;
    if (primitiveKinds[actualType] !== void 0 && primitiveSerializerKinds[actualType] !== this.typeInfo.jsonType.kind)
      dependency(`JsonValue<${actualType}> original unique CLR converter`);
    const policy = resolveNativeJsonSerializerPolicy(context3.serializerOptions ?? this.typeInfo.serializerOptions ?? "default");
    return serializeNativeJson(this.value, this.typeInfo.jsonType, { ...policy, encoder: context3.encoder });
  }
  writeCore(context3, depth) {
    const text58 = this.serializeValueCore(context3);
    return writeElement(new NativeJsonElement(text58, { maxDepth: Math.max(64, context3.maxDepth) }), context3, depth);
  }
};
var NativeJsonDomPrimitiveValue = class _NativeJsonDomPrimitiveValue extends NativeJsonDomTypedValue {
  #kind;
  constructor(value3, typeInfo, options, hashContext) {
    super(value3, typeInfo, options, hashContext);
    const actualType = typeInfo.nullableUnderlyingClrType ?? typeInfo.clrType;
    const kind3 = primitiveKinds[actualType];
    if (kind3 === void 0)
      dependency("JsonValuePrimitive<T> supported CLR type");
    this.#kind = actualType === "System.Boolean" ? value3 ? "True" : "False" : kind3;
  }
  getValueKind() {
    return this.#kind;
  }
  deepClone() {
    return new _NativeJsonDomPrimitiveValue(this.value, this.typeInfo, this.options, this.hashContext);
  }
  toString() {
    return this.typeInfo.clrType === "System.String" ? this.value : super.toString();
  }
  writeCore(context3, depth) {
    const effective = { ...context3, serializerOptions: context3.serializerOptions ?? "default" };
    if ((this.typeInfo.nullableUnderlyingClrType ?? this.typeInfo.clrType) === "System.DateTimeOffset") {
      return this.serializeValueCore(effective);
    }
    return super.writeCore(effective, depth);
  }
  deepEqualsCore(other) {
    if (other instanceof NativeJsonDomValue) {
      const converted = other.tryGetValue(this.typeInfo);
      if (converted.success) {
        if (this.value instanceof NativeJsonDecimalValue && converted.value instanceof NativeJsonDecimalValue)
          return compareNativeJsonDecimal(this.value, converted.value) === 0;
        if (this.value instanceof NativeJsonDateTimeOffsetValue && converted.value instanceof NativeJsonDateTimeOffsetValue)
          return this.value.utcTicks === converted.value.utcTicks;
        return this.value === converted.value || typeof this.value === "number" && typeof converted.value === "number" && Number.isNaN(this.value) && Number.isNaN(converted.value);
      }
    }
    return super.deepEqualsCore(other);
  }
};
var NativeJsonDomCustomizedValue = class extends NativeJsonDomTypedValue {
  #kind;
  writeCore(context3, depth) {
    if (depth !== 0)
      dependency("JsonTypeInfo.Serialize original writer CurrentDepth/serializer context");
    return super.writeCore(context3, depth);
  }
  getValueKind() {
    if (this.#kind === void 0)
      this.#kind = readFirstKind(this.write());
    return this.#kind;
  }
  deepClone() {
    return NativeJsonDomNode.serializeToNode(this.value, this.typeInfo, this.hashContext);
  }
};
var NativeJsonDomJsonPrimitiveValue = class _NativeJsonDomJsonPrimitiveValue extends NativeJsonDomValue {
  #element;
  constructor(element18, options, hashContext) {
    super(options, hashContext);
    if (!["String", "Number", "True", "False"].includes(element18.valueKind))
      dependency("JsonValueOfJsonPrimitive primitive token");
    this.#element = element18.valueKind === "String" ? new NativeJsonElement(serializeNativeJsonString(element18.getString(), "unsafe-relaxed")) : element18.clone();
  }
  getValueKind() {
    return this.#element.valueKind;
  }
  deepClone() {
    return new _NativeJsonDomJsonPrimitiveValue(this.#element, this.options, this.hashContext);
  }
  toString() {
    return this.#element.valueKind === "String" ? this.#element.getString() : super.toString();
  }
  tryGetValue(request) {
    if (clr(request) === "System.Text.Json.JsonElement")
      return { success: true, value: this.#element.clone() };
    if (clr(request) === "System.Object")
      return { success: false, value: null };
    return tryElementValue(this.#element, request);
  }
  getValue(request) {
    const result3 = this.tryGetValue(request);
    if (!result3.success)
      domFailure("InvalidOperationException", `An element of type '${this.#element.valueKind}' cannot be converted to a '${clr(request)}'.`);
    return result3.value;
  }
  writeCore(context3, depth) {
    return writeElement(this.#element, context3, depth);
  }
};
function tryElementValue(element18, request) {
  const kind3 = element18.valueKind, type3 = typeof request === "string" ? request : request.nullableUnderlyingClrType ?? request.clrType;
  if (type3 === "System.String" && kind3 === "String")
    return { success: true, value: element18.getString() };
  if (type3 === "System.Char" && kind3 === "String") {
    const value3 = element18.getString();
    return value3.length === 1 ? { success: true, value: value3 } : { success: false, value: valueDefault(request) };
  }
  if (type3 === "System.Boolean" && (kind3 === "True" || kind3 === "False"))
    return { success: true, value: kind3 === "True" };
  const numeric = ["System.Int32", "System.Int64", "System.Double", "System.Decimal", "System.Int16", "System.UInt16", "System.SByte", "System.Byte", "System.UInt32", "System.UInt64", "System.Single"];
  const stringTypes = ["System.DateTime", "System.DateTimeOffset", "System.Guid"];
  if (!(kind3 === "Number" && numeric.includes(type3) || kind3 === "String" && stringTypes.includes(type3)))
    return { success: false, value: valueDefault(request) };
  const descriptor2 = requestDescriptor(request);
  if (primitiveSerializerKinds[type3] === void 0 || descriptor2?.kind !== primitiveSerializerKinds[type3])
    dependency(`JsonElement.TryGetValue<${type3}> original unique CLR converter/type metadata`);
  if (type3 === "System.Decimal")
    return tryGetNativeJsonElementDecimal(element18);
  if (type3 === "System.DateTimeOffset")
    return tryGetNativeJsonElementDateTimeOffset(element18, descriptor2?.kind === "date-time-offset" ? descriptor2.resolveLocalOffset : void 0);
  if (descriptor2 === void 0)
    dependency(`JsonElement.TryGetValue<${type3}> unique primitive converter`);
  try {
    return { success: true, value: deserializeNativeJson(element18.getRawText(), descriptor2) };
  } catch (failure) {
    if (!(failure instanceof NativeJsonSerializerError) || failure.exceptionType !== "JsonException")
      throw failure;
    return { success: false, value: valueDefault(type3) };
  }
}
function readFirstKind(json6) {
  const complete = Symbol("first JSON token");
  let kind3;
  try {
    scanNativeJson(json6, (token2) => {
      kind3 = token2.type === "StartObject" ? "Object" : token2.type === "StartArray" ? "Array" : token2.type === "String" || token2.type === "Number" || token2.type === "True" || token2.type === "False" || token2.type === "Null" ? token2.type : void 0;
      if (kind3 === void 0)
        dependency("JsonReaderHelper.ToValueKind unexpected token");
      throw complete;
    });
  } catch (error2) {
    if (error2 !== complete)
      throw error2;
  }
  return kind3 ?? dependency("JsonReaderHelper.ToValueKind missing token");
}
function toComparisonElement(node3) {
  return node3.underlyingElement ?? new NativeJsonElement(node3.write(), { maxDepth: 64 });
}
function rawName(property7) {
  return property7.getRawName();
}
function elementEquals(left, right) {
  left.getRawText();
  right.getRawText();
  const kind3 = left.valueKind;
  if (kind3 !== right.valueKind)
    return false;
  if (kind3 !== "Object" && kind3 !== "Array")
    return nativeJsonNodeDeepEquals(left, right);
  if (kind3 === "Array") {
    if (left.getArrayLength() !== right.getArrayLength())
      return false;
    const compared2 = right.enumerateArray();
    for (const node3 of left.enumerateArray())
      if (!elementEquals(node3, compared2.next().value))
        return false;
    return true;
  }
  const current = [...left.enumerateObject()], compared = [...right.enumerateObject()];
  if (current.length !== compared.length)
    return false;
  for (let at6 = 0; at6 < current.length; at6++) {
    if (nativeJsonRawStringsEqual(rawName(current[at6]), rawName(compared[at6]))) {
      if (!elementEquals(current[at6].value, compared[at6].value))
        return false;
      continue;
    }
    const queues = /* @__PURE__ */ new Map();
    for (let index3 = at6; index3 < compared.length; index3++) {
      const property7 = compared[index3], name = property7.name;
      let queue = queues.get(name);
      if (!queue) {
        queue = { values: [], index: 0 };
        queues.set(name, queue);
      }
      queue.values.push(property7.value);
    }
    for (let index3 = at6; index3 < current.length; index3++) {
      const property7 = current[index3], queue = queues.get(property7.name);
      if (!queue || queue.index >= queue.values.length || !elementEquals(property7.value, queue.values[queue.index++]))
        return false;
    }
    return true;
  }
  return true;
}

// dist/core/domains/form/native-dom-view.js
var views = /* @__PURE__ */ new WeakMap();
var nodes = /* @__PURE__ */ new WeakMap();
function nativeFormDomNode(view3) {
  return view3 !== null && typeof view3 === "object" ? nodes.get(view3) : void 0;
}
function nativeFormImportDom(value3, context3) {
  if (value3 === null)
    return null;
  const existing = nativeFormDomNode(value3);
  if (existing)
    return existing;
  if (value3 instanceof NativeJsonElement)
    return NativeJsonDomNode.fromElement(value3, void 0, context3);
  if (value3 instanceof Map) {
    const node3 = new NativeJsonDomObject(void 0, void 0, context3);
    for (const [key2, child2] of value3)
      node3.add(key2, nativeFormImportDom(child2, context3));
    return node3;
  }
  if (Array.isArray(value3))
    return new NativeJsonDomArray(value3.map((child2) => nativeFormImportDom(child2, context3)), void 0, context3);
  throw new TypeError("A native Form JSON node is required.");
}
var ObjectView = class extends Map {
  #node;
  constructor(node3) {
    super();
    this.#node = node3;
  }
  get size() {
    return this.#node.count;
  }
  get(key2) {
    const result3 = this.#node.tryGetPropertyValue(key2);
    return result3.found ? nativeFormDomView(result3.value) : void 0;
  }
  set(key2, value3) {
    this.#node.set(key2, nativeFormImportDom(value3, this.#node.hashContext));
    return this;
  }
  has(key2) {
    return this.#node.containsKey(key2);
  }
  delete(key2) {
    return this.#node.remove(key2);
  }
  clear() {
    this.#node.clear();
  }
  *entries() {
    for (const [key2, value3] of this.#node)
      yield [key2, nativeFormDomView(value3)];
  }
  *keys() {
    yield* this.#node.keys;
  }
  *values() {
    for (const value3 of this.#node.values)
      yield nativeFormDomView(value3);
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  forEach(callback, thisArg) {
    for (const [key2, value3] of this)
      callback.call(thisArg, value3, key2, this);
  }
};
var arrayIndex = (key2) => typeof key2 === "string" && /^(0|[1-9][0-9]*)$/.test(key2) && Number(key2) < 4294967295 ? Number(key2) : void 0;
var integer2 = (value3) => Number.isNaN(value3) || value3 === 0 ? 0 : Math.trunc(value3);
function arrayView(node3) {
  const target6 = [];
  const values3 = function* () {
    for (const child2 of node3)
      yield nativeFormDomView(child2);
  };
  const splice = function(start, deleteCount, ...items) {
    const length2 = node3.count, offset = integer2(Number(start));
    const index3 = offset < 0 ? Math.max(length2 + offset, 0) : Math.min(offset, length2);
    const count5 = arguments.length < 2 ? length2 - index3 : Math.min(Math.max(integer2(Number(deleteCount)), 0), length2 - index3);
    const removed = node3.toArray().slice(index3, index3 + count5).map(nativeFormDomView);
    node3.removeRange(index3, count5);
    for (let at6 = 0; at6 < items.length; at6++)
      node3.insert(index3 + at6, nativeFormImportDom(items[at6], node3.hashContext));
    return removed;
  };
  return new Proxy(target6, {
    get(array19, key2, receiver) {
      const index3 = arrayIndex(key2);
      if (index3 !== void 0)
        return index3 < node3.count ? nativeFormDomView(node3.getAt(index3)) : void 0;
      if (key2 === "length")
        return node3.count;
      if (key2 === Symbol.iterator || key2 === "values")
        return values3;
      if (key2 === "splice")
        return splice;
      if (key2 === "push")
        return (...items) => {
          for (const item3 of items)
            node3.add(nativeFormImportDom(item3, node3.hashContext));
          return node3.count;
        };
      if (key2 === "unshift")
        return (...items) => {
          splice(0, 0, ...items);
          return node3.count;
        };
      if (key2 === "pop")
        return () => node3.count ? splice(node3.count - 1, 1)[0] : void 0;
      if (key2 === "shift")
        return () => node3.count ? splice(0, 1)[0] : void 0;
      return Reflect.get(array19, key2, receiver);
    },
    has(array19, key2) {
      const index3 = arrayIndex(key2);
      return index3 === void 0 ? Reflect.has(array19, key2) : index3 < node3.count;
    },
    set(array19, key2, value3, receiver) {
      const index3 = arrayIndex(key2);
      if (index3 !== void 0) {
        const child2 = nativeFormImportDom(value3, node3.hashContext);
        if (index3 === node3.count)
          node3.add(child2);
        else
          node3.setAt(index3, child2);
        return true;
      }
      if (key2 === "length") {
        if (!Number.isInteger(value3) || value3 < 0 || value3 > 4294967295)
          throw new RangeError("Invalid array length");
        if (value3 > node3.count)
          throw new TypeError("JsonArray does not support sparse extension.");
        node3.removeRange(value3, node3.count - value3);
        return true;
      }
      return Reflect.set(array19, key2, value3, receiver);
    },
    ownKeys() {
      return [...Array.from({ length: node3.count }, (_, index3) => String(index3)), "length"];
    },
    getOwnPropertyDescriptor(array19, key2) {
      const index3 = arrayIndex(key2);
      return index3 !== void 0 && index3 < node3.count ? { configurable: true, enumerable: true, writable: true, value: nativeFormDomView(node3.getAt(index3)) } : key2 === "length" ? { ...Reflect.getOwnPropertyDescriptor(array19, key2), value: node3.count } : Reflect.getOwnPropertyDescriptor(array19, key2);
    }
  });
}
function nativeFormDomView(node3) {
  if (node3 === null)
    return null;
  const previous = views.get(node3);
  if (previous)
    return previous;
  let view3;
  if (node3 instanceof NativeJsonDomObject)
    view3 = new ObjectView(node3);
  else if (node3 instanceof NativeJsonDomArray)
    view3 = arrayView(node3);
  else {
    view3 = new Proxy(new NativeJsonElement(), { get(_target, key2) {
      if (key2 === "valueKind")
        return node3.getValueKind();
      const element18 = node3.underlyingElement ?? new NativeJsonElement(node3.write());
      const value3 = Reflect.get(element18, key2, element18);
      return typeof value3 === "function" ? value3.bind(element18) : value3;
    } });
  }
  views.set(node3, view3);
  nodes.set(view3, node3);
  return view3;
}
function nativeFormParse(json6, context3, maxDepth = 64) {
  if (context3 === void 0)
    throw new TypeError("The host NativeJsonDomHashContext is required.");
  return nativeFormDomView(NativeJsonDomNode.parse(json6, void 0, { maxDepth }, context3));
}
function cloneNativeFormNode(value3) {
  const node3 = nativeFormDomNode(value3);
  return node3 ? nativeFormDomView(node3.deepClone()) : cloneNativeJsonNode(value3);
}

// dist/core/domains/form/native-node.js
var isNativeFormNull = (node3) => node3 == null || !nativeFormDomNode(node3) && node3 instanceof NativeJsonElement && node3.valueKind === "Null";
function nativeFormObject(node3) {
  const physical = nativeFormDomNode(node3);
  if (physical)
    return physical instanceof NativeJsonDomObject ? node3 : void 0;
  return node3 === void 0 ? void 0 : nativeNodeObject(node3);
}
function nativeFormArray(node3) {
  const physical = nativeFormDomNode(node3);
  if (physical)
    return physical instanceof NativeJsonDomArray ? node3 : void 0;
  return Array.isArray(node3) ? node3 : node3 instanceof NativeJsonElement && node3.valueKind === "Array" ? [...node3.enumerateArray()] : void 0;
}
function nativeFormObjectProperty(parent, key2, create = false) {
  const node3 = parent.get(key2);
  if (create && isNativeFormNull(node3)) {
    parent.set(key2, /* @__PURE__ */ new Map());
    return nativeFormObject(parent.get(key2));
  }
  const result3 = nativeFormObject(node3);
  if (result3 && result3 !== node3)
    parent.set(key2, result3);
  return result3;
}
function nativeFormArrayProperty(parent, key2) {
  const node3 = parent.get(key2), result3 = nativeFormArray(node3);
  if (result3 && result3 !== node3)
    parent.set(key2, result3);
  return result3;
}
function nativeFormTryString(node3) {
  const physical = nativeFormDomNode(node3);
  if (physical) {
    if (!(physical instanceof NativeJsonDomValue))
      return null;
    const result3 = physical.tryGetValue(nativeJsonDomTypes.string);
    return result3.success ? result3.value : null;
  }
  return node3 instanceof NativeJsonElement && node3.valueKind === "String" ? node3.getString() : null;
}
function nativeFormNodeGetString(node3) {
  if (isNativeFormNull(node3))
    return null;
  const physical = nativeFormDomNode(node3);
  if (physical)
    return physical.getValue(nativeJsonDomTypes.string);
  if (!(node3 instanceof NativeJsonElement) || node3.valueKind === "Object" || node3.valueKind === "Array")
    throw new NativeJsonValueError("InvalidOperationException", "The node must be of type 'JsonValue'.");
  if (node3.valueKind === "String")
    return node3.getString();
  throw new NativeJsonValueError("InvalidOperationException", `An element of type '${node3.valueKind}' cannot be converted to a 'System.String'.`);
}
function nativeFormLiteral(value3) {
  return nativeFormDomView(NativeJsonDomValue.create(value3, typeof value3 === "string" ? nativeJsonDomTypes.string : typeof value3 === "boolean" ? nativeJsonDomTypes.boolean : nativeJsonDomTypes.int32));
}
var NativeFormTreeVisitAction;
(function(NativeFormTreeVisitAction2) {
  NativeFormTreeVisitAction2[NativeFormTreeVisitAction2["Continue"] = 0] = "Continue";
  NativeFormTreeVisitAction2[NativeFormTreeVisitAction2["SkipChildren"] = 1] = "SkipChildren";
  NativeFormTreeVisitAction2[NativeFormTreeVisitAction2["Stop"] = 2] = "Stop";
})(NativeFormTreeVisitAction || (NativeFormTreeVisitAction = {}));
function nativeFormTraverse(root2, visitor, childrenResolver) {
  if (visitor == null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'visitor')", void 0, "visitor");
  const resolve3 = childrenResolver ?? ((control) => nativeFormArrayProperty(control, "children") ?? []);
  function visit3(node3) {
    const control = nativeFormObject(node3);
    if (control) {
      const result3 = visitor(control);
      if (result3.action === NativeFormTreeVisitAction.Stop)
        return result3.result ?? control;
      if (result3.action === NativeFormTreeVisitAction.SkipChildren)
        return void 0;
      for (const child2 of resolve3(control) ?? []) {
        const found = visit3(child2);
        if (found)
          return found;
      }
    } else {
      const children3 = nativeFormArray(node3);
      if (children3)
        for (const child2 of children3) {
          const found = visit3(child2);
          if (found)
            return found;
        }
    }
    return void 0;
  }
  return visit3(root2);
}
var objectSibling = (node3) => nativeFormDomNode(node3) ? nativeFormObject(node3) : node3 instanceof Map || node3 instanceof NativeJsonElement && node3.valueKind === "Object" ? node3 : void 0;
function nativeFormFindLocation(root2, predicate, rootParent, childrenResolver) {
  if (predicate == null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'predicate')", void 0, "predicate");
  const resolve3 = childrenResolver ?? ((control) => nativeFormArrayProperty(control, "children") ?? []);
  function visit3(node3, parent, siblings, index3, snapshot) {
    const control = nativeFormObject(node3);
    if (control) {
      if (control !== node3) {
        if (siblings && index3 >= 0)
          siblings[index3] = control;
        if (snapshot && index3 >= 0)
          snapshot[index3] = control;
      }
      if (predicate(control))
        return {
          control,
          parent,
          siblings,
          index: index3,
          previous: snapshot && index3 > 0 ? objectSibling(snapshot[index3 - 1]) : void 0,
          next: snapshot && index3 >= 0 && index3 + 1 < snapshot.length ? objectSibling(snapshot[index3 + 1]) : void 0
        };
      const children3 = resolve3(control) ?? [], childNodes = [...children3], childSiblings = Array.isArray(children3) ? children3 : void 0;
      for (let childIndex = 0; childIndex < childNodes.length; childIndex++) {
        const found = visit3(childNodes[childIndex], control, childSiblings, childIndex, childNodes);
        if (found)
          return found;
      }
    } else {
      const children3 = nativeFormArray(node3);
      if (children3)
        for (let childIndex = 0; childIndex < children3.length; childIndex++) {
          const found = visit3(children3[childIndex], parent, children3, childIndex, [...children3]);
          if (found)
            return found;
        }
    }
    return void 0;
  }
  return visit3(root2, rootParent ?? void 0, void 0, -1);
}
function nativeFormFindById(root2, controlId, rootParent, childrenResolver) {
  if (controlId === null)
    throw new NativeJsonValueError("ArgumentNullException", "Value cannot be null. (Parameter 'controlId')", void 0, "controlId");
  if (!hasNativeFormText(controlId))
    throw new NativeJsonValueError("ArgumentException", "The value cannot be an empty string or composed entirely of whitespace. (Parameter 'controlId')", void 0, "controlId");
  const id11 = trimNativeFormText(controlId);
  return nativeFormFindLocation(root2, (control) => nativeFormTryString(control.get("id")) === id11, rootParent, childrenResolver);
}
function nativeFormFind(root2, predicate) {
  return nativeFormFindLocation(root2, predicate)?.control;
}
function nativeFormPointerSet(control, pointer2, replacement) {
  requireFormMutation(hasNativeFormText(pointer2) && pointer2.startsWith("/") && !pointer2.split("/").slice(1).some((key2) => !key2), `'${pointer2}' is not a valid non-root JSON Pointer. (Parameter 'pointer')`);
  const parts2 = pointer2.slice(1).split("/").map((key2) => key2.replace(/~1/g, "/").replace(/~0/g, "~"));
  let current = control;
  for (const key2 of parts2.slice(0, -1)) {
    const child2 = nativeFormObjectProperty(current, key2, true);
    if (!child2)
      throw new FormMutationError("The node must be of type 'JsonObject'.");
    current = child2;
  }
  current.set(parts2.at(-1), cloneNativeFormNode(replacement));
}
function writeNativeFormNode(definition2) {
  return nativeFormDomNode(definition2)?.write({ serializerOptions: "context" }) ?? writeNativeJsonNode(definition2, "storage", 224);
}
function serializeNativeFormDefinition(definition2) {
  try {
    return writeNativeFormNode(definition2);
  } catch (error2) {
    if (error2 instanceof NativeJsonValueError && error2.exceptionType === "InvalidOperationException" && error2.source === nativeJsonRethrowableExceptionSource)
      throw new NativeJsonSerializerError("JsonException", "The object or value could not be serialized. Path: $.", "$", null, null);
    throw error2;
  }
}

// dist/core/domains/form/control-replacement.js
var record11 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var requiredTypes = {
  input: "text",
  textarea: "text",
  richtext: "text",
  checkbox: "text",
  radio: "text",
  hyperlink: "text",
  tag: "text",
  input_number: "number",
  currency: "number",
  percent: "number",
  rate: "number",
  switch: "boolean",
  datepicker: "date",
  daterange: "date",
  time: "date",
  calculated: "any",
  "location-picker": "location",
  signer: "signature",
  "file-upload": "file",
  "icon-upload": "img",
  "identity-picker": "user",
  "organization-picker": "groupselect",
  "cost-center-picker": "costcenter",
  metadata: "metadata",
  "mutiple-metadata": "mutiple-metadata",
  list: "list",
  lookup: "lookup",
  "lookup-list": "lookup",
  "search-filter": "filter",
  "select-filter": "filter",
  "check-filter": "filter",
  "radio-filter": "filter",
  "range-filter": "filter",
  "check-range": "filter",
  "date-filter": "filter",
  "relative-period": "filter",
  "hierarchy-filter": "filter",
  "sorting-filters": "filter"
};
function nativeObject(value3) {
  if (!record11(value3))
    throw new FormMutationError(value3 == null ? "Object reference not set to an instance of an object." : "The node must be of type 'JsonObject'.");
  return value3;
}
function controlType(control) {
  if (control.type == null)
    throw new FormMutationError("Object reference not set to an instance of an object.");
  return nativeFormNodeGetString(new NativeJsonElement(JSON.stringify(control.type)));
}
function bindingError(variables6, owner, property7, requiredType) {
  if (!variables6 || requiredType === void 0)
    return;
  const value3 = owner[property7], binding3 = typeof value3 === "string" ? value3 : null;
  if (!hasNativeFormText(binding3))
    return { code: "control_binding_required", message: `'${property7}' requires a compatible '${requiredType}' variable.` };
  if (requiredType === "filter") {
    const id11 = binding3.startsWith("__filter_") ? binding3.slice(9) : binding3;
    if (!variables6.filter.some((variable5) => variable5.id === id11))
      return { code: "control_binding_invalid", message: `Filter variable '${binding3}' is unavailable.` };
  } else if (binding3.startsWith("__temp_")) {
    if (!variables6.tempVars.some((variable5) => variable5.id === binding3.slice(7)))
      return { code: "control_binding_invalid", message: `Temporary variable '${binding3}' is unavailable.` };
  } else {
    const variable5 = variables6.basic.find((variable6) => variable6.id === binding3);
    if (!variable5)
      return { code: "control_binding_invalid", message: `Binding '${binding3}' requires a trusted '${requiredType}' variable.` };
    if (requiredType !== "any" && variable5.type !== requiredType)
      return {
        code: "control_binding_type_mismatch",
        message: `Variable '${binding3}' has type '${variable5.type}'; the replacement requires '${requiredType}'. Supply another compatible variable.`
      };
  }
}
function workflowControlBindingError(variables6, type3, binding3) {
  return bindingError(variables6, { binding: binding3 }, "binding", requiredTypes[type3]);
}
function prepareFormControlReplacement(existing, initial, schema4, variables6) {
  assertJson(existing);
  assertJson(initial);
  assertJson(schema4);
  const replacement = structuredClone(initial), type3 = controlType(replacement);
  const properties3 = record11(schema4.configurations) ? schema4.configurations : {};
  delete replacement.binding;
  if (type3 === "daterange")
    delete nativeObject(replacement.attrs)["binding-date-range"];
  const binding3 = existing.binding;
  if (Object.hasOwn(properties3, "binding") && binding3 != null && !record11(binding3) && !Array.isArray(binding3)) {
    replacement.binding = binding3;
    if (bindingError(variables6, replacement, "binding", requiredTypes[type3]))
      delete replacement.binding;
  }
  for (const property7 of ["label", "nv_label", "displayLabel", "readonly"])
    if ((property7 === "nv_label" || Object.hasOwn(properties3, property7)) && existing[property7] != null)
      replacement[property7] = structuredClone(existing[property7]);
  if (existing.parentCol != null)
    replacement.parentCol = structuredClone(existing.parentCol);
  const common = existing.attrs == null ? void 0 : nativeObject(existing.attrs).common;
  if (common != null)
    nativeObject(replacement.attrs).common = structuredClone(common);
  return replacement;
}
function controlIds(root2) {
  const ids = /* @__PURE__ */ new Set();
  const visit3 = (value3) => {
    if (Array.isArray(value3))
      value3.forEach(visit3);
    else if (record11(value3)) {
      if (value3.id != null && !record11(value3.id) && !Array.isArray(value3.id))
        ids.add(nativeFormNodeGetString(new NativeJsonElement(JSON.stringify(value3.id))));
      if (Array.isArray(value3.children))
        visit3(value3.children);
    }
  };
  visit3(root2);
  return ids;
}
function validateFormControlReplacement(form4, existing, replacement, resources3, variables6) {
  assertJson(form4);
  assertJson(existing);
  assertJson(replacement);
  const type3 = controlType(replacement);
  const error2 = bindingError(variables6, replacement, "binding", requiredTypes[type3]);
  if (error2)
    return error2;
  if (type3 === "daterange") {
    const attrs = nativeObject(replacement.attrs), error3 = bindingError(variables6, attrs, "binding-date-range", "date");
    if (error3)
      return error3;
    const nodeText4 = (value3) => value3 == null ? null : typeof value3 === "string" ? value3 : JSON.stringify(value3);
    if (nodeText4(replacement.binding) === nodeText4(attrs["binding-date-range"]))
      return { code: "control_binding_invalid", message: "Date range requires two distinct date variables." };
  }
  const remaining = controlIds(replacement);
  for (const removed of controlIds(existing))
    if (!remaining.has(removed)) {
      const references2 = formControlReferences(form4, existing, removed);
      if (references2.length)
        return { code: "control_has_references", message: `Replacement removes referenced control '${removed}'.`, details: { references: references2 } };
    }
  const validation5 = validateCompactControlSubtree(replacement, { resources: resources3 });
  if (!validation5.valid)
    return { code: "control_validation_failed", message: "Replacement control failed validation.", details: { Issues: validation5.issues } };
}

// dist/core/domains/form/property-resource.js
function readFormPropertyResource(content) {
  const orders = /* @__PURE__ */ new WeakMap();
  function materialize(node3) {
    if (node3 instanceof Map) {
      const value3 = Object.fromEntries([...node3].map(([key2, child2]) => [key2, materialize(child2)]));
      orders.set(value3, [...node3.keys()]);
      return value3;
    }
    if (Array.isArray(node3))
      return node3.map(materialize);
    return node3 && typeof node3 === "object" ? Number(node3.number) : node3;
  }
  return { value: materialize(parseProviderJson(content)), keys: (value3) => orders.get(value3) ?? Object.keys(value3) };
}

// dist/core/domains/list/field-control.js
var record12 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var optionalString = (value3) => typeof value3 === "string" ? value3 : void 0;
function rules(value3) {
  if (record12(value3))
    return structuredClone(value3);
  if (typeof value3 === "string" && !isBuilderWhitespace(value3)) {
    try {
      const parsed = readFormPropertyResource(value3).value;
      if (parsed === null)
        return {};
      requireFormMutation(record12(parsed), "The node must be of type 'JsonObject'.");
      return parsed;
    } catch (exception) {
      if (!(exception instanceof NativeJsonParseError))
        throw exception;
    }
  }
  return {};
}
function fieldName(value3) {
  if (typeof value3 === "string" && !isBuilderWhitespace(value3))
    return trimBuilderWhitespace(value3);
  if (record12(value3))
    return optionalString(value3.FieldName) ?? optionalString(value3.fieldName);
  return void 0;
}
function dataListFieldControl(field3, id11, uuid2) {
  text(id11, "control/id");
  const attrs = rules(field3.Rules);
  requireValue(attrs.readonly == null || typeof attrs.readonly === "boolean", "InvalidFieldReadonly", "Rules.readonly");
  if (field3.Type === "autonumber")
    delete attrs.required;
  const control = {
    id: id11,
    binding: field3.FieldName,
    type: field3.Type,
    label: field3.DisplayName,
    readonly: attrs.readonly === true,
    attrs,
    fieldID: field3.FieldID,
    isFilter: field3.IsFilter,
    isUnique: field3.IsUnique,
    isSystem: field3.IsSystem,
    status: field3.Status,
    nv_label: `field_${field3.FieldName}`
  };
  if (!record12(attrs.common))
    attrs.common = {};
  const common = attrs.common;
  common.margin ??= [null, { top: 0, right: 0, bottom: 0, left: 0 }];
  if (["textarea", "richtext", "list", "collection", "comments", "kanban", "gantt", "table-v2"].includes(field3.Type))
    common.grid = { position: [null, { type: "2", cStart: 1, cEnd: -1 }] };
  if (field3.DefaultValue != null)
    control.value = structuredClone(field3.DefaultValue);
  if (field3.Type === "list" && !Array.isArray(attrs["list-fields"]) && Array.isArray(attrs["list-variables"])) {
    const fields2 = [];
    for (const variable5 of attrs["list-variables"]) {
      if (!record12(variable5))
        continue;
      const sourceType = optionalString(variable5.type), binding3 = optionalString(variable5.field) ?? optionalString(variable5.id);
      if (sourceType === void 0 || isBuilderWhitespace(sourceType) || binding3 === void 0 || isBuilderWhitespace(binding3))
        continue;
      requireValue(variable5.editable == null || typeof variable5.editable === "boolean", "InvalidListVariableEditable", "editable");
      const type3 = { text: "input", number: "input_number", boolean: "switch", date: "datepicker", file: "file-upload", metadata: "metadata", user: "identity-picker", costcenter: "cost-center-picker", groupselect: "organization-picker", location: "location-picker", lookup: "lookup", img: "icon-upload", "mutiple-metadata": "mutiple-metadata" }[sourceType] ?? "input";
      const editor = { list_field: true, list_field_binding: field3.FieldName, list_control_id: id11 };
      let value3 = variable5.value;
      if (typeof value3 === "string") {
        try {
          value3 = JSON.parse(value3);
        } catch (exception) {
          if (!(exception instanceof SyntaxError))
            throw exception;
          value3 = null;
        }
      }
      if (["metadata", "mutiple-metadata"].includes(sourceType) && record12(value3)) {
        for (const key2 of ["source", "categoryId"])
          if (value3[key2] != null)
            editor[key2] = structuredClone(value3[key2]);
      }
      if (sourceType === "lookup") {
        if (record12(value3)) {
          if (value3.AppID != null)
            editor.appid = structuredClone(value3.AppID);
          if (value3.ListID != null)
            editor.listid = structuredClone(value3.ListID);
        }
        editor.listfield = fieldName(variable5.displayFieldName) ?? (record12(value3) ? fieldName(value3.displayFieldName) ?? fieldName(value3.listfield) ?? fieldName(value3.listField) ?? fieldName(value3.displayField) : void 0) ?? "Title";
      }
      fields2.push({
        idx: optionalString(variable5.idx) ?? uuid2(),
        id: binding3,
        name: optionalString(variable5.name) ?? binding3,
        type: sourceType,
        editable: typeof variable5.editable === "boolean" ? variable5.editable : true,
        control: { id: uuid2(), type: type3, binding: binding3, label: optionalString(variable5.name) ?? binding3, attrs: editor }
      });
    }
    if (fields2.length)
      attrs["list-fields"] = fields2;
  }
  return control;
}
function dataListWorkflowFieldControl(field3, id11) {
  text(id11, "control/id");
  return {
    id: id11,
    type: field3.Type,
    label: field3.DisplayName,
    attrs: rules(field3.Rules),
    isListControl: true,
    identifier: field3.FieldName,
    InternalName: field3.InternalName,
    fieldID: field3.FieldID,
    binding: `____customListFields_${field3.InternalName}`
  };
}
function resolveDataListFormField(fields2, reference) {
  const normalized = trimBuilderWhitespace(reference);
  requireFormMutation(normalized.length > 0, "Each list field reference must be non-empty.");
  const matches7 = fields2.filter((field3) => [field3.DisplayName, field3.InternalName, field3.FieldName, field3.FieldID].includes(normalized));
  if (matches7.length !== 1)
    throw new FormMutationError(matches7.length ? `Data List field reference '${reference}' is ambiguous; use InternalName or FieldName.` : `Data List field '${reference}' was not found in the trusted datalist Context Frame.`);
  return matches7[0];
}

// dist/core/domains/workflow/form.js
var record13 = (value3) => value3 !== null && typeof value3 === "object" && !Array.isArray(value3);
var filterProducers = /* @__PURE__ */ new Set(["search-filter", "select-filter", "check-filter", "radio-filter", "range-filter", "check-range", "date-filter", "hierarchy-filter", "relative-period", "sorting-filters"]);
var issue2 = (code, path, message2, value3, suggestedFix = null) => ({ code, path, message: message2, fragment: structuredClone(value3), schemaPath: null, suggestedFix });
function validateWorkflowFormBindings(form4, variables6, fields2) {
  const listIssues = [], filterIssues = [];
  function visit3(value3, path) {
    if (Array.isArray(value3)) {
      value3.forEach((child2, index3) => visit3(child2, `${path}[${index3}]`));
      return;
    }
    if (!record13(value3))
      return;
    const binding3 = typeof value3.binding === "string" ? value3.binding : null, type3 = typeof value3.type === "string" ? value3.type : null;
    if (fields2) {
      const variable5 = binding3 !== null && variables6 && [...variables6.basic, ...variables6.listref, ...variables6.filter, ...variables6.tempVars].some((entry) => entry.id === binding3);
      const field3 = fields2.find((entry) => binding3 !== null && (binding3 === entry.FieldID || binding3 === `____customListFields_${entry.InternalName}`) || !variable5 && value3.nv_label === `field_${entry.FieldName}`);
      if (field3 || binding3?.startsWith("____customListFields_") || value3.isListControl === true) {
        const expected2 = field3 ? dataListWorkflowFieldControl(field3, "validation-only") : void 0;
        if (!expected2 || ["isListControl", "identifier", "InternalName", "fieldID", "binding"].some((key2) => value3[key2] !== expected2[key2])) {
          const target6 = field3 ? `field '${field3.InternalName}' (fieldName='${field3.FieldName}', fieldID='${field3.FieldID}')` : "a trusted Data List field";
          const fix = `Remove this invalid generic control with form_delete_control, then use addListField with fields referencing ${target6}. For a read-only field pass properties:[{path:'/readonly',value:true}]; preserve requested label overrides. Do not bind a generic control to a FieldID.`;
          listIssues.push(issue2("LIST_FIELD_BINDING_INVALID", path, fix, value3, fix));
        }
      }
    }
    if (filterProducers.has(type3 ?? "") || binding3?.startsWith("__filter_")) {
      const id11 = binding3?.startsWith("__filter_") ? binding3.slice(9) : null;
      if (!id11?.trim() || variables6?.filter.filter((entry) => entry.id === id11).length !== 1)
        filterIssues.push(issue2("FILTER_VARIABLE_BINDING_INVALID", path + ".binding", `Control '${type3 ?? ""}' must bind to one registered Workflow filter variable. WorkflowAgent must register the logical ID in variables.filter with workflow_upsert_variable, then bind '__filter_<id>'; never retain a Sample binding or use a basic variable.`, value3));
    }
    if (value3.formdef !== void 0)
      visit3(value3.formdef, path + ".formdef");
    if (value3.children !== void 0)
      visit3(value3.children, path + ".children");
  }
  visit3(form4, "$");
  return [...listIssues, ...filterIssues];
}
function validateEditedVariableBindings(forms, before, after) {
  requireValue(Array.isArray(before?.basic), "InvalidWorkflowVariables", "baseline.variables.basic");
  const oldTypes = new Map(before.basic.map((variable5) => [variable5.id, variable5.type]));
  const newTypes = new Map(after.basic.map((variable5) => [variable5.id, variable5.type]));
  const check = (type3, binding3) => {
    if (typeof binding3 !== "string" || oldTypes.get(binding3) === newTypes.get(binding3))
      return;
    const issue4 = workflowControlBindingError(after, canonicalFormControlType(type3), binding3);
    if (issue4)
      throw new ProtocolError(issue4.code, issue4.message);
  };
  const checkSublist = (control) => {
    const columns = control.attrs?.["list-fields"];
    if (!Array.isArray(columns))
      return;
    const resolve3 = (registry2) => {
      const variable5 = registry2.basic.find((item3) => item3.id === control.binding);
      return registry2.listref.find((list8) => list8.id === variable5?.value)?.fields ?? [];
    };
    const prior = resolve3(before), current = resolve3(after);
    for (const column2 of columns) {
      if (!record13(column2) || !record13(column2.control) || typeof column2.control.type !== "string")
        continue;
      const id11 = column2.id;
      if (typeof id11 !== "string")
        continue;
      const oldType = prior.find((field3) => field3.id === id11)?.type, newType = current.find((field3) => field3.id === id11)?.type;
      if (oldType === newType)
        continue;
      requireValue(newType, "WorkflowFormVariableNotFound", id11);
      const issue4 = workflowControlBindingError({ ...after, basic: current }, canonicalFormControlType(column2.control.type), id11);
      if (issue4)
        throw new ProtocolError(issue4.code, issue4.message);
    }
  };
  const visit3 = (controls3) => {
    for (const control of controls3) {
      check(control.type, control.binding);
      if (control.type === "list")
        checkSublist(control);
      if (control.type === "daterange")
        check("datepicker", control.attrs?.["binding-date-range"]);
      if (Array.isArray(control.children))
        visit3(control.children);
    }
  };
  for (const page2 of forms)
    visit3(page2.formdef.children);
}
function validateWorkflowFormDefinition(form4, sources2, variables6, fields2) {
  assertJson(form4);
  const bindings = validateWorkflowFormBindings(form4, variables6, fields2);
  if (bindings.length)
    return { valid: false, issues: bindings, definition: structuredClone(form4) };
  const definition2 = normalizeNewFormDefinition(form4, true);
  const validation5 = validateCompactWorkflowForm(definition2, sources2, false);
  return { ...validation5, definition: definition2 };
}
var WorkflowFormValidationError = class extends ProtocolError {
  formId;
  issues;
  constructor(formId, issues) {
    super("form_validation_failed", issues.map((issue4) => `${issue4.path} [${issue4.code}] ${issue4.message}`).join("; "));
    this.formId = formId;
    this.issues = issues;
  }
};
function validateFormControlResources(forms, resources3, code) {
  const available = new Set(resources3.filter((resource8) => resource8.kind === "Schema").map((resource8) => resource8.relativePath.toLowerCase()));
  const visit3 = (controls3, path) => {
    controls3.forEach((control, index3) => {
      const type3 = text(control.type, `${path}/${index3}/type`), schemaPath2 = `schemas/control/${canonicalFormControlType(type3)}/schema.json`;
      requireValue(available.has(schemaPath2.toLowerCase()), code, schemaPath2);
      if (Array.isArray(control.children))
        visit3(control.children, `${path}/${index3}/children`);
    });
  };
  forms.forEach((form4, index3) => {
    const children3 = object(form4.formdef, `pageurls/${index3}/formdef`).children;
    requireValue(Array.isArray(children3), "InvalidWorkflowFormDefinition", `pageurls/${index3}/formdef/children`);
    visit3(children3, `pageurls/${index3}/formdef/children`);
  });
}
function validateWorkflowForms(forms, variables6, _preserveExtensions = false, sources2, workflowType = 2, fields2) {
  assertJson(forms);
  requireValue(Array.isArray(forms), "InvalidWorkflowForms", "pageurls");
  if (workflowType === 2) {
    requireValue(forms.length > 0, "MissingWorkflowForm", "pageurls");
    requireValue(forms.filter((form4) => form4.type === 1).length === 1, "InvalidWorkflowRequestForm", "pageurls");
  }
  requireValue(sources2, "MissingWorkflowFormResources", "resources");
  const seen = /* @__PURE__ */ new Set();
  if (workflowType !== 2)
    validateFormControlResources(forms, sources2.resources, workflowType === 3 ? "MissingScheduledWorkflowControlSchema" : "MissingListWorkflowControlSchema");
  for (const form4 of forms) {
    const id11 = text(form4.id, "form/id");
    requireValue(!seen.has(id11), "DuplicateWorkflowForm", id11);
    seen.add(id11);
    text(form4.title, "form/title");
    requireValue((workflowType === 2 ? [1, 2, 5] : [2, 5]).includes(form4.type), "InvalidWorkflowFormType", id11);
    const definition2 = object(form4.formdef, "formdef");
    requireValue(Array.isArray(definition2.children), "InvalidWorkflowFormDefinition", id11);
    const structure = validateFormControlStructure(definition2.children, "$.formdef.children");
    requireValue(!structure.length, "InvalidWorkflowControlStructure", structure.join("; "));
    const result3 = validateWorkflowFormDefinition(form4, sources2, variables6, fields2);
    if (!result3.valid)
      throw new WorkflowFormValidationError(id11, result3.issues);
  }
}

// dist/core/domains/scheduled-workflow/settings.js
var SCHEDULED_SETTINGS_RESOURCES = [
  ["schemas/workflow/scheduled-settings/schema.json", "Schema"],
  ["timezone/timezone.json", "Timezone"]
];
function contract(resources3) {
  const fixed2 = requireFixedResources(resources3, SCHEDULED_SETTINGS_RESOURCES);
  const schema4 = object(JSON.parse(fixed2.get(SCHEDULED_SETTINGS_RESOURCES[0][0]).content), "scheduled-settings-schema");
  const zones = JSON.parse(fixed2.get(SCHEDULED_SETTINGS_RESOURCES[1][0]).content);
  requireValue(Array.isArray(zones), "ScheduledTimezonesUnavailable", "timezone");
  return { schema: schema4, zones: zones.filter((z) => z !== null && typeof z === "object" && ["name", "fe", "be"].every((k) => typeof z[k] === "string")) };
}
function resolve(value3, zones) {
  const candidate2 = ordinalIgnoreCaseKey(trimBuilderWhitespace(value3)), offset = (name) => name.startsWith("(") && name.indexOf(")") > 1 ? name.slice(1, name.indexOf(")")) : void 0;
  const matches7 = zones.filter((zone) => [zone.name, zone.fe, zone.be, offset(zone.name)].some((alias2) => alias2 !== void 0 && ordinalIgnoreCaseKey(alias2) === candidate2));
  const backend = [...new Set(matches7.filter((zone) => trimBuilderWhitespace(zone.be)).map((zone) => ordinalIgnoreCaseKey(zone.be)))];
  if (backend.length === 1)
    return { zone: matches7.find((zone) => ordinalIgnoreCaseKey(zone.be) === backend[0]) };
  return { error: backend.length > 1 ? `TimeZone '${value3}' is ambiguous. Use the timezone resource's full display name or frontend value (for example 'Asia/Shanghai') instead of a UTC offset alone.` : `TimeZone '${value3}' was not found in the timezone resource. Use a resource display name, frontend value, or backend value.` };
}
function resolveScheduledSettingsTimeZone(value3, resources3) {
  return resolve(value3, contract(resources3).zones);
}
function date2(value3) {
  if (typeof value3 !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value3))
    return false;
  const [year, month, day] = value3.split("-").map(Number);
  const leap2 = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  return year > 0 && month >= 1 && month <= 12 && day > 0 && day <= [31, leap2 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
}
function configureScheduledWorkflowSettings(input2, resources3, runTimeZone, workflowType = 3) {
  assertJson(input2);
  const reject9 = (message2, code = "scheduled_workflow_settings_invalid") => ({ configured: false, code, message: message2 });
  if (workflowType !== 3)
    return reject9("Scheduled Settings can only be configured for WorkflowType 3.", "scheduled_workflow_required");
  const { schema: schema4, zones } = contract(resources3), settings3 = structuredClone(object(input2, "settings"));
  const defaultZone = runTimeZone && trimBuilderWhitespace(runTimeZone) ? resolve(runTimeZone, zones) : void 0;
  if (settings3.TimeZone === void 0 || settings3.TimeZone === null)
    settings3.TimeZone = defaultZone && "zone" in defaultZone ? defaultZone.zone.be : "UTC";
  else if (typeof settings3.TimeZone === "string") {
    const selected = resolve(settings3.TimeZone, zones);
    if ("error" in selected)
      return reject9(selected.error, "scheduled_workflow_timezone_invalid");
    settings3.TimeZone = selected.zone.be;
  }
  if (typeof settings3.Frequency === "string" && ["1", "2"].includes(settings3.Frequency) && (!Array.isArray(settings3.Values) || !settings3.Values.length))
    return reject9("Weekly and Monthly schedules require non-empty Values from the approved plan. Weekly: 0=Sunday through 6=Saturday; Monthly: 1-31, or 0 for the last day. StartDate does not determine the selected recurrence days.");
  delete schema4.$schema;
  delete schema4.$id;
  const zoneSchema = object(object(schema4.properties, "properties").TimeZone, "TimeZone");
  zoneSchema.enum = [...new Set(zones.flatMap((zone) => [zone.name, zone.fe, zone.be, zone.name.startsWith("(") ? zone.name.slice(1, zone.name.indexOf(")")) : ""]).filter(Boolean))];
  schema4.required = schema4.required.filter((name) => name !== "TimeZone");
  if (!compileJsonSchema(schema4).evaluate(settings3).valid)
    return reject9("Settings do not match the scheduled workflow contract.");
  if (typeof settings3.Interval !== "number" || settings3.Interval > 2147483647)
    return reject9("Settings do not match the scheduled workflow contract.");
  if (!date2(settings3.StartDate) || !date2(settings3.EndDate) || settings3.EndDate <= settings3.StartDate)
    return reject9("EndDate must be a real yyyy-MM-dd date later than StartDate.");
  if (settings3.IsWorkday && settings3.Frequency !== "0")
    return reject9("IsWorkday is supported only for Daily Frequency (0).");
  if (settings3.Values !== void 0 && settings3.Values !== null && settings3.Frequency === "0")
    return reject9("Values is supported only for Weekly or Monthly Frequency.");
  return { configured: true, settings: settings3 };
}

// dist/core/domains/scheduled-workflow/scheduled-workflow.js
var SCHEDULED_WORKFLOW_NAME = "T21 UAT Scheduled Workflow";
var SCHEDULED_WORKFLOW_UPDATE_NAME = "T21 UAT Scheduled Workflow Updated";
var SCHEDULED_WORKFLOW_DESCRIPTION = "UAT offline definition only. Do not enable, publish or start.";
var scheduledDraftContractHash = "e85c53e38997316164803adcd904664b8604fb7c86f4a0fca85544a62a0e65d1";
var samplePaths = {
  StartNoneEvent: "samples/workflow/node/StartNoneEvent/default.json",
  EndNoneEvent: "samples/workflow/node/EndNoneEvent/without-email.json",
  SequenceFlow: "samples/workflow/node/SequenceFlow/default.json"
};
var SCHEDULED_WORKFLOW_RESOURCE_PATHS = [
  "schemas/workflow/variables/schema.json",
  "schemas/workflow/scheduled-settings/schema.json",
  "schemas/workflow/form/schema.json",
  "timezone/timezone.json",
  ...Object.entries(samplePaths).flatMap(([type3, path]) => [`schemas/workflow/node/${type3}/schema.json`, path])
];
var SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS = deepFreeze(SCHEDULED_WORKFLOW_RESOURCE_PATHS.map((path) => [path, path.startsWith("schemas/") ? "Schema" : path.startsWith("timezone/") ? "Timezone" : "Sample"]));
function validateScheduledWorkflowResources(resources3) {
  return requireFixedResources(resources3, SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS);
}
var SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS = SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS;
function validateScheduledWorkflowConstructionResources(resources3) {
  requireFixedResources(resources3, SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS);
  return [...resources3];
}
function resource2(sources2, path) {
  return JSON.parse(sources2.resources.find((resource8) => resource8.relativePath === path).content);
}
function authority2(sources2) {
  validateScheduledWorkflowResources(sources2.resources);
}
function resolveScheduledWorkflowTimeZone(value3, sources2) {
  text(value3, "TimeZone");
  validateScheduledWorkflowResources(sources2.resources);
  const result3 = resolveScheduledSettingsTimeZone(value3, sources2.resources);
  requireValue("zone" in result3, "error" in result3 && result3.error.includes("ambiguous") ? "ScheduledTimeZoneAmbiguous" : "ScheduledTimeZoneUnknown", "TimeZone");
  return deepFreeze(result3.zone);
}
function validateScheduledWorkflowSettings(settings3, sources2) {
  authority2(sources2);
  validateSettings(settings3, sources2);
}
function validateSettings(settings3, sources2) {
  const normalized = normalizeSettings(settings3, sources2);
  requireValue(settings3.TimeZone === normalized.TimeZone, "ScheduledTimeZoneMustBeBackend", "Settings/TimeZone");
}
function normalizeSettings(settings3, sources2) {
  assertJson(settings3);
  const result3 = configureScheduledWorkflowSettings(settings3, sources2.resources);
  requireValue(result3.configured, result3.configured ? "" : result3.code, result3.configured ? "Settings" : result3.message);
  return result3.settings;
}
function checkScheduledWorkflowTarget(value3) {
  assertJson(value3);
  exact(value3, ["applicationId", "workflowId", "key", "workflowType"], [], "target");
  int64(value3.applicationId);
  int64(value3.workflowId);
  requireValue(value3.workflowId !== value3.applicationId && value3.workflowType === 3 && /^[a-zA-Z0-9_-]{1,200}$/.test(value3.key), "ScheduledWorkflowOutsideScope", "target");
}
function validateScheduledWorkflow(definition2, binding3, sources2) {
  assertJson(definition2);
  checkScheduledWorkflowTarget(binding3);
  authority2(sources2);
  exact(definition2, ["id", "key", "Name", "Description", "workflowType", "Settings", "definitionJson"], [], "workflow");
  requireValue(definition2.id === binding3.workflowId && definition2.key === binding3.key && definition2.workflowType === 3 && typeof definition2.Name === "string" && definition2.Name.trim().length > 0 && typeof definition2.Description === "string", "ScheduledWorkflowIdentityMismatch", "workflow");
  validateSettings(definition2.Settings, sources2);
  const body2 = object(definition2.definitionJson, "definitionJson");
  requireValue(body2.workflowType === 3 && body2.graphver === 2 && Array.isArray(body2.pageurls) && Array.isArray(body2.childshapes), "ScheduledWorkflowTypeOrFormInvalid", "definitionJson");
  validateWorkflowVariables(definition2.definitionJson.variables, false, sources2.resources);
  const forms = body2.pageurls;
  validateWorkflowForms(forms, definition2.definitionJson.variables, true, sources2, 3);
  const result3 = evaluateWorkflowNodeFinalStages(definition2.definitionJson.childshapes, sources2.resources, { workflowType: 3, variables: definition2.definitionJson.variables, pages: forms.map((form4) => ({ id: form4.id, type: form4.type })) });
  requireValue(result3.valid, "WorkflowNodeValidationFailed", result3.errors.join("; "));
}
function prepareScheduledWorkflow(input2) {
  assertJson(input2);
  exact(input2, ["target", "settings", "resources"], ["nodeIds", "name", "description", "definitionJson"], "input");
  requireValue(input2.definitionJson === void 0 ? input2.nodeIds !== void 0 : input2.nodeIds === void 0, "AmbiguousScheduledConstruction", "input");
  checkScheduledWorkflowTarget(input2.target);
  authority2(input2);
  const variables6 = { basic: [], listref: [], filter: [], tempVars: [] };
  const templates = Object.fromEntries(Object.entries(samplePaths).map(([type3, path]) => [type3, resource2(input2, path)]));
  const definition2 = {
    id: input2.target.workflowId,
    key: input2.target.key,
    Name: input2.name ?? SCHEDULED_WORKFLOW_NAME,
    Description: input2.description ?? SCHEDULED_WORKFLOW_DESCRIPTION,
    workflowType: 3,
    Settings: normalizeSettings(input2.settings, input2),
    definitionJson: input2.definitionJson === void 0 ? { variables: variables6, pageurls: [], childshapes: prepareWorkflowTerminalGraph(input2.nodeIds, templates), workflowType: 3, graphver: 2 } : structuredClone(input2.definitionJson)
  };
  validateScheduledWorkflow(definition2, input2.target, input2);
  assertJson(definition2);
  const { resources: _resources, ...createInput } = input2;
  return deepFreeze({
    kind: "ScheduledWorkflowCandidate",
    operation: "Create",
    target: structuredClone(input2.target),
    definition: definition2,
    ...input2.name === void 0 && input2.description === void 0 && input2.definitionJson === void 0 ? {} : { createInput: structuredClone(createInput) },
    diff: [{ path: "/ScheduledWorkflow", after: definition2 }],
    resources: structuredClone(input2.resources)
  });
}
function prepareScheduledWorkflowUpdate(binding3, baseline, sources2) {
  assertJson(baseline);
  checkScheduledWorkflowTarget(binding3);
  authority2(sources2);
  const prior = object(baseline, "baseline"), body2 = object(prior.definitionJson, "definitionJson");
  requireValue(prior.id === binding3.workflowId && prior.key === binding3.key && prior.workflowType === 3 && body2.workflowType === 3, "ScheduledWorkflowIdentityMismatch", "baseline");
  requireValue(prior.Name === SCHEDULED_WORKFLOW_NAME && typeof prior.Description === "string", "ScheduledUpdateOutsideScope", "Name/Description");
  object(prior.Settings, "Settings");
  object(body2.variables, "variables");
  requireValue(Array.isArray(body2.pageurls) && Array.isArray(body2.childshapes) && body2.childshapes.length > 0, "ScheduledBaselineIncomplete", "definitionJson");
  const retained = structuredClone(baseline);
  const definition2 = { ...structuredClone(retained), Name: SCHEDULED_WORKFLOW_UPDATE_NAME };
  return deepFreeze({
    kind: "ScheduledWorkflowCandidate",
    operation: "Update",
    target: structuredClone(binding3),
    definition: definition2,
    baseline: retained,
    diff: [{ path: "/Name", before: retained.Name, after: definition2.Name }],
    resources: structuredClone(sources2.resources)
  });
}
var ScheduledWorkflowFacade = class {
  prepareCreate(input2) {
    return prepareScheduledWorkflow(input2);
  }
  prepareUpdate(binding3, baseline, sources2) {
    return prepareScheduledWorkflowUpdate(binding3, baseline, sources2);
  }
};
var SCHEDULED_WORKFLOW_DRAFT_REQUIREMENTS = SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS;
var validateScheduledWorkflowDraftResources = validateScheduledWorkflowConstructionResources;

// dist/contracts/workflow-validation-error.js
var WorkflowGraphValidationError = class extends ProtocolError {
  details;
  summary;
  constructor(code, details, summary) {
    super(code, "/childshapes");
    this.details = details;
    this.summary = summary;
    this.message = [`${code}: ${summary}`, ...details.map((issue4) => issue4.hint)].join("\n");
  }
};

// dist/core/domains/workflow/full-definition.js
var same10 = (a, b) => {
  assertJson(a);
  assertJson(b);
  return canonicalJson(a) === canonicalJson(b);
};
var workflowNodeResultPath = "agents/workflow-agent/node-agent/schemas/result.schema.json";
function createWorkflowDefinitionValidationContext(body2, sources2) {
  requireValue(Array.isArray(body2.pageurls), "WorkflowFinalizedContextRequired", "definitionJson/pageurls");
  return {
    kind: "WorkflowFinalizedValidationContext",
    mode: "Finalized",
    resultSchema: requireFixedResource(sources2.resources, workflowNodeResultPath, "Schema"),
    workflow: { workflowType: 2, variables: body2.variables, pages: body2.pageurls.map((page2) => ({ id: page2.id, type: page2.type })) },
    state: {
      aliasesById: {},
      requiredNodeTypes: [],
      formulaFailures: {},
      expressionFailures: {},
      pendingFormulaArtifacts: [],
      pendingExpressionArtifacts: [],
      pendingExpressionTargets: {},
      requiredExpressionTargets: []
    }
  };
}
var strings = (value3, path) => {
  requireValue(Array.isArray(value3), "WorkflowFinalizedContextInvalid", path);
  for (const item3 of value3)
    text(item3, path);
};
var specificDelay = (node3) => {
  if (node3.stencil.id !== "Delay" || node3.properties.type !== "until")
    return false;
  const until = node3.properties.until;
  if (!until || typeof until !== "object" || Array.isArray(until) || until.subType !== "specific")
    return false;
  const specific = until.specific;
  return !!specific && typeof specific === "object" && !Array.isArray(specific) && typeof specific.date === "string" && !isBuilderWhitespace(specific.date) && typeof specific.time === "string" && !isBuilderWhitespace(specific.time);
};
function validateFinalizedApprovalDefinitionStages(body2, sources2, context3) {
  assertJson(body2);
  assertJson(context3);
  exact(context3, ["kind", "mode", "workflow", "state", "resultSchema"], [], "finalizedContext");
  requireValue(context3.kind === "WorkflowFinalizedValidationContext" && context3.mode === "Finalized", "WorkflowFinalizedContextInvalid", "mode");
  exact(context3.workflow, ["workflowType", "variables", "pages"], [], "workflowFrame");
  requireValue(body2.workflowType === 2 && body2.graphver === 2 && context3.workflow.workflowType === 2, "InvalidWorkflowType", "definitionJson");
  requireValue(same10(context3.workflow.variables, body2.variables) && same10(context3.workflow.pages, body2.pageurls.map((page2) => ({ id: page2.id, type: page2.type }))), "WorkflowParentFrameMismatch", "variables/pages");
  const state2 = exact(context3.state, [
    "aliasesById",
    "requiredNodeTypes",
    "formulaFailures",
    "expressionFailures",
    "pendingFormulaArtifacts",
    "pendingExpressionArtifacts",
    "pendingExpressionTargets",
    "requiredExpressionTargets"
  ], [], "nodeState");
  for (const key2 of ["requiredNodeTypes", "pendingFormulaArtifacts", "pendingExpressionArtifacts", "requiredExpressionTargets"])
    strings(state2[key2], key2);
  for (const key2 of ["aliasesById", "pendingExpressionTargets"]) {
    const value3 = object(state2[key2], key2);
    for (const entry of Object.values(value3))
      text(entry, key2);
  }
  for (const key2 of ["formulaFailures", "expressionFailures"]) {
    const failures = object(state2[key2], key2);
    for (const failure of Object.values(failures)) {
      const value3 = exact(failure, ["code", "message", "childRunId"], [], "delegationFailure");
      for (const field3 of ["code", "message", "childRunId"])
        requireValue(typeof value3[field3] === "string", "WorkflowFinalizedContextInvalid", field3);
    }
  }
  validateResourceContents([context3.resultSchema]);
  requireValue(context3.resultSchema.kind === "Schema" && context3.resultSchema.relativePath === workflowNodeResultPath, "WorkflowResultSchemaBindingMismatch", "resultSchema");
  const graph = { nodes: body2.childshapes };
  assertJson(graph);
  const shape2 = compileNativeJsonSchema(JSON.parse(context3.resultSchema.content)).evaluateHierarchy(graph);
  if (!shape2.valid) {
    let issues = function(result4) {
      if (result4.valid)
        return [];
      const path = result4.path.replace(/^\/nodes(?=\/|$)/, "/childshapes");
      return [
        ...Object.entries(result4.errors).map(([keyword, hint]) => ({ path, keyword, hint })),
        ...result4.details.flatMap(issues)
      ];
    };
    const details = issues(shape2).map((issue4) => {
      const index3 = /^\/childshapes\/(\d+)/.exec(issue4.path);
      const nodeIndex = index3 ? Number(index3[1]) : null;
      const node3 = nodeIndex === null ? void 0 : body2.childshapes[nodeIndex];
      return { ...issue4, nodeIndex, nodeId: node3?.id ?? null, nodeType: node3?.stencil?.id ?? null };
    });
    throw new WorkflowGraphValidationError("WorkflowNodeResultSchemaInvalid", details, "The graph does not match the Builder node result schema.");
  }
  validateWorkflowVariables(body2.variables, true, sources2.resources);
  validateWorkflowForms(body2.pageurls, body2.variables, true, sources2);
  const nodeIssues = /* @__PURE__ */ new Map();
  const result3 = evaluateWorkflowNodeFinalStages(body2.childshapes, sources2.resources, context3.workflow, context3.state, (issue4, index3) => nodeIssues.set(index3, issue4));
  if (!result3.valid)
    throw new WorkflowGraphValidationError("WorkflowNodeValidationFailed", result3.errors.map((hint, index3) => nodeIssues.get(index3) ?? { path: "/childshapes", hint }), "The graph failed Builder node validation.");
}
function validateFinalizedApprovalDefinition(body2, sources2, context3, services) {
  validateFinalizedApprovalDefinitionStages(body2, sources2, context3);
  requireValue(services && typeof services.validateNodeArtifacts === "function", "WorkflowDependencyIncomplete", "NodeArtifacts.FormulaExpressionAndNestedProperties");
  const artifactErrors = services.validateNodeArtifacts(body2, context3, sources2);
  requireValue(Array.isArray(artifactErrors) && artifactErrors.every((error2) => typeof error2 === "string"), "WorkflowArtifactValidationInvalid", "diagnostics");
  requireValue(artifactErrors.length === 0, "WorkflowNodeValidationFailed", artifactErrors.join("; "));
  for (const node3 of body2.childshapes.filter(specificDelay)) {
    requireValue(services && typeof services.validateDelaySpecificTarget === "function", "WorkflowDependencyIncomplete", "Delay.DateTimeTryParse");
    const errors = services.validateDelaySpecificTarget(node3);
    requireValue(Array.isArray(errors) && errors.length === 0, "WorkflowNodeValidationFailed", errors.join("; "));
  }
}

// dist/core/domains/workflow/metadata.js
function evaluateWorkflowMetadataInitialization(input2, inputSchema, current = null) {
  if (current)
    return { metadata: { ...current }, stateChanged: false, error: {
      code: "workflow_already_initialized",
      message: `Workflow '${current.key}' is already initialized.`,
      details: { key: current.key }
    } };
  const result3 = compileNativeJsonSchema(inputSchema).evaluateHierarchy(input2);
  if (!result3.valid) {
    const queue = [result3], issues = [];
    for (let i = 0; i < queue.length; i++) {
      const detail = queue[i];
      queue.push(...detail.details);
      if (!detail.valid)
        issues.push(`${detail.path} [${detail.evaluationPath}]`);
    }
    return { metadata: null, stateChanged: false, error: {
      code: "workflow_initialization_invalid",
      message: "Workflow initialization input does not match the authoritative Schema.",
      details: { issues: [...new Set(issues)].slice(0, 20) }
    } };
  }
  const workflow4 = input2.workflow;
  return { metadata: { key: workflow4.key, name: workflow4.name, description: workflow4.description }, error: null, stateChanged: true };
}
function applyWorkflowMetadata(current, patch) {
  if (!current)
    return { metadata: null, stateChanged: false, error: {
      code: "workflow_not_initialized",
      message: "Initialize the Workflow before updating its metadata."
    } };
  const name = patch.name == null ? current.name : trimBuilderWhitespace(patch.name);
  if (patch.name != null && !name)
    return { metadata: { ...current }, stateChanged: false, error: {
      code: "workflow_name_invalid",
      message: "Workflow name cannot be empty or whitespace."
    } };
  const description = patch.description == null ? current.description : trimBuilderWhitespace(patch.description);
  return {
    metadata: { key: current.key, name, description },
    error: null,
    stateChanged: name !== current.name || description !== current.description
  };
}
function getAlreadyFinalizedWorkflowMetadataError(metadata5) {
  return metadata5.key == null || isBuilderWhitespace(metadata5.key) || metadata5.name == null || isBuilderWhitespace(metadata5.name) ? { code: "workflow_definition_invalid", message: "WorkflowAgent returned a definition with missing or invalid workflow metadata." } : null;
}

// dist/core/domains/workflow/sequential-layout.js
var cardsPerRow = 5;
var columnStep = 350;
var cardWidth = 210;
var specialNodes = /* @__PURE__ */ new Set(["InclusiveGateway", "Connector", "EndRejectEvent", "Loop", "LoopBody", "LoopBreak", "SignalEvent"]);
function labelGap(flow) {
  const { documentation, name } = flow.properties ?? {};
  const label = typeof documentation === "string" && trimBuilderWhitespace(documentation) || (typeof name === "string" ? trimBuilderWhitespace(name) : "");
  let width = 0;
  for (let index3 = 0; index3 < label.length; index3++)
    width += label.charCodeAt(index3) <= 127 ? 6 : 12;
  return label ? Math.min(266, width + 24) : 0;
}
function columnOf(index3) {
  const offset = index3 % cardsPerRow;
  return Math.floor(index3 / cardsPerRow) % 2 === 0 ? offset : cardsPerRow - 1 - offset;
}
function withSequentialApprovalLayoutIfMissing(body2) {
  if (!Array.isArray(body2.childshapes) || body2.childshapes.some((element18) => !element18?.stencil?.id))
    return body2;
  const nodes2 = body2.childshapes.filter((element18) => element18.stencil.id !== "SequenceFlow");
  if (!nodes2.length || nodes2.some((node3) => Object.hasOwn(node3, "position")))
    return body2;
  const flows = body2.childshapes.filter((element18) => element18.stencil.id === "SequenceFlow");
  const starts = nodes2.filter((node3) => node3.stencil.id === "StartNoneEvent");
  const byId = new Map(nodes2.map((node3) => [node3.id, node3]));
  const outgoing = /* @__PURE__ */ new Map();
  const code = "WorkflowAutomaticLayoutUnsupported";
  requireValue(starts.length === 1 && flows.length === nodes2.length - 1 && byId.size === nodes2.length && nodes2.every((node3) => typeof node3.id === "string" && !!node3.id && !specialNodes.has(node3.stencil.id) && !Object.hasOwn(node3, "size") && !Object.hasOwn(node3, "bounds") && !Object.hasOwn(node3, "children")), code, "childshapes: provide positions for graphs other than a single chain of standard cards");
  for (const flow of flows) {
    const source3 = flow.source?.id, target6 = flow.target?.id;
    requireValue(typeof source3 === "string" && byId.has(source3) && typeof target6 === "string" && byId.has(target6) && !outgoing.has(source3) && !flow.vertices?.length, code, `childshapes/${flow.id}: invalid endpoints, branching, or explicit routing`);
    outgoing.set(source3, flow);
  }
  const ordered2 = [], visited = /* @__PURE__ */ new Set();
  let current = starts[0];
  while (current) {
    requireValue(!visited.has(current.id), code, `childshapes/${current.id}: cyclic path`);
    ordered2.push(current);
    visited.add(current.id);
    const next = outgoing.get(current.id)?.target?.id;
    current = next === void 0 ? void 0 : byId.get(next);
  }
  requireValue(ordered2.length === nodes2.length && ordered2.at(-1)?.stencil.id === "EndNoneEvent", code, "childshapes: path must reach every card and terminate at a normal end");
  const gaps = Array.from({ length: cardsPerRow - 1 }, () => columnStep - cardWidth);
  for (const [index3, node3] of ordered2.entries()) {
    const flow = outgoing.get(node3.id);
    if (!flow || (index3 + 1) % cardsPerRow === 0)
      continue;
    const boundary = Math.min(columnOf(index3), columnOf(index3 + 1));
    gaps[boundary] = Math.max(gaps[boundary], labelGap(flow));
  }
  const columns = [100];
  for (const gap of gaps)
    columns.push(columns.at(-1) + cardWidth + gap);
  const positions = new Map(ordered2.map((node3, index3) => [node3.id, {
    x: columns[columnOf(index3)],
    y: 400 + Math.floor(index3 / cardsPerRow) * 215
  }]));
  return { ...body2, childshapes: body2.childshapes.map((element18) => {
    const position = element18.stencil.id === "SequenceFlow" ? void 0 : positions.get(element18.id);
    return position ? { ...element18, position } : element18;
  }) };
}
export { getAlreadyFinalizedWorkflowMetadataError, validateFinalizedApprovalDefinition, validateFinalizedApprovalDefinitionStages, createWorkflowDefinitionValidationContext, withSequentialApprovalLayoutIfMissing, checkScheduledWorkflowTarget, scheduledDraftContractHash, validateScheduledWorkflowDraftResources, validateScheduledWorkflowConstructionResources, validateScheduledWorkflowResources, validateWorkflowForms, WorkflowGraphValidationError, NativeJsonDomArray, NativeJsonDomObject, NativeJsonDomNode, NativeJsonDomValue, nativeJsonDomTypes, resolveDataListFormField, dataListWorkflowFieldControl, dataListFieldControl, nativeFormDomView, nativeFormObject, nativeFormArrayProperty, isNativeFormNull, nativeFormNodeGetString, cloneNativeFormNode, nativeFormParse, nativeFormLiteral, nativeFormArray, nativeFormDomNode, nativeFormObjectProperty, nativeFormTryString, nativeFormImportDom, serializeNativeFormDefinition, readFormPropertyResource, prepareFormControlReplacement, validateFormControlReplacement, validateWorkflowFormDefinition, WorkflowFormValidationError, nativeFormFind, nativeFormFindById, nativeFormPointerSet, elementEquals, nativeFormTraverse, NativeFormTreeVisitAction, nativeFormFindLocation, NativeJsonDomDependencyError, NativeJsonDomCollection, NativeJsonDomOrdinalIgnoreCaseContext, NativeJsonDomHashContext, NativeJsonDomReadOnlyCollection, NativeJsonDomElementValue, NativeJsonDomPrimitiveValue, NativeJsonDomCustomizedValue, NativeJsonDomJsonPrimitiveValue, workflowControlBindingError, validateWorkflowFormBindings, validateEditedVariableBindings, SCHEDULED_SETTINGS_RESOURCES, resolveScheduledSettingsTimeZone, configureScheduledWorkflowSettings, SCHEDULED_WORKFLOW_NAME, SCHEDULED_WORKFLOW_UPDATE_NAME, SCHEDULED_WORKFLOW_DESCRIPTION, SCHEDULED_WORKFLOW_RESOURCE_PATHS, SCHEDULED_WORKFLOW_RESOURCE_REQUIREMENTS, SCHEDULED_WORKFLOW_CONSTRUCTION_REQUIREMENTS, resolveScheduledWorkflowTimeZone, validateScheduledWorkflowSettings, validateScheduledWorkflow, prepareScheduledWorkflow, prepareScheduledWorkflowUpdate, ScheduledWorkflowFacade, SCHEDULED_WORKFLOW_DRAFT_REQUIREMENTS, evaluateWorkflowMetadataInitialization, applyWorkflowMetadata };
