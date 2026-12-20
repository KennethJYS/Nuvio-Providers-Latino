var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve4, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve4(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
var detodopeliculas_exports = {};
__export(detodopeliculas_exports, {
  getStreams: () => getStreams
});
module.exports = __toCommonJS(detodopeliculas_exports);
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
var TIER_MAPS = {
  vimeos: { h: "720p", n: "480p" },
  goodstream: { x: "1080p", h: "720p", n: "480p", l: "360p" },
  vidhide: { n: "720p", l: "480p" },
  streamwish: { x: "1080p", h: "1080p", n: "720p", l: "480p" },
  voe: { n: "720p", l: "360p" }
};
var TIER_PRIORITY = ["x", "o", "h", "n", "l"];
function getCdnTierMap(url) {
  if (url.includes("vimeos"))
    return TIER_MAPS.vimeos;
  if (url.includes("goodstream"))
    return TIER_MAPS.goodstream;
  if (url.includes("cloudwindow-route"))
    return TIER_MAPS.voe;
  if (url.includes("minochinos") || url.includes("vidhide") || url.includes("dintezuvio") || url.includes("dramiyos"))
    return TIER_MAPS.vidhide;
  if (url.includes("premilkyway") || url.includes("hlswish") || url.includes("vibuxer") || url.includes("streamwish"))
    return TIER_MAPS.streamwish;
  return null;
}
function inferQuality(url) {
  if (!url)
    return "Unknown";
  const tierMap = getCdnTierMap(url);
  if (tierMap) {
    const tierMatch = url.match(/_,([a-z,]+),\.urlset/);
    if (tierMatch) {
      const tiers = tierMatch[1].split(",").filter(Boolean);
      for (const t of TIER_PRIORITY) {
        if (tiers.includes(t) && tierMap[t])
          return tierMap[t];
      }
    }
  }
  const numMatch = url.match(/[_\-\/](\d{3,4})p/);
  if (numMatch)
    return numMatch[1] + "p";
  return "Unknown";
}
function normalizeResolution(width, height) {
  if (width >= 3840 || height >= 2160)
    return "4K";
  if (width >= 1920 || height >= 1080)
    return "1080p";
  if (width >= 1280 || height >= 720)
    return "720p";
  if (width >= 854 || height >= 480)
    return "480p";
  return "360p";
}
function detectQuality(_0) {
  return __async(this, arguments, function* (m3u8Url, headers = {}) {
    try {
      const res = yield fetch(m3u8Url, {
        headers: __spreadValues({ "User-Agent": UA }, headers),
        redirect: "follow"
      });
      const data = yield res.text();
      if (!data.includes("#EXT-X-STREAM-INF")) {
        const match = m3u8Url.match(/[_-](\d{3,4})p/);
        return match ? `${match[1]}p` : "Unknown";
      }
      let bestWidth = 0;
      let bestHeight = 0;
      for (const line of data.split("\n")) {
        const m = line.match(/RESOLUTION=(\d+)x(\d+)/);
        if (m) {
          const h = parseInt(m[2]);
          if (h > bestHeight) {
            bestHeight = h;
            bestWidth = parseInt(m[1]);
          }
        }
      }
      return bestHeight > 0 ? normalizeResolution(bestWidth, bestHeight) : "Unknown";
    } catch (e) {
      return "Unknown";
    }
  });
}
var UA2 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
function b64toString(str) {
  try {
    if (typeof atob !== "undefined")
      return atob(str);
    return Buffer.from(str, "base64").toString("utf8");
  } catch (e) {
    return null;
  }
}
function voeDecode(ct, luts) {
  try {
    const rawLuts = luts.replace(/^\[|\]$/g, "").split("','").map((s) => s.replace(/^'+|'+$/g, ""));
    const escapedLuts = rawLuts.map((i) => i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    let txt = "";
    for (let ch of ct) {
      let x = ch.charCodeAt(0);
      if (x > 64 && x < 91)
        x = (x - 52) % 26 + 65;
      else if (x > 96 && x < 123)
        x = (x - 84) % 26 + 97;
      txt += String.fromCharCode(x);
    }
    for (const pat of escapedLuts)
      txt = txt.replace(new RegExp(pat, "g"), "_");
    txt = txt.split("_").join("");
    const decoded1 = b64toString(txt);
    if (!decoded1)
      return null;
    let step4 = "";
    for (let i = 0; i < decoded1.length; i++) {
      step4 += String.fromCharCode((decoded1.charCodeAt(i) - 3 + 256) % 256);
    }
    const revBase64 = step4.split("").reverse().join("");
    const finalStr = b64toString(revBase64);
    if (!finalStr)
      return null;
    return JSON.parse(finalStr);
  } catch (e) {
    console.log("[VOE] voeDecode error:", e.message);
    return null;
  }
}
function fetchUrl(_0) {
  return __async(this, arguments, function* (url, headers = {}) {
    const resp = yield fetch(url, {
      method: "GET",
      headers: __spreadValues({
        "User-Agent": UA2,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
      }, headers),
      redirect: "follow"
    });
    return resp;
  });
}
function resolve(embedUrl) {
  return __async(this, null, function* () {
    try {
      console.log(`[VOE] Resolviendo: ${embedUrl}`);
      let pageResp = yield fetchUrl(embedUrl, { Referer: embedUrl });
      if (!pageResp.ok)
        throw new Error(`HTTP ${pageResp.status}`);
      let data = yield pageResp.text();
      if (/permanentToken/i.test(data)) {
        const m2 = data.match(/window\.location\.href\s*=\s*'([^']+)'/i);
        if (m2) {
          console.log(`[VOE] Permanent token redirect -> ${m2[1]}`);
          const r2 = yield fetchUrl(m2[1], { Referer: embedUrl });
          if (r2.ok) {
            data = yield r2.text();
          }
        }
      }
      const rMain = data.match(
        /json">\s*\[\s*['"]([^'"]+)['"]\s*\]\s*<\/script>\s*<script[^>]*src=['"]([^'"]+)['"]/i
      );
      if (rMain) {
        const encodedArray = rMain[1];
        const loaderUrl = rMain[2].startsWith("http") ? rMain[2] : new URL(rMain[2], embedUrl).href;
        console.log(`[VOE] Found encoded array + loader: ${loaderUrl}`);
        const jsResp = yield fetchUrl(loaderUrl, { Referer: embedUrl });
        const jsData = jsResp.ok ? yield jsResp.text() : "";
        const replMatch = jsData.match(/(\[(?:'[^']{1,10}'[\s,]*){4,12}\])/i) || jsData.match(/(\[(?:"[^"]{1,10}"[,\s]*){4,12}\])/i);
        if (replMatch) {
          const decoded = voeDecode(encodedArray, replMatch[1]);
          if (decoded && (decoded.source || decoded.direct_access_url)) {
            const url = decoded.source || decoded.direct_access_url;
            const quality = inferQuality(url);
            console.log(`[VOE] URL encontrada: ${url.substring(0, 80)}...`);
            return { url, quality, headers: { Referer: embedUrl } };
          }
        }
      }
      const re1 = /(?:mp4|hls)'\s*:\s*'([^']+)'/gi;
      const re2 = /(?:mp4|hls)"\s*:\s*"([^"]+)"/gi;
      const matches = [];
      let m;
      while ((m = re1.exec(data)) !== null)
        matches.push(m);
      while ((m = re2.exec(data)) !== null)
        matches.push(m);
      for (const match of matches) {
        const candidate = match[1];
        if (!candidate)
          continue;
        let url = candidate;
        if (url.startsWith("aHR0")) {
          try {
            url = atob(url);
          } catch (e) {
          }
        }
        console.log(`[VOE] URL encontrada (fallback): ${url.substring(0, 80)}...`);
        return { url, quality: inferQuality(url), headers: { Referer: embedUrl } };
      }
      console.log("[VOE] No se encontr\xF3 URL");
      return null;
    } catch (err) {
      console.log(`[VOE] Error: ${err.message}`);
      return null;
    }
  });
}
var UA3 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
function resolve2(embedUrl) {
  return __async(this, null, function* () {
    try {
      console.log(`[OkRu] Resolviendo: ${embedUrl}`);
      const raw = yield fetch(embedUrl, {
        headers: {
          "User-Agent": UA3,
          "Accept": "text/html",
          "Referer": "https://ok.ru/"
        },
        redirect: "follow"
      }).then((r) => r.text());
      if (raw.includes("copyrightsRestricted") || raw.includes("COPYRIGHTS_RESTRICTED") || raw.includes("LIMITED_ACCESS") || raw.includes("notFound") || !raw.includes("urls")) {
        console.log("[OkRu] Video no disponible o eliminado");
        return null;
      }
      const data = raw.replace(/\\&quot;/g, '"').replace(/\\u0026/g, "&").replace(/\\/g, "");
      const matches = [...data.matchAll(/"name":"([^"]+)","url":"([^"]+)"/g)];
      const QUALITY_ORDER = ["full", "hd", "sd", "low", "lowest"];
      const videos = matches.map((m) => ({ type: m[1], url: m[2] })).filter((v) => !v.type.toLowerCase().includes("mobile") && v.url.startsWith("http"));
      if (videos.length === 0) {
        console.log("[OkRu] No se encontraron URLs");
        return null;
      }
      const sorted = videos.sort((a, b) => {
        const ai = QUALITY_ORDER.findIndex((q) => a.type.toLowerCase().includes(q));
        const bi = QUALITY_ORDER.findIndex((q) => b.type.toLowerCase().includes(q));
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      });
      const best = sorted[0];
      console.log(`[OkRu] URL encontrada (${best.type}): ${best.url.substring(0, 80)}...`);
      const QUALITY_MAP = { full: "1080p", hd: "720p", sd: "480p", low: "360p", lowest: "240p" };
      return {
        url: best.url,
        quality: QUALITY_MAP[best.type] || best.type,
        headers: { "User-Agent": UA3, "Referer": "https://ok.ru/" }
      };
    } catch (e) {
      console.log(`[OkRu] Error: ${e.message}`);
      return null;
    }
  });
}
var MiniCrypt = (function () {
  "use strict";

  function utf8Encode(str) {
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 128) {
        out.push(c);
      } else if (c < 2048) {
        out.push(192 | (c >> 6), 128 | (c & 63));
      } else if (c >= 55296 && c < 56320 && i + 1 < str.length) {
        var c2 = str.charCodeAt(i + 1);
        var cp = 65536 + ((c & 1023) << 10) + (c2 & 1023);
        out.push(240 | (cp >> 18), 128 | ((cp >> 12) & 63), 128 | ((cp >> 6) & 63), 128 | (cp & 63));
        i++;
      } else {
        out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
      }
    }
    return out;
  }

  function utf8Decode(bytes) {
    var out = "";
    var i = 0;
    while (i < bytes.length) {
      var b = bytes[i];
      var cp;
      if (b < 128) {
        cp = b;
        i += 1;
      } else if ((b & 224) === 192) {
        cp = ((b & 31) << 6) | (bytes[i + 1] & 63);
        i += 2;
      } else if ((b & 240) === 224) {
        cp = ((b & 15) << 12) | ((bytes[i + 1] & 63) << 6) | (bytes[i + 2] & 63);
        i += 3;
      } else {
        cp = ((b & 7) << 18) | ((bytes[i + 1] & 63) << 12) | ((bytes[i + 2] & 63) << 6) | (bytes[i + 3] & 63);
        i += 4;
      }
      if (cp > 65535) {
        cp -= 65536;
        out += String.fromCharCode(55296 + (cp >> 10), 56320 + (cp & 1023));
      } else {
        out += String.fromCharCode(cp);
      }
    }
    return out;
  }

  function hexToBytes(hex) {
    var out = new Array(hex.length >>> 1);
    for (var i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }

  function bytesToHex(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i++) {
      var h = bytes[i].toString(16);
      if (h.length < 2) h = "0" + h;
      s += h;
    }
    return s;
  }

  var B64CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function base64ToBytes(b64) {
    var clean = String(b64).replace(/[^A-Za-z0-9+/]/g, "");
    var out = [];
    var acc = 0, bits = 0;
    for (var i = 0; i < clean.length; i++) {
      acc = (acc << 6) | B64CHARS.indexOf(clean[i]);
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out.push((acc >> bits) & 255);
      }
    }
    return out;
  }

  // ---------- SHA-256 ----------
  var K256 = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256Bytes(msgBytes) {
    if (typeof msgBytes === "string") msgBytes = utf8Encode(msgBytes);
    var H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
    var bitLen = msgBytes.length * 8;
    var withOne = msgBytes.slice();
    withOne.push(0x80);
    while (withOne.length % 64 !== 56) withOne.push(0);
    for (var i = 7; i >= 0; i--) withOne.push(i < 4 ? (bitLen >>> (i * 8)) & 255 : 0);
    var w = new Array(64);
    for (var chunk = 0; chunk < withOne.length; chunk += 64) {
      var t;
      for (t = 0; t < 16; t++) {
        w[t] = ((withOne[chunk + t * 4] << 24) | (withOne[chunk + t * 4 + 1] << 16) |
                (withOne[chunk + t * 4 + 2] << 8) | withOne[chunk + t * 4 + 3]) | 0;
      }
      for (t = 16; t < 64; t++) {
        var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + K256[t] + w[t]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = new Array(32);
    for (i = 0; i < 8; i++) {
      out[i * 4] = (H[i] >>> 24) & 255;
      out[i * 4 + 1] = (H[i] >>> 16) & 255;
      out[i * 4 + 2] = (H[i] >>> 8) & 255;
      out[i * 4 + 3] = H[i] & 255;
    }
    return out;
  }

  function sha256Hex(str) {
    return bytesToHex(sha256Bytes(utf8Encode(str)));
  }

  // ---------- AES ----------
  function arr(b) {
    if (Array.isArray(b)) return b;
    var out = new Array(b.length);
    for (var i = 0; i < b.length; i++) out[i] = b[i];
    return out;
  }

  function xtime(a) {
    a <<= 1;
    if (a & 0x100) a ^= 0x11b;
    return a & 0xff;
  }

  function gmul(a, b) {
    var res = 0;
    a &= 0xff; b &= 0xff;
    for (var i = 0; i < 8; i++) {
      if (b & 1) res ^= a;
      var hi = a & 0x80;
      a = (a << 1) & 0xff;
      if (hi) a ^= 0x1b;
      b >>= 1;
    }
    return res & 0xff;
  }

  function rotl8(x, n) {
    return ((x << n) | (x >>> (8 - n))) & 0xff;
  }

  var SBOX = (function () {
    var sbox = new Array(256);
    for (var i = 0; i < 256; i++) {
      var inv = 0;
      if (i !== 0) {
        for (var j = 1; j < 256; j++) {
          if (gmul(i, j) === 1) { inv = j; break; }
        }
      }
      sbox[i] = inv ^ rotl8(inv, 1) ^ rotl8(inv, 2) ^ rotl8(inv, 3) ^ rotl8(inv, 4) ^ 0x63;
    }
    return sbox;
  })();

  var INV_SBOX = new Array(256);
  for (var si = 0; si < 256; si++) INV_SBOX[SBOX[si]] = si;

  function subWord(w) {
    return ((SBOX[(w >>> 24) & 255] << 24) | (SBOX[(w >>> 16) & 255] << 16) |
            (SBOX[(w >>> 8) & 255] << 8) | SBOX[w & 255]) >>> 0;
  }

  function expandKey(key) {
    var nk = key.length / 4;
    var nr = nk + 6;
    var words = new Array(4 * (nr + 1));
    var i;
    for (i = 0; i < nk; i++) {
      words[i] = ((key[4 * i] << 24) | (key[4 * i + 1] << 16) | (key[4 * i + 2] << 8) | key[4 * i + 3]) >>> 0;
    }
    var rcon = 1;
    for (i = nk; i < words.length; i++) {
      var t = words[i - 1];
      if (i % nk === 0) {
        t = (((t << 8) | (t >>> 24)) >>> 0);
        t = subWord(t);
        t = (t ^ ((rcon << 24) >>> 0)) >>> 0;
        rcon = xtime(rcon);
      } else if (nk > 6 && i % nk === 4) {
        t = subWord(t);
      }
      words[i] = (words[i - nk] ^ t) >>> 0;
    }
    return { nr: nr, words: words };
  }

  function addRoundKey(words, s, round) {
    for (var c = 0; c < 4; c++) {
      var w = words[round * 4 + c];
      s[4 * c] ^= (w >>> 24) & 255;
      s[4 * c + 1] ^= (w >>> 16) & 255;
      s[4 * c + 2] ^= (w >>> 8) & 255;
      s[4 * c + 3] ^= w & 255;
    }
  }

  function aesEncryptBlock(exp, block) {
    var s = block.slice();
    var nr = exp.nr;
    addRoundKey(exp.words, s, 0);
    for (var r = 1; r <= nr; r++) {
      var i;
      for (i = 0; i < 16; i++) s[i] = SBOX[s[i]];
      var t = s.slice();
      for (var c = 0; c < 4; c++)
        for (i = 0; i < 4; i++)
          s[4 * c + i] = t[4 * ((c + i) % 4) + i];
      if (r < nr) {
        for (c = 0; c < 4; c++) {
          var a0 = s[4 * c], a1 = s[4 * c + 1], a2 = s[4 * c + 2], a3 = s[4 * c + 3];
          s[4 * c] = gmul(a0, 2) ^ gmul(a1, 3) ^ a2 ^ a3;
          s[4 * c + 1] = a0 ^ gmul(a1, 2) ^ gmul(a2, 3) ^ a3;
          s[4 * c + 2] = a0 ^ a1 ^ gmul(a2, 2) ^ gmul(a3, 3);
          s[4 * c + 3] = gmul(a0, 3) ^ a1 ^ a2 ^ gmul(a3, 2);
        }
      }
      addRoundKey(exp.words, s, r);
    }
    return s;
  }

  function aesDecryptBlock(exp, block) {
    var s = block.slice();
    var nr = exp.nr;
    addRoundKey(exp.words, s, nr);
    for (var r = nr - 1; r >= 0; r--) {
      var i;
      var t = s.slice();
      for (var c = 0; c < 4; c++)
        for (i = 0; i < 4; i++)
          s[4 * c + i] = t[4 * ((c - i + 4) % 4) + i];
      for (i = 0; i < 16; i++) s[i] = INV_SBOX[s[i]];
      addRoundKey(exp.words, s, r);
      if (r > 0) {
        for (c = 0; c < 4; c++) {
          var a0 = s[4 * c], a1 = s[4 * c + 1], a2 = s[4 * c + 2], a3 = s[4 * c + 3];
          s[4 * c] = gmul(a0, 14) ^ gmul(a1, 11) ^ gmul(a2, 13) ^ gmul(a3, 9);
          s[4 * c + 1] = gmul(a0, 9) ^ gmul(a1, 14) ^ gmul(a2, 11) ^ gmul(a3, 13);
          s[4 * c + 2] = gmul(a0, 13) ^ gmul(a1, 9) ^ gmul(a2, 14) ^ gmul(a3, 11);
          s[4 * c + 3] = gmul(a0, 11) ^ gmul(a1, 13) ^ gmul(a2, 9) ^ gmul(a3, 14);
        }
      }
    }
    return s;
  }

  function aesCbcEncrypt(key, iv, data) {
    key = arr(key); iv = arr(iv); data = arr(data);
    var exp = expandKey(key);
    var out = [];
    var prev = iv.slice();
    for (var off = 0; off < data.length; off += 16) {
      var blk = data.slice(off, off + 16);
      for (var i = 0; i < 16; i++) blk[i] ^= prev[i];
      prev = aesEncryptBlock(exp, blk);
      out = out.concat(prev);
    }
    return out;
  }

  function aesCbcDecrypt(key, iv, data) {
    key = arr(key); iv = arr(iv); data = arr(data);
    var exp = expandKey(key);
    var out = [];
    var prev = iv.slice();
    for (var off = 0; off + 16 <= data.length; off += 16) {
      var blk = data.slice(off, off + 16);
      var dec = aesDecryptBlock(exp, blk);
      for (var i = 0; i < 16; i++) dec[i] ^= prev[i];
      prev = blk;
      out = out.concat(dec);
    }
    return out;
  }

  function pks7Pad(bytes) {
    bytes = arr(bytes);
    var padLen = 16 - (bytes.length % 16);
    var out = bytes.slice();
    for (var i = 0; i < padLen; i++) out.push(padLen);
    return out;
  }

  function pks7Unpad(bytes) {
    bytes = arr(bytes);
    if (bytes.length === 0) return bytes;
    var padLen = bytes[bytes.length - 1];
    if (padLen < 1 || padLen > 16 || padLen > bytes.length) return bytes;
    for (var i = bytes.length - padLen; i < bytes.length; i++)
      if (bytes[i] !== padLen) return bytes;
    return bytes.slice(0, bytes.length - padLen);
  }

  return {
    __SBOX: SBOX, __expandKey: expandKey, __aesEncryptBlock: aesEncryptBlock,
    utf8Encode: utf8Encode,
    utf8Decode: utf8Decode,
    hexToBytes: hexToBytes,
    bytesToHex: bytesToHex,
    base64ToBytes: base64ToBytes,
    sha256Bytes: sha256Bytes,
    sha256Hex: sha256Hex,
    aesCbcEncrypt: aesCbcEncrypt,
    aesCbcDecrypt: aesCbcDecrypt,
    pks7Pad: pks7Pad,
    pks7Unpad: pks7Unpad
  };
})();

var UA4 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36";
var KEY = MiniCrypt.hexToBytes("6b69656d7469656e6d75613931316361");
var IV = MiniCrypt.hexToBytes("313233343536373839306f6975797472");
function encryptToken(data) {
  const padded = MiniCrypt.pks7Pad(MiniCrypt.utf8Encode(JSON.stringify(data)));
  return MiniCrypt.bytesToHex(MiniCrypt.aesCbcEncrypt(KEY, IV, padded));
}
function decryptResponse(hexData) {
  const decrypted = MiniCrypt.aesCbcDecrypt(KEY, IV, MiniCrypt.hexToBytes(hexData));
  return JSON.parse(MiniCrypt.utf8Decode(MiniCrypt.pks7Unpad(decrypted)));
}
function safeFetch(url, headers) {
  return __async(this, null, function* () {
    if (typeof XMLHttpRequest !== "undefined") {
      return new Promise((resolve4, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", url);
        xhr.responseType = "text";
        for (const [k, v] of Object.entries(headers)) {
          xhr.setRequestHeader(k, v);
        }
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const cookie = xhr.getResponseHeader("set-cookie") || "";
            resolve4({ text: xhr.responseText, cookie });
          } else {
            reject(new Error(`HTTP ${xhr.status}`));
          }
        };
        xhr.onerror = () => reject(new Error("XHR network error"));
        xhr.send();
      });
    } else {
      const resp = yield fetch(url, { headers });
      if (!resp.ok)
        throw new Error(`HTTP ${resp.status}`);
      const cookie = resp.headers.get("set-cookie") || "";
      const text = yield resp.text();
      return { text, cookie };
    }
  });
}
function resolve3(embedUrl) {
  return __async(this, null, function* () {
    try {
      const videoId = embedUrl.includes("/") ? embedUrl.split("/").pop().replace("#", "") : embedUrl;
      const baseUrl = "https://gdtvid.p2pplay.pro";
      console.log(`[Gdtvid] Resolviendo: ${videoId}`);
      const infoData = yield safeFetch(`${baseUrl}/api/v1/info?id=${videoId}`, {
        "User-Agent": UA4,
        "Referer": "https://gdtvid.p2pplay.pro/"
      });
      const cookie = infoData.cookie;
      const payload = {
        sessionId: "p2pplay_test_session",
        userId: "null",
        playerId: "jw8",
        videoId,
        country: "US",
        platform: "web",
        browser: "chrome",
        os: "windows",
        timestamp: Date.now()
      };
      const token = encryptToken(payload);
      const [, videoData] = yield Promise.all([
        safeFetch(`${baseUrl}/api/v1/player?t=${token}`, {
          "User-Agent": UA4,
          "Referer": "https://gdtvid.p2pplay.pro/",
          "Cookie": cookie || ""
        }),
        safeFetch(`${baseUrl}/api/v1/video?id=${videoId}&w=1536&h=864&r=null`, {
          "User-Agent": UA4,
          "Referer": "https://gdtvid.p2pplay.pro/",
          "Cookie": cookie || ""
        })
      ]);
      const data = decryptResponse(videoData.text.trim());
      if (!data.source) {
        throw new Error("No se encontr\xF3 ning\xFAn enlace de video v\xE1lido en la respuesta");
      }
      console.log(`[Gdtvid] URL final generada: ${data.source.substring(0, 80)}...`);
      const quality = yield detectQuality(data.source, {
        "Referer": "https://gdtvid.p2pplay.pro/",
        "Origin": "https://gdtvid.p2pplay.pro"
      });
      return {
        url: data.source,
        quality,
        headers: {
          "User-Agent": UA4,
          "Referer": "https://gdtvid.p2pplay.pro/",
          "Origin": "https://gdtvid.p2pplay.pro"
        }
      };
    } catch (e) {
      console.log(`[Gdtvid] Error: ${e.message}`);
      return null;
    }
  });
}
var TMDB_API_KEY = "439c478a771f35c05022f9feabcca01c";
var UA5 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
var HEADERS = {};
var BASE_URL = "https://detodopeliculas.nu";
var RESOLVER_MAP = {
  "voe.sx": resolve,
  "waaw.to": resolve,
  "ok.ru": resolve2,
  "gdtvid": resolve3
};
var SERVER_LABELS = {
  "voe.sx": "VOE",
  "waaw.to": "Waaw",
  "ok.ru": "OkRu",
  "gdtvid": "GDTvid"
};
var LANG_PRIORITY = ["LAT", "ESP", "SUB"];
var LANG_LABELS = { "LAT": "Latino", "ESP": "Castellano", "SUB": "Subtitulado" };
function httpGet(_0) {
  return __async(this, arguments, function* (url, options = {}) {
    const res = yield fetch(url, {
      headers: __spreadValues(__spreadValues({}, HEADERS), options.headers),
      method: options.method || "GET",
      redirect: "follow"
    });
    if (!res.ok)
      throw new Error(`HTTP ${res.status}`);
    const contentType = res.headers.get("content-type") || "";
    return contentType.includes("json") ? res.json() : res.text();
  });
}
function buildSlug(title, year = null) {
  const slug = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return year ? `${slug}-${year}` : slug;
}
function getResolverData(url) {
  for (const [domain, resolver] of Object.entries(RESOLVER_MAP)) {
    if (url.includes(domain)) {
      return { resolver, serverName: SERVER_LABELS[domain] || "Online" };
    }
  }
  return { resolver: null, serverName: "Desconocido" };
}
function extractUrl(embedUrl) {
  if (!embedUrl)
    return null;
  const match = embedUrl.match(/src=["']([^"']+)["']/i);
  if (match)
    return match[1];
  return embedUrl;
}
function getTmdbData(tmdbId, mediaType) {
  return __async(this, null, function* () {
    const langs = ["es-MX", "en-US", "es-ES"];
    const results = yield Promise.all(langs.map(
      (lang) => httpGet(`https://api.themoviedb.org/3/${mediaType}/${tmdbId}?api_key=${TMDB_API_KEY}&language=${lang}`).catch(() => null)
    ));
    const titles = /* @__PURE__ */ new Set();
    let year = "";
    for (const data of results) {
      if (!data)
        continue;
      const title = mediaType === "movie" ? data.title : data.name;
      const originalTitle = mediaType === "movie" ? data.original_title : data.original_name;
      if (!year)
        year = (data.release_date || data.first_air_date || "").substring(0, 4);
      if (title && !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/.test(title))
        titles.add(title);
      if (originalTitle)
        titles.add(originalTitle);
    }
    return titles.size > 0 ? { titles: Array.from(titles), year } : null;
  });
}
function findMediaUrl(tmdbInfo, mediaType) {
  return __async(this, null, function* () {
    const category = mediaType === "movie" ? "pelicula" : "serie";
    const slugsToTry = /* @__PURE__ */ new Set();
    for (const title of tmdbInfo.titles) {
      slugsToTry.add(buildSlug(title, tmdbInfo.year));
      slugsToTry.add(buildSlug(title));
    }
    try {
      return yield Promise.any([...slugsToTry].map((slug) => __async(this, null, function* () {
        const url = `${BASE_URL}/${category}/${slug}/`;
        const res = yield fetch(url, { headers: HEADERS, redirect: "follow" });
        if (!res.ok)
          throw new Error();
        console.log(`[DeTodoPeliculas] \u2713 P\xE1gina encontrada: ${url}`);
        return url;
      })));
    } catch (e) {
      return null;
    }
  });
}
function getEpisodeUrl(seriesUrl, season, episode) {
  return __async(this, null, function* () {
    try {
      const html = yield httpGet(`${seriesUrl}?ep_season=${season}`);
      const cardRe = /<a[^>]*class="[^"]*fv2-epcard[^"]*"[^>]*>/g;
      let m;
      while ((m = cardRe.exec(html))) {
        const tag = m[0];
        const sM = tag.match(/data-s="(\d+)"/);
        const eM = tag.match(/data-e="(\d+)"/);
        if (sM && eM && parseInt(sM[1]) === season && parseInt(eM[1]) === episode) {
          const hrefM = tag.match(/href="([^"]+)"/);
          if (hrefM)
            return hrefM[1];
        }
      }
    } catch (e) {
      return null;
    }
    return null;
  });
}
function getEmbedsByLanguage(pageUrl) {
  return __async(this, null, function* () {
    const html = yield httpGet(pageUrl);
    const embedsByLang = { LAT: [], ESP: [], SUB: [] };
    const uniqueUrls = /* @__PURE__ */ new Set();
    const optionBlocks = [...html.matchAll(
      /<li[^>]*class=["'][^"']*dooplay_player_option[^"']*["'][^>]*>([\s\S]*?)<\/li>/gi
    )];
    console.log(`[AJAX] opciones encontradas: ${optionBlocks.length}`);
    const ajaxCalls = [];
    for (const match of optionBlocks) {
      const block = match[0];
      const content = match[1].toLowerCase();
      const postMatch = block.match(/data-post=["']([^"']+)["']/i);
      const numeMatch = block.match(/data-nume=["']([^"']+)["']/i);
      const typeMatch = block.match(/data-type=["']([^"']+)["']/i);
      if (!postMatch || !numeMatch || !typeMatch)
        continue;
      let lang = "SUB";
      if (content.includes("lat") || content.includes("latino") || content.includes("mx"))
        lang = "LAT";
      else if (content.includes("cast") || content.includes("espa\xF1ol") || content.includes("es "))
        lang = "ESP";
      ajaxCalls.push({ post: postMatch[1], nume: numeMatch[1], playerType: typeMatch[1], lang });
    }
    const results = yield Promise.allSettled(ajaxCalls.map((_0) => __async(this, [_0], function* ({ post, nume, playerType, lang }) {
      const form = new URLSearchParams();
      form.append("action", "doo_player_ajax");
      form.append("post", post);
      form.append("nume", nume);
      form.append("type", playerType);
      const res = yield fetch(`${BASE_URL}/wp-admin/admin-ajax.php`, {
        method: "POST",
        headers: __spreadProps(__spreadValues({}, HEADERS), {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          "Referer": pageUrl
        }),
        body: form.toString()
      });
      const raw = yield res.text();
      const data = JSON.parse(raw);
      const embedUrl = extractUrl(data == null ? void 0 : data.embed_url);
      if (!embedUrl || (data == null ? void 0 : data.type) === "trailer")
        return null;
      if (!embedUrl.startsWith("http"))
        return null;
      if (embedUrl.includes("youtube.com") || embedUrl.includes("googletagmanager"))
        return null;
      return { embedUrl, lang };
    })));
    for (const r of results) {
      if (r.status !== "fulfilled" || !r.value)
        continue;
      const { embedUrl, lang } = r.value;
      if (!uniqueUrls.has(embedUrl)) {
        uniqueUrls.add(embedUrl);
        embedsByLang[lang].push(embedUrl);
      }
    }
    if (embedsByLang.LAT.length === 0 && embedsByLang.ESP.length === 0 && embedsByLang.SUB.length === 0) {
      const allIframes = [...html.matchAll(/<iframe[^>]+src=["']([^"']+)["']/gi)];
      for (const match of allIframes) {
        const url = match[1];
        if (!url.startsWith("http"))
          continue;
        if (url.includes("youtube.com") || url.includes("googletagmanager"))
          continue;
        if (!uniqueUrls.has(url)) {
          uniqueUrls.add(url);
          embedsByLang.LAT.push(url);
        }
      }
    }
    return embedsByLang;
  });
}
function getEpisodeEmbeds(seriesUrl, season, episode) {
  return __async(this, null, function* () {
    const embedsByLang = { LAT: [], ESP: [], SUB: [] };
    try {
      const html = yield httpGet(seriesUrl);
      const re = /<a[^>]*class="[^"]*fv2-epcard[^"]*"[^>]*>/g;
      let m, tag = null;
      while ((m = re.exec(html))) {
        const s = m[0].match(/data-s="(\d+)"/);
        const e = m[0].match(/data-e="(\d+)"/);
        if (s && e && parseInt(s[1]) === season && parseInt(e[1]) === episode) {
          tag = m[0];
          break;
        }
      }
      if (!tag)
        return embedsByLang;
      const epM = tag.match(/data-ep="(\d+)"/);
      const srvM = tag.match(/data-servers="([^"]+)"/);
      if (!epM || !srvM)
        return embedsByLang;
      const servers = JSON.parse(srvM[1].replace(/&quot;/g, '"'));
      const LANGS = { lat: "LAT", cas: "ESP", sub: "SUB" };
      const ajaxCalls = servers.filter((s) => LANGS[s.lang]).map((s) => ({ nume: s.nume, lang: LANGS[s.lang] }));
      const results = yield Promise.allSettled(ajaxCalls.map(({ nume, lang }) => __async(this, null, function* () {
        const form = new URLSearchParams();
        form.append("action", "doo_player_ajax");
        form.append("post", epM[1]);
        form.append("nume", String(nume));
        form.append("type", "tv");
        const res = yield fetch(`${BASE_URL}/wp-admin/admin-ajax.php`, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "X-Requested-With": "XMLHttpRequest",
            "Referer": seriesUrl
          },
          body: form.toString()
        });
        const data = JSON.parse(yield res.text());
        const embedUrl = data && data.embed_url;
        if (!embedUrl || !embedUrl.startsWith("http"))
          return null;
        if (embedUrl.includes("youtube.com") || embedUrl.includes("googletagmanager"))
          return null;
        return { embedUrl, lang };
      })));
      for (const r of results) {
        if (r.status !== "fulfilled" || !r.value)
          continue;
        embedsByLang[r.value.lang].push(r.value.embedUrl);
      }
    } catch (e) {
      console.log(`[DeDeTodo] Error episodios: ${e.message}`);
    }
    return embedsByLang;
  });
}
function getStreams(tmdbId, mediaType, season, episode) {
  return __async(this, null, function* () {
    if (!tmdbId || !mediaType)
      return [];
    const startTime = Date.now();
    console.log(`[DeTodoPeliculas] Buscando: TMDB ${tmdbId} (${mediaType})${season ? ` S${season}E${episode}` : ""}`);
    try {
      const tmdbInfo = yield getTmdbData(tmdbId, mediaType);
      if (!tmdbInfo)
        return [];
      const mediaUrl = yield findMediaUrl(tmdbInfo, mediaType);
      if (!mediaUrl)
        return [];
      let embedsByLang;
      if (mediaType === "tv" && season && episode) {
        embedsByLang = yield getEpisodeEmbeds(mediaUrl, season, episode);
      } else {
        embedsByLang = yield getEmbedsByLanguage(mediaUrl);
      }
      if (!embedsByLang || (embedsByLang.LAT.length === 0 && embedsByLang.ESP.length === 0 && embedsByLang.SUB.length === 0))
        return [];
      console.log("[DeTodoPeliculas] Embeds encontrados:", JSON.stringify({
        LAT: embedsByLang.LAT.length,
        ESP: embedsByLang.ESP.length,
        SUB: embedsByLang.SUB.length
      }));
      for (const lang of LANG_PRIORITY) {
        const urls = embedsByLang[lang];
        if (!urls || urls.length === 0)
          continue;
        console.log(`[DeTodoPeliculas] Resolviendo ${urls.length} embeds en ${LANG_LABELS[lang]}...`);
        const resolvePromises = urls.map((url) => __async(this, null, function* () {
          const { resolver, serverName } = getResolverData(url);
          if (!resolver) {
            return null;
          }
          try {
            const streamData = yield resolver(url);
            if (!streamData)
              return null;
            return {
              name: "DeTodoPeliculas",
              title: `${streamData.quality || "Unknown"} \xB7 ${LANG_LABELS[lang]} \xB7 ${serverName}`,
              url: streamData.url,
              quality: streamData.quality || "Unknown",
              headers: streamData.headers || { "User-Agent": UA5, "Referer": targetUrl }
            };
          } catch (e) {
            return null;
          }
        }));
        const results = yield Promise.allSettled(resolvePromises);
        const validStreams = results.filter((r) => r.status === "fulfilled" && r.value !== null).map((r) => r.value);
        if (validStreams.length > 0) {
          const elapsed = ((Date.now() - startTime) / 1e3).toFixed(2);
          console.log(`[DeTodoPeliculas] \u2713 ${validStreams.length} streams encontrados en ${LANG_LABELS[lang]} (${elapsed}s), omitiendo otros idiomas.`);
          return validStreams;
        } else {
          console.log(`[DeTodoPeliculas] Sin streams exitosos en ${LANG_LABELS[lang]}, intentando siguiente idioma...`);
        }
      }
      console.log("[DeTodoPeliculas] Agotada la b\xFAsqueda en todos los idiomas sin \xE9xito.");
      return [];
    } catch (e) {
      console.log(`[DeTodoPeliculas] Error Cr\xEDtico: ${e.message}`);
      return [];
    }
  });
}
