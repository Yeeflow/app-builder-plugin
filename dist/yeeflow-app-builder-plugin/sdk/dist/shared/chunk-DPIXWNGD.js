import {
  requireValue
} from "./chunk-XFH4Z5FT.js";

// dist/contracts/content-digest.js
var constants = Object.freeze([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var rotate = (word, bits) => word >>> bits | word << 32 - bits;
function utf8Bytes(content) {
  const bytes = [];
  for (const character of content) {
    let point = character.codePointAt(0);
    if (point >= 55296 && point <= 57343)
      point = 65533;
    if (point < 128)
      bytes.push(point);
    else if (point < 2048)
      bytes.push(192 | point >>> 6, 128 | point & 63);
    else if (point < 65536)
      bytes.push(224 | point >>> 12, 128 | point >>> 6 & 63, 128 | point & 63);
    else
      bytes.push(240 | point >>> 18, 128 | point >>> 12 & 63, 128 | point >>> 6 & 63, 128 | point & 63);
  }
  return bytes;
}
function contentDigest(content) {
  requireValue(typeof content === "string", "InvalidResourceContent", "content");
  const bytes = utf8Bytes(content);
  const bitLength = BigInt(bytes.length) * 8n;
  bytes.push(128);
  while (bytes.length % 64 !== 56)
    bytes.push(0);
  for (let shift = 56n; shift >= 0n; shift -= 8n)
    bytes.push(Number(bitLength >> shift & 255n));
  const state = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
  const words = new Uint32Array(64);
  for (let offset = 0; offset < bytes.length; offset += 64) {
    for (let i = 0; i < 16; i++) {
      const index = offset + i * 4;
      words[i] = bytes[index] << 24 | bytes[index + 1] << 16 | bytes[index + 2] << 8 | bytes[index + 3];
    }
    for (let i = 16; i < 64; i++) {
      const x = words[i - 15], y = words[i - 2];
      words[i] = words[i - 16] + (rotate(x, 7) ^ rotate(x, 18) ^ x >>> 3) + words[i - 7] + (rotate(y, 17) ^ rotate(y, 19) ^ y >>> 10);
    }
    let [a, b, c, d, e, f, g, h] = state;
    for (let i = 0; i < 64; i++) {
      const first = h + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) + (e & f ^ ~e & g) + constants[i] + words[i];
      const second = (rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) + (a & b ^ a & c ^ b & c);
      h = g;
      g = f;
      f = e;
      e = d + first >>> 0;
      d = c;
      c = b;
      b = a;
      a = first + second >>> 0;
    }
    for (const [i, word] of [a, b, c, d, e, f, g, h].entries())
      state[i] = state[i] + word >>> 0;
  }
  return state.map((word) => word.toString(16).padStart(8, "0")).join("");
}

export {
  contentDigest
};
