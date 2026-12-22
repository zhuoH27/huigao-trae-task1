(() => {
  // vendor/fflate/esm/browser.js
  var u8 = Uint8Array;
  var u16 = Uint16Array;
  var i32 = Int32Array;
  var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]);
  var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]);
  var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var freb = function(eb, start) {
    var b = new u16(31);
    for (var i2 = 0; i2 < 31; ++i2) {
      b[i2] = start += 1 << eb[i2 - 1];
    }
    var r = new i32(b[30]);
    for (var i2 = 1; i2 < 30; ++i2) {
      for (var j = b[i2]; j < b[i2 + 1]; ++j) {
        r[j] = j - b[i2] << 5 | i2;
      }
    }
    return { b, r };
  };
  var _a = freb(fleb, 2);
  var fl = _a.b;
  var revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0);
  var fd = _b.b;
  var revfd = _b.r;
  var rev = new u16(32768);
  for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  }
  var x;
  var i;
  var hMap = (function(cd, mb, r) {
    var s = cd.length;
    var i2 = 0;
    var l = new u16(mb);
    for (; i2 < s; ++i2) {
      if (cd[i2])
        ++l[cd[i2] - 1];
    }
    var le = new u16(mb);
    for (i2 = 1; i2 < mb; ++i2) {
      le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
    }
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i2 = 0; i2 < s; ++i2) {
        if (cd[i2]) {
          var sv = i2 << 4 | cd[i2];
          var r_1 = mb - cd[i2];
          var v = le[cd[i2] - 1]++ << r_1;
          for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
            co[rev[v] >> rvb] = sv;
          }
        }
      }
    } else {
      co = new u16(s);
      for (i2 = 0; i2 < s; ++i2) {
        if (cd[i2]) {
          co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
        }
      }
    }
    return co;
  });
  var flt = new u8(288);
  for (i = 0; i < 144; ++i)
    flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i)
    flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i)
    flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i)
    flt[i] = 8;
  var i;
  var fdt = new u8(32);
  for (i = 0; i < 32; ++i)
    fdt[i] = 5;
  var i;
  var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
  var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
  var max = function(a) {
    var m = a[0];
    for (var i2 = 1; i2 < a.length; ++i2) {
      if (a[i2] > m)
        m = a[i2];
    }
    return m;
  };
  var bits = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  };
  var bits16 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  };
  var shft = function(p) {
    return (p + 7) / 8 | 0;
  };
  var slc = function(v, s, e) {
    if (s == null || s < 0)
      s = 0;
    if (e == null || e > v.length)
      e = v.length;
    return new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data"
    // determined by unknown compression method
  ];
  var err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace)
      Error.captureStackTrace(e, err);
    if (!nt)
      throw e;
    return e;
  };
  var inflt = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0;
    if (!sl || st.f && !st.l)
      return buf || new u8(0);
    var noBuf = !buf;
    var resize = noBuf || st.i != 2;
    var noSt = st.i;
    if (noBuf)
      buf = new u8(sl * 3);
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u8(Math.max(bl * 2, l2));
        nbuf.set(buf);
        buf = nbuf;
      }
    };
    var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
    var tbts = sl * 8;
    do {
      if (!lm) {
        final = bits(dat, pos, 1);
        var type = bits(dat, pos + 1, 3);
        pos += 3;
        if (!type) {
          var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            if (noSt)
              err(0);
            break;
          }
          if (resize)
            cbuf(bt + l);
          buf.set(dat.subarray(s, t), bt);
          st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        } else if (type == 1)
          lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
        else if (type == 2) {
          var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
          var tl = hLit + bits(dat, pos + 5, 31) + 1;
          pos += 14;
          var ldt = new u8(tl);
          var clt = new u8(19);
          for (var i2 = 0; i2 < hcLen; ++i2) {
            clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
          }
          pos += hcLen * 3;
          var clb = max(clt), clbmsk = (1 << clb) - 1;
          var clm = hMap(clt, clb, 1);
          for (var i2 = 0; i2 < tl; ) {
            var r = clm[bits(dat, pos, clbmsk)];
            pos += r & 15;
            var s = r >> 4;
            if (s < 16) {
              ldt[i2++] = s;
            } else {
              var c = 0, n = 0;
              if (s == 16)
                n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
              else if (s == 17)
                n = 3 + bits(dat, pos, 7), pos += 3;
              else if (s == 18)
                n = 11 + bits(dat, pos, 127), pos += 7;
              while (n--)
                ldt[i2++] = c;
            }
          }
          var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
          lbt = max(lt);
          dbt = max(dt);
          lm = hMap(lt, lbt, 1);
          dm = hMap(dt, dbt, 1);
        } else
          err(1);
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
      }
      if (resize)
        cbuf(bt + 131072);
      var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
      var lpos = pos;
      for (; ; lpos = pos) {
        var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (!c)
          err(2);
        if (sym < 256)
          buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add = sym - 254;
          if (sym > 264) {
            var i2 = sym - 257, b = fleb[i2];
            add = bits(dat, pos, (1 << b) - 1) + fl[i2];
            pos += b;
          }
          var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
          if (!d)
            err(3);
          pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            if (noSt)
              err(0);
            break;
          }
          if (resize)
            cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            if (shift + bt < 0)
              err(3);
            for (; bt < dend; ++bt)
              buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt)
            buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final;
      if (lm)
        final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!final);
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  var et = /* @__PURE__ */ new u8(0);
  function inflateSync(data, opts) {
    return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  var tds = 0;
  try {
    td.decode(et, { stream: true });
    tds = 1;
  } catch (e) {
  }

  // src/zip/errors.js
  var ZipError = class extends Error {
    /**
     * @param {'NOT_ZIP'|'TRUNCATED'|'CORRUPT'|'ENCRYPTED'} code
     * @param {string} message
     */
    constructor(code, message) {
      super(message);
      this.name = "ZipError";
      this.code = code;
    }
  };
  var ZIP_ERROR_CODES = Object.freeze(["NOT_ZIP", "TRUNCATED", "CORRUPT", "ENCRYPTED"]);

  // src/zip/crc32.js
  var TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i2 = 0; i2 < 256; i2 += 1) {
      let value = i2;
      for (let bit = 0; bit < 8; bit += 1) {
        value = value >>> 1 ^ 3988292384 & -(value & 1);
      }
      table[i2] = value >>> 0;
    }
    return table;
  })();
  function crc32(bytes) {
    let crc = 4294967295;
    for (let i2 = 0; i2 < bytes.length; i2 += 1) {
      crc = TABLE[(crc ^ bytes[i2]) & 255] ^ crc >>> 8;
    }
    return (crc ^ 4294967295) >>> 0;
  }

  // src/zip/read.js
  var SIG_LOCAL = 67324752;
  var SIG_CENTRAL = 33639248;
  var SIG_EOCD = 101010256;
  var SIG_EOCD64_LOCATOR = 117853008;
  var FLAG_ENCRYPTED = 1;
  var FLAG_UTF8 = 2048;
  var utf8Strict = new TextDecoder("utf-8", { fatal: true });
  function toBytes(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    throw new ZipError("NOT_ZIP", "\u8F93\u5165\u4E0D\u662F ArrayBuffer \u6216 Uint8Array");
  }
  function u162(data, offset) {
    if (offset + 2 > data.length) throw new ZipError("TRUNCATED", "ZIP \u7ED3\u6784\u5728\u8BFB\u53D6\u65F6\u63D0\u524D\u7ED3\u675F");
    return data[offset] | data[offset + 1] << 8;
  }
  function u32(data, offset) {
    if (offset + 4 > data.length) throw new ZipError("TRUNCATED", "ZIP \u7ED3\u6784\u5728\u8BFB\u53D6\u65F6\u63D0\u524D\u7ED3\u675F");
    return (data[offset] | data[offset + 1] << 8 | data[offset + 2] << 16 | data[offset + 3] << 24) >>> 0;
  }
  function findEocd(data) {
    if (data.length < 22) return -1;
    const earliest = Math.max(0, data.length - 22 - 65535);
    for (let i2 = data.length - 22; i2 >= earliest; i2 -= 1) {
      if (u32(data, i2) === SIG_EOCD) return i2;
    }
    return -1;
  }
  function looksLikeZipStart(data) {
    if (data.length < 4) return false;
    const sig = u32(data, 0);
    return sig === SIG_LOCAL || sig === SIG_CENTRAL || sig === SIG_EOCD || sig === SIG_EOCD64_LOCATOR;
  }
  function latin1Decode(bytes) {
    let text = "";
    for (let i2 = 0; i2 < bytes.length; i2 += 1) text += String.fromCharCode(bytes[i2]);
    return text;
  }
  function decodeName(bytes, utf8Flag) {
    if (utf8Flag) {
      try {
        return utf8Strict.decode(bytes);
      } catch {
        throw new ZipError("CORRUPT", "\u6587\u4EF6\u540D\u7684 UTF-8 \u6807\u5FD7\u5DF2\u8BBE\u7F6E, \u4F46\u5B57\u8282\u4E0D\u662F\u5408\u6CD5 UTF-8");
      }
    }
    try {
      return utf8Strict.decode(bytes);
    } catch {
    }
    try {
      return new TextDecoder("gbk").decode(bytes);
    } catch {
      return latin1Decode(bytes);
    }
  }
  function readEntries(data) {
    const eocd = findEocd(data);
    if (eocd < 0) {
      if (looksLikeZipStart(data)) throw new ZipError("TRUNCATED", "ZIP \u7ED3\u675F\u8BB0\u5F55\u7F3A\u5931, \u6587\u4EF6\u53EF\u80FD\u88AB\u622A\u65AD");
      throw new ZipError("NOT_ZIP", "\u672A\u627E\u5230 ZIP \u7ED3\u675F\u8BB0\u5F55");
    }
    const commentLength = u162(data, eocd + 20);
    if (eocd + 22 + commentLength > data.length) {
      throw new ZipError("TRUNCATED", "ZIP \u7ED3\u675F\u8BB0\u5F55\u6216\u6CE8\u91CA\u4E0D\u5B8C\u6574");
    }
    const disk = u162(data, eocd + 4);
    const cdDisk = u162(data, eocd + 6);
    const count = u162(data, eocd + 10);
    const cdSize = u32(data, eocd + 12);
    const cdOffset = u32(data, eocd + 16);
    if (disk !== 0 || cdDisk !== 0) throw new ZipError("CORRUPT", "\u4E0D\u652F\u6301\u5206\u5377 ZIP");
    if (count === 65535 || cdSize === 4294967295 || cdOffset === 4294967295) {
      throw new ZipError("CORRUPT", "\u6682\u4E0D\u652F\u6301 ZIP64 \u7ED3\u6784");
    }
    if (cdOffset + cdSize > data.length) {
      throw new ZipError("TRUNCATED", "\u4E2D\u592E\u76EE\u5F55\u8D85\u51FA\u6587\u4EF6\u8303\u56F4");
    }
    const entries = {};
    let offset = cdOffset;
    for (let index = 0; index < count; index += 1) {
      if (offset + 46 > data.length) throw new ZipError("TRUNCATED", "\u4E2D\u592E\u76EE\u5F55\u63D0\u524D\u7ED3\u675F");
      if (u32(data, offset) !== SIG_CENTRAL) {
        throw new ZipError("CORRUPT", "\u4E2D\u592E\u76EE\u5F55\u6761\u76EE\u7B7E\u540D\u9519\u8BEF");
      }
      const flags = u162(data, offset + 8);
      const method = u162(data, offset + 10);
      const expectedCrc = u32(data, offset + 16);
      const compressedSize = u32(data, offset + 20);
      const uncompressedSize = u32(data, offset + 24);
      const nameLength = u162(data, offset + 28);
      const extraLength = u162(data, offset + 30);
      const entryCommentLength = u162(data, offset + 32);
      const localOffset = u32(data, offset + 42);
      if (compressedSize === 4294967295 || uncompressedSize === 4294967295 || localOffset === 4294967295) {
        throw new ZipError("CORRUPT", "\u6682\u4E0D\u652F\u6301 ZIP64 \u6761\u76EE");
      }
      if (offset + 46 + nameLength + extraLength + entryCommentLength > data.length) {
        throw new ZipError("TRUNCATED", "\u4E2D\u592E\u76EE\u5F55\u6761\u76EE\u5185\u5BB9\u4E0D\u5B8C\u6574");
      }
      if ((flags & FLAG_ENCRYPTED) !== 0) {
        throw new ZipError("ENCRYPTED", "ZIP \u6761\u76EE\u5DF2\u52A0\u5BC6, \u65E0\u6CD5\u8BFB\u53D6");
      }
      const nameBytes = data.subarray(offset + 46, offset + 46 + nameLength);
      const name = decodeName(nameBytes, (flags & FLAG_UTF8) !== 0);
      if (localOffset + 30 > data.length) throw new ZipError("TRUNCATED", "\u672C\u5730\u6587\u4EF6\u5934\u8D85\u51FA\u6587\u4EF6\u8303\u56F4");
      if (u32(data, localOffset) !== SIG_LOCAL) {
        throw new ZipError("CORRUPT", "\u672C\u5730\u6587\u4EF6\u5934\u7B7E\u540D\u9519\u8BEF");
      }
      if ((u162(data, localOffset + 6) & FLAG_ENCRYPTED) !== 0) {
        throw new ZipError("ENCRYPTED", "ZIP \u6761\u76EE\u5DF2\u52A0\u5BC6, \u65E0\u6CD5\u8BFB\u53D6");
      }
      const localNameLength = u162(data, localOffset + 26);
      const localExtraLength = u162(data, localOffset + 28);
      const dataStart = localOffset + 30 + localNameLength + localExtraLength;
      if (dataStart + compressedSize > data.length) {
        throw new ZipError("TRUNCATED", "\u6761\u76EE\u6570\u636E\u8D85\u51FA\u6587\u4EF6\u8303\u56F4");
      }
      const raw = data.subarray(dataStart, dataStart + compressedSize);
      let bytes;
      if (method === 0) {
        bytes = new Uint8Array(raw);
      } else if (method === 8) {
        try {
          bytes = inflateSync(raw);
        } catch {
          throw new ZipError("CORRUPT", `\u6761\u76EE ${name} \u7684 deflate \u6570\u636E\u65E0\u6CD5\u89E3\u538B`);
        }
      } else {
        throw new ZipError("CORRUPT", `\u6761\u76EE ${name} \u4F7F\u7528\u4E86\u4E0D\u652F\u6301\u7684\u538B\u7F29\u65B9\u6CD5 ${method}`);
      }
      if (bytes.length !== uncompressedSize) {
        throw new ZipError("CORRUPT", `\u6761\u76EE ${name} \u7684\u89E3\u538B\u957F\u5EA6\u4E0E\u8BB0\u5F55\u4E0D\u4E00\u81F4`);
      }
      if (crc32(bytes) !== expectedCrc) {
        throw new ZipError("CORRUPT", `\u6761\u76EE ${name} \u7684 CRC \u6821\u9A8C\u5931\u8D25`);
      }
      entries[name] = bytes;
      offset += 46 + nameLength + extraLength + entryCommentLength;
    }
    return entries;
  }
  function readDocx(input) {
    try {
      return readEntries(toBytes(input));
    } catch (error) {
      if (error instanceof ZipError) throw error;
      const detail = error && error.message ? error.message : String(error);
      throw new ZipError("CORRUPT", `ZIP \u89E3\u6790\u5931\u8D25: ${detail}`);
    }
  }

  // src/docx/errors.js
  var DOCX_ERROR_CODES = Object.freeze([
    "TEMP_FILE",
    "OLE_OR_ENCRYPTED",
    "NOT_ZIP",
    "TRUNCATED",
    "NOT_DOCX",
    "XML_ERROR"
  ]);
  var DocxError = class extends Error {
    /**
     * @param {string} code
     * @param {string} message
     * @param {string} [detail]
     */
    constructor(code, message, detail) {
      super(message);
      this.name = "DocxError";
      this.code = code;
      this.detail = detail;
    }
  };

  // src/docx/classify.js
  var OLE_SIGNATURE = Object.freeze([208, 207, 17, 224, 161, 177, 26, 225]);
  var ZIP_LOCAL = Object.freeze([80, 75, 3, 4]);
  var ZIP_CENTRAL = Object.freeze([80, 75, 1, 2]);
  function startsWith(bytes, signature) {
    if (!bytes || bytes.length < signature.length) return false;
    for (let index = 0; index < signature.length; index += 1) {
      if (bytes[index] !== signature[index]) return false;
    }
    return true;
  }
  function isOle(bytes) {
    return startsWith(bytes, OLE_SIGNATURE);
  }
  function isZipStart(bytes) {
    return startsWith(bytes, ZIP_LOCAL) || startsWith(bytes, ZIP_CENTRAL);
  }
  function classifyFile(name, bytes) {
    if (String(name).startsWith("~$")) {
      throw new DocxError("TEMP_FILE", "\u8FD9\u662F Word \u7684\u4E34\u65F6\u9501\u6587\u4EF6, \u8BF7\u9009\u62E9\u539F\u6587\u6863");
    }
    if (isOle(bytes)) {
      throw new DocxError(
        "OLE_OR_ENCRYPTED",
        "\u53EF\u80FD\u662F\u65E7\u7248 .doc \u6216\u52A0\u5BC6\u6587\u6863, \u672C\u5DE5\u5177\u6682\u53EA\u652F\u6301\u672A\u52A0\u5BC6\u7684 .docx"
      );
    }
    if (!isZipStart(bytes)) {
      throw new DocxError("NOT_ZIP", "\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 docx");
    }
    return { ok: true };
  }

  // src/docx/xml.js
  var XML_NS = Object.freeze({
    w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
    w14: "http://schemas.microsoft.com/office/word/2010/wordml",
    w15: "http://schemas.microsoft.com/office/word/2012/wordml",
    m: "http://schemas.openxmlformats.org/officeDocument/2006/math"
  });
  var MC_NS = "http://schemas.openxmlformats.org/markup-compatibility/2006";
  function isElement(node) {
    return Boolean(node) && node.nodeType === 1;
  }
  function localNameOf(node) {
    if (!isElement(node)) return "";
    const name = node.localName || node.nodeName || "";
    return name.indexOf(":") >= 0 ? name.split(":").pop() : name;
  }
  function namespaceOf(node) {
    return isElement(node) && node.namespaceURI ? node.namespaceURI : "";
  }
  function childElements(node) {
    const out = [];
    if (!node) return out;
    for (let child = node.firstChild; child; child = child.nextSibling) {
      if (isElement(child)) out.push(child);
    }
    return out;
  }
  function attribute(node, name) {
    if (!isElement(node) || !node.attributes) return "";
    for (let index = 0; index < node.attributes.length; index += 1) {
      const item = node.attributes[index];
      const itemName = item.localName || item.name || "";
      const local = itemName.indexOf(":") >= 0 ? itemName.split(":").pop() : itemName;
      if (local === name) return item.value == null ? "" : item.value;
    }
    return "";
  }
  function isFallback(node) {
    return localNameOf(node) === "Fallback" && namespaceOf(node) === MC_NS;
  }
  function isSkipped(node) {
    const name = localNameOf(node);
    return name === "txbxContent" || isFallback(node);
  }
  function parseXmlPart(text, partName, DOMParserImpl) {
    if (typeof DOMParserImpl !== "function") {
      throw new DocxError("XML_ERROR", `\u7F3A\u5C11 DOMParser, \u65E0\u6CD5\u89E3\u6790 ${partName}`, partName);
    }
    const errors = [];
    let doc = null;
    try {
      const parser = new DOMParserImpl({
        onError(level, message) {
          if (level !== "warning") errors.push(String(message || level));
        }
      });
      doc = parser.parseFromString(text, "application/xml");
    } catch (error) {
      const detail = error && error.message ? error.message : String(error);
      throw new DocxError("XML_ERROR", `\u90E8\u4EF6 ${partName} \u65E0\u6CD5\u89E3\u6790: ${detail}`, partName);
    }
    if (errors.length > 0 || !doc || !doc.documentElement) {
      throw new DocxError("XML_ERROR", `\u90E8\u4EF6 ${partName} \u65E0\u6CD5\u89E3\u6790`, partName);
    }
    return doc;
  }

  // src/docx/text.js
  var MARKERS = /* @__PURE__ */ new Set(["commentRangeStart", "commentRangeEnd", "commentReference"]);
  function pushText(out, text) {
    if (text) out.push({ type: "text", text });
  }
  function walk(node, view, force, out) {
    for (const child of childElements(node)) {
      const name = localNameOf(child);
      if (isFallback(child)) continue;
      if (name === "txbxContent") continue;
      if (name === "pPr") continue;
      if (MARKERS.has(name)) {
        out.push({ type: "marker", kind: name, id: attribute(child, "id") });
        continue;
      }
      if (name === "ins") {
        if (force || view === "final") walk(child, view, force, out);
        continue;
      }
      if (name === "del") {
        if (force || view === "original") walk(child, view, force, out);
        continue;
      }
      if (name === "moveTo") {
        if (view === "final") walk(child, view, true, out);
        continue;
      }
      if (name === "moveFrom") {
        if (view === "original") walk(child, view, true, out);
        continue;
      }
      if (name === "t" || name === "m:t") {
        pushText(out, child.textContent || "");
        continue;
      }
      if (name === "delText") {
        if (force || view === "original") pushText(out, child.textContent || "");
        continue;
      }
      if (name === "tab") {
        out.push({ type: "text", text: "	" });
        continue;
      }
      if (name === "br" || name === "cr") {
        out.push({ type: "text", text: "\n" });
        continue;
      }
      if (name === "instrText") continue;
      walk(child, view, force, out);
    }
  }
  function collectTextEvents(node, view) {
    const out = [];
    walk(node, view, false, out);
    return out;
  }
  function eventsToText(events) {
    let text = "";
    for (const event of events) {
      if (event.type === "text") text += event.text;
    }
    return text;
  }
  function collectParagraphText(node, view) {
    return eventsToText(collectTextEvents(node, view));
  }
  function collectText(node, view) {
    return collectParagraphText(node, view);
  }
  function paragraphViews(node) {
    return {
      textFinal: collectParagraphText(node, "final"),
      textOriginal: collectParagraphText(node, "original")
    };
  }

  // src/docx/comments.js
  function markerIndex(events, kind, id) {
    for (let index = 0; index < events.length; index += 1) {
      const event = events[index];
      if (event.type === "marker" && event.kind === kind && event.id === id) return index;
    }
    return -1;
  }
  function emptyAnchor(degraded, reason, startParagraph, endParagraph) {
    return {
      startParagraph,
      endParagraph,
      segmentsFinal: [],
      segmentsOriginal: [],
      degraded,
      reason
    };
  }
  function makeAnchor(start, end, segmentsFinal, segmentsOriginal) {
    return {
      startParagraph: start.paragraph,
      endParagraph: end.paragraph,
      segmentsFinal,
      segmentsOriginal,
      degraded: false,
      reason: ""
    };
  }
  function paragraphScan(ctx, index) {
    return ctx.paragraphs[index - 1];
  }
  function textSlice(events, from, to) {
    const safeFrom = Math.max(0, from);
    const safeTo = Math.max(0, to);
    const text = eventsToText(events.slice(safeFrom, safeTo));
    const offset = eventsToText(events.slice(0, safeFrom)).length;
    return { text, start: offset, end: offset + text.length };
  }
  function sliceIfPresent(events, startIndex, endIndex) {
    if (startIndex < 0 || endIndex < startIndex) return { text: "", start: 0, end: 0 };
    return textSlice(events, startIndex + 1, endIndex);
  }
  function buildSameParagraphAnchor(id, start, end, ctx) {
    const scan = paragraphScan(ctx, start.paragraph);
    const finalStart = markerIndex(scan.finalEvents, "commentRangeStart", id);
    const finalEnd = markerIndex(scan.finalEvents, "commentRangeEnd", id);
    const originalStart = markerIndex(scan.originalEvents, "commentRangeStart", id);
    const originalEnd = markerIndex(scan.originalEvents, "commentRangeEnd", id);
    const finalSlice = sliceIfPresent(scan.finalEvents, finalStart, finalEnd);
    const originalSlice = sliceIfPresent(scan.originalEvents, originalStart, originalEnd);
    if (finalSlice.text === "" && originalSlice.text === "") {
      return emptyAnchor(true, "point", start.paragraph, end.paragraph);
    }
    return makeAnchor(
      start,
      end,
      [{ paragraph: start.paragraph, text: finalSlice.text, start: finalSlice.start, end: finalSlice.end }],
      [{ paragraph: start.paragraph, text: originalSlice.text, start: originalSlice.start, end: originalSlice.end }]
    );
  }
  function buildCrossParagraphAnchor(id, start, end, ctx) {
    const first = Math.min(start.paragraph, end.paragraph);
    const last = Math.max(start.paragraph, end.paragraph);
    const segmentsFinal = [];
    const segmentsOriginal = [];
    for (let index = first; index <= last; index += 1) {
      const scan = paragraphScan(ctx, index);
      let finalFrom = 0;
      let finalTo = scan.finalEvents.length;
      let originalFrom = 0;
      let originalTo = scan.originalEvents.length;
      if (index === start.paragraph) {
        const at = markerIndex(scan.finalEvents, "commentRangeStart", id);
        finalFrom = at >= 0 ? at + 1 : scan.finalEvents.length;
        const originalAt = markerIndex(scan.originalEvents, "commentRangeStart", id);
        originalFrom = originalAt >= 0 ? originalAt + 1 : scan.originalEvents.length;
      }
      if (index === end.paragraph) {
        const at = markerIndex(scan.finalEvents, "commentRangeEnd", id);
        finalTo = at >= 0 ? at : 0;
        const originalAt = markerIndex(scan.originalEvents, "commentRangeEnd", id);
        originalTo = originalAt >= 0 ? originalAt : 0;
      }
      const finalSlice = textSlice(scan.finalEvents, finalFrom, finalTo);
      const originalSlice = textSlice(scan.originalEvents, originalFrom, originalTo);
      segmentsFinal.push({
        paragraph: index,
        text: finalSlice.text,
        start: finalSlice.start,
        end: finalSlice.end
      });
      segmentsOriginal.push({
        paragraph: index,
        text: originalSlice.text,
        start: originalSlice.start,
        end: originalSlice.end
      });
    }
    return makeAnchor(start, end, segmentsFinal, segmentsOriginal);
  }
  function reasonForWhere(where) {
    if (where === "\u811A\u6CE8") return "footnote";
    if (where === "\u5C3E\u6CE8") return "endnote";
    if (where === "\u9875\u7709") return "header";
    if (where === "\u9875\u811A") return "footer";
    return "missing";
  }
  function buildAnchor(id, ctx) {
    const start = ctx.starts.get(id);
    const end = ctx.ends.get(id);
    const reference = ctx.refs.get(id);
    if (start && end) {
      if (start.paragraph === end.paragraph) {
        return buildSameParagraphAnchor(id, start, end, ctx);
      }
      return buildCrossParagraphAnchor(id, start, end, ctx);
    }
    if (start || end) {
      const marker = start || end;
      return emptyAnchor(true, "dangling", marker.paragraph, marker.paragraph);
    }
    if (ctx.partHits.has(id)) {
      return emptyAnchor(true, reasonForWhere(ctx.partHits.get(id)), 0, 0);
    }
    if (reference) {
      return emptyAnchor(true, "point", reference.paragraph, reference.paragraph);
    }
    return emptyAnchor(true, "missing", 0, 0);
  }
  function commentParagraphs(commentElement) {
    return childElements(commentElement).filter((child) => localNameOf(child) === "p");
  }
  function commentText(commentElement) {
    const paragraphs = commentParagraphs(commentElement);
    if (paragraphs.length === 0) return "";
    return paragraphs.map((paragraph) => collectParagraphText(paragraph, "final")).join("\n");
  }
  function commentParaId(commentElement) {
    const paragraphs = commentParagraphs(commentElement);
    for (let index = paragraphs.length - 1; index >= 0; index -= 1) {
      const value = attribute(paragraphs[index], "paraId");
      if (value) return value;
    }
    for (const paragraph of paragraphs) {
      const value = attribute(paragraph, "paraId");
      if (value) return value;
    }
    return "";
  }
  function readExtended(commentsExDoc) {
    const parentByParaId = /* @__PURE__ */ new Map();
    if (!commentsExDoc || !commentsExDoc.documentElement) return parentByParaId;
    const visit = (node) => {
      for (const child of childElements(node)) {
        if (localNameOf(child) === "commentEx") {
          const paraId = attribute(child, "paraId");
          const parent = attribute(child, "paraIdParent");
          if (paraId && parent) parentByParaId.set(paraId, parent);
        }
        visit(child);
      }
    };
    visit(commentsExDoc.documentElement);
    return parentByParaId;
  }
  function parseComments(ctx) {
    const notes = [];
    const comments = [];
    const parentByParaId = readExtended(ctx.commentsExDoc);
    const hasExtended = Boolean(ctx.commentsExDoc);
    for (const element2 of ctx.commentElements) {
      const id = attribute(element2, "id");
      const paraId = commentParaId(element2);
      comments.push({
        id,
        author: attribute(element2, "author"),
        initials: attribute(element2, "initials"),
        date: attribute(element2, "date"),
        text: commentText(element2),
        paraId,
        parentId: null,
        isReply: false,
        anchor: null
      });
    }
    const idByParaId = /* @__PURE__ */ new Map();
    for (const comment of comments) {
      if (comment.paraId) idByParaId.set(comment.paraId, comment.id);
    }
    const byId2 = /* @__PURE__ */ new Map();
    for (const comment of comments) {
      byId2.set(comment.id, comment);
      const parentParaId = comment.paraId ? parentByParaId.get(comment.paraId) : null;
      if (parentParaId) {
        comment.isReply = true;
        comment.parentId = idByParaId.get(parentParaId) || null;
      }
    }
    for (const comment of comments) {
      comment.anchor = buildAnchor(comment.id, ctx);
      if (comment.anchor.reason === "dangling") {
        notes.push(`\u6279\u6CE8 ${comment.id} \u7684\u8303\u56F4\u6807\u8BB0\u4E0D\u5B8C\u6574, \u6309\u60AC\u6302\u5904\u7406`);
      }
      if (comment.isReply) {
        const parent = comment.parentId ? byId2.get(comment.parentId) : null;
        if (parent && parent.anchor) comment.anchor = parent.anchor;
      }
    }
    const position = (comment) => {
      const start = ctx.starts.get(comment.id);
      const reference = ctx.refs.get(comment.id);
      const record = start || reference;
      return record ? [record.paragraph, record.ordinal] : [Number.MAX_SAFE_INTEGER, 0];
    };
    comments.sort((left, right) => {
      const a = position(left);
      const b = position(right);
      if (a[0] !== b[0]) return a[0] - b[0];
      return a[1] - b[1];
    });
    const replies = hasExtended ? comments.filter((comment) => comment.isReply).length : null;
    const topLevelComments = hasExtended ? comments.length - replies : null;
    if (!hasExtended) {
      notes.push("\u65E0 commentsExtended,\u65E0\u6CD5\u8BC6\u522B\u56DE\u590D\u5173\u7CFB");
    }
    const partCount = /* @__PURE__ */ new Map();
    for (const comment of comments) {
      const where = ctx.partHits.get(comment.id);
      if (where) partCount.set(where, (partCount.get(where) || 0) + 1);
    }
    const unexpanded = [];
    for (const [where, count] of partCount) {
      unexpanded.push({ type: "\u6279\u6CE8", where, count });
    }
    return { comments, replies, topLevelComments, unexpanded, notes };
  }

  // src/docx/revisions.js
  var MOVE_NAMES = /* @__PURE__ */ new Set(["moveFrom", "moveTo"]);
  var TABLE_NAMES = /* @__PURE__ */ new Set(["cellIns", "cellDel", "cellMerge"]);
  var ALLOWED_SEPARATORS = /* @__PURE__ */ new Set([
    "bookmarkStart",
    "bookmarkEnd",
    "commentRangeStart",
    "commentRangeEnd",
    "proofErr"
  ]);
  function isChangeName(name) {
    return name.length > 6 && name.endsWith("Change");
  }
  function nearestParagraph(node) {
    let current = node ? node.parentNode : null;
    while (current) {
      if (localNameOf(current) === "p") return current;
      current = current.parentNode;
    }
    return null;
  }
  function offsetBefore(paragraph, target, view) {
    let offset = 0;
    let found = false;
    const visit = (node, force) => {
      for (const child of childElements(node)) {
        if (found) return;
        if (child === target) {
          found = true;
          return;
        }
        if (isFallback(child)) continue;
        const name = localNameOf(child);
        if (name === "txbxContent" || name === "pPr" || name === "instrText") continue;
        if (name === "ins") {
          if (force || view === "final") visit(child, force);
          continue;
        }
        if (name === "del") {
          if (force || view === "original") visit(child, force);
          continue;
        }
        if (name === "moveTo") {
          if (view === "final") visit(child, true);
          continue;
        }
        if (name === "moveFrom") {
          if (view === "original") visit(child, true);
          continue;
        }
        if (name === "t" || name === "m:t") {
          offset += (child.textContent || "").length;
          continue;
        }
        if (name === "delText") {
          if (force || view === "original") offset += (child.textContent || "").length;
          continue;
        }
        if (name === "tab" || name === "br" || name === "cr") {
          offset += 1;
          continue;
        }
        visit(child, force);
      }
    };
    visit(paragraph, false);
    return offset;
  }
  function isParagraphMark(element2) {
    const rPr = element2.parentNode;
    if (!rPr || localNameOf(rPr) !== "rPr") return false;
    const pPr = rPr.parentNode;
    return Boolean(pPr) && localNameOf(pPr) === "pPr";
  }
  function hasTextContent(node) {
    for (const child of childElements(node)) {
      if (isSkipped(child)) continue;
      const name = localNameOf(child);
      if (name === "t" || name === "delText" || name === "m:t" || name === "tab" || name === "br" || name === "cr") {
        return true;
      }
      if (hasTextContent(child)) return true;
    }
    return false;
  }
  function walk2(node, visit) {
    for (const child of childElements(node)) {
      if (isSkipped(child)) continue;
      visit(child);
      walk2(child, visit);
    }
  }
  function collectParagraphItems(paragraph) {
    const items = [];
    const visit = (node) => {
      for (const child of childElements(node)) {
        if (isSkipped(child)) continue;
        const name = localNameOf(child);
        if (name === "pPr") continue;
        if (name === "ins" || name === "del") {
          items.push({ kind: name, element: child, author: attribute(child, "author") });
          continue;
        }
        const allowed = ALLOWED_SEPARATORS.has(name) || !hasTextContent(child);
        items.push({ kind: "other", allowed });
        visit(child);
      }
    };
    visit(paragraph);
    return items;
  }
  function groupFor(items, paragraphIndex, paragraphElement) {
    const entries = [];
    const consumed = /* @__PURE__ */ new Set();
    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      if (item.kind !== "del") continue;
      let cursor = index + 1;
      let allowed = true;
      while (cursor < items.length && items[cursor].kind === "other") {
        if (!items[cursor].allowed) {
          allowed = false;
          break;
        }
        cursor += 1;
      }
      if (!allowed || cursor >= items.length) continue;
      const next = items[cursor];
      if (next.kind === "ins" && next.author === item.author) {
        entries.push({
          position: index,
          group: {
            type: "replace",
            refs: [attribute(item.element, "id"), attribute(next.element, "id")],
            paragraph: paragraphIndex,
            author: item.author
          }
        });
        consumed.add(index);
        consumed.add(cursor);
      }
    }
    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      if (item.kind === "other" || consumed.has(index)) continue;
      entries.push({
        position: index,
        group: {
          type: item.kind === "ins" ? "insert" : "delete",
          refs: [attribute(item.element, "id")],
          paragraph: paragraphIndex,
          author: item.author
        }
      });
    }
    entries.sort((left, right) => left.position - right.position);
    return entries.map((entry) => entry.group);
  }
  function parseRevisions(ctx) {
    const revisions = [];
    const otherRevisions = {};
    let formatCount = 0;
    let moveCount = 0;
    let tableCount = 0;
    let paragraphMarkCount = 0;
    let insCount = 0;
    let delCount = 0;
    const visit = (element2) => {
      const name = localNameOf(element2);
      if (name === "ins" || name === "del") {
        const paragraphMark = isParagraphMark(element2);
        const paragraphElement = nearestParagraph(element2);
        const paragraph = paragraphElement ? ctx.paragraphIndexMap.get(paragraphElement) || 0 : 0;
        const text = paragraphMark ? "" : collectText(element2, name === "ins" ? "final" : "original");
        let finalStart = null;
        let finalEnd = null;
        let originalStart = null;
        let originalEnd = null;
        if (!paragraphMark && paragraphElement) {
          if (name === "ins") {
            finalStart = offsetBefore(paragraphElement, element2, "final");
            finalEnd = finalStart + text.length;
            originalStart = offsetBefore(paragraphElement, element2, "original");
            originalEnd = originalStart;
          } else {
            finalStart = offsetBefore(paragraphElement, element2, "final");
            finalEnd = finalStart;
            originalStart = offsetBefore(paragraphElement, element2, "original");
            originalEnd = originalStart + text.length;
          }
        }
        revisions.push({
          id: attribute(element2, "id"),
          kind: name === "ins" ? "ins" : "del",
          author: attribute(element2, "author"),
          date: attribute(element2, "date"),
          text,
          paragraph,
          paragraphMark,
          finalStart,
          finalEnd,
          originalStart,
          originalEnd
        });
        if (name === "ins") insCount += 1;
        else delCount += 1;
        if (paragraphMark) paragraphMarkCount += 1;
        return;
      }
      if (MOVE_NAMES.has(name) || TABLE_NAMES.has(name) || isChangeName(name)) {
        otherRevisions[name] = (otherRevisions[name] || 0) + 1;
        if (MOVE_NAMES.has(name)) moveCount += 1;
        else if (TABLE_NAMES.has(name)) tableCount += 1;
        else formatCount += 1;
      }
    };
    walk2(ctx.documentDoc.documentElement, visit);
    const groups = [];
    for (const record of ctx.paragraphs) {
      const items = collectParagraphItems(record.element);
      groups.push(...groupFor(items, record.index, record.element));
    }
    const bodyUnexpanded = [];
    if (formatCount > 0) bodyUnexpanded.push({ type: "\u683C\u5F0F\u4FEE\u8BA2", where: "\u6B63\u6587", count: formatCount });
    if (moveCount > 0) bodyUnexpanded.push({ type: "\u79FB\u52A8\u4FEE\u8BA2", where: "\u6B63\u6587", count: moveCount });
    if (tableCount > 0) bodyUnexpanded.push({ type: "\u8868\u683C\u7ED3\u6784\u4FEE\u8BA2", where: "\u6B63\u6587", count: tableCount });
    if (paragraphMarkCount > 0) bodyUnexpanded.push({ type: "\u6BB5\u843D\u6807\u8BB0\u4FEE\u8BA2", where: "\u6B63\u6587", count: paragraphMarkCount });
    if (ctx.textboxCount > 0) bodyUnexpanded.push({ type: "\u6587\u672C\u6846", where: "\u6B63\u6587", count: ctx.textboxCount });
    const otherRevisionsTotal = Object.values(otherRevisions).reduce((sum, value) => sum + value, 0);
    return {
      revisions,
      otherRevisions,
      otherRevisionsTotal,
      groups,
      bodyUnexpanded,
      insCount,
      delCount,
      revisionsRaw: insCount + delCount + otherRevisionsTotal
    };
  }

  // src/docx/parse.js
  var decoder = new TextDecoder("utf-8");
  function toBytes2(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    throw new DocxError("NOT_ZIP", "\u8F93\u5165\u4E0D\u662F ArrayBuffer \u6216 Uint8Array");
  }
  function decodePart(bytes) {
    return decoder.decode(bytes);
  }
  function mapZipError(error) {
    if (error && error.code === "TRUNCATED") {
      return new DocxError("TRUNCATED", "\u6587\u4EF6\u53EF\u80FD\u4E0D\u5B8C\u6574\u6216\u5DF2\u635F\u574F", error.message);
    }
    if (error && error.code === "ENCRYPTED") {
      return new DocxError("OLE_OR_ENCRYPTED", "\u53EF\u80FD\u662F\u65E7\u7248 .doc \u6216\u52A0\u5BC6\u6587\u6863, \u672C\u5DE5\u5177\u6682\u53EA\u652F\u6301\u672A\u52A0\u5BC6\u7684 .docx");
    }
    return new DocxError("NOT_ZIP", "\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 docx", error && error.message);
  }
  function collectParagraphs(documentDoc) {
    const paragraphs = [];
    const tables = [];
    const paragraphIndexMap = /* @__PURE__ */ new Map();
    const scanTable = (tableElement, tableIndex) => {
      let row = 0;
      for (const tr of childElements(tableElement)) {
        if (localNameOf(tr) !== "tr") {
          scan(tr, { location: { kind: "table", table: tableIndex, row: 1, col: 1 } });
          continue;
        }
        row += 1;
        let col = 0;
        for (const tc of childElements(tr)) {
          if (localNameOf(tc) !== "tc") {
            scan(tc, { location: { kind: "table", table: tableIndex, row, col: col || 1 } });
            continue;
          }
          col += 1;
          scan(tc, { location: { kind: "table", table: tableIndex, row, col } });
        }
      }
    };
    const scan = (node, ctx) => {
      for (const child of childElements(node)) {
        if (isSkipped(child)) continue;
        const name = localNameOf(child);
        if (name === "tbl") {
          const tableIndex = tables.length + 1;
          tables.push(child);
          scanTable(child, tableIndex);
          continue;
        }
        if (name === "p") {
          const index = paragraphs.length + 1;
          paragraphs.push({ element: child, index, location: ctx.location || { kind: "body" } });
          paragraphIndexMap.set(child, index);
        }
        scan(child, ctx);
      }
    };
    scan(documentDoc.documentElement, { location: { kind: "body" } });
    return { paragraphs, tables, paragraphIndexMap };
  }
  function collectMarkers(records) {
    const starts = /* @__PURE__ */ new Map();
    const ends = /* @__PURE__ */ new Map();
    const refs = /* @__PURE__ */ new Map();
    for (const record of records) {
      const views = [record.finalEvents, record.originalEvents];
      for (const events of views) {
        for (let index = 0; index < events.length; index += 1) {
          const event = events[index];
          if (event.type !== "marker") continue;
          const target = event.kind === "commentRangeStart" ? starts : event.kind === "commentRangeEnd" ? ends : refs;
          if (!target.has(event.id)) {
            target.set(event.id, { paragraph: record.index, ordinal: index });
          }
        }
      }
    }
    return { starts, ends, refs };
  }
  function countTextboxes(documentDoc) {
    let count = 0;
    const visit = (node) => {
      for (const child of childElements(node)) {
        if (isFallback(child)) continue;
        if (localNameOf(child) === "txbxContent") {
          count += 1;
          continue;
        }
        visit(child);
      }
    };
    visit(documentDoc.documentElement);
    return count;
  }
  function scanPart(partDoc, where, state2) {
    const visit = (node) => {
      for (const child of childElements(node)) {
        const name = localNameOf(child);
        if (name === "commentRangeStart" || name === "commentRangeEnd" || name === "commentReference") {
          const id = attribute(child, "id");
          if (!state2.partHits.has(id)) state2.partHits.set(id, where);
        } else if (name === "ins" || name === "del") {
          state2.partRevisions.set(where, (state2.partRevisions.get(where) || 0) + 1);
        }
        visit(child);
      }
    };
    visit(partDoc.documentElement);
  }
  var TYPE_ORDER = ["\u683C\u5F0F\u4FEE\u8BA2", "\u79FB\u52A8\u4FEE\u8BA2", "\u8868\u683C\u7ED3\u6784\u4FEE\u8BA2", "\u6BB5\u843D\u6807\u8BB0\u4FEE\u8BA2", "\u6587\u672C\u6846", "\u6279\u6CE8", "\u4FEE\u8BA2"];
  var WHERE_ORDER = ["\u6B63\u6587", "\u811A\u6CE8", "\u5C3E\u6CE8", "\u9875\u7709", "\u9875\u811A"];
  function sortUnexpanded(rows) {
    return rows.sort((left, right) => {
      const typeDiff = TYPE_ORDER.indexOf(left.type) - TYPE_ORDER.indexOf(right.type);
      if (typeDiff !== 0) return typeDiff;
      return WHERE_ORDER.indexOf(left.where) - WHERE_ORDER.indexOf(right.where);
    });
  }
  function parseDocx(name, bytes, options) {
    const data = toBytes2(bytes);
    try {
      classifyFile(name, data);
    } catch (error) {
      if (error instanceof DocxError) throw error;
      throw new DocxError("NOT_ZIP", "\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 docx", error && error.message);
    }
    let entries;
    try {
      entries = readDocx(data);
    } catch (error) {
      if (error instanceof ZipError) throw mapZipError(error);
      throw error;
    }
    if (!entries["word/document.xml"]) {
      throw new DocxError("NOT_DOCX", "\u8FD9\u662F zip \u6587\u4EF6, \u4F46\u7F3A\u5C11 word/document.xml", "word/document.xml");
    }
    const DOMParserImpl = options && options.DOMParser;
    const parse = (entryName) => parseXmlPart(decodePart(entries[entryName]), entryName, DOMParserImpl);
    const documentDoc = parse("word/document.xml");
    const commentsDoc = entries["word/comments.xml"] ? parse("word/comments.xml") : null;
    const commentsExDoc = entries["word/commentsExtended.xml"] ? parse("word/commentsExtended.xml") : null;
    const footnotesDoc = entries["word/footnotes.xml"] ? parse("word/footnotes.xml") : null;
    const endnotesDoc = entries["word/endnotes.xml"] ? parse("word/endnotes.xml") : null;
    const headerNames = Object.keys(entries).filter((key) => /^word\/header\d*\.xml$/.test(key));
    const footerNames = Object.keys(entries).filter((key) => /^word\/footer\d*\.xml$/.test(key));
    const headerDocs = headerNames.map((key) => ({ where: "\u9875\u7709", doc: parse(key) }));
    const footerDocs = footerNames.map((key) => ({ where: "\u9875\u811A", doc: parse(key) }));
    const { paragraphs, tables, paragraphIndexMap } = collectParagraphs(documentDoc);
    const records = paragraphs.map((record) => ({
      ...record,
      finalEvents: collectTextEvents(record.element, "final"),
      originalEvents: collectTextEvents(record.element, "original")
    }));
    const textboxCount = countTextboxes(documentDoc);
    const revisionResult = parseRevisions({
      documentDoc,
      paragraphIndexMap,
      paragraphs: records,
      textboxCount
    });
    const markers = collectMarkers(records);
    const partHits = /* @__PURE__ */ new Map();
    const partRevisions = /* @__PURE__ */ new Map();
    const state2 = { partHits, partRevisions };
    if (footnotesDoc) scanPart(footnotesDoc, "\u811A\u6CE8", state2);
    if (endnotesDoc) scanPart(endnotesDoc, "\u5C3E\u6CE8", state2);
    for (const item of headerDocs) scanPart(item.doc, item.where, state2);
    for (const item of footerDocs) scanPart(item.doc, item.where, state2);
    const commentElements = commentsDoc ? childElements(commentsDoc.documentElement).filter((child) => localNameOf(child) === "comment") : [];
    const commentResult = parseComments({
      commentElements,
      commentsExDoc,
      paragraphs: records,
      starts: markers.starts,
      ends: markers.ends,
      refs: markers.refs,
      partHits
    });
    const commentGroups = commentResult.comments.filter((comment) => !comment.isReply).map((comment) => ({
      type: "comment",
      refs: [comment.id],
      paragraph: comment.anchor ? comment.anchor.startParagraph : 0,
      author: comment.author
    }));
    const groups = [...revisionResult.groups, ...commentGroups];
    const unexpanded = sortUnexpanded([
      ...revisionResult.bodyUnexpanded,
      ...commentResult.unexpanded
    ]);
    for (const where of ["\u811A\u6CE8", "\u5C3E\u6CE8", "\u9875\u7709", "\u9875\u811A"]) {
      const count = partRevisions.get(where);
      if (count) unexpanded.push({ type: "\u4FEE\u8BA2", where, count });
    }
    sortUnexpanded(unexpanded);
    const notes = [...commentResult.notes];
    if (textboxCount > 0) notes.push("\u542B\u6587\u672C\u6846, \u5185\u5BB9\u672A\u5C55\u5F00");
    if (entries["word/_rels/document.xml.rels"]) {
      const rels = decodePart(entries["word/_rels/document.xml.rels"]);
      const external = (rels.match(/TargetMode="External"/g) || []).length;
      if (external > 0) notes.push(`\u5916\u90E8\u5173\u7CFB ${external} \u4E2A, \u672A\u8BFB\u53D6`);
    }
    const counts = {
      commentsRaw: commentResult.comments.length,
      replies: commentResult.replies,
      topLevelComments: commentResult.topLevelComments,
      ins: revisionResult.insCount,
      del: revisionResult.delCount,
      otherRevisionsTotal: revisionResult.otherRevisionsTotal,
      revisionsRaw: revisionResult.revisionsRaw,
      uiGroups: groups.length,
      paragraphs: records.length,
      tables: tables.length
    };
    return {
      file: { name, size: data.length },
      parts: {
        document: true,
        comments: Boolean(commentsDoc),
        commentsExtended: Boolean(commentsExDoc),
        footnotes: Boolean(footnotesDoc),
        endnotes: Boolean(endnotesDoc),
        headers: headerNames.length,
        footers: footerNames.length
      },
      paragraphs: records.map((record) => ({
        index: record.index,
        location: record.location,
        styleId: "",
        ...paragraphViews(record.element)
      })),
      comments: commentResult.comments,
      revisions: revisionResult.revisions,
      groups,
      otherRevisions: revisionResult.otherRevisions,
      unexpanded,
      counts,
      notes
    };
  }

  // src/docx/report.js
  var RULE_D = "\u754C\u9762\u610F\u89C1\u7EC4\u6570\u7684\u5F52\u5E76\u89C4\u5219:\u540C\u4E00\u6BB5\u5185,\u5220\u9664\u4E0E\u7D27\u968F\u5176\u540E\u7684\u540C\u4F5C\u8005\u63D2\u5165\u5408\u5E76\u4E3A 1 \u7EC4\u66FF\u6362;\u5176\u4F59\u6BCF\u4E2A\u63D2\u5165\u3001\u6BCF\u4E2A\u5220\u9664\u5404\u4E3A 1 \u7EC4;\u6BCF\u6761\u975E\u56DE\u590D\u6279\u6CE8\u4E3A 1 \u7EC4;\u56DE\u590D\u5E76\u5165\u5176\u7236\u6279\u6CE8,\u4E0D\u5355\u72EC\u6210\u7EC4(\u8FD9\u662F\u672C\u5DE5\u5177\u7684\u5B9A\u4E49\u9009\u62E9,\u4E0E Word/WPS \u6458\u8981\u53E3\u5F84\u4E0D\u540C);\u6BB5\u843D\u6807\u8BB0\u4FEE\u8BA2\u4E0E\u5176\u4ED6\u4FEE\u8BA2\u4E0D\u6210\u7EC4\u3002";
  function yesNo(value) {
    return value ? "\u6709" : "\u65E0";
  }
  function replyLine(counts) {
    if (counts.replies === null || counts.topLevelComments === null) {
      return "\u5176\u4E2D:\u56DE\u590D / \u9876\u5C42\u6279\u6CE8:\u672A\u77E5(\u65E0 commentsExtended)";
    }
    return `\u5176\u4E2D:\u56DE\u590D / \u9876\u5C42\u6279\u6CE8:\u56DE\u590D ${counts.replies} / \u9876\u5C42\u6279\u6CE8 ${counts.topLevelComments}`;
  }
  function otherDetail(otherRevisions) {
    const names = Object.keys(otherRevisions || {});
    if (names.length === 0) return "";
    const parts = names.map((name) => `${name}=${otherRevisions[name]}`);
    return `\u5176\u4ED6\u4FEE\u8BA2\u6807\u8BB0\u660E\u7EC6:${parts.join(", ")}`;
  }
  function buildReport(model) {
    const counts = model && model.counts ? model.counts : {};
    const otherRevisions = model && model.otherRevisions ? model.otherRevisions : {};
    return {
      file: model && model.file ? model.file : { name: "", size: 0 },
      parts: model && model.parts ? model.parts : {},
      counts,
      unexpanded: model && Array.isArray(model.unexpanded) ? model.unexpanded : [],
      notes: model && Array.isArray(model.notes) ? model.notes : [],
      otherRevisions,
      summaryTotal: (counts.commentsRaw || 0) + (counts.revisionsRaw || 0)
    };
  }
  function renderReportText(report) {
    const counts = report.counts || {};
    const parts = report.parts || {};
    const file = report.file || { name: "", size: 0 };
    const lines = [];
    lines.push(`\u6587\u4EF6:${file.name}(${file.size} \u5B57\u8282)`);
    lines.push(
      "\u90E8\u4EF6:document=" + yesNo(parts.document) + `, comments=${yesNo(parts.comments)}, commentsExtended=${yesNo(parts.commentsExtended)}, footnotes=${yesNo(parts.footnotes)}, endnotes=${yesNo(parts.endnotes)}, \u9875\u7709=${parts.headers || 0}, \u9875\u811A=${parts.footers || 0}`
    );
    lines.push(`\u539F\u59CB\u6279\u6CE8\u6570(\u542B\u56DE\u590D):${counts.commentsRaw || 0}`);
    lines.push(replyLine(counts));
    lines.push(`\u539F\u59CB\u4FEE\u8BA2\u6570(w:ins\u3001w:del \u53CA\u5176\u4ED6\u4FEE\u8BA2\u6807\u8BB0\u5408\u8BA1):${counts.revisionsRaw || 0}`);
    lines.push(
      `\u5176\u4E2D:\u63D2\u5165 / \u5220\u9664 / \u5176\u4ED6\u4FEE\u8BA2\u6807\u8BB0:\u63D2\u5165 ${counts.ins || 0} / \u5220\u9664 ${counts.del || 0} / \u5176\u4ED6\u4FEE\u8BA2\u6807\u8BB0 ${counts.otherRevisionsTotal || 0}`
    );
    const detail = otherDetail(report.otherRevisions);
    if (detail) lines.push(detail);
    lines.push(`\u754C\u9762\u610F\u89C1\u7EC4\u6570(\u76F8\u90BB\u540C\u4F5C\u8005\u5220+\u589E\u5408\u5E76\u4E3A\u66FF\u6362):${counts.uiGroups || 0}`);
    lines.push(`\u672A\u5C55\u5F00\u9879:${(report.unexpanded || []).length} \u9879`);
    lines.push(`\u6BB5\u843D\u6570:${counts.paragraphs || 0}`);
    lines.push(`\u8868\u683C\u6570:${counts.tables || 0}`);
    lines.push("\u672A\u5C55\u5F00\u9879\u8868:");
    if (!report.unexpanded || report.unexpanded.length === 0) {
      lines.push("\u672C\u6587\u4EF6\u4E2D\u672A\u53D1\u73B0\u672A\u5C55\u5F00\u9879");
    } else {
      for (const row of report.unexpanded) {
        lines.push(`  ${row.type} | ${row.where} | ${row.count}`);
      }
    }
    lines.push("\u8BF4\u660E:");
    if (!report.notes || report.notes.length === 0) {
      lines.push("  (\u65E0)");
    } else {
      for (const note of report.notes) lines.push(`  ${note}`);
    }
    lines.push("\u56FA\u5B9A\u8BF4\u660E:");
    lines.push("(a) \u6587\u6863\u5728\u6D4F\u89C8\u5668\u672C\u5730\u5904\u7406,\u4E0D\u4E0A\u4F20\u6587\u6863\u5185\u5BB9\u3002");
    lines.push("(b) Word/WPS \u5BA1\u9605\u7A97\u683C\u6458\u8981\u91CC\u7684'N \u5904\u4FEE\u8BA2'\u628A\u6279\u6CE8\u4E00\u5E76\u8BA1\u5165;\u672C\u62A5\u544A\u7684'\u539F\u59CB\u4FEE\u8BA2\u6570'\u4E0D\u542B\u6279\u6CE8,\u4E24\u8005\u53E3\u5F84\u4E0D\u540C\u3002");
    lines.push("(c) \u6587\u672C\u53EA\u53D6 w:t\u3001w:delText\u3001m:t;w:tab \u53D6\u5236\u8868\u7B26,w:br \u4E0E w:cr \u53D6\u6362\u884C\u7B26;\u57DF\u4EE3\u7801\u4E0D\u53D6;\u6279\u6CE8\u6B63\u6587\u4E0E\u56FE\u7247\u4E0D\u8FDB\u6BB5\u843D\u6587\u672C\u3002");
    lines.push(`(d) ${RULE_D}`);
    lines.push(`\u6309 Word/WPS \u6458\u8981\u53E3\u5F84\u7684\u5408\u8BA1:${report.summaryTotal || 0}`);
    return lines.join("\n");
  }

  // src/ui/view-model.js
  var KIND_LABELS = {
    comment: "\u6279\u6CE8",
    insert: "\u63D2\u5165",
    delete: "\u5220\u9664"
  };
  var POINT_NOTE = "(\u70B9\u72B6\u6279\u6CE8,\u65E0\u6587\u5B57\u8303\u56F4)";
  function tableOf(location) {
    if (location && location.kind === "table") {
      return { table: location.table, row: location.row, col: location.col };
    }
    return null;
  }
  function paragraphsByIndex(parsed) {
    const map = /* @__PURE__ */ new Map();
    for (const paragraph of parsed.paragraphs || []) map.set(paragraph.index, paragraph);
    return map;
  }
  function groupIndex(parsed) {
    const map = /* @__PURE__ */ new Map();
    (parsed.groups || []).forEach((group, index) => {
      const groupId = `g${index + 1}`;
      for (const ref of group.refs || []) {
        const key = group.type === "comment" ? `c:${ref}` : `r:${ref}`;
        map.set(key, groupId);
      }
    });
    for (const comment of parsed.comments || []) {
      if (!comment.isReply || !comment.parentId) continue;
      const parentKey = `c:${comment.parentId}`;
      if (map.has(parentKey)) map.set(`c:${comment.id}`, map.get(parentKey));
    }
    return map;
  }
  var REASON_TEXTS = {
    point: POINT_NOTE,
    dangling: "(\u6279\u6CE8\u8303\u56F4\u6807\u8BB0\u4E0D\u5B8C\u6574,\u53EA\u80FD\u5B9A\u4F4D\u5230\u6240\u5728\u6BB5\u843D)",
    footnote: "(\u6279\u6CE8\u4F4D\u4E8E\u811A\u6CE8,\u672C\u7248\u672C\u672A\u5C55\u5F00,\u4F4D\u7F6E\u65E0\u6CD5\u5B9A\u4F4D)",
    endnote: "(\u6279\u6CE8\u4F4D\u4E8E\u5C3E\u6CE8,\u672C\u7248\u672C\u672A\u5C55\u5F00,\u4F4D\u7F6E\u65E0\u6CD5\u5B9A\u4F4D)",
    header: "(\u6279\u6CE8\u4F4D\u4E8E\u9875\u7709,\u672C\u7248\u672C\u672A\u5C55\u5F00,\u4F4D\u7F6E\u65E0\u6CD5\u5B9A\u4F4D)",
    footer: "(\u6279\u6CE8\u4F4D\u4E8E\u9875\u811A,\u672C\u7248\u672C\u672A\u5C55\u5F00,\u4F4D\u7F6E\u65E0\u6CD5\u5B9A\u4F4D)",
    missing: "(\u6279\u6CE8\u6B63\u6587\u5B58\u5728,\u4F46\u6587\u4E2D\u627E\u4E0D\u5230\u5BF9\u5E94\u4F4D\u7F6E)"
  };
  function reasonText(reason) {
    if (!reason) return "";
    return REASON_TEXTS[reason] || `(\u65E0\u6CD5\u663E\u793A\u4F4D\u7F6E:${reason})`;
  }
  function mergeIntervals(list) {
    const sorted = list.slice().sort((left, right) => left.start - right.start);
    const merged = [];
    for (const item of sorted) {
      const last = merged[merged.length - 1];
      if (last && item.start <= last.end) {
        last.end = Math.max(last.end, item.end);
      } else {
        merged.push({ start: item.start, end: item.end });
      }
    }
    return merged;
  }
  function commentRanges(anchor) {
    const ranges = [];
    let textLength = 0;
    const sides = [
      ["final", anchor.segmentsFinal || []],
      ["original", anchor.segmentsOriginal || []]
    ];
    for (const [side, segments] of sides) {
      const byParagraph = /* @__PURE__ */ new Map();
      for (const segment of segments) {
        textLength += segment.text.length;
        if (segment.text === "") continue;
        if (!byParagraph.has(segment.paragraph)) byParagraph.set(segment.paragraph, []);
        byParagraph.get(segment.paragraph).push({ start: segment.start, end: segment.end });
      }
      for (const [paragraph, list] of byParagraph) {
        for (const interval of mergeIntervals(list)) {
          ranges.push({
            para: paragraph,
            table: null,
            original: side === "original" ? { ...interval } : null,
            final: side === "final" ? { ...interval } : null
          });
        }
      }
    }
    ranges.sort((left, right) => {
      if (left.para !== right.para) return left.para - right.para;
      const leftStart = (left.final || left.original).start;
      const rightStart = (right.final || right.original).start;
      return leftStart - rightStart;
    });
    return { ranges, textLength };
  }
  function hullOf(ranges, para, side) {
    let start = Number.MAX_SAFE_INTEGER;
    let end = -1;
    for (const range of ranges) {
      if (range.para !== para || !range[side]) continue;
      start = Math.min(start, range[side].start);
      end = Math.max(end, range[side].end);
    }
    return start === Number.MAX_SAFE_INTEGER ? null : { start, end };
  }
  function commentAnchor(comment, paragraphMap2, groups) {
    const source = comment.anchor || {
      startParagraph: 0,
      endParagraph: 0,
      segmentsFinal: [],
      segmentsOriginal: [],
      reason: ""
    };
    const { ranges, textLength } = commentRanges(source);
    const reason = source.reason || (textLength === 0 && ranges.length === 0 ? "point" : "");
    const point = reason === "point";
    const kept = point ? [] : ranges;
    for (const range of kept) {
      const paragraph = paragraphMap2.get(range.para);
      range.table = paragraph ? tableOf(paragraph.location) : null;
    }
    const para = kept.length > 0 ? kept[0].para : source.startParagraph || 0;
    const paragraphLevel = kept.length === 0;
    const tableParagraph = paragraphMap2.get(para);
    return {
      id: `c:${comment.id}`,
      kind: "comment",
      group: groups.get(`c:${comment.id}`) || null,
      para,
      table: kept.length > 0 ? kept[0].table : tableParagraph ? tableOf(tableParagraph.location) : null,
      original: paragraphLevel ? null : hullOf(kept, para, "original"),
      final: paragraphLevel ? null : hullOf(kept, para, "final"),
      ranges: kept,
      reply: Boolean(comment.isReply),
      level: paragraphLevel ? "paragraph" : "text",
      note: paragraphLevel ? reasonText(reason) : "",
      reason,
      text: comment.text || "",
      author: comment.author || ""
    };
  }
  function revisionAnchor(revision, paragraphMap2, groups) {
    const paragraph = paragraphMap2.get(revision.paragraph);
    let original = null;
    let final = null;
    const ranges = [];
    if (!revision.paragraphMark) {
      if (revision.kind === "ins") {
        final = { start: revision.finalStart, end: revision.finalEnd };
      } else {
        original = { start: revision.originalStart, end: revision.originalEnd };
      }
      ranges.push({
        para: revision.paragraph,
        table: paragraph ? tableOf(paragraph.location) : null,
        original,
        final
      });
    }
    return {
      id: `r:${revision.id}`,
      kind: revision.kind === "ins" ? "insert" : "delete",
      group: groups.get(`r:${revision.id}`) || null,
      para: revision.paragraph || 0,
      table: paragraph ? tableOf(paragraph.location) : null,
      original,
      final,
      ranges,
      reply: false,
      level: revision.paragraphMark ? "paragraph" : "text",
      note: "",
      text: revision.text || "",
      author: revision.author || ""
    };
  }
  function startOf(anchor) {
    let start = Number.MAX_SAFE_INTEGER;
    for (const range of anchor.ranges) {
      for (const side of ["original", "final"]) {
        if (range[side]) start = Math.min(start, range[side].start);
      }
    }
    return start === Number.MAX_SAFE_INTEGER ? 0 : start;
  }
  function sortAnchors(anchors) {
    const order = { comment: 0, insert: 1, delete: 2 };
    return anchors.sort((left, right) => {
      const leftPara = left.para === 0 ? Number.MAX_SAFE_INTEGER : left.para;
      const rightPara = right.para === 0 ? Number.MAX_SAFE_INTEGER : right.para;
      if (leftPara !== rightPara) return leftPara - rightPara;
      const startDiff = startOf(left) - startOf(right);
      if (startDiff !== 0) return startDiff;
      const kindDiff = order[left.kind] - order[right.kind];
      if (kindDiff !== 0) return kindDiff;
      return left.id < right.id ? -1 : left.id > right.id ? 1 : 0;
    });
  }
  function buildViews(parsed) {
    const paragraphMap2 = paragraphsByIndex(parsed);
    const groups = groupIndex(parsed);
    const anchors = [];
    for (const comment of parsed.comments || []) {
      anchors.push(commentAnchor(comment, paragraphMap2, groups));
    }
    for (const revision of parsed.revisions || []) {
      anchors.push(revisionAnchor(revision, paragraphMap2, groups));
    }
    sortAnchors(anchors);
    const kind = { comment: 0, insert: 0, delete: 0 };
    const groupSet = /* @__PURE__ */ new Set();
    let paragraphLevel = 0;
    for (const anchor of anchors) {
      kind[anchor.kind] += 1;
      if (anchor.group) groupSet.add(anchor.group);
      if (anchor.level === "paragraph") paragraphLevel += 1;
    }
    const unlocated = anchors.filter((anchor) => anchor.para === 0);
    const pointCount = anchors.filter(
      (anchor) => anchor.kind === "comment" && anchor.reason === "point"
    ).length;
    const paragraphMarkCount = (parsed.revisions || []).filter(
      (revision) => revision.paragraphMark
    ).length;
    return {
      paragraphs: (parsed.paragraphs || []).map((paragraph) => ({
        index: paragraph.index,
        location: paragraph.location,
        table: tableOf(paragraph.location),
        textFinal: paragraph.textFinal,
        textOriginal: paragraph.textOriginal
      })),
      anchors,
      unexpanded: parsed.unexpanded || [],
      unlocated,
      summary: {
        kind,
        groups: groupSet.size,
        paragraphLevel,
        unlocated: unlocated.length,
        pointCount,
        paragraphMarkCount
      }
    };
  }
  function buildRuns(views, paragraphIndex, side) {
    const paragraph = views.paragraphs.find((item) => item.index === paragraphIndex);
    const field = side === "final" ? "textFinal" : "textOriginal";
    const text = paragraph ? paragraph[field] : "";
    const bounds = /* @__PURE__ */ new Set([0, text.length]);
    const entries = [];
    for (const anchor of views.anchors) {
      for (const range of anchor.ranges) {
        if (range.para !== paragraphIndex) continue;
        const value = range[side];
        if (!value) continue;
        const start = Math.max(0, Math.min(value.start, text.length));
        const end = Math.max(start, Math.min(value.end, text.length));
        if (start === end) continue;
        entries.push({ id: anchor.id, start, end });
        bounds.add(start);
        bounds.add(end);
      }
    }
    const points = [...bounds].sort((left, right) => left - right);
    const runs = [];
    for (let index = 0; index < points.length - 1; index += 1) {
      const start = points[index];
      const end = points[index + 1];
      const ids = entries.filter((entry) => entry.start <= start && end <= entry.end).map((entry) => entry.id);
      runs.push({ start, end, text: text.slice(start, end), ids });
    }
    return { text, runs };
  }
  function paragraphMarkers(views, paragraphIndex) {
    return views.anchors.filter(
      (anchor) => anchor.level === "paragraph" && anchor.para === paragraphIndex
    );
  }

  // src/store/idb.js
  var DB_NAME = "huigao";
  var DB_VERSION = 2;
  var STORES = [
    { name: "rounds", keyPath: "id" },
    { name: "settings", keyPath: "key" },
    { name: "records", keyPath: "id" },
    { name: "links", keyPath: "id" }
  ];
  function openDatabase(factory) {
    return new Promise((resolve, reject) => {
      let request;
      try {
        request = factory.open(DB_NAME, DB_VERSION);
      } catch (error) {
        reject(error);
        return;
      }
      request.onupgradeneeded = () => {
        const db = request.result;
        for (const store of STORES) {
          if (!db.objectStoreNames.contains(store.name)) {
            db.createObjectStore(store.name, { keyPath: store.keyPath });
          }
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("\u65E0\u6CD5\u6253\u5F00\u672C\u5730\u6570\u636E\u5E93"));
      request.onblocked = () => reject(new Error("\u672C\u5730\u6570\u636E\u5E93\u88AB\u5176\u4ED6\u9875\u9762\u5360\u7528"));
    });
  }
  function createIdbBackend(factory) {
    const dbPromise = openDatabase(factory);
    async function get(storeName, key) {
      const db = await dbPromise;
      return new Promise((resolve, reject) => {
        const request = db.transaction(storeName, "readonly").objectStore(storeName).get(key);
        request.onsuccess = () => resolve(request.result === void 0 ? null : request.result);
        request.onerror = () => reject(request.error);
      });
    }
    async function getAll(storeName) {
      const db = await dbPromise;
      return new Promise((resolve, reject) => {
        const request = db.transaction(storeName, "readonly").objectStore(storeName).getAll();
        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error);
      });
    }
    async function put(storeName, value) {
      const db = await dbPromise;
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(value);
        tx.oncomplete = () => resolve(value);
        tx.onerror = () => reject(tx.error || new Error("\u5199\u5165\u672C\u5730\u6570\u636E\u5E93\u5931\u8D25"));
        tx.onabort = () => reject(tx.error || new Error("\u5199\u5165\u672C\u5730\u6570\u636E\u5E93\u88AB\u4E2D\u6B62"));
      });
    }
    async function remove(storeName, key) {
      const db = await dbPromise;
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }
    async function clear2(storeName) {
      const db = await dbPromise;
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }
    async function close() {
      try {
        const db = await dbPromise;
        db.close();
      } catch (error) {
      }
    }
    return {
      persistent: true,
      ready: () => dbPromise,
      get,
      getAll,
      put,
      remove,
      clear: clear2,
      close
    };
  }

  // src/store/memory.js
  var STORE_NAMES = ["rounds", "settings", "records", "links"];
  var KEY_PATHS = {
    rounds: "id",
    settings: "key",
    records: "id",
    links: "id"
  };
  function keyOf(storeName, value) {
    const field = KEY_PATHS[storeName];
    if (!field) throw new Error(`\u672A\u77E5\u5BF9\u8C61\u4ED3\u5E93: ${storeName}`);
    const key = value ? value[field] : void 0;
    if (key === void 0 || key === null) throw new Error(`\u7F3A\u5C11\u4E3B\u952E\u5B57\u6BB5: ${field}`);
    return key;
  }
  function createMemoryBackend() {
    const stores = /* @__PURE__ */ new Map();
    for (const name of STORE_NAMES) stores.set(name, /* @__PURE__ */ new Map());
    function requireStore(storeName) {
      const store = stores.get(storeName);
      if (!store) throw new Error(`\u672A\u77E5\u5BF9\u8C61\u4ED3\u5E93: ${storeName}`);
      return store;
    }
    return {
      persistent: false,
      async get(storeName, key) {
        const store = requireStore(storeName);
        return store.has(key) ? store.get(key) : null;
      },
      async getAll(storeName) {
        return [...requireStore(storeName).values()];
      },
      async put(storeName, value) {
        requireStore(storeName).set(keyOf(storeName, value), value);
        return value;
      },
      async remove(storeName, key) {
        requireStore(storeName).delete(key);
      },
      async clear(storeName) {
        requireStore(storeName).clear();
      },
      async close() {
      }
    };
  }

  // src/store/rounds.js
  var PARSER_SCHEMA = "huigao-parser-1";
  var STORE = "rounds";
  var sequence = 0;
  function nextId() {
    sequence += 1;
    return `round-${Date.now().toString(36)}-${sequence}`;
  }
  function writeError(error) {
    const detail = error && error.message ? error.message : String(error);
    const wrapped = new Error(`\u5199\u5165\u5B58\u50A8\u5931\u8D25:${detail}`);
    wrapped.code = "STORE_WRITE_FAILED";
    wrapped.cause = error;
    return wrapped;
  }
  function byOrder(left, right) {
    return left.order - right.order;
  }
  function createRoundStore(backend) {
    let cache = null;
    const unsaved = /* @__PURE__ */ new Set();
    async function loaded() {
      if (cache) return cache;
      const rows = await backend.getAll(STORE);
      rows.sort(byOrder);
      cache = rows;
      return cache;
    }
    function decorate(record) {
      return { ...record, persisted: Boolean(backend.persistent) && !unsaved.has(record.id) };
    }
    function current() {
      return cache.slice().sort(byOrder).map(decorate);
    }
    async function persist(record) {
      try {
        await backend.put(STORE, record);
        unsaved.delete(record.id);
      } catch (error) {
        unsaved.add(record.id);
        throw writeError(error);
      }
    }
    async function addRound(input) {
      await loaded();
      const order = cache.reduce((max2, item) => Math.max(max2, item.order), 0) + 1;
      const record = {
        id: nextId(),
        fileName: input.fileName,
        size: input.size,
        order,
        importedAt: (/* @__PURE__ */ new Date()).toISOString(),
        bytes: input.bytes,
        parsed: input.parsed,
        parserSchema: PARSER_SCHEMA
      };
      cache.push(record);
      try {
        await persist(record);
      } catch (error) {
        error.record = record;
        throw error;
      }
      return record;
    }
    async function listRounds() {
      await loaded();
      return current();
    }
    async function getRound(id) {
      await loaded();
      const record = cache.find((item) => item.id === id);
      return record ? decorate(record) : null;
    }
    function sameFileName(fileName) {
      return (cache || []).some((item) => item.fileName === fileName);
    }
    async function reorder(id, delta) {
      await loaded();
      const sorted = cache.slice().sort(byOrder);
      const index = sorted.findIndex((item) => item.id === id);
      const target = index + delta;
      if (index < 0 || target < 0 || target >= sorted.length) return current();
      const [record] = sorted.splice(index, 1);
      sorted.splice(target, 0, record);
      sorted.forEach((item, position) => {
        item.order = position + 1;
      });
      cache = sorted;
      for (const item of sorted) await persist(item);
      return current();
    }
    function moveUp(id) {
      return reorder(id, -1);
    }
    function moveDown(id) {
      return reorder(id, 1);
    }
    async function restoreRounds(items) {
      const rows = items.map((item, index) => ({
        id: item.id,
        fileName: item.fileName,
        size: item.size,
        order: Number.isInteger(item.order) ? item.order : index + 1,
        importedAt: item.importedAt || (/* @__PURE__ */ new Date()).toISOString(),
        bytes: item.bytes,
        parsed: item.parsed,
        parserSchema: PARSER_SCHEMA
      }));
      await backend.clear(STORE);
      cache = [];
      unsaved.clear();
      for (const row of rows) {
        cache.push(row);
        await persist(row);
      }
      return current();
    }
    return {
      addRound,
      listRounds,
      getRound,
      sameFileName,
      moveUp,
      moveDown,
      restoreRounds
    };
  }

  // src/store/records.js
  var RECORD_STATUSES = [
    { id: "revised", label: "\u5DF2\u4FEE\u6539" },
    { id: "partial", label: "\u90E8\u5206\u4FEE\u6539" },
    { id: "declined", label: "\u4E0D\u4FEE\u6539(\u9644\u7406\u7531)" },
    { id: "discuss", label: "\u5F85\u8BA8\u8BBA" }
  ];
  var RECORD_STATUS_IDS = RECORD_STATUSES.map((item) => item.id);
  var NO_RECORD_LABEL = "\u672A\u586B\u5199";
  var REASON_REQUIRED_STATUS = "declined";
  var STORE2 = "records";
  function labelOf(status) {
    const found = RECORD_STATUSES.find((item) => item.id === status);
    return found ? found.label : NO_RECORD_LABEL;
  }
  function statusLabel(status) {
    return labelOf(status);
  }
  function needsReason(status) {
    return status === REASON_REQUIRED_STATUS;
  }
  function createRecordStore(backend) {
    async function getRecord(key) {
      const row = await backend.get(STORE2, key);
      return row || null;
    }
    async function listRecords() {
      return backend.getAll(STORE2);
    }
    async function clearRecord(key) {
      try {
        await backend.remove(STORE2, key);
      } catch (error) {
        const detail = error && error.message ? error.message : String(error);
        const wrapped = new Error(`\u6E05\u9664\u5904\u7406\u8BB0\u5F55\u5931\u8D25:${detail}`);
        wrapped.code = "STORE_WRITE_FAILED";
        wrapped.cause = error;
        throw wrapped;
      }
    }
    async function saveRecord2(input) {
      const status = input.status;
      if (status !== "none" && !RECORD_STATUS_IDS.includes(status)) {
        const error = new Error(`\u672A\u77E5\u5904\u7406\u72B6\u6001:${status}`);
        error.code = "RECORD_INVALID_STATUS";
        throw error;
      }
      const note = typeof input.note === "string" ? input.note : "";
      const key = input.key;
      if (status === "none" && note.trim() === "") {
        await clearRecord(key);
        return null;
      }
      const record = {
        id: key,
        roundId: input.roundId,
        anchorIds: Array.isArray(input.anchorIds) ? input.anchorIds.slice() : [],
        status,
        note,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      try {
        await backend.put(STORE2, record);
      } catch (error) {
        const detail = error && error.message ? error.message : String(error);
        const wrapped = new Error(`\u4FDD\u5B58\u5904\u7406\u8BB0\u5F55\u5931\u8D25:${detail}`);
        wrapped.code = "STORE_WRITE_FAILED";
        wrapped.cause = error;
        throw wrapped;
      }
      return record;
    }
    return {
      getRecord,
      listRecords,
      saveRecord: saveRecord2,
      clearRecord
    };
  }

  // src/store/settings.js
  var SETTINGS_KEY = "reading";
  var FONT_SIZES = [14, 16, 18, 20];
  var LINE_HEIGHTS = [1.4, 1.6, 1.8, 2];
  var BACKGROUNDS = [
    { id: "white", label: "\u767D\u7EB8", color: "#ffffff" },
    { id: "paper", label: "\u7C73\u8272", color: "#f7f1e3" },
    { id: "eye", label: "\u62A4\u773C\u7EFF", color: "#e8f5e9" }
  ];
  var BACKGROUND_IDS = BACKGROUNDS.map((item) => item.id);
  var DEFAULT_SETTINGS = Object.freeze({
    fontSize: 16,
    lineHeight: 1.6,
    background: "paper"
  });
  function nearest(allowed, value, fallback) {
    if (allowed.includes(value)) return value;
    if (!Number.isFinite(value)) return fallback;
    return allowed.reduce(
      (best, item) => Math.abs(item - value) < Math.abs(best - value) ? item : best,
      allowed[0]
    );
  }
  function sanitize(value) {
    const source = value || {};
    return {
      fontSize: nearest(FONT_SIZES, source.fontSize, DEFAULT_SETTINGS.fontSize),
      lineHeight: nearest(LINE_HEIGHTS, source.lineHeight, DEFAULT_SETTINGS.lineHeight),
      background: BACKGROUND_IDS.includes(source.background) ? source.background : DEFAULT_SETTINGS.background
    };
  }
  function createSettingsStore(backend) {
    async function load() {
      const row = await backend.get("settings", SETTINGS_KEY);
      return row ? sanitize(row) : { ...DEFAULT_SETTINGS };
    }
    async function save(patch) {
      const next = sanitize({ ...await load(), ...patch });
      try {
        await backend.put("settings", { key: SETTINGS_KEY, ...next });
      } catch (error) {
        const detail = error && error.message ? error.message : String(error);
        const wrapped = new Error(`\u5199\u5165\u5B58\u50A8\u5931\u8D25:${detail}`);
        wrapped.code = "STORE_WRITE_FAILED";
        wrapped.cause = error;
        throw wrapped;
      }
      return next;
    }
    return { load, save };
  }

  // src/store/backup.js
  var BACKUP_FORMAT = "huigao-backup";
  var BACKUP_VERSION = 1;
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function toBytes3(input) {
    if (input instanceof Uint8Array) return input;
    if (ArrayBuffer.isView(input)) {
      return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    }
    return new Uint8Array(input || []);
  }
  function base64Encode(input) {
    const bytes = toBytes3(input);
    let out = "";
    for (let index = 0; index < bytes.length; index += 3) {
      const b0 = bytes[index];
      const has1 = index + 1 < bytes.length;
      const has2 = index + 2 < bytes.length;
      const b1 = has1 ? bytes[index + 1] : 0;
      const b2 = has2 ? bytes[index + 2] : 0;
      out += ALPHABET[b0 >> 2];
      out += ALPHABET[(b0 & 3) << 4 | b1 >> 4];
      out += has1 ? ALPHABET[(b1 & 15) << 2 | b2 >> 6] : "=";
      out += has2 ? ALPHABET[b2 & 63] : "=";
    }
    return out;
  }
  function base64Decode(text) {
    const clean = String(text || "").replace(/[^A-Za-z0-9+/]/g, "");
    const bytes = [];
    for (let index = 0; index < clean.length; index += 4) {
      const c0 = ALPHABET.indexOf(clean[index]);
      const c1 = clean[index + 1] ? ALPHABET.indexOf(clean[index + 1]) : -1;
      const c2 = clean[index + 2] ? ALPHABET.indexOf(clean[index + 2]) : -1;
      const c3 = clean[index + 3] ? ALPHABET.indexOf(clean[index + 3]) : -1;
      if (c0 < 0 || c1 < 0) break;
      bytes.push(c0 << 2 | c1 >> 4);
      if (c2 >= 0) bytes.push((c1 & 15) << 4 | c2 >> 2);
      if (c3 >= 0) bytes.push((c2 & 3) << 6 | c3);
    }
    return new Uint8Array(bytes);
  }
  var pad = (value) => String(value).padStart(2, "0");
  function backupFileName(date) {
    const value = date || /* @__PURE__ */ new Date();
    const day = `${value.getFullYear()}${pad(value.getMonth() + 1)}${pad(value.getDate())}`;
    const time = `${pad(value.getHours())}${pad(value.getMinutes())}`;
    return `huigao-backup-${day}-${time}.json`;
  }
  function buildBackup(input) {
    const { rounds = [], records = [], settings = {}, exportedAt } = input || {};
    return {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: exportedAt || (/* @__PURE__ */ new Date()).toISOString(),
      rounds: rounds.map((round) => ({
        id: round.id,
        fileName: round.fileName,
        size: round.size,
        order: round.order,
        importedAt: round.importedAt,
        parserSchema: round.parserSchema,
        bytesBase64: base64Encode(round.bytes)
      })),
      records: records.map((record) => ({
        id: record.id,
        roundId: record.roundId,
        anchorIds: Array.isArray(record.anchorIds) ? record.anchorIds.slice() : [],
        status: record.status,
        note: record.note,
        updatedAt: record.updatedAt
      })),
      settings: {
        fontSize: settings.fontSize,
        lineHeight: settings.lineHeight,
        background: settings.background
      }
    };
  }
  function backupError(code, message, cause) {
    const error = new Error(message);
    error.code = code;
    error.cause = cause;
    return error;
  }
  function readBackup(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (error) {
      throw backupError("BAD_JSON", "\u5907\u4EFD\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 JSON", error);
    }
    if (!data || data.format !== BACKUP_FORMAT) {
      throw backupError("BAD_FORMAT", "\u8FD9\u4E0D\u662F\u672C\u5DE5\u5177\u5BFC\u51FA\u7684\u5907\u4EFD\u6587\u4EF6");
    }
    if (data.version !== BACKUP_VERSION) {
      throw backupError(
        "BAD_VERSION",
        `\u5907\u4EFD\u7248\u672C ${data.version} \u4E0E\u5F53\u524D\u7248\u672C ${BACKUP_VERSION} \u4E0D\u4E00\u81F4`
      );
    }
    if (!Array.isArray(data.rounds) || !Array.isArray(data.records) || !data.settings) {
      throw backupError("BAD_FORMAT", "\u5907\u4EFD\u6587\u4EF6\u7F3A\u5C11\u5FC5\u9700\u5B57\u6BB5");
    }
    return data;
  }
  function prepareRestore(backup, options) {
    const { parseDocx: parseDocx2, DOMParser } = options;
    const rounds = [];
    for (const row of backup.rounds || []) {
      const bytes = base64Decode(row.bytesBase64);
      let parsed;
      try {
        parsed = parseDocx2(row.fileName, bytes, { DOMParser });
      } catch (error) {
        throw backupError(
          "ROUND_PARSE_FAILED",
          `\u6062\u590D\u5931\u8D25:${row.fileName} \u65E0\u6CD5\u89E3\u6790(${error && error.message ? error.message : error})`,
          error
        );
      }
      rounds.push({
        id: row.id,
        fileName: row.fileName,
        size: row.size,
        order: row.order,
        importedAt: row.importedAt,
        bytes,
        parsed
      });
    }
    const roundIds = new Set(rounds.map((row) => row.id));
    const records = (backup.records || []).map((row) => ({
      id: row.id,
      roundId: row.roundId,
      anchorIds: Array.isArray(row.anchorIds) ? row.anchorIds.slice() : [],
      status: row.status,
      note: typeof row.note === "string" ? row.note : "",
      updatedAt: row.updatedAt
    }));
    let untrackedRecords = 0;
    for (const row of records) {
      if (!roundIds.has(row.roundId)) untrackedRecords += 1;
    }
    return { rounds, records, untrackedRecords, settings: backup.settings || {} };
  }
  async function applyRestore(prepared, options) {
    const { roundStore, settingsStore, backend } = options;
    try {
      await roundStore.restoreRounds(prepared.rounds);
      await backend.clear("records");
      for (const row of prepared.records) await backend.put("records", row);
      await backend.clear("settings");
      await settingsStore.save(prepared.settings || {});
    } catch (error) {
      throw backupError("RESTORE_WRITE_FAILED", "\u6062\u590D\u672A\u5B8C\u6210,\u672C\u5730\u6570\u636E\u53EF\u80FD\u4E0D\u5B8C\u6574", error);
    }
    return {
      roundCount: prepared.rounds.length,
      recordCount: prepared.records.length,
      untrackedRecords: prepared.untrackedRecords
    };
  }

  // src/ui/cards.js
  var EXCERPT_LIMIT = 40;
  var ELLIPSIS = "\u2026";
  function paragraphMap(views) {
    const map = /* @__PURE__ */ new Map();
    for (const paragraph of views.paragraphs || []) map.set(paragraph.index, paragraph);
    return map;
  }
  function sortedRanges(ranges, side) {
    return ranges.filter((range) => range[side]).sort((left, right) => {
      if (left.para !== right.para) return left.para - right.para;
      return left[side].start - right[side].start;
    });
  }
  function pickRange(anchor) {
    const finals = sortedRanges(anchor.ranges || [], "final");
    if (finals.length > 0) return { para: finals[0].para, side: "final", value: finals[0].final };
    const originals = sortedRanges(anchor.ranges || [], "original");
    if (originals.length > 0) {
      return { para: originals[0].para, side: "original", value: originals[0].original };
    }
    return null;
  }
  function excerptOf(anchor, paragraphs) {
    if (anchor.level === "paragraph" || !anchor.ranges || anchor.ranges.length === 0) return "";
    const pick = pickRange(anchor);
    if (!pick) return "";
    const paragraph = paragraphs.get(pick.para);
    if (!paragraph) return "";
    const text = pick.side === "final" ? paragraph.textFinal : paragraph.textOriginal;
    if (typeof text !== "string") return "";
    const value = text.slice(pick.value.start, pick.value.end);
    const chars = Array.from(value);
    if (chars.length <= EXCERPT_LIMIT) return value;
    return `${chars.slice(0, EXCERPT_LIMIT).join("")}${ELLIPSIS}`;
  }
  function makeCard(bucket, paragraphs, roundId) {
    const first = bucket[0];
    const anchorIds = bucket.map((anchor) => anchor.id);
    const sortedIds = anchorIds.slice().sort();
    const kinds = [];
    for (const anchor of bucket) {
      if (!kinds.includes(anchor.kind)) kinds.push(anchor.kind);
    }
    let paraEnd = first.para;
    let table = null;
    let note = "";
    for (const anchor of bucket) {
      if (!table && anchor.table) table = anchor.table;
      if (!note && anchor.note) note = anchor.note;
      for (const range of anchor.ranges || []) paraEnd = Math.max(paraEnd, range.para);
    }
    const comments = bucket.filter((anchor) => anchor.kind === "comment").map((anchor) => ({
      id: anchor.id,
      author: anchor.author,
      text: anchor.text,
      reply: Boolean(anchor.reply)
    }));
    const quotes = bucket.filter((anchor) => anchor.kind !== "comment").map((anchor) => ({ id: anchor.id, kind: anchor.kind, text: anchor.text }));
    return {
      key: `${roundId}|${sortedIds.join("+")}`,
      roundId,
      anchorIds,
      kinds,
      para: first.para,
      paraEnd,
      table,
      author: first.author,
      comments,
      quotes,
      excerpt: excerptOf(first, paragraphs),
      level: first.level,
      note
    };
  }
  function buildCards(views, roundId) {
    const paragraphs = paragraphMap(views);
    const buckets = [];
    const byGroup = /* @__PURE__ */ new Map();
    for (const anchor of views.anchors || []) {
      const key = anchor.group || `id:${anchor.id}`;
      let bucket = byGroup.get(key);
      if (!bucket) {
        bucket = [];
        byGroup.set(key, bucket);
        buckets.push(bucket);
      }
      bucket.push(anchor);
    }
    const cards = buckets.map((bucket) => makeCard(bucket, paragraphs, roundId));
    const located = cards.filter((card) => card.para !== 0);
    const unlocated = cards.filter((card) => card.para === 0);
    return [...located, ...unlocated];
  }
  function recordIndex(records) {
    const list = Array.isArray(records) ? records : [...(records || /* @__PURE__ */ new Map()).values()];
    return new Map(list.map((record) => [record.id, record]));
  }
  function filterCards(cards, options) {
    const { status = "all", roundId = null, records = [] } = options || {};
    const byKey = recordIndex(records);
    return cards.filter((card) => {
      if (roundId && card.roundId !== roundId) return false;
      if (status === "all") return true;
      const row = byKey.get(card.key);
      if (status === "none") return !row || row.status === "none";
      return Boolean(row) && row.status === status;
    });
  }
  function summarizeCards(cards, records) {
    const byKey = recordIndex(records);
    let withoutRecord = 0;
    for (const card of cards) {
      const row = byKey.get(card.key);
      if (!row || row.status === "none") withoutRecord += 1;
    }
    return { total: cards.length, withoutRecord };
  }

  // src/ui/trace.js
  var SIMILARITY_THRESHOLD = 0.34;
  function bigrams(text) {
    const chars = Array.from(String(text || "").replace(/\s+/g, ""));
    const set = /* @__PURE__ */ new Set();
    for (let index = 0; index + 1 < chars.length; index += 1) {
      set.add(chars[index] + chars[index + 1]);
    }
    return set;
  }
  function bigramSimilarity(left, right) {
    const a = bigrams(left);
    const b = bigrams(right);
    if (a.size === 0 || b.size === 0) return 0;
    let intersection = 0;
    for (const item of a) {
      if (b.has(item)) intersection += 1;
    }
    return intersection / (a.size + b.size - intersection);
  }
  function cardIndex(rounds) {
    const map = /* @__PURE__ */ new Map();
    rounds.forEach((round, roundIndex) => {
      for (const card of round.cards) map.set(card.key, { card, roundIndex });
    });
    return map;
  }
  function manualTargets(links) {
    const map = /* @__PURE__ */ new Map();
    for (const link of links || []) {
      if (link && link.fromKey && link.toKey) map.set(link.toKey, link.fromKey);
    }
    return map;
  }
  function duplicateNoteFor(rounds, roundIndex, excerpt) {
    for (let earlier = roundIndex - 2; earlier >= 0; earlier -= 1) {
      const hit = rounds[earlier].cards.some(
        (card) => card.excerpt && bigramSimilarity(card.excerpt, excerpt) >= SIMILARITY_THRESHOLD
      );
      if (hit) return `\u91CD\u590D\u8FFD\u95EE\u63D0\u9192:\u7B2C ${earlier + 1} \u8F6E\u4E5F\u6709\u6279\u6CE8,\u672C\u6B21\u53EF\u80FD\u662F\u8FFD\u95EE`;
    }
    return "";
  }
  function traceRounds(rounds, options) {
    const links = options && options.links || [];
    const byKey = /* @__PURE__ */ new Map();
    const pairs = [];
    const index = cardIndex(rounds);
    const manualTo = manualTargets(links);
    rounds.forEach((round, roundIndex) => {
      if (roundIndex === 0) {
        for (const card of round.cards) {
          byKey.set(card.key, {
            state: "new",
            matchedKey: null,
            matchedRoundIndex: -1,
            similarity: 0,
            duplicateNote: ""
          });
        }
        return;
      }
      const previous = rounds[roundIndex - 1];
      const candidates = previous.cards.filter((card) => card.excerpt);
      const currents = round.cards.filter((card) => card.excerpt);
      const scored = [];
      currents.forEach((card, currentIndex) => {
        candidates.forEach((candidate, candidateIndex) => {
          const similarity = bigramSimilarity(card.excerpt, candidate.excerpt);
          if (similarity >= SIMILARITY_THRESHOLD) {
            scored.push({ currentIndex, candidateIndex, similarity });
          }
        });
      });
      scored.sort((left, right) => right.similarity - left.similarity || left.currentIndex - right.currentIndex || left.candidateIndex - right.candidateIndex);
      const usedCurrent = /* @__PURE__ */ new Set();
      const usedCandidate = /* @__PURE__ */ new Set();
      const auto = /* @__PURE__ */ new Map();
      for (const item of scored) {
        if (usedCurrent.has(item.currentIndex) || usedCandidate.has(item.candidateIndex)) continue;
        usedCurrent.add(item.currentIndex);
        usedCandidate.add(item.candidateIndex);
        auto.set(currents[item.currentIndex].key, {
          matchedKey: candidates[item.candidateIndex].key,
          similarity: item.similarity
        });
      }
      for (const card of round.cards) {
        const manualFrom = manualTo.get(card.key);
        if (manualFrom && index.has(manualFrom)) {
          const from = index.get(manualFrom);
          const entry = {
            state: "manual",
            matchedKey: manualFrom,
            matchedRoundIndex: from.roundIndex,
            similarity: bigramSimilarity(card.excerpt, from.card.excerpt),
            duplicateNote: ""
          };
          byKey.set(card.key, entry);
          pairs.push({
            fromKey: manualFrom,
            toKey: card.key,
            fromRoundIndex: from.roundIndex,
            toRoundIndex: roundIndex,
            similarity: entry.similarity,
            manual: true
          });
          continue;
        }
        const hit = auto.get(card.key);
        if (hit) {
          const entry = {
            state: "continuing",
            matchedKey: hit.matchedKey,
            matchedRoundIndex: roundIndex - 1,
            similarity: hit.similarity,
            duplicateNote: duplicateNoteFor(rounds, roundIndex, card.excerpt)
          };
          byKey.set(card.key, entry);
          pairs.push({
            fromKey: hit.matchedKey,
            toKey: card.key,
            fromRoundIndex: roundIndex - 1,
            toRoundIndex: roundIndex,
            similarity: hit.similarity,
            manual: false
          });
          continue;
        }
        let maxSimilarity = 0;
        for (const candidate of previous.cards) {
          maxSimilarity = Math.max(maxSimilarity, bigramSimilarity(card.excerpt, candidate.excerpt));
        }
        let state2 = "untraced";
        if (card.excerpt && maxSimilarity === 0) state2 = "new";
        byKey.set(card.key, {
          state: state2,
          matchedKey: null,
          matchedRoundIndex: -1,
          similarity: maxSimilarity,
          duplicateNote: ""
        });
      }
    });
    return { byKey, pairs };
  }
  function timelineFor(key, rounds) {
    let target = null;
    for (const round of rounds) {
      const found = round.cards.find((card) => card.key === key);
      if (found) {
        target = found;
        break;
      }
    }
    if (!target || target.para === 0) return [];
    const start = Math.min(target.para, target.paraEnd || target.para);
    const end = Math.max(target.para, target.paraEnd || target.para);
    const out = [];
    rounds.forEach((round, roundIndex) => {
      for (const card of round.cards) {
        if (card.key === key) continue;
        if (!card.para) continue;
        const cardStart = Math.min(card.para, card.paraEnd || card.para);
        const cardEnd = Math.max(card.para, card.paraEnd || card.para);
        if (cardEnd < start || cardStart > end) continue;
        out.push({ roundIndex, card });
      }
    });
    return out;
  }

  // src/store/links.js
  var STORE3 = "links";
  function linkId(fromKey, toKey) {
    return `link:${fromKey}|${toKey}`;
  }
  function writeError2(error) {
    const detail = error && error.message ? error.message : String(error);
    const wrapped = new Error(`\u4FDD\u5B58\u5173\u8054\u5931\u8D25:${detail}`);
    wrapped.code = "STORE_WRITE_FAILED";
    wrapped.cause = error;
    return wrapped;
  }
  function createLinkStore(backend) {
    async function listLinks() {
      return backend.getAll(STORE3);
    }
    async function saveLink(input) {
      const { fromKey, toKey } = input;
      const id = linkId(fromKey, toKey);
      try {
        const rows = await backend.getAll(STORE3);
        for (const row of rows) {
          if (row.fromKey === fromKey && row.id !== id) await backend.remove(STORE3, row.id);
        }
        const record = {
          id,
          fromKey,
          toKey,
          createdAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        await backend.put(STORE3, record);
        return record;
      } catch (error) {
        throw writeError2(error);
      }
    }
    async function removeLink(id) {
      try {
        await backend.remove(STORE3, id);
      } catch (error) {
        throw writeError2(error);
      }
    }
    return { listLinks, saveLink, removeLink };
  }

  // src/ui/dom.js
  function element(doc, tag, className, text) {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    if (text !== void 0 && text !== null) node.textContent = String(text);
    return node;
  }
  function button(doc, label, className) {
    const node = element(doc, "button", className, label);
    node.type = "button";
    return node;
  }
  function option(doc, value, label, selected) {
    const node = element(doc, "option", "", label);
    node.value = value;
    if (selected) node.selected = true;
    return node;
  }
  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  // src/ui/reader.js
  function tableLabel(table) {
    if (!table) return "";
    return `\u8868\u683C ${table.table} \u7B2C ${table.row} \u884C\u7B2C ${table.col} \u5217`;
  }
  function createReader(options) {
    const { root, onActivate, onSettingsChange } = options;
    const document2 = root.ownerDocument || globalThis.document;
    let views = null;
    let meta = {};
    let side = "final";
    let settings = { fontSize: 16, lineHeight: 1.6, background: "paper" };
    let spanIndex = /* @__PURE__ */ new Map();
    let activeNodes = [];
    clear(root);
    root.classList.add("hg-reader");
    const bar = element(document2, "div", "hg-reader-bar");
    const segmented = element(document2, "div", "hg-segmented");
    const originalButton = button(document2, "\u539F\u7A3F", "hg-seg-btn");
    const finalButton = button(document2, "\u6700\u7EC8", "hg-seg-btn is-on");
    segmented.appendChild(originalButton);
    segmented.appendChild(finalButton);
    bar.appendChild(segmented);
    const settingsRow = element(document2, "div", "hg-reader-settings");
    const fontSizeSelect = element(document2, "select", "hg-select hg-select-sm");
    for (const size of FONT_SIZES) fontSizeSelect.appendChild(option(document2, String(size), `${size}px`, size === 16));
    const lineHeightSelect = element(document2, "select", "hg-select hg-select-sm");
    for (const value of LINE_HEIGHTS) {
      lineHeightSelect.appendChild(option(document2, String(value), `\u884C\u8DDD ${value}`, value === 1.6));
    }
    const backgroundSelect = element(document2, "select", "hg-select hg-select-sm");
    for (const item of BACKGROUNDS) backgroundSelect.appendChild(option(document2, item.id, item.label, item.id === "paper"));
    settingsRow.appendChild(fontSizeSelect);
    settingsRow.appendChild(lineHeightSelect);
    settingsRow.appendChild(backgroundSelect);
    bar.appendChild(settingsRow);
    root.appendChild(bar);
    const metaLine = element(document2, "div", "hg-reader-meta", "");
    root.appendChild(metaLine);
    const paper = element(document2, "div", "hg-paper");
    root.appendChild(paper);
    function emit(id) {
      if (typeof onActivate === "function") onActivate(id);
    }
    function clearActive() {
      for (const node of activeNodes) node.classList.remove("hg-anchor-active");
      activeNodes = [];
    }
    function markerLabel(anchor) {
      if (anchor.kind === "comment") return anchor.note || POINT_NOTE;
      const kind = KIND_LABELS[anchor.kind] || "\u4FEE\u8BA2";
      return `\u6BB5\u843D\u6807\u8BB0\u4FEE\u8BA2(${kind})`;
    }
    function markerNode(anchor) {
      const node = button(document2, markerLabel(anchor), "hg-marker");
      node.dataset.anchor = anchor.id;
      node.addEventListener("click", () => emit(anchor.id));
      if (!spanIndex.has(anchor.id)) spanIndex.set(anchor.id, []);
      spanIndex.get(anchor.id).push(node);
      return node;
    }
    function renderPaper() {
      spanIndex = /* @__PURE__ */ new Map();
      activeNodes = [];
      clear(paper);
      if (!views) {
        paper.appendChild(element(document2, "p", "hg-empty", "\u5BFC\u5165 docx \u540E\u5728\u8FD9\u91CC\u9605\u8BFB\u3002"));
        return;
      }
      for (const paragraph of views.paragraphs) {
        const row = element(document2, "p", "hg-para");
        row.dataset.index = String(paragraph.index);
        const label = tableLabel(paragraph.table);
        if (label) row.appendChild(element(document2, "span", "hg-loc", label));
        const markers = paragraphMarkers(views, paragraph.index);
        for (const anchor of markers) row.appendChild(markerNode(anchor));
        const result = buildRuns(views, paragraph.index, side);
        if (result.text === "" && markers.length === 0) {
          row.appendChild(element(document2, "span", "hg-empty", "(\u7A7A\u6BB5\u843D)"));
        }
        for (const run of result.runs) {
          if (!run.text) continue;
          const span = element(document2, "span", "hg-run", run.text);
          if (run.ids.length > 0) {
            span.classList.add("hg-marked");
            span.dataset.ids = run.ids.join(" ");
            for (const id of run.ids) {
              if (!spanIndex.has(id)) spanIndex.set(id, []);
              spanIndex.get(id).push(span);
            }
            span.addEventListener("click", () => emit(run.ids[0]));
          }
          row.appendChild(span);
        }
        paper.appendChild(row);
      }
    }
    function setSide(next) {
      if (next !== "original" && next !== "final") return;
      if (side === next) return;
      side = next;
      originalButton.classList.toggle("is-on", side === "original");
      finalButton.classList.toggle("is-on", side === "final");
      renderPaper();
    }
    originalButton.addEventListener("click", () => setSide("original"));
    finalButton.addEventListener("click", () => setSide("final"));
    function applySettings(patch) {
      settings = { ...settings, ...patch || {} };
      paper.style.setProperty("--hg-font-size", `${settings.fontSize}px`);
      paper.style.setProperty("--hg-line-height", String(settings.lineHeight));
      const background = BACKGROUNDS.find((item) => item.id === settings.background) || BACKGROUNDS[1];
      paper.style.setProperty("--hg-paper-bg", background.color);
      fontSizeSelect.value = String(settings.fontSize);
      lineHeightSelect.value = String(settings.lineHeight);
      backgroundSelect.value = settings.background;
    }
    function changed() {
      if (typeof onSettingsChange === "function") onSettingsChange({ ...settings });
    }
    fontSizeSelect.addEventListener("change", () => {
      applySettings({ fontSize: Number(fontSizeSelect.value) });
      changed();
    });
    lineHeightSelect.addEventListener("change", () => {
      applySettings({ lineHeight: Number(lineHeightSelect.value) });
      changed();
    });
    backgroundSelect.addEventListener("change", () => {
      applySettings({ background: backgroundSelect.value });
      changed();
    });
    function setViews(nextViews, nextMeta) {
      views = nextViews || null;
      meta = nextMeta || {};
      metaLine.textContent = views ? `${meta.fileName || ""} \xB7 ${views.summary.kind.comment} \u6761\u6279\u6CE8 / ${views.summary.kind.insert} \u5904\u63D2\u5165 / ${views.summary.kind.delete} \u5904\u5220\u9664` : "";
      renderPaper();
    }
    function clearView() {
      views = null;
      meta = {};
      metaLine.textContent = "";
      renderPaper();
    }
    function activate(id) {
      if (!views) return false;
      const anchor = views.anchors.find((item) => item.id === id);
      if (!anchor) return false;
      const hasFinal = anchor.ranges.some((range) => range.final);
      const hasOriginal = anchor.ranges.some((range) => range.original);
      if (!hasFinal && hasOriginal) setSide("original");
      if (!hasOriginal && hasFinal) setSide("final");
      clearActive();
      const nodes = spanIndex.get(id) || [];
      activeNodes = nodes.slice();
      for (const node of nodes) {
        node.classList.add("hg-anchor-active");
      }
      if (nodes[0] && typeof nodes[0].scrollIntoView === "function") {
        nodes[0].scrollIntoView({ block: "center", behavior: "smooth" });
      }
      return nodes.length > 0;
    }
    applySettings(settings);
    return {
      setViews,
      clear: clearView,
      applySettings,
      activate,
      setSide,
      getSide: () => side
    };
  }

  // src/ui/cards-view.js
  var KIND_TEXT = { comment: "\u6279\u6CE8", insert: "\u63D2\u5165", delete: "\u5220\u9664" };
  function locationText(card) {
    if (card.para === 0) return "\u4F4D\u7F6E\u65E0\u6CD5\u5B9A\u4F4D";
    if (card.table) {
      return `\u8868\u683C ${card.table.table} \u7B2C ${card.table.row} \u884C\u7B2C ${card.table.col} \u5217`;
    }
    if (card.paraEnd && card.paraEnd !== card.para) return `\u7B2C ${card.para}\u2013${card.paraEnd} \u6BB5`;
    return `\u7B2C ${card.para} \u6BB5`;
  }
  function toRecordMap(records) {
    if (records instanceof Map) return records;
    return new Map((records || []).map((record) => [record.id, record]));
  }
  function createCardsView(options) {
    const { root, onActivate, onSave, onFilterChange, onLink, onFocus } = options;
    const document2 = root.ownerDocument || globalThis.document;
    let state2 = {
      cards: [],
      allCards: [],
      summary: { total: 0, withoutRecord: 0 },
      records: /* @__PURE__ */ new Map(),
      rounds: [],
      selectedId: null,
      filters: { status: "all", roundId: "current" },
      traces: null,
      roundsCards: [],
      links: [],
      timeline: null
    };
    const pending = /* @__PURE__ */ new Map();
    clear(root);
    root.classList.add("hg-cards");
    const toolbar = element(document2, "div", "hg-cards-toolbar");
    const statusSelect = element(document2, "select", "hg-select hg-select-filter");
    statusSelect.appendChild(option(document2, "all", "\u5168\u90E8\u72B6\u6001", true));
    statusSelect.appendChild(option(document2, "none", NO_RECORD_LABEL, false));
    for (const item of RECORD_STATUSES) statusSelect.appendChild(option(document2, item.id, item.label, false));
    const roundSelect = element(document2, "select", "hg-select hg-select-filter");
    toolbar.appendChild(statusSelect);
    toolbar.appendChild(roundSelect);
    const focusBtn = button(document2, "\u6C89\u6D78\u5904\u7406", "hg-btn hg-btn-sm hg-btn-primary hg-cards-focus");
    focusBtn.addEventListener("click", () => {
      if (typeof onFocus === "function") onFocus(null);
    });
    toolbar.appendChild(focusBtn);
    const summaryLine = element(document2, "div", "hg-cards-summary", "");
    const list = element(document2, "div", "hg-card-list");
    root.appendChild(toolbar);
    root.appendChild(summaryLine);
    root.appendChild(list);
    statusSelect.addEventListener("change", () => {
      if (typeof onFilterChange === "function") onFilterChange({ status: statusSelect.value });
    });
    roundSelect.addEventListener("change", () => {
      if (typeof onFilterChange === "function") onFilterChange({ roundId: roundSelect.value });
    });
    function recordFor(key) {
      return state2.records.get(key) || null;
    }
    function syncToolbar() {
      const filters = state2.filters || {};
      statusSelect.value = filters.status || "all";
      clear(roundSelect);
      roundSelect.appendChild(option(document2, "current", "\u5F53\u524D\u8F6E", (filters.roundId || "current") === "current"));
      roundSelect.appendChild(option(document2, "all", "\u5168\u90E8\u8F6E\u6B21", filters.roundId === "all"));
      state2.rounds.forEach((round, index) => {
        const label = `\u7B2C ${index + 1} \u8F6E \xB7 ${round.fileName}`;
        roundSelect.appendChild(option(document2, round.id, label, filters.roundId === round.id));
      });
      const summary = state2.summary || { total: 0, withoutRecord: 0 };
      let text = `\u5171 ${summary.total} \u5F20\u5361,\u5176\u4E2D ${summary.withoutRecord} \u5F20\u5C1A\u65E0\u5904\u7406\u8BB0\u5F55`;
      if (state2.cards.length !== summary.total) text += ` \xB7 \u5F53\u524D\u663E\u793A ${state2.cards.length} \u5F20`;
      summaryLine.textContent = text;
      focusBtn.disabled = state2.cards.length === 0;
    }
    function saidBlock(card) {
      const block = element(document2, "div", "hg-block");
      block.appendChild(element(document2, "div", "hg-block-title", "\u5BFC\u5E08\u8BF4\u4E86\u4EC0\u4E48"));
      if (card.comments.length > 0) {
        for (const comment of card.comments) {
          const line2 = element(document2, "div", "hg-said-line");
          line2.appendChild(element(document2, "span", "hg-said-author", comment.author || "\u5BFC\u5E08"));
          line2.appendChild(element(document2, "span", "hg-said-text", comment.text || "(\u65E0\u6587\u5B57)"));
          if (comment.reply) line2.appendChild(element(document2, "span", "hg-tag", "\u56DE\u590D"));
          block.appendChild(line2);
        }
      } else if (card.quotes.length > 0) {
        for (const quote of card.quotes) {
          const line2 = element(document2, "div", "hg-said-line");
          line2.appendChild(element(
            document2,
            "span",
            `hg-tag hg-tag-${quote.kind}`,
            KIND_TEXT[quote.kind] || quote.kind
          ));
          line2.appendChild(element(document2, "span", "hg-said-text", quote.text || "(\u65E0\u6587\u5B57)"));
          block.appendChild(line2);
        }
      } else {
        block.appendChild(element(document2, "p", "hg-muted-line", card.note || "\u6BB5\u843D\u6807\u8BB0\u4FEE\u8BA2"));
      }
      return block;
    }
    function save(card, status, note) {
      pending.delete(card.key);
      const previous = recordFor(card.key);
      const previousStatus = previous ? previous.status : "none";
      const previousNote = previous ? previous.note || "" : "";
      if (status === previousStatus && note === previousNote) return;
      if (typeof onSave === "function") onSave(card, status, note);
    }
    function statusPill(status) {
      const id = status || "none";
      const label = id === "none" ? NO_RECORD_LABEL : statusLabel(id);
      return element(document2, "span", `hg-status-pill hg-status-${id}`, label);
    }
    function updatePill(pill, status) {
      const id = status || "none";
      pill.className = `hg-status-pill hg-status-${id}`;
      pill.textContent = id === "none" ? NO_RECORD_LABEL : statusLabel(id);
    }
    function handleBlock(card, pill) {
      const record = recordFor(card.key);
      const block = element(document2, "div", "hg-block hg-handle");
      block.appendChild(element(document2, "div", "hg-block-title", "\u6211\u600E\u4E48\u5904\u7406"));
      const select = element(document2, "select", "hg-select hg-status-select");
      select.appendChild(option(document2, "", NO_RECORD_LABEL, !record || record.status === "none"));
      for (const item of RECORD_STATUSES) {
        select.appendChild(option(
          document2,
          item.id,
          item.label,
          Boolean(record) && record.status === item.id
        ));
      }
      block.appendChild(select);
      const textarea = element(document2, "textarea", "hg-note");
      textarea.rows = 2;
      textarea.placeholder = "\u5199\u7ED9\u81EA\u5DF1\u770B\u7684\u5904\u7406\u8BF4\u660E(\u751F\u6210\u56DE\u6267\u65F6\u539F\u6837\u4F7F\u7528)";
      textarea.value = record ? record.note || "" : "";
      block.appendChild(textarea);
      const foot = element(document2, "div", "hg-handle-foot");
      const hint = element(document2, "span", "hg-status-hint", "");
      const failed = element(document2, "span", "hg-save-failed", "");
      foot.appendChild(hint);
      foot.appendChild(failed);
      block.appendChild(foot);
      const currentStatus = () => select.value || "none";
      const currentNote = () => textarea.value || "";
      function updateHint() {
        const status = currentStatus();
        if (needsReason(status) && currentNote().trim() === "") {
          hint.textContent = "\u4E0D\u4FEE\u6539\u9700\u8981\u5199\u660E\u7406\u7531,\u8BF7\u5728\u8BF4\u660E\u91CC\u8865\u5199\u3002";
          hint.classList.add("is-warn");
        } else if (currentNote().trim() === "" && status !== "none") {
          hint.textContent = "\u8BF4\u660E\u5C1A\u672A\u586B\u5199";
          hint.classList.remove("is-warn");
        } else {
          hint.textContent = "";
          hint.classList.remove("is-warn");
        }
        const text = currentNote().trim();
        if (text === "" && status === "none") {
          hint.textContent = "";
          hint.classList.remove("is-warn");
        }
      }
      select.addEventListener("change", () => {
        updatePill(pill, currentStatus());
        updateHint();
        save(card, currentStatus(), currentNote());
      });
      textarea.addEventListener("input", () => {
        updateHint();
        pending.set(card.key, { status: currentStatus(), note: currentNote() });
      });
      textarea.addEventListener("blur", () => {
        save(card, currentStatus(), currentNote());
      });
      updateHint();
      return block;
    }
    function traceLine2(trace) {
      if (!trace) return "\u6682\u672A\u8FFD\u8E2A\u5230\u5BF9\u5E94\u6279\u6CE8";
      if (trace.state === "continuing") return `\u4E0E\u7B2C ${trace.matchedRoundIndex + 1} \u8F6E\u6279\u6CE8\u76F8\u5173`;
      if (trace.state === "manual") return `\u4EBA\u5DE5\u5173\u8054\u5230\u7B2C ${trace.matchedRoundIndex + 1} \u8F6E\u6279\u6CE8`;
      if (trace.state === "new") return "\u672C\u8F6E\u65B0\u51FA\u73B0";
      return "\u6682\u672A\u8FFD\u8E2A\u5230\u5BF9\u5E94\u6279\u6CE8";
    }
    function roundIndexOf(roundId) {
      return state2.roundsCards.findIndex((round) => round.roundId === roundId);
    }
    function earlierCards(card) {
      const index = roundIndexOf(card.roundId);
      const out = [];
      state2.roundsCards.forEach((round, position) => {
        if (position >= index) return;
        for (const item of round.cards) out.push({ position, card: item });
      });
      return out;
    }
    function manualFromKey(card) {
      const found = (state2.links || []).find((link) => link.toKey === card.key);
      return found ? found.fromKey : "";
    }
    function evidenceBlock(card) {
      const block = element(document2, "div", "hg-block hg-evidence");
      block.appendChild(element(document2, "div", "hg-block-title", "\u65B0\u7248\u8BC1\u636E"));
      const trace = state2.traces && state2.traces.byKey ? state2.traces.byKey.get(card.key) : null;
      block.appendChild(element(document2, "p", "hg-muted-line", traceLine2(trace)));
      if (trace && trace.duplicateNote) {
        block.appendChild(element(document2, "p", "hg-trace-note", trace.duplicateNote));
      }
      const timeline = typeof state2.timeline === "function" ? state2.timeline(card.key) : [];
      for (const item of timeline) {
        const excerpt = item.card.excerpt || "(\u65E0\u6587\u5B57\u6458\u5F55)";
        block.appendChild(element(
          document2,
          "p",
          "hg-timeline-line",
          `\u7B2C ${item.roundIndex + 1} \u8F6E \xB7 ${excerpt}`
        ));
      }
      const earlier = earlierCards(card);
      if (earlier.length > 0) {
        const picker = element(document2, "select", "hg-select hg-link-select");
        picker.appendChild(option(document2, "", "\u4EBA\u5DE5\u5173\u8054:\u4E0D\u5173\u8054", false));
        const currentFrom = manualFromKey(card);
        for (const item of earlier) {
          const excerpt = item.card.excerpt || "\u65E0\u6458\u5F55";
          const label = `\u7B2C ${item.position + 1} \u8F6E \xB7 ${excerpt.slice(0, 18)}`;
          picker.appendChild(option(document2, item.card.key, label, item.card.key === currentFrom));
        }
        picker.value = currentFrom;
        picker.addEventListener("change", () => {
          if (typeof onLink === "function") onLink(card, picker.value || null);
        });
        block.appendChild(picker);
      }
      return block;
    }
    function buildCard(card) {
      const article = element(document2, "article", "hg-card");
      article.dataset.key = card.key;
      const head = element(document2, "div", "hg-card-head");
      head.appendChild(element(document2, "span", "hg-card-author", card.author || "\u5BFC\u5E08"));
      const kinds = card.kinds.map((kind) => KIND_TEXT[kind] || kind).join(" \xB7 ");
      if (kinds) head.appendChild(element(document2, "span", "hg-kind", kinds));
      head.appendChild(element(document2, "span", "hg-card-loc", locationText(card)));
      const focus = button(document2, "\u4E13\u6CE8", "hg-btn hg-btn-sm hg-btn-out hg-card-focus");
      focus.addEventListener("click", () => {
        if (typeof onFocus === "function") onFocus(card);
      });
      head.appendChild(focus);
      article.appendChild(head);
      const pill = statusPill(recordFor(card.key) ? recordFor(card.key).status : "none");
      const top = element(document2, "div", "hg-item-top");
      const fallback = card.para === 0 ? "\u6B63\u6587\u4E2D\u627E\u4E0D\u5230\u5BF9\u5E94\u4F4D\u7F6E" : "(\u65E0\u6587\u5B57\u6458\u5F55)";
      top.appendChild(element(document2, "span", "hg-item-ex", card.excerpt || card.note || fallback));
      top.appendChild(element(document2, "span", "hg-item-leader"));
      top.appendChild(pill);
      article.appendChild(top);
      article.appendChild(saidBlock(card));
      article.appendChild(handleBlock(card, pill));
      article.appendChild(evidenceBlock(card));
      article.addEventListener("click", (event) => {
        const target = event.target;
        if (target && target.closest && target.closest("select, textarea, button, label")) return;
        if (typeof onActivate === "function") onActivate(card);
      });
      return article;
    }
    function articleOf(key) {
      return Array.from(list.children).find((node) => node.dataset && node.dataset.key === key) || null;
    }
    function renderList() {
      clear(list);
      if (state2.cards.length === 0) {
        list.appendChild(element(document2, "p", "hg-empty", "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u610F\u89C1"));
        return;
      }
      for (const card of state2.cards) list.appendChild(buildCard(card));
    }
    function render(nextState) {
      const merged = { ...state2, ...nextState };
      merged.records = toRecordMap(merged.records);
      state2 = merged;
      syncToolbar();
      renderList();
    }
    function patchRecord(key, record) {
      if (record) state2.records.set(key, record);
      else state2.records.delete(key);
      const card = state2.allCards.find((item) => item.key === key);
      const article = articleOf(key);
      if (card && article) article.replaceWith(buildCard(card));
    }
    function markSaveFailed(key) {
      const article = articleOf(key);
      if (!article) return;
      article.classList.add("is-save-failed");
      const failed = article.querySelector(".hg-save-failed");
      if (failed) failed.textContent = "\u672C\u6761\u8BB0\u5F55\u672A\u80FD\u4FDD\u5B58\u3002";
    }
    function setSummary(summary) {
      state2.summary = summary;
      syncToolbar();
    }
    function setActiveKey(key) {
      for (const node of Array.from(list.children)) {
        node.classList.toggle("is-active", Boolean(key) && node.dataset.key === key);
      }
    }
    function scrollToCard(key) {
      const article = articleOf(key);
      if (article && typeof article.scrollIntoView === "function") {
        article.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
    async function flush() {
      const entries = [...pending.entries()];
      pending.clear();
      const jobs = [];
      for (const [key, draft] of entries) {
        const card = state2.allCards.find((item) => item.key === key) || state2.cards.find((item) => item.key === key);
        if (!card) continue;
        const previous = recordFor(key);
        const previousStatus = previous ? previous.status : "none";
        const previousNote = previous ? previous.note || "" : "";
        if (draft.status === previousStatus && draft.note === previousNote) continue;
        jobs.push(Promise.resolve(onSave ? onSave(card, draft.status, draft.note) : null));
      }
      await Promise.all(jobs);
    }
    return {
      render,
      patchRecord,
      setSummary,
      markSaveFailed,
      setActiveKey,
      scrollToCard,
      flush
    };
  }

  // src/ui/data-view.js
  function createDataView(options) {
    const { root, onExport, onRestoreText } = options;
    const document2 = root.ownerDocument || globalThis.document;
    clear(root);
    root.classList.add("hg-data");
    root.appendChild(element(document2, "h2", "hg-section-title", "\u6570\u636E\u4E0E\u5907\u4EFD"));
    root.appendChild(element(
      document2,
      "p",
      "hg-hint",
      "\u5907\u4EFD\u6587\u4EF6\u5305\u542B\u4F60\u5BFC\u5165\u7684 docx \u5168\u6587,\u8BF7\u81EA\u884C\u59A5\u5584\u4FDD\u7BA1\u3002\u6062\u590D\u4F1A\u66FF\u6362\u5F53\u524D\u672C\u5730\u6570\u636E\u3002"
    ));
    const actions = element(document2, "div", "hg-data-actions");
    const exportButton = button(document2, "\u5BFC\u51FA\u5907\u4EFD", "hg-btn hg-btn-primary");
    const restoreLabel = element(document2, "label", "hg-btn hg-btn-ghost", "\u6062\u590D\u5907\u4EFD");
    const fileInput = element(document2, "input", "hg-file-hidden");
    fileInput.type = "file";
    fileInput.accept = ".json,application/json";
    restoreLabel.appendChild(fileInput);
    actions.appendChild(exportButton);
    actions.appendChild(restoreLabel);
    root.appendChild(actions);
    const statusLine = element(document2, "p", "hg-data-status", "");
    root.appendChild(statusLine);
    exportButton.addEventListener("click", () => {
      if (typeof onExport === "function") onExport();
    });
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files && fileInput.files[0];
      fileInput.value = "";
      if (!file || typeof onRestoreText !== "function") return;
      let text;
      try {
        text = await file.text();
      } catch (error) {
        setStatus("\u5907\u4EFD\u6587\u4EF6\u8BFB\u53D6\u5931\u8D25,\u8BF7\u91CD\u8BD5\u3002", true);
        return;
      }
      await onRestoreText(text, file.name);
    });
    function setStatus(text, isError) {
      statusLine.textContent = text || "";
      statusLine.classList.toggle("is-error", Boolean(isError));
    }
    return { setStatus };
  }

  // src/ui/report-view.js
  var REPORT_TITLE = "\u89E3\u6790\u62A5\u544A";
  function reportText(report) {
    return {
      title: REPORT_TITLE,
      body: renderReportText(report)
    };
  }
  function createReportView(root, report, doc) {
    const document2 = doc || root.ownerDocument || globalThis.document;
    const content = reportText(report);
    root.textContent = "";
    const details = document2.createElement("details");
    details.className = "hg-report";
    const summary = document2.createElement("summary");
    summary.textContent = content.title;
    const pre = document2.createElement("pre");
    pre.className = "hg-report-body";
    pre.textContent = content.body;
    details.appendChild(summary);
    details.appendChild(pre);
    root.appendChild(details);
    return details;
  }

  // src/ui/receipt.js
  var pad2 = (value) => String(value).padStart(2, "0");
  function formatLocalDate(date) {
    const value = date || /* @__PURE__ */ new Date();
    return `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}`;
  }
  function locationText2(card) {
    if (!card.para) return "\u4F4D\u7F6E\u65E0\u6CD5\u5B9A\u4F4D";
    if (card.table) {
      return `\u8868\u683C ${card.table.table} \u7B2C ${card.table.row} \u884C\u7B2C ${card.table.col} \u5217`;
    }
    if (card.paraEnd && card.paraEnd !== card.para) return `\u7B2C ${card.para}\u2013${card.paraEnd} \u6BB5`;
    return `\u7B2C ${card.para} \u6BB5`;
  }
  function traceText(trace) {
    if (!trace || trace.state === "untraced") return "\u672A\u627E\u5230\u5BF9\u5E94\u6279\u6CE8,\u5F85\u4EBA\u5DE5\u786E\u8BA4";
    if (trace.state === "manual") {
      return `\u4EBA\u5DE5\u5173\u8054\u5230\u7B2C ${trace.matchedRoundIndex + 1} \u8F6E\u6279\u6CE8`;
    }
    if (trace.state === "continuing") {
      const base = `\u7B2C ${trace.matchedRoundIndex + 1} \u8F6E\u540C\u4E00\u5904\u4E5F\u6709\u6279\u6CE8`;
      return trace.duplicateNote ? `${base};${trace.duplicateNote}` : base;
    }
    return "\u672C\u8F6E\u65B0\u51FA\u73B0";
  }
  function positionText(cardKey, forward) {
    const pair = forward.get(cardKey);
    if (!pair) return "(\u65B0\u7248\u4F4D\u7F6E\u5F85\u786E\u8BA4)";
    const suffix = pair.manual ? "(\u4EBA\u5DE5\u5173\u8054)" : "";
    return `\u7B2C ${pair.toRoundIndex + 1} \u8F6E${suffix}`;
  }
  function buildReceipt(input) {
    const {
      fileName,
      date,
      cards = [],
      records = [],
      traces = {}
    } = input || {};
    const byKey = traces.byKey instanceof Map ? traces.byKey : /* @__PURE__ */ new Map();
    const pairs = Array.isArray(traces.pairs) ? traces.pairs : [];
    const recordMap = new Map(records.map((record) => [record.id, record]));
    const forward = new Map(pairs.map((pair) => [pair.fromKey, pair]));
    const counts = {
      revised: 0,
      partial: 0,
      declined: 0,
      discuss: 0,
      none: 0
    };
    let untraced = 0;
    let duplicates = 0;
    let declinedWithoutReason = 0;
    const lines = [
      "\u4FEE\u6539\u56DE\u6267",
      `\u6587\u4EF6:${fileName || "(\u672A\u9009\u62E9\u6587\u4EF6)"}`,
      `\u751F\u6210\u65F6\u95F4:${formatLocalDate(date)}`,
      "",
      "\u4E00\u3001\u9010\u6761\u5BF9\u7167"
    ];
    cards.forEach((card, index) => {
      const record = recordMap.get(card.key);
      const status = record && record.status ? record.status : "none";
      counts[status] = (counts[status] || 0) + 1;
      const trace = byKey.get(card.key) || { state: "untraced", matchedRoundIndex: -1 };
      if (trace.state === "untraced") untraced += 1;
      if (trace.duplicateNote) duplicates += 1;
      const note = record && typeof record.note === "string" ? record.note.trim() : "";
      if (status === "declined" && note === "") declinedWithoutReason += 1;
      lines.push("");
      lines.push(`\u7B2C ${index + 1} \u6761`);
      lines.push(`\u4F4D\u7F6E:${locationText2(card)}`);
      lines.push(`\u4FEE\u8BA2\u5F15\u6587:${card.excerpt || "(\u65E0\u6587\u5B57\u6458\u5F55)"}`);
      lines.push(`\u5904\u7406\u72B6\u6001:${status === "none" ? "\u672A\u586B\u5199" : statusLabel(status)}`);
      lines.push(`\u8BF4\u660E:${note || "(\u672A\u586B\u5199)"}`);
      lines.push(`\u8DE8\u8F6E\u89C2\u5BDF:${traceText(trace)}`);
      lines.push(`\u65B0\u7248\u4F4D\u7F6E:${positionText(card.key, forward)}`);
      if (trace.duplicateNote) lines.push(`\u63D0\u793A:${trace.duplicateNote}`);
    });
    const stats = {
      itemCount: cards.length,
      counts,
      untraced,
      duplicates,
      declinedWithoutReason
    };
    lines.push("");
    lines.push("\u4E8C\u3001\u7EDF\u8BA1");
    lines.push(`\u610F\u89C1\u6761\u6570:${stats.itemCount}`);
    lines.push(`\u5DF2\u4FEE\u6539:${counts.revised}`);
    lines.push(`\u90E8\u5206\u4FEE\u6539:${counts.partial}`);
    lines.push(`\u4E0D\u4FEE\u6539(\u9644\u7406\u7531):${counts.declined}`);
    lines.push(`\u5F85\u8BA8\u8BBA:${counts.discuss}`);
    lines.push(`\u672A\u586B\u5199:${counts.none}`);
    lines.push("");
    lines.push("\u4E09\u3001\u81EA\u67E5\u6E05\u5355");
    lines.push(`1. \u5171 ${stats.itemCount} \u6761\u610F\u89C1,\u672A\u586B\u5199 ${counts.none} \u6761\u3002`);
    lines.push(`2. \u4E0D\u4FEE\u6539\u7684 ${counts.declined} \u6761\u610F\u89C1\u4E2D,\u672A\u5199\u7406\u7531 ${declinedWithoutReason} \u6761,\u8BF7\u8865\u5199\u3002`);
    lines.push(`3. \u6682\u672A\u8FFD\u8E2A\u5230\u5BF9\u5E94\u6279\u6CE8\u7684\u610F\u89C1 ${untraced} \u6761,\u53D1\u9001\u524D\u8BF7\u4EBA\u5DE5\u786E\u8BA4\u3002`);
    lines.push(`4. \u4E0E\u66F4\u65E9\u8F6E\u6B21\u91CD\u590D\u7684\u610F\u89C1 ${duplicates} \u6761,\u8BF7\u786E\u8BA4\u662F\u5426\u4E3A\u8FFD\u95EE\u3002`);
    lines.push("5. \u8BF7\u5728\u53D1\u9001\u524D\u901A\u8BFB\u9010\u6761\u5BF9\u7167,\u786E\u8BA4\u8BF4\u660E\u4E0E\u7A3F\u4EF6\u539F\u6587\u4E00\u81F4\u3002");
    lines.push("6. \u4EA4\u4ED8\u524D\u5BFC\u51FA\u5907\u4EFD(\u542B docx \u5168\u6587),\u6062\u590D\u6F14\u7EC3\u540E\u518D\u6E05\u7406\u65E7\u5907\u4EFD\u3002");
    return { text: lines.join("\n"), stats };
  }

  // src/ui/receipt-view.js
  function createReceiptView(options) {
    const { root, getData } = options;
    const document2 = root.ownerDocument || globalThis.document;
    clear(root);
    root.classList.add("hg-receipt-panel");
    root.appendChild(element(document2, "h2", "hg-section-title", "\u4FEE\u6539\u56DE\u6267"));
    root.appendChild(element(
      document2,
      "p",
      "hg-hint",
      "\u56DE\u6267\u53EA\u4F7F\u7528\u4F60\u586B\u5199\u7684\u8BF4\u660E;\u672A\u586B\u5199\u7684\u6807\u300C(\u672A\u586B\u5199)\u300D,\u672A\u5173\u8054\u7684\u6807\u300C(\u65B0\u7248\u4F4D\u7F6E\u5F85\u786E\u8BA4)\u300D,\u624B\u52A8\u5173\u8054\u7684\u6807\u300C\u4EBA\u5DE5\u5173\u8054\u300D\u3002"
    ));
    const actions = element(document2, "div", "hg-receipt-actions");
    const generateButton = button(document2, "\u751F\u6210\u4FEE\u6539\u56DE\u6267", "hg-btn hg-btn-primary");
    const copyButton = button(document2, "\u590D\u5236", "hg-btn");
    const printButton = button(document2, "\u6253\u5370", "hg-btn");
    copyButton.disabled = true;
    printButton.disabled = true;
    actions.appendChild(generateButton);
    actions.appendChild(copyButton);
    actions.appendChild(printButton);
    root.appendChild(actions);
    const status = element(document2, "p", "hg-data-status", "");
    root.appendChild(status);
    const output = element(document2, "pre", "hg-receipt-body", "");
    output.hidden = true;
    root.appendChild(output);
    let current = "";
    function generate() {
      const data = typeof getData === "function" ? getData() : {};
      const result = buildReceipt(data);
      current = result.text;
      output.textContent = result.text;
      output.hidden = false;
      copyButton.disabled = false;
      printButton.disabled = false;
      status.classList.remove("is-error");
      status.textContent = `\u5DF2\u751F\u6210:${result.stats.itemCount} \u6761\u610F\u89C1\u3002`;
      return result;
    }
    async function copy() {
      if (!current) return;
      try {
        if (globalThis.navigator && globalThis.navigator.clipboard) {
          await globalThis.navigator.clipboard.writeText(current);
        } else {
          const helper = element(document2, "textarea", "hg-file-hidden");
          helper.value = current;
          document2.body.appendChild(helper);
          helper.select();
          document2.execCommand("copy");
          helper.remove();
        }
        status.classList.remove("is-error");
        status.textContent = "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002";
      } catch (error) {
        status.classList.add("is-error");
        status.textContent = "\u590D\u5236\u5931\u8D25,\u8BF7\u624B\u52A8\u9009\u4E2D\u56DE\u6267\u6587\u672C\u590D\u5236\u3002";
      }
    }
    generateButton.addEventListener("click", generate);
    copyButton.addEventListener("click", copy);
    printButton.addEventListener("click", () => {
      if (current && typeof globalThis.print === "function") globalThis.print();
    });
    return { generate };
  }

  // src/ui/hero-receipt.js
  var pad3 = (value) => String(value).padStart(2, "0");
  function serial(date) {
    return `NO. ${date.getFullYear()}${pad3(date.getMonth() + 1)}${pad3(date.getDate())}-01`;
  }
  function line(doc, label, value) {
    const row = element(doc, "div", "hg-rc-line");
    row.appendChild(element(doc, "span", "", label));
    row.appendChild(element(doc, "span", "leader"));
    row.appendChild(element(doc, "b", "", value));
    return row;
  }
  function createHeroReceipt(root) {
    if (!root) return { update() {
    } };
    const doc = root.ownerDocument || globalThis.document;
    clear(root);
    const card = element(doc, "div", "hg-rc");
    const top = element(doc, "div", "hg-rc-top");
    top.appendChild(element(doc, "b", "", "\u4FEE\u6539\u56DE\u6267"));
    top.appendChild(element(doc, "span", "", "\u56DE\u7A3F"));
    card.appendChild(top);
    const serialLine = element(doc, "div", "hg-rc-serial", "");
    card.appendChild(serialLine);
    const lines = element(doc, "div", "hg-rc-lines");
    card.appendChild(lines);
    card.appendChild(element(doc, "hr", "hg-rc-dash"));
    const extra = element(doc, "div", "hg-rc-extra");
    card.appendChild(extra);
    const bar = element(doc, "div", "hg-rc-bar");
    const left = element(doc, "div", "");
    left.appendChild(element(doc, "div", "hg-rc-barcode"));
    const small = element(doc, "small", "", "");
    left.appendChild(small);
    bar.appendChild(left);
    const stamp = element(doc, "div", "hg-rc-stamp", "\u672C\u5730\n\u5904\u7406");
    bar.appendChild(stamp);
    card.appendChild(bar);
    root.appendChild(card);
    function update(data) {
      const {
        fileName = "",
        date = /* @__PURE__ */ new Date(),
        total = 0,
        counts = {},
        linked = 0
      } = data || {};
      const day = `${date.getFullYear()}-${pad3(date.getMonth() + 1)}-${pad3(date.getDate())}`;
      serialLine.textContent = `${serial(date)} \xB7 ${fileName || "\u5C1A\u672A\u5BFC\u5165"}`;
      clear(lines);
      lines.appendChild(line(doc, "\u610F\u89C1", `${total} \u6761`));
      lines.appendChild(line(doc, "\u5DF2\u4FEE\u6539", `${counts.revised || 0} \u6761`));
      lines.appendChild(line(doc, "\u90E8\u5206\u4FEE\u6539", `${counts.partial || 0} \u6761`));
      lines.appendChild(line(doc, "\u4E0D\u4FEE\u6539(\u9644\u7406\u7531)", `${counts.declined || 0} \u6761`));
      lines.appendChild(line(doc, "\u5F85\u8BA8\u8BBA", `${counts.discuss || 0} \u6761`));
      lines.appendChild(line(doc, "\u672A\u586B\u5199", `${counts.none || 0} \u6761`));
      clear(extra);
      extra.appendChild(line(doc, "\u4EBA\u5DE5\u5173\u8054", `${linked || 0} \u6761`));
      small.textContent = `\u56DE\u7A3F \xB7 \u4FEE\u6539\u56DE\u6267 \xB7 ${day}`;
    }
    update({});
    return { update };
  }

  // src/ui/focus.js
  var KIND_TEXT2 = { comment: "\u6279\u6CE8", insert: "\u63D2\u5165", delete: "\u5220\u9664" };
  var KEY_STATUS = ["none", "revised", "partial", "declined", "discuss"];
  function locationText3(card) {
    if (card.para === 0) return "\u4F4D\u7F6E\u65E0\u6CD5\u5B9A\u4F4D";
    if (card.table) return `\u8868\u683C ${card.table.table} \u7B2C ${card.table.row} \u884C\u7B2C ${card.table.col} \u5217`;
    if (card.paraEnd && card.paraEnd !== card.para) return `\u7B2C ${card.para}\u2013${card.paraEnd} \u6BB5`;
    return `\u7B2C ${card.para} \u6BB5`;
  }
  function toMap(records) {
    if (records instanceof Map) return new Map(records);
    return new Map((records || []).map((record) => [record.id, record]));
  }
  function traceLine(trace) {
    if (!trace) return "\u6682\u672A\u8FFD\u8E2A\u5230\u5BF9\u5E94\u6279\u6CE8";
    if (trace.state === "continuing") return `\u4E0E\u7B2C ${trace.matchedRoundIndex + 1} \u8F6E\u6279\u6CE8\u76F8\u5173`;
    if (trace.state === "manual") return `\u4EBA\u5DE5\u5173\u8054\u5230\u7B2C ${trace.matchedRoundIndex + 1} \u8F6E\u6279\u6CE8`;
    if (trace.state === "new") return "\u672C\u8F6E\u65B0\u51FA\u73B0";
    return "\u6682\u672A\u8FFD\u8E2A\u5230\u5BF9\u5E94\u6279\u6CE8";
  }
  function createFocusView(options) {
    const { root, onSave, onLink } = options;
    if (!root) return { open() {
    }, close() {
    }, isOpen: () => false };
    const document2 = root.ownerDocument || globalThis.document;
    let session = null;
    let overlay = null;
    let els = null;
    let saveTimer = null;
    const currentCard = () => session ? session.cards[session.index] : null;
    function setSaveState(kind) {
      if (!els || !els.save) return;
      const text = { saved: "\u5DF2\u4FDD\u5B58", dirty: "\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539", saving: "\u4FDD\u5B58\u4E2D\u2026", failed: "\u672C\u6761\u8BB0\u5F55\u672A\u80FD\u4FDD\u5B58\u3002" };
      els.save.textContent = text[kind] || "";
      els.save.classList.toggle("is-error", kind === "failed");
    }
    function updateHint() {
      if (!session || !els || !els.hint) return;
      const status = session.draftStatus;
      const text = (session.draftNote || "").trim();
      if (needsReason(status) && text === "") {
        els.hint.textContent = "\u4E0D\u4FEE\u6539\u9700\u8981\u5199\u660E\u7406\u7531,\u8BF7\u5728\u8BF4\u660E\u91CC\u8865\u5199\u3002";
        els.hint.classList.add("is-warn");
      } else if (text === "" && status !== "none") {
        els.hint.textContent = "\u8BF4\u660E\u5C1A\u672A\u586B\u5199";
        els.hint.classList.remove("is-warn");
      } else {
        els.hint.textContent = "";
        els.hint.classList.remove("is-warn");
      }
    }
    function updateProgress() {
      if (!session || !els) return;
      let processed = 0;
      for (const card of session.cards) {
        const record = session.records.get(card.key);
        if (record && record.status && record.status !== "none") processed += 1;
      }
      const total = session.cards.length;
      els.count.textContent = `\u7B2C ${session.index + 1} / ${total} \u6761`;
      els.progressText.textContent = `\u5DF2\u5904\u7406 ${processed} / ${total} \xB7 \u672A\u586B\u5199 ${total - processed}`;
      els.fill.style.width = `${total ? Math.round(processed / total * 100) : 0}%`;
    }
    async function commit() {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      if (!session) return null;
      const card = currentCard();
      if (!card) return null;
      const draftStatus = session.draftStatus;
      const draftNote = session.draftNote;
      const previous = session.records.get(card.key);
      const prevStatus = previous && previous.status ? previous.status : "none";
      const prevNote = previous ? previous.note || "" : "";
      if (draftStatus === prevStatus && draftNote === prevNote) {
        session.dirty = false;
        setSaveState("saved");
        return previous || null;
      }
      session.dirty = false;
      setSaveState("saving");
      const saved = typeof onSave === "function" ? await onSave(card, draftStatus, draftNote) : null;
      if (!session) return saved;
      if (saved) {
        session.records.set(card.key, saved);
        if (currentCard() && currentCard().key === card.key) setSaveState("saved");
      } else {
        session.dirty = true;
        if (currentCard() && currentCard().key === card.key) setSaveState("failed");
      }
      updateProgress();
      return saved;
    }
    async function flush() {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      if (session && session.dirty) await commit();
    }
    function scheduleSave() {
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveTimer = null;
        if (session) commit();
      }, 700);
    }
    function setStatus(id) {
      if (!session) return;
      session.draftStatus = id;
      if (els && els.buttons) {
        for (const [key, btn] of els.buttons) {
          const on = key === id;
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", on ? "true" : "false");
        }
      }
      session.dirty = true;
      updateHint();
      commit();
    }
    function earlierCards(card) {
      const index = session.roundsCards.findIndex((round) => round.roundId === card.roundId);
      const out = [];
      session.roundsCards.forEach((round, position) => {
        if (position >= index) return;
        for (const item of round.cards) out.push({ position, card: item });
      });
      return out;
    }
    async function applyLink(card, targetKey) {
      if (!session) return;
      session.links = session.links.filter((link) => link.toKey !== card.key);
      if (targetKey) session.links.push({ fromKey: targetKey, toKey: card.key });
      if (typeof onLink === "function") await onLink(card, targetKey || null);
      if (!session) return;
      session.traces = traceRounds(session.roundsCards, { links: session.links });
      renderCurrent();
    }
    function buildQuotePanel(card) {
      const section = element(document2, "section", "hg-focus-quote");
      const meta = element(document2, "div", "hg-focus-meta");
      meta.appendChild(element(document2, "span", "hg-card-author", card.author || "\u5BFC\u5E08"));
      const kinds = card.kinds.map((kind) => KIND_TEXT2[kind] || kind).join(" \xB7 ");
      if (kinds) meta.appendChild(element(document2, "span", "hg-kind", kinds));
      meta.appendChild(element(document2, "span", "hg-card-loc", locationText3(card)));
      section.appendChild(meta);
      section.appendChild(element(document2, "div", "hg-focus-kicker", "\u5BFC\u5E08\u8BF4\u4E86\u4EC0\u4E48"));
      if (card.comments.length > 0) {
        for (const comment of card.comments) {
          const line2 = element(document2, "div", "hg-focus-said");
          line2.appendChild(element(document2, "span", "hg-focus-said-author", comment.author || "\u5BFC\u5E08"));
          line2.appendChild(element(document2, "span", "", comment.text || "(\u65E0\u6587\u5B57)"));
          if (comment.reply) line2.appendChild(element(document2, "span", "hg-tag", "\u56DE\u590D"));
          section.appendChild(line2);
        }
      } else if (card.quotes.length > 0) {
        for (const quote of card.quotes) {
          const line2 = element(document2, "div", "hg-focus-said");
          line2.appendChild(element(document2, "span", `hg-tag hg-tag-${quote.kind}`, KIND_TEXT2[quote.kind] || quote.kind));
          line2.appendChild(element(document2, "span", "", quote.text || "(\u65E0\u6587\u5B57)"));
          section.appendChild(line2);
        }
      } else {
        section.appendChild(element(document2, "p", "hg-muted-line", card.note || "\u6BB5\u843D\u6807\u8BB0\u4FEE\u8BA2"));
      }
      section.appendChild(element(document2, "div", "hg-focus-kicker", "\u8BF4\u7684\u662F\u54EA\u91CC"));
      const fallback = card.para === 0 ? "\u6B63\u6587\u4E2D\u627E\u4E0D\u5230\u5BF9\u5E94\u4F4D\u7F6E" : "(\u65E0\u6587\u5B57\u6458\u5F55)";
      section.appendChild(element(document2, "blockquote", "hg-focus-excerpt", card.excerpt || card.note || fallback));
      const traceBox = element(document2, "div", "hg-focus-trace");
      traceBox.appendChild(element(document2, "div", "hg-block-title", "\u65B0\u7248\u8BC1\u636E"));
      const trace = session.traces && session.traces.byKey ? session.traces.byKey.get(card.key) : null;
      traceBox.appendChild(element(document2, "p", "hg-muted-line", traceLine(trace)));
      if (trace && trace.duplicateNote) {
        traceBox.appendChild(element(document2, "p", "hg-trace-note", trace.duplicateNote));
      }
      for (const item of timelineFor(card.key, session.roundsCards)) {
        traceBox.appendChild(element(
          document2,
          "p",
          "hg-timeline-line",
          `\u7B2C ${item.roundIndex + 1} \u8F6E \xB7 ${item.card.excerpt || "(\u65E0\u6587\u5B57\u6458\u5F55)"}`
        ));
      }
      const earlier = earlierCards(card);
      if (earlier.length > 0) {
        const picker = element(document2, "select", "hg-select hg-link-select");
        picker.appendChild(option(document2, "", "\u4EBA\u5DE5\u5173\u8054:\u4E0D\u5173\u8054", false));
        const existing = session.links.find((link) => link.toKey === card.key);
        const currentFrom = existing ? existing.fromKey : "";
        for (const item of earlier) {
          const excerpt = item.card.excerpt || "\u65E0\u6458\u5F55";
          picker.appendChild(option(
            document2,
            item.card.key,
            `\u7B2C ${item.position + 1} \u8F6E \xB7 ${excerpt.slice(0, 18)}`,
            item.card.key === currentFrom
          ));
        }
        picker.value = currentFrom;
        picker.addEventListener("change", () => {
          applyLink(card, picker.value || null);
        });
        traceBox.appendChild(picker);
      }
      section.appendChild(traceBox);
      return section;
    }
    function buildHandlePanel(card) {
      const section = element(document2, "section", "hg-focus-handle");
      section.appendChild(element(document2, "div", "hg-focus-kicker", "\u6211\u600E\u4E48\u5904\u7406"));
      const statuses = element(document2, "div", "hg-focus-statuses");
      const buttons = /* @__PURE__ */ new Map();
      const entries = [{ id: "none", label: NO_RECORD_LABEL }].concat(RECORD_STATUSES);
      for (const item of entries) {
        const btn = button(document2, item.label, `hg-focus-status hg-status-${item.id}`);
        const on = item.id === session.draftStatus;
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.addEventListener("click", () => setStatus(item.id));
        buttons.set(item.id, btn);
        statuses.appendChild(btn);
      }
      section.appendChild(statuses);
      const hint = element(document2, "p", "hg-focus-hint", "");
      section.appendChild(hint);
      const note = element(document2, "textarea", "hg-focus-note");
      note.rows = 8;
      note.placeholder = "\u5199\u7ED9\u81EA\u5DF1\u770B\u7684\u5904\u7406\u8BF4\u660E(\u751F\u6210\u56DE\u6267\u65F6\u539F\u6837\u4F7F\u7528)";
      note.value = session.draftNote;
      note.addEventListener("input", () => {
        if (!session) return;
        session.draftNote = note.value;
        session.dirty = true;
        updateHint();
        setSaveState("dirty");
        scheduleSave();
      });
      note.addEventListener("blur", () => {
        if (session && session.dirty) commit();
      });
      section.appendChild(note);
      section.appendChild(element(
        document2,
        "p",
        "hg-focus-hint",
        "1 \u5DF2\u4FEE\u6539 \xB7 2 \u90E8\u5206\u4FEE\u6539 \xB7 3 \u4E0D\u4FEE\u6539(\u9644\u7406\u7531) \xB7 4 \u5F85\u8BA8\u8BBA \xB7 0 \u672A\u586B\u5199 \xB7 \u2190 \u2192 \u5207\u6362 \xB7 Esc \u9000\u51FA"
      ));
      els.hint = hint;
      els.buttons = buttons;
      updateHint();
      return section;
    }
    function renderCurrent() {
      if (!session || !els) return;
      const card = currentCard();
      if (!card) return;
      clear(els.body);
      els.body.appendChild(buildQuotePanel(card));
      els.body.appendChild(buildHandlePanel(card));
      els.body.scrollTop = 0;
      els.msg.textContent = "";
      setSaveState("saved");
      updateProgress();
    }
    function loadDraft() {
      const card = currentCard();
      const record = card ? session.records.get(card.key) : null;
      session.draftStatus = record && record.status ? record.status : "none";
      session.draftNote = record ? record.note || "" : "";
      session.dirty = false;
    }
    async function go(delta) {
      if (!session) return;
      await flush();
      if (!session) return;
      const total = session.cards.length;
      session.index = (session.index + delta + total) % total;
      loadDraft();
      renderCurrent();
    }
    async function goUnhandled() {
      if (!session) return;
      await flush();
      if (!session) return;
      const total = session.cards.length;
      for (let step = 1; step <= total; step += 1) {
        const index = (session.index + step) % total;
        const card = session.cards[index];
        const record = session.records.get(card.key);
        if (!record || !record.status || record.status === "none") {
          session.index = index;
          loadDraft();
          renderCurrent();
          return;
        }
      }
      els.msg.textContent = "\u672C\u8F6E\u5DF2\u6CA1\u6709\u672A\u586B\u5199\u7684\u610F\u89C1\u3002";
    }
    function onKeyDown(event) {
      if (!session) return;
      const target = event.target;
      const typing = Boolean(target && (target.tagName === "TEXTAREA" || target.tagName === "INPUT" || target.tagName === "SELECT" || target.isContentEditable));
      if (event.key === "Escape") {
        event.preventDefault();
        if (typing && target.blur) target.blur();
        close();
        return;
      }
      if (typing) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
      } else if (event.key >= "0" && event.key <= "4") {
        event.preventDefault();
        setStatus(KEY_STATUS[Number(event.key)]);
      }
    }
    function buildOverlay() {
      clear(root);
      overlay = element(document2, "div", "hg-focus");
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "\u6C89\u6D78\u5904\u7406");
      overlay.addEventListener("mousedown", (event) => {
        if (event.target === overlay) close();
      });
      const sheet = element(document2, "div", "hg-focus-sheet");
      sheet.tabIndex = -1;
      const bar = element(document2, "header", "hg-focus-bar");
      const title = element(document2, "div", "hg-focus-title", "\u6C89\u6D78\u5904\u7406");
      const count = element(document2, "span", "hg-focus-count", "");
      title.appendChild(count);
      bar.appendChild(title);
      const progress = element(document2, "div", "hg-focus-progress");
      const fill = element(document2, "div", "hg-focus-progress-fill");
      progress.appendChild(fill);
      bar.appendChild(progress);
      const progressText = element(document2, "span", "hg-focus-progress-text", "");
      bar.appendChild(progressText);
      const closeBtn = button(document2, "\u9000\u51FA (Esc)", "hg-btn hg-btn-sm hg-btn-out");
      closeBtn.addEventListener("click", () => close());
      bar.appendChild(closeBtn);
      sheet.appendChild(bar);
      const body = element(document2, "div", "hg-focus-body");
      sheet.appendChild(body);
      const foot = element(document2, "footer", "hg-focus-foot");
      const prev = button(document2, "\u2190 \u4E0A\u4E00\u6761", "hg-btn hg-btn-sm hg-btn-out");
      prev.addEventListener("click", () => go(-1));
      const next = button(document2, "\u4E0B\u4E00\u6761 \u2192", "hg-btn hg-btn-sm hg-btn-out");
      next.addEventListener("click", () => go(1));
      const unhandled = button(document2, "\u4E0B\u4E00\u6761\u672A\u586B\u5199", "hg-btn hg-btn-sm");
      unhandled.addEventListener("click", () => goUnhandled());
      foot.appendChild(prev);
      foot.appendChild(next);
      foot.appendChild(unhandled);
      const msg = element(document2, "span", "hg-focus-msg", "");
      foot.appendChild(msg);
      const save = element(document2, "span", "hg-focus-save", "");
      foot.appendChild(save);
      sheet.appendChild(foot);
      overlay.appendChild(sheet);
      root.appendChild(overlay);
      els = { sheet, body, count, fill, progressText, save, msg, hint: null, buttons: null };
    }
    function open(context) {
      if (!context || !Array.isArray(context.cards) || context.cards.length === 0) return;
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      document2.removeEventListener("keydown", onKeyDown, true);
      const records = toMap(context.records);
      const links = Array.isArray(context.links) ? context.links.slice() : [];
      let index = 0;
      if (context.startKey) {
        const found = context.cards.findIndex((card) => card.key === context.startKey);
        if (found >= 0) index = found;
      } else {
        const firstUnhandled = context.cards.findIndex((card) => {
          const record = records.get(card.key);
          return !record || !record.status || record.status === "none";
        });
        if (firstUnhandled >= 0) index = firstUnhandled;
      }
      session = {
        cards: context.cards,
        records,
        traces: context.traces || { byKey: /* @__PURE__ */ new Map(), pairs: [] },
        links,
        roundsCards: context.roundsCards || [],
        index,
        draftStatus: "none",
        draftNote: "",
        dirty: false
      };
      buildOverlay();
      loadDraft();
      renderCurrent();
      document2.addEventListener("keydown", onKeyDown, true);
      if (els.sheet && typeof els.sheet.focus === "function") els.sheet.focus();
    }
    async function close() {
      if (!session) return;
      await flush();
      document2.removeEventListener("keydown", onKeyDown, true);
      session = null;
      els = null;
      overlay = null;
      clear(root);
    }
    return { open, close, isOpen: () => Boolean(session) };
  }

  // src/ui/guide.js
  var GUIDE_KEY = "guide";
  var GUIDE_STEPS = [
    { title: "\u5BFC\u5165 docx", detail: "\u628A\u6BCF\u4E00\u8F6E\u5BFC\u5E08\u8FD4\u7A3F\u62D6\u8FDB\u6765,\u53EF\u4E00\u6B21\u591A\u9009,\u987A\u5E8F\u5373\u8F6E\u6B21\u987A\u5E8F\u3002" },
    { title: "\u9010\u6761\u8BB0\u5F55\u5904\u7406", detail: "\u5728\u53F3\u680F\u5361\u7247\u5199\u4E0B\u5904\u7406\u72B6\u6001\u4E0E\u8BF4\u660E;\u9009\u300C\u4E0D\u4FEE\u6539\u300D\u65F6\u5199\u660E\u7406\u7531\u3002" },
    { title: "\u751F\u6210\u56DE\u6267\u4E0E\u5907\u4EFD", detail: "\u751F\u6210\u300A\u4FEE\u6539\u56DE\u6267\u300B,\u5BFC\u51FA\u5907\u4EFD,\u5E76\u6F14\u7EC3\u4E00\u6B21\u6062\u590D\u3002" }
  ];
  function writeError3(error) {
    const detail = error && error.message ? error.message : String(error);
    const wrapped = new Error(`\u4FDD\u5B58\u5F15\u5BFC\u72B6\u6001\u5931\u8D25:${detail}`);
    wrapped.code = "STORE_WRITE_FAILED";
    wrapped.cause = error;
    return wrapped;
  }
  function createGuideStore(backend) {
    async function load() {
      const row = await backend.get("settings", GUIDE_KEY);
      return { dismissed: Boolean(row && row.dismissed) };
    }
    async function save(next) {
      const record = { key: GUIDE_KEY, dismissed: Boolean(next && next.dismissed) };
      try {
        await backend.put("settings", record);
      } catch (error) {
        throw writeError3(error);
      }
      return { dismissed: record.dismissed };
    }
    return { load, save };
  }
  function createGuideView(options) {
    const { root, onDismiss } = options;
    const document2 = root.ownerDocument || globalThis.document;
    clear(root);
    root.classList.add("hg-guide");
    const card = element(document2, "div", "hg-guide-card");
    const head = element(document2, "div", "hg-guide-head");
    head.appendChild(element(document2, "h2", "hg-guide-title", "\u4E09\u6B65\u4E0A\u624B"));
    const close = button(document2, "\u9690\u85CF\u5F15\u5BFC", "hg-btn hg-btn-sm hg-guide-close");
    close.addEventListener("click", () => {
      root.hidden = true;
      if (typeof onDismiss === "function") onDismiss();
    });
    head.appendChild(close);
    card.appendChild(head);
    const list = element(document2, "ol", "hg-guide-steps");
    GUIDE_STEPS.forEach((step) => {
      const item = element(document2, "li", "hg-guide-step");
      item.appendChild(element(document2, "div", "hg-guide-step-title", step.title));
      item.appendChild(element(document2, "div", "hg-guide-step-detail", step.detail));
      list.appendChild(item);
    });
    card.appendChild(list);
    root.appendChild(card);
    root.hidden = false;
    return {
      hide() {
        root.hidden = true;
      }
    };
  }
  function createGuideController(options) {
    const { root, store, toggle, onError } = options;
    let view = null;
    let dismissed = true;
    function syncToggle() {
      if (!toggle) return;
      toggle.textContent = dismissed ? "\u4E09\u6B65\u4E0A\u624B" : "\u6536\u8D77\u5F15\u5BFC";
      toggle.setAttribute("aria-expanded", dismissed ? "false" : "true");
    }
    async function persist(nextDismissed) {
      dismissed = Boolean(nextDismissed);
      root.hidden = dismissed;
      syncToggle();
      try {
        await store.save({ dismissed });
      } catch (error) {
        if (typeof onError === "function") onError(error);
      }
    }
    function ensureView() {
      if (view) return;
      view = createGuideView({
        root,
        onDismiss: () => {
          persist(true);
        }
      });
    }
    async function init() {
      let status = { dismissed: false };
      try {
        status = await store.load();
      } catch (error) {
        if (typeof onError === "function") onError(error);
      }
      dismissed = Boolean(status && status.dismissed);
      root.hidden = dismissed;
      if (!dismissed) ensureView();
      syncToggle();
    }
    async function toggleGuide() {
      if (dismissed) {
        ensureView();
        root.hidden = false;
        await persist(false);
      } else {
        await persist(true);
      }
    }
    if (toggle) toggle.addEventListener("click", () => {
      toggleGuide();
    });
    return { init, toggle: toggleGuide, isDismissed: () => dismissed };
  }

  // src/ui/sample-data.js
  var SAMPLE_ROUNDS = [
    { fileName: "r1.docx", base64: "UEsDBBQAAAAAAABAgV1asfrwtQMAALUDAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbDw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04IiBzdGFuZGFsb25lPSJ5ZXMiPz4KPFR5cGVzIHhtbG5zPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvcGFja2FnZS8yMDA2L2NvbnRlbnQtdHlwZXMiPjxEZWZhdWx0IEV4dGVuc2lvbj0icmVscyIgQ29udGVudFR5cGU9ImFwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1wYWNrYWdlLnJlbGF0aW9uc2hpcHMreG1sIi8+PERlZmF1bHQgRXh0ZW5zaW9uPSJ4bWwiIENvbnRlbnRUeXBlPSJhcHBsaWNhdGlvbi94bWwiLz48T3ZlcnJpZGUgUGFydE5hbWU9Ii93b3JkL2RvY3VtZW50LnhtbCIgQ29udGVudFR5cGU9ImFwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1vZmZpY2Vkb2N1bWVudC53b3JkcHJvY2Vzc2luZ21sLmRvY3VtZW50Lm1haW4reG1sIi8+PE92ZXJyaWRlIFBhcnROYW1lPSIvd29yZC9zdHlsZXMueG1sIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLW9mZmljZWRvY3VtZW50LndvcmRwcm9jZXNzaW5nbWwuc3R5bGVzK3htbCIvPjxPdmVycmlkZSBQYXJ0TmFtZT0iL2RvY1Byb3BzL2NvcmUueG1sIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLXBhY2thZ2UuY29yZS1wcm9wZXJ0aWVzK3htbCIvPjxPdmVycmlkZSBQYXJ0TmFtZT0iL3dvcmQvY29tbWVudHMueG1sIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLW9mZmljZWRvY3VtZW50LndvcmRwcm9jZXNzaW5nbWwuY29tbWVudHMreG1sIi8+PE92ZXJyaWRlIFBhcnROYW1lPSIvd29yZC9jb21tZW50c0V4dGVuZGVkLnhtbCIgQ29udGVudFR5cGU9ImFwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1vZmZpY2Vkb2N1bWVudC53b3JkcHJvY2Vzc2luZ21sLmNvbW1lbnRzRXh0ZW5kZWQreG1sIi8+PC9UeXBlcz5QSwMEFAAAAAAAAECBXXyMnre7AQAAuwEAAAsAAABfcmVscy8ucmVsczw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04IiBzdGFuZGFsb25lPSJ5ZXMiPz4KPFJlbGF0aW9uc2hpcHMgeG1sbnM9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy9wYWNrYWdlLzIwMDYvcmVsYXRpb25zaGlwcyI+PFJlbGF0aW9uc2hpcCBJZD0icklkMSIgVHlwZT0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL29mZmljZURvY3VtZW50LzIwMDYvcmVsYXRpb25zaGlwcy9vZmZpY2VEb2N1bWVudCIgVGFyZ2V0PSJ3b3JkL2RvY3VtZW50LnhtbCIvPjxSZWxhdGlvbnNoaXAgSWQ9InJJZDIiIFR5cGU9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy9wYWNrYWdlLzIwMDYvcmVsYXRpb25zaGlwcy9tZXRhZGF0YS9jb3JlLXByb3BlcnRpZXMiIFRhcmdldD0iZG9jUHJvcHMvY29yZS54bWwiLz48L1JlbGF0aW9uc2hpcHM+UEsDBBQAAAAAAABAgV2FHql8nCgAAJwoAAARAAAAd29yZC9kb2N1bWVudC54bWw8P3htbCB2ZXJzaW9uPSIxLjAiIGVuY29kaW5nPSJVVEYtOCIgc3RhbmRhbG9uZT0ieWVzIj8+Cjx3OmRvY3VtZW50IHhtbG5zOnc9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy93b3JkcHJvY2Vzc2luZ21sLzIwMDYvbWFpbiIgeG1sbnM6cj0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL29mZmljZURvY3VtZW50LzIwMDYvcmVsYXRpb25zaGlwcyIgeG1sbnM6bT0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL29mZmljZURvY3VtZW50LzIwMDYvbWF0aCIgeG1sbnM6dzE0PSJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL29mZmljZS93b3JkLzIwMTAvd29yZG1sIiB4bWxuczp3MTU9Imh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vb2ZmaWNlL3dvcmQvMjAxMi93b3JkbWwiPjx3OmJvZHk+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJUaXRsZSIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWwj+Wei+WtteWMlueusea4qeW6puaOp+WItijomZrmnoQpPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJIZWFkaW5nMSIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuaRmOimgTwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPumSiOWvueWwj+Wei+WtteWMlueusea4qeW6puazouWKqDwvdzp0PjwvdzpyPjx3OmRlbCB3OmlkPSIxMiIgdzphdXRob3I9IuWvvOW4iCIgdzpkYXRlPSIyMDI2LTExLTAzVDEwOjAwOjAwWiI+PHc6cj48dzpkZWxUZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiPui+g+WkpzwvdzpkZWxUZXh0PjwvdzpyPjwvdzpkZWw+PHc6aW5zIHc6aWQ9IjEzIiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMDNUMTA6MDE6MDBaIj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+6LaF6L+HIMKxMSDihIM8L3c6dD48L3c6cj48L3c6aW5zPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7nmoTpl67popgs6K6+6K6h5LqG5LiA56eN5Z+65LqOIFBJRCDmuKnluqbmjqfliLblmag8L3c6dD48L3c6cj48dzppbnMgdzppZD0iMTEiIHc6YXV0aG9yPSLlr7zluIgiIHc6ZGF0ZT0iMjAyNi0xMS0wM1QxMDowMjowMFoiPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4o55uu5qCH5rip5bqmIDM3Ljgg4oSDKTwvdzp0PjwvdzpyPjwvdzppbnM+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPueahOWKoOeDreaOp+WItuezu+e7n+OAguagt+acuuWcqOiuvuWumua4qeW6pumZhOi/keS7jeWtmOWcqOazouWKqCzkvYbmlbTkvZPnu5PmnoTnroDljZXjgIHmiJDmnKzovoPkvY7jgII8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7mnKzmlofov5vkuIDmraXnu5nlh7rmuKnmjqfmlrnmoYjnmoTlrp7njrDnu4boioLjgILmjqfliLblmajku6XljZXniYfmnLrkuLrmoLjlv4Ms6YWN5ZCI54Ot5pWP55S16Zi75LiO5Zu65oCB57un55S15Zmo5a6M5oiQ5rip5bqm6YeH6ZuG5ZKM5Yqg54Ot6YCa5patLOaVtOacuueJqeaWmeaIkOacrOaOp+WItuWcqOi+g+S9juawtOW5s+OAguWcqCAyNSBX44CBNDAgV+OAgTYwIFcg5LiJ5qGj5Yqg54Ot5Yqf546H5LiL5YiG5Yir6L+b6KGM56m66L295LiO5ruh6L296K+V6aqMLOiusOW9leWNh+a4qeabsue6v+OAgei2heiwg+mHj+S4jueos+aAgeazouWKqOOAgue7k+aenOihqOaYjizor6U8L3c6dD48L3c6cj48dzpjb21tZW50UmFuZ2VTdGFydCB3OmlkPSIyIi8+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuS9juaIkOacrOa4qeaOpzwvdzp0PjwvdzpyPjx3OmNvbW1lbnRSYW5nZUVuZCB3OmlkPSIyIi8+PHc6cj48dzpyUHI+PHc6clN0eWxlIHc6dmFsPSJDb21tZW50UmVmZXJlbmNlIi8+PC93OnJQcj48dzpjb21tZW50UmVmZXJlbmNlIHc6aWQ9IjIiLz48L3c6cj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5pa55qGI5Zyo5bCP5Z6L5a215YyW566x5YaFPC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlU3RhcnQgdzppZD0iMSIvPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7mjqfliLbmlYjmnpzovoPlpb08L3c6dD48L3c6cj48dzpjb21tZW50UmFuZ2VFbmQgdzppZD0iMSIvPjx3OnI+PHc6clByPjx3OnJTdHlsZSB3OnZhbD0iQ29tbWVudFJlZmVyZW5jZSIvPjwvdzpyUHI+PHc6Y29tbWVudFJlZmVyZW5jZSB3OmlkPSIxIi8+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPizog73lpJ/mu6HotrPlrbXljJbliY3mnJ/lr7nmuKnluqbnqLPlrprmgKfnmoTln7rmnKzopoHmsYLjgII8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnBQcj48dzpwU3R5bGUgdzp2YWw9IkhlYWRpbmcxIi8+PC93OnBQcj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+MSDlvJXoqIA8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7lrbXljJbmuKnluqblr7nog5rog47lj5HogrLoh7PlhbPph43opoEs5bey5pyJ56CU56m25a+55a215YyW566x54Ot546v5aKD6L+b6KGM5LqG5bu65qih5LiO5Lu/55yfPC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlU3RhcnQgdzppZD0iMyIvPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj5bMV08L3c6dD48L3c6cj48dzpjb21tZW50UmFuZ2VFbmQgdzppZD0iMyIvPjx3OnI+PHc6clByPjx3OnJTdHlsZSB3OnZhbD0iQ29tbWVudFJlZmVyZW5jZSIvPjwvdzpyUHI+PHc6Y29tbWVudFJlZmVyZW5jZSB3OmlkPSIzIi8+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuOAgjwvdzp0PjwvdzpyPjx3OmRlbCB3OmlkPSIxNCIgdzphdXRob3I9IuWvvOW4iCIgdzpkYXRlPSIyMDI2LTExLTAzVDEwOjAzOjAwWiI+PHc6cj48dzpkZWxUZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiPumDqOWIhuW3peS9nOi/m+S4gOatpeavlOi+g+S6huW8gOWFs+aOp+WItuOAgVBJRCDmjqfliLbkuI7mqKHns4rmjqfliLbnmoTlt67lvIJbMi0zXeOAgjwvdzpkZWxUZXh0PjwvdzpyPjwvdzpkZWw+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuacrOaWh+WcqOS4iui/sOW3peS9nOWfuuehgOS4iizpkojlr7nlsI/lnovlrbXljJbnrrHnu5nlh7rkuIDnp43kvY7miJDmnKzmuKnmjqflrp7njrDjgII8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnBQcj48dzpwU3R5bGUgdzp2YWw9IkhlYWRpbmcxIi8+PC93OnBQcj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+MiDmlrnms5U8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnBQcj48dzpwU3R5bGUgdzp2YWw9IkhlYWRpbmcyIi8+PC93OnBQcj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+Mi4xIOa4qeW6puaooeWeizwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPueDreW5s+ihoeWIhuaekOS7peeuseS9k+S4uuaOp+WItuWvueixoSzlv73nlaXnrrHlo4Hlr7zng63kuI7nqbrmsJTlr7nmtYHlvJXotbfnmoTmrKHopoHmjZ/lpLFbNF3jgII8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OmNvbW1lbnRSYW5nZVN0YXJ0IHc6aWQ9IjQiLz48bTpvTWF0aFBhcmE+PG06b01hdGg+PG06cj48bTp0IHhtbDpzcGFjZT0icHJlc2VydmUiPkMgZFQvZHQgPSBQIOKIkiBoKFQg4oiSIFTiiJ4pPC9tOnQ+PC9tOnI+PC9tOm9NYXRoPjwvbTpvTWF0aFBhcmE+PHc6Y29tbWVudFJhbmdlRW5kIHc6aWQ9IjQiLz48dzpyPjx3OnJQcj48dzpyU3R5bGUgdzp2YWw9IkNvbW1lbnRSZWZlcmVuY2UiLz48L3c6clByPjx3OmNvbW1lbnRSZWZlcmVuY2UgdzppZD0iNCIvPjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuW8j+S4rSxDIOS4uueDreWuuSxQIOS4uuWKoOeDreWKn+eOhyxoIOS4uuaNoueDreezu+aVsCxU4oieIOS4uueOr+Wig+a4qeW6puOAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cFByPjx3OnBTdHlsZSB3OnZhbD0iSGVhZGluZzIiLz48L3c6cFByPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4yLjIg5o6n5Yi2562W55WlPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5Li66YG/5YWN5Yqg54Ot5Zmo6ZW/5pe26Ze05ruh5Yqf546H6L+Q6KGMLOaOp+WItuWZqOWvuei+k+WHuuWNoOepuuavlOiuvue9rjwvdzp0PjwvdzpyPjx3OmNvbW1lbnRSYW5nZVN0YXJ0IHc6aWQ9IjUiLz48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+6L6T5Ye66ZmQ5bmFPC93OnQ+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPizkuIrpmZDkuLogODUl44CCPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5b2T5rWL6YeP5rip5bqm6LaF6L+H6K6+5a6a5YC8IDEuNSDihIMg5pe2LOaOp+WItuWZqOWwhuWKoOeDrei+k+WHuuinhuS4uuWFs+mXrTwvdzp0PjwvdzpyPjx3OmNvbW1lbnRSYW5nZUVuZCB3OmlkPSI1Ii8+PHc6cj48dzpyUHI+PHc6clN0eWxlIHc6dmFsPSJDb21tZW50UmVmZXJlbmNlIi8+PC93OnJQcj48dzpjb21tZW50UmVmZXJlbmNlIHc6aWQ9IjUiLz48L3c6cj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+LOebtOiHs+a4qeW6puWbnuiQveWIsOiuvuWumuWAvOS7peS4i+OAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cFByPjx3OnBTdHlsZSB3OnZhbD0iSGVhZGluZzEiLz48L3c6cFByPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4zIOe7k+aenDwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWcqCA0MCBXIOWKoOeDreWKn+eOh+S4iyznrrHlhoXmuKnluqbnmoTotoXosIPph4/kuI3otoXov4cgMSDihIMs56iz5a6a5ZCO5rOi5Yqo5bCP5LqOIMKxMC4yIOKEg+OAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cFByPjx3OnBTdHlsZSB3OnZhbD0iQ2FwdGlvbiIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuihqCAxIOS4jeWQjOWKoOeDreWKn+eOh+S4i+eahOaAp+iDveWvueavlDwvdzp0PjwvdzpyPjwvdzpwPjx3OnRibD48dzp0YmxQcj48dzp0YmxXIHc6dz0iMCIgdzp0eXBlPSJhdXRvIi8+PHc6dGJsQm9yZGVycz48dzp0b3Agdzp2YWw9InNpbmdsZSIgdzpzej0iOCIgdzpzcGFjZT0iMCIgdzpjb2xvcj0iMDAwMDAwIi8+PHc6bGVmdCB3OnZhbD0ibmlsIi8+PHc6Ym90dG9tIHc6dmFsPSJzaW5nbGUiIHc6c3o9IjgiIHc6c3BhY2U9IjAiIHc6Y29sb3I9IjAwMDAwMCIvPjx3OnJpZ2h0IHc6dmFsPSJuaWwiLz48dzppbnNpZGVIIHc6dmFsPSJuaWwiLz48dzppbnNpZGVWIHc6dmFsPSJuaWwiLz48L3c6dGJsQm9yZGVycz48L3c6dGJsUHI+PHc6dGJsR3JpZD48dzpncmlkQ29sIHc6dz0iMzAwMCIvPjx3OmdyaWRDb2wgdzp3PSIzMDAwIi8+PHc6Z3JpZENvbCB3Onc9IjMwMDAiLz48L3c6dGJsR3JpZD48dzp0cj48dzp0Yz48dzp0Y1ByPjx3OnRjVyB3Onc9IjMwMDAiIHc6dHlwZT0iZHhhIi8+PHc6dGNCb3JkZXJzPjx3OmJvdHRvbSB3OnZhbD0ic2luZ2xlIiB3OnN6PSI4IiB3OnNwYWNlPSIwIiB3OmNvbG9yPSIwMDAwMDAiLz48L3c6dGNCb3JkZXJzPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnJQcj48dzpiLz48L3c6clByPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5Yqg54Ot5Yqf546HL1c8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnRjQm9yZGVycz48dzpib3R0b20gdzp2YWw9InNpbmdsZSIgdzpzej0iOCIgdzpzcGFjZT0iMCIgdzpjb2xvcj0iMDAwMDAwIi8+PC93OnRjQm9yZGVycz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzpyUHI+PHc6Yi8+PC93OnJQcj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWNh+a4qeaXtumXtC9taW48L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnRjQm9yZGVycz48dzpib3R0b20gdzp2YWw9InNpbmdsZSIgdzpzej0iOCIgdzpzcGFjZT0iMCIgdzpjb2xvcj0iMDAwMDAwIi8+PC93OnRjQm9yZGVycz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzpyUHI+PHc6Yi8+PC93OnJQcj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPui2heiwg+mHjy/ihIM8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PC93OnRyPjx3OnRyPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjI1PC93OnQ+PC93OnI+PC93OnA+PC93OnRjPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjUyPC93OnQ+PC93OnI+PC93OnA+PC93OnRjPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjAuNDwvdzp0PjwvdzpyPjwvdzpwPjwvdzp0Yz48L3c6dHI+PHc6dHI+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+NDA8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpjb21tZW50UmFuZ2VTdGFydCB3OmlkPSI2Ii8+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjM0PC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlRW5kIHc6aWQ9IjYiLz48dzpyPjx3OnJQcj48dzpyU3R5bGUgdzp2YWw9IkNvbW1lbnRSZWZlcmVuY2UiLz48L3c6clByPjx3OmNvbW1lbnRSZWZlcmVuY2UgdzppZD0iNiIvPjwvdzpyPjwvdzpwPjwvdzp0Yz48dzp0Yz48dzp0Y1ByPjx3OnRjVyB3Onc9IjMwMDAiIHc6dHlwZT0iZHhhIi8+PHc6dkFsaWduIHc6dmFsPSJjZW50ZXIiLz48L3c6dGNQcj48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4wLjk8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PC93OnRyPjx3OnRyPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjYwPC93OnQ+PC93OnI+PC93OnA+PC93OnRjPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjI3PC93OnQ+PC93OnI+PC93OnA+PC93OnRjPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjEuODwvdzp0PjwvdzpyPjwvdzpwPjwvdzp0Yz48L3c6dHI+PC93OnRibD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7nlLHooaggMSDlj6/nn6U8L3c6dD48L3c6cj48dzpjb21tZW50UmFuZ2VTdGFydCB3OmlkPSI3Ii8+PHc6aW5zIHc6aWQ9IjE1IiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMDNUMTA6MDQ6MDBaIj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+KOavj+aho+mHjeWkjSAzIOasoSzlj5blnYflgLwpPC93OnQ+PC93OnI+PC93Omlucz48dzpjb21tZW50UmFuZ2VFbmQgdzppZD0iNyIvPjx3OnI+PHc6clByPjx3OnJTdHlsZSB3OnZhbD0iQ29tbWVudFJlZmVyZW5jZSIvPjwvdzpyUHI+PHc6Y29tbWVudFJlZmVyZW5jZSB3OmlkPSI3Ii8+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPizpmo/nnYDliqDng63lip/njofmj5Dpq5gs5Y2H5rip5pe26Ze057yp55+tLOS9hui2heiwg+mHj+maj+S5i+WinuWkp+OAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWbviAxKOatpOWkhOS4uuekuuaEjyzomZrmnoQpPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJIZWFkaW5nMSIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjQg57uT6K66PC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5pys5paH6K6+6K6h55qE5bCP5Z6L5a215YyW566x5rip5o6n57O757uf5ZyoIDI14oCTNjAgVyDojIPlm7TlhoXlj6/lsIbmuKnluqbnqLPlrprlnKjorr7lrprlgLzpmYTov5HjgILlj5flrp7pqozmnaHku7bpmZDliLYs57uT6K665LuF6YCC55So5LqO56m66L295bel5Ya144CCPC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlU3RhcnQgdzppZD0iOSIvPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7lkI7nu63lt6XkvZzlsIbnoJTnqbbmub/luqbogKblkIjmjqfliLbkuI7mlq3nlLXkv53muKk8L3c6dD48L3c6cj48dzpjb21tZW50UmFuZ2VFbmQgdzppZD0iOSIvPjx3OnI+PHc6clByPjx3OnJTdHlsZSB3OnZhbD0iQ29tbWVudFJlZmVyZW5jZSIvPjwvdzpyUHI+PHc6Y29tbWVudFJlZmVyZW5jZSB3OmlkPSI5Ii8+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuOAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cFByPjx3OnBTdHlsZSB3OnZhbD0iSGVhZGluZzEiLz48L3c6cFByPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7lj4LogIPmlofnjK48L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj5bMV0g546L5p+Q5p+QLiDlrbXljJbnrrHmuKnluqbmjqfliLbmlrnms5XnoJTnqbZbSl0uIOWGnOS4muW3peeoi+WtpuaKpSwgMjAxNSwgMzEoNCk6IDg4LTkyLjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPlsyXSDmnY7mn5Dmn5AuIOeVnOemveiIjeeOr+Wig+aOp+WItuaKgOacr+e7vOi/sFtKXS4g5Yac5py65YyW56CU56m2LCAyMDE5LCA0MSgyKTogMS02Ljwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPlszXSDlvKDmn5Dmn5AuIOWwj+Wei+WtteWMluiuvuWkh+a4qeaOp+ezu+e7n+iuvuiuoVtKXS4gPC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlU3RhcnQgdzppZD0iOCIvPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7njrDku6PlhpzkuJroo4XlpIc8L3c6dD48L3c6cj48dzpjb21tZW50UmFuZ2VFbmQgdzppZD0iOCIvPjx3OnI+PHc6clByPjx3OnJTdHlsZSB3OnZhbD0iQ29tbWVudFJlZmVyZW5jZSIvPjwvdzpyUHI+PHc6Y29tbWVudFJlZmVyZW5jZSB3OmlkPSI4Ii8+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPi48L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj5bNF0g6ZmI5p+Q5p+QLiDln7rkuo7ljZXniYfmnLrnmoTlrbXljJbnrrHmjqfliLbns7vnu59bSl0uIOeUteWtkOaKgOacr+W6lOeUqCwgMjAyMCwgNDYoNyk6IDQ1LTQ4Ljwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPls1XSDotbXmn5Dmn5AuIOWtteWMlua4qeW6puWvueiDmuiDjuWPkeiCsueahOW9seWTjVtKXS4g5Lit5Zu95a6256a9LCAyMDIxLCA0Myg5KTogMTItMTYuPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+WzZdIOWRqOafkOafkC4g56a96JuL5a215YyW5oqA5pyv5omL5YaMW01dLiDljJfkuqw6IOS4reWbveWGnOS4muWHuueJiOekviwgMjAxOC48L3c6dD48L3c6cj48L3c6cD48dzpzZWN0UHI+PHc6cGdTeiB3Onc9IjExOTA2IiB3Omg9IjE2ODM4Ii8+PHc6cGdNYXIgdzp0b3A9IjE0NDAiIHc6cmlnaHQ9IjE0NDAiIHc6Ym90dG9tPSIxNDQwIiB3OmxlZnQ9IjE0NDAiIHc6aGVhZGVyPSI4NTEiIHc6Zm9vdGVyPSI5OTIiIHc6Z3V0dGVyPSIwIi8+PC93OnNlY3RQcj48L3c6Ym9keT48L3c6ZG9jdW1lbnQ+UEsDBBQAAAAAAABAgV3QAxeNaQgAAGkIAAAPAAAAd29yZC9zdHlsZXMueG1sPD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9InllcyI/Pgo8dzpzdHlsZXMgeG1sbnM6dz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3dvcmRwcm9jZXNzaW5nbWwvMjAwNi9tYWluIj48dzpkb2NEZWZhdWx0cz48dzpyUHJEZWZhdWx0Pjx3OnJQcj48dzpyRm9udHMgdzphc2NpaT0iVGltZXMgTmV3IFJvbWFuIiB3OmhBbnNpPSJUaW1lcyBOZXcgUm9tYW4iIHc6ZWFzdEFzaWE9IuWui+S9kyIgdzpjcz0iVGltZXMgTmV3IFJvbWFuIi8+PHc6c3ogdzp2YWw9IjI0Ii8+PHc6c3pDcyB3OnZhbD0iMjQiLz48L3c6clByPjwvdzpyUHJEZWZhdWx0Pjx3OnBQckRlZmF1bHQ+PHc6cFByPjx3OnNwYWNpbmcgdzpsaW5lPSIzNjAiIHc6bGluZVJ1bGU9ImF1dG8iLz48L3c6cFByPjwvdzpwUHJEZWZhdWx0Pjwvdzpkb2NEZWZhdWx0cz48dzpzdHlsZSB3OnR5cGU9InBhcmFncmFwaCIgdzpkZWZhdWx0PSIxIiB3OnN0eWxlSWQ9Ik5vcm1hbCI+PHc6bmFtZSB3OnZhbD0iTm9ybWFsIi8+PHc6cUZvcm1hdC8+PC93OnN0eWxlPjx3OnN0eWxlIHc6dHlwZT0icGFyYWdyYXBoIiB3OnN0eWxlSWQ9IlRpdGxlIj48dzpuYW1lIHc6dmFsPSJUaXRsZSIvPjx3OmJhc2VkT24gdzp2YWw9Ik5vcm1hbCIvPjx3OnFGb3JtYXQvPjx3OnBQcj48dzpqYyB3OnZhbD0iY2VudGVyIi8+PHc6c3BhY2luZyB3OmJlZm9yZT0iMjQwIiB3OmFmdGVyPSIyNDAiLz48L3c6cFByPjx3OnJQcj48dzpyRm9udHMgdzphc2NpaT0iVGltZXMgTmV3IFJvbWFuIiB3OmhBbnNpPSJUaW1lcyBOZXcgUm9tYW4iIHc6ZWFzdEFzaWE9IuWui+S9kyIgdzpjcz0iVGltZXMgTmV3IFJvbWFuIi8+PHc6Yi8+PHc6c3ogdzp2YWw9IjM2Ii8+PC93OnJQcj48L3c6c3R5bGU+PHc6c3R5bGUgdzp0eXBlPSJwYXJhZ3JhcGgiIHc6c3R5bGVJZD0iSGVhZGluZzEiPjx3Om5hbWUgdzp2YWw9ImhlYWRpbmcgMSIvPjx3OmJhc2VkT24gdzp2YWw9Ik5vcm1hbCIvPjx3Om5leHQgdzp2YWw9Ik5vcm1hbCIvPjx3OnFGb3JtYXQvPjx3OnBQcj48dzprZWVwTmV4dC8+PHc6c3BhY2luZyB3OmJlZm9yZT0iMjQwIiB3OmFmdGVyPSIxMjAiLz48dzpvdXRsaW5lTHZsIHc6dmFsPSIwIi8+PC93OnBQcj48dzpyUHI+PHc6ckZvbnRzIHc6YXNjaWk9IlRpbWVzIE5ldyBSb21hbiIgdzpoQW5zaT0iVGltZXMgTmV3IFJvbWFuIiB3OmVhc3RBc2lhPSLlrovkvZMiIHc6Y3M9IlRpbWVzIE5ldyBSb21hbiIvPjx3OmIvPjx3OnN6IHc6dmFsPSIzMiIvPjwvdzpyUHI+PC93OnN0eWxlPjx3OnN0eWxlIHc6dHlwZT0icGFyYWdyYXBoIiB3OnN0eWxlSWQ9IkhlYWRpbmcyIj48dzpuYW1lIHc6dmFsPSJoZWFkaW5nIDIiLz48dzpiYXNlZE9uIHc6dmFsPSJOb3JtYWwiLz48dzpuZXh0IHc6dmFsPSJOb3JtYWwiLz48dzpxRm9ybWF0Lz48dzpwUHI+PHc6a2VlcE5leHQvPjx3OnNwYWNpbmcgdzpiZWZvcmU9IjE4MCIgdzphZnRlcj0iOTAiLz48dzpvdXRsaW5lTHZsIHc6dmFsPSIxIi8+PC93OnBQcj48dzpyUHI+PHc6ckZvbnRzIHc6YXNjaWk9IlRpbWVzIE5ldyBSb21hbiIgdzpoQW5zaT0iVGltZXMgTmV3IFJvbWFuIiB3OmVhc3RBc2lhPSLlrovkvZMiIHc6Y3M9IlRpbWVzIE5ldyBSb21hbiIvPjx3OmIvPjx3OnN6IHc6dmFsPSIyOCIvPjwvdzpyUHI+PC93OnN0eWxlPjx3OnN0eWxlIHc6dHlwZT0icGFyYWdyYXBoIiB3OnN0eWxlSWQ9IkNhcHRpb24iPjx3Om5hbWUgdzp2YWw9ImNhcHRpb24iLz48dzpiYXNlZE9uIHc6dmFsPSJOb3JtYWwiLz48dzpxRm9ybWF0Lz48dzpwUHI+PHc6amMgdzp2YWw9ImNlbnRlciIvPjx3OnNwYWNpbmcgdzpiZWZvcmU9IjEyMCIgdzphZnRlcj0iNjAiLz48L3c6cFByPjx3OnJQcj48dzpyRm9udHMgdzphc2NpaT0iVGltZXMgTmV3IFJvbWFuIiB3OmhBbnNpPSJUaW1lcyBOZXcgUm9tYW4iIHc6ZWFzdEFzaWE9IuWui+S9kyIgdzpjcz0iVGltZXMgTmV3IFJvbWFuIi8+PHc6c3ogdzp2YWw9IjIxIi8+PC93OnJQcj48L3c6c3R5bGU+PHc6c3R5bGUgdzp0eXBlPSJjaGFyYWN0ZXIiIHc6c3R5bGVJZD0iQ29tbWVudFJlZmVyZW5jZSI+PHc6bmFtZSB3OnZhbD0iYW5ub3RhdGlvbiByZWZlcmVuY2UiLz48dzpyUHI+PHc6c3ogdzp2YWw9IjE2Ii8+PC93OnJQcj48L3c6c3R5bGU+PC93OnN0eWxlcz5QSwMEFAAAAAAAAECBXcETAQAkAgAAJAIAABwAAAB3b3JkL19yZWxzL2RvY3VtZW50LnhtbC5yZWxzPD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9InllcyI/Pgo8UmVsYXRpb25zaGlwcyB4bWxucz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3BhY2thZ2UvMjAwNi9yZWxhdGlvbnNoaXBzIj48UmVsYXRpb25zaGlwIElkPSJySWQxIiBUeXBlPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvb2ZmaWNlRG9jdW1lbnQvMjAwNi9yZWxhdGlvbnNoaXBzL3N0eWxlcyIgVGFyZ2V0PSJzdHlsZXMueG1sIi8+PFJlbGF0aW9uc2hpcCBJZD0icklkMiIgVHlwZT0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL29mZmljZURvY3VtZW50LzIwMDYvcmVsYXRpb25zaGlwcy9jb21tZW50cyIgVGFyZ2V0PSJjb21tZW50cy54bWwiLz48UmVsYXRpb25zaGlwIElkPSJySWQzIiBUeXBlPSJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL29mZmljZS8yMDExL3JlbGF0aW9uc2hpcHMvY29tbWVudHNFeHRlbmRlZCIgVGFyZ2V0PSJjb21tZW50c0V4dGVuZGVkLnhtbCIvPjwvUmVsYXRpb25zaGlwcz5QSwMEFAAAAAAAAECBXdpUQ0/iCAAA4ggAABEAAAB3b3JkL2NvbW1lbnRzLnhtbDw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04IiBzdGFuZGFsb25lPSJ5ZXMiPz4KPHc6Y29tbWVudHMgeG1sbnM6dz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3dvcmRwcm9jZXNzaW5nbWwvMjAwNi9tYWluIiB4bWxuczp3MTQ9Imh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vb2ZmaWNlL3dvcmQvMjAxMC93b3JkbWwiIHhtbG5zOncxNT0iaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS9vZmZpY2Uvd29yZC8yMDEyL3dvcmRtbCI+PHc6Y29tbWVudCB3OmlkPSIxIiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMDJUMDk6MDA6MDBaIiB3OmluaXRpYWxzPSLlr7zluIgiPjx3OnAgdzE0OnBhcmFJZD0iMUEyQjAwMDEiIHcxNDp0ZXh0SWQ9Ijc3Nzc3Nzc3Ij48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+4oCc6L6D5aW94oCd5oyH5LuA5LmIP+e7meWHuuaVsOWtlzwvdzp0PjwvdzpyPjwvdzpwPjwvdzpjb21tZW50Pjx3OmNvbW1lbnQgdzppZD0iMiIgdzphdXRob3I9IuWvvOW4iCIgdzpkYXRlPSIyMDI2LTExLTAyVDA5OjAxOjAwWiIgdzppbml0aWFscz0i5a+85biIIj48dzpwIHcxNDpwYXJhSWQ9IjFBMkIwMDAyIiB3MTQ6dGV4dElkPSI3Nzc3Nzc3NyI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuS9juaIkOacrOS+neaNrj88L3c6dD48L3c6cj48L3c6cD48L3c6Y29tbWVudD48dzpjb21tZW50IHc6aWQ9IjMiIHc6YXV0aG9yPSLlr7zluIgiIHc6ZGF0ZT0iMjAyNi0xMS0wMlQwOTowMjowMFoiIHc6aW5pdGlhbHM9IuWvvOW4iCI+PHc6cCB3MTQ6cGFyYUlkPSIxQTJCMDAwMyIgdzE0OnRleHRJZD0iNzc3Nzc3NzciPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7mlofnjK7lpKrml6cs5o2i6L+R5LiJ5bm0PC93OnQ+PC93OnI+PC93OnA+PC93OmNvbW1lbnQ+PHc6Y29tbWVudCB3OmlkPSI0IiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMDJUMDk6MDM6MDBaIiB3OmluaXRpYWxzPSLlr7zluIgiPjx3OnAgdzE0OnBhcmFJZD0iMUEyQjAwMDQiIHcxNDp0ZXh0SWQ9Ijc3Nzc3Nzc3Ij48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+6YeP57qy5LiN5a+5PC93OnQ+PC93OnI+PC93OnA+PC93OmNvbW1lbnQ+PHc6Y29tbWVudCB3OmlkPSI1IiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMDJUMDk6MDQ6MDBaIiB3OmluaXRpYWxzPSLlr7zluIgiPjx3OnAgdzE0OnBhcmFJZD0iMUEyQjAwMDUiIHcxNDp0ZXh0SWQ9Ijc3Nzc3Nzc3Ij48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+6ZmQ5bmF5LiO5YWz5pat6ZiI5YC85YWz57O75YaZ5riF5qWaPC93OnQ+PC93OnI+PC93OnA+PC93OmNvbW1lbnQ+PHc6Y29tbWVudCB3OmlkPSI2IiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMDJUMDk6MDU6MDBaIiB3OmluaXRpYWxzPSLlr7zluIgiPjx3OnAgdzE0OnBhcmFJZD0iMUEyQjAwMDYiIHcxNDp0ZXh0SWQ9Ijc3Nzc3Nzc3Ij48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5oCO5LmI5p2l55qEP+mHjeWkjeWHoOasoT88L3c6dD48L3c6cj48L3c6cD48L3c6Y29tbWVudD48dzpjb21tZW50IHc6aWQ9IjciIHc6YXV0aG9yPSLlr7zluIgiIHc6ZGF0ZT0iMjAyNi0xMS0wMlQwOTowNjowMFoiIHc6aW5pdGlhbHM9IuWvvOW4iCI+PHc6cCB3MTQ6cGFyYUlkPSIxQTJCMDAwNyIgdzE0OnRleHRJZD0iNzc3Nzc3NzciPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4zIOasoeWkquWwkSzoh7PlsJEgNSDmrKE8L3c6dD48L3c6cj48L3c6cD48L3c6Y29tbWVudD48dzpjb21tZW50IHc6aWQ9IjgiIHc6YXV0aG9yPSLlr7zluIgiIHc6ZGF0ZT0iMjAyNi0xMS0wMlQwOTowNzowMFoiIHc6aW5pdGlhbHM9IuWvvOW4iCI+PHc6cCB3MTQ6cGFyYUlkPSIxQTJCMDAwOCIgdzE0OnRleHRJZD0iNzc3Nzc3NzciPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7kv6Hmga/kuI3lhags6KGl5Y235pyf6aG156CBPC93OnQ+PC93OnI+PC93OnA+PC93OmNvbW1lbnQ+PHc6Y29tbWVudCB3OmlkPSI5IiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMDJUMDk6MDg6MDBaIiB3OmluaXRpYWxzPSLlr7zluIgiPjx3OnAgdzE0OnBhcmFJZD0iMUEyQjAwMDkiIHcxNDp0ZXh0SWQ9Ijc3Nzc3Nzc3Ij48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5aSq56m65rObPC93OnQ+PC93OnI+PC93OnA+PC93OmNvbW1lbnQ+PC93OmNvbW1lbnRzPlBLAwQUAAAAAAAAQIFdK+c0wGUCAABlAgAAGQAAAHdvcmQvY29tbWVudHNFeHRlbmRlZC54bWw8P3htbCB2ZXJzaW9uPSIxLjAiIGVuY29kaW5nPSJVVEYtOCIgc3RhbmRhbG9uZT0ieWVzIj8+Cjx3MTU6Y29tbWVudHNFeCB4bWxuczp3MTU9Imh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vb2ZmaWNlL3dvcmQvMjAxMi93b3JkbWwiPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDAxIiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDAyIiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDAzIiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDA0IiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDA1IiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDA2IiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDA3IiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDA4IiB3MTU6ZG9uZT0iMCIvPjx3MTU6Y29tbWVudEV4IHcxNTpwYXJhSWQ9IjFBMkIwMDA5IiB3MTU6ZG9uZT0iMCIvPjwvdzE1OmNvbW1lbnRzRXg+UEsDBBQAAAAAAABAgV0Qjr+9ggIAAIICAAARAAAAZG9jUHJvcHMvY29yZS54bWw8P3htbCB2ZXJzaW9uPSIxLjAiIGVuY29kaW5nPSJVVEYtOCIgc3RhbmRhbG9uZT0ieWVzIj8+CjxjcDpjb3JlUHJvcGVydGllcyB4bWxuczpjcD0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3BhY2thZ2UvMjAwNi9tZXRhZGF0YS9jb3JlLXByb3BlcnRpZXMiIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6ZGN0ZXJtcz0iaHR0cDovL3B1cmwub3JnL2RjL3Rlcm1zLyIgeG1sbnM6eHNpPSJodHRwOi8vd3d3LnczLm9yZy8yMDAxL1hNTFNjaGVtYS1pbnN0YW5jZSI+PGRjOnRpdGxlPuWwj+Wei+WtteWMlueusea4qeW6puaOp+WItijomZrmnoQpPC9kYzp0aXRsZT48ZGM6Y3JlYXRvcj7lm57nqL/npLrkvoso6Jma5p6EKTwvZGM6Y3JlYXRvcj48Y3A6bGFzdE1vZGlmaWVkQnk+5Zue56i/56S65L6LKOiZmuaehCk8L2NwOmxhc3RNb2RpZmllZEJ5PjxkY3Rlcm1zOmNyZWF0ZWQgeHNpOnR5cGU9ImRjdGVybXM6VzNDRFRGIj4yMDI2LTExLTAxVDAwOjAwOjAwWjwvZGN0ZXJtczpjcmVhdGVkPjxkY3Rlcm1zOm1vZGlmaWVkIHhzaTp0eXBlPSJkY3Rlcm1zOlczQ0RURiI+MjAyNi0xMS0wNFQwMDowMDowMFo8L2RjdGVybXM6bW9kaWZpZWQ+PC9jcDpjb3JlUHJvcGVydGllcz5QSwECFAAUAAAAAAAAQIFdWrH68LUDAAC1AwAAEwAAAAAAAAAAAAAAAAAAAAAAW0NvbnRlbnRfVHlwZXNdLnhtbFBLAQIUABQAAAAAAABAgV18jJ63uwEAALsBAAALAAAAAAAAAAAAAAAAAOYDAABfcmVscy8ucmVsc1BLAQIUABQAAAAAAABAgV2FHql8nCgAAJwoAAARAAAAAAAAAAAAAAAAAMoFAAB3b3JkL2RvY3VtZW50LnhtbFBLAQIUABQAAAAAAABAgV3QAxeNaQgAAGkIAAAPAAAAAAAAAAAAAAAAAJUuAAB3b3JkL3N0eWxlcy54bWxQSwECFAAUAAAAAAAAQIFdwRMBACQCAAAkAgAAHAAAAAAAAAAAAAAAAAArNwAAd29yZC9fcmVscy9kb2N1bWVudC54bWwucmVsc1BLAQIUABQAAAAAAABAgV3aVENP4ggAAOIIAAARAAAAAAAAAAAAAAAAAIk5AAB3b3JkL2NvbW1lbnRzLnhtbFBLAQIUABQAAAAAAABAgV0r5zTAZQIAAGUCAAAZAAAAAAAAAAAAAAAAAJpCAAB3b3JkL2NvbW1lbnRzRXh0ZW5kZWQueG1sUEsBAhQAFAAAAAAAAECBXRCOv72CAgAAggIAABEAAAAAAAAAAAAAAAAANkUAAGRvY1Byb3BzL2NvcmUueG1sUEsFBgAAAAAIAAgABQIAAOdHAAAAAA==" },
    { fileName: "r2.docx", base64: "UEsDBBQAAAAAAABAgV1asfrwtQMAALUDAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbDw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04IiBzdGFuZGFsb25lPSJ5ZXMiPz4KPFR5cGVzIHhtbG5zPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvcGFja2FnZS8yMDA2L2NvbnRlbnQtdHlwZXMiPjxEZWZhdWx0IEV4dGVuc2lvbj0icmVscyIgQ29udGVudFR5cGU9ImFwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1wYWNrYWdlLnJlbGF0aW9uc2hpcHMreG1sIi8+PERlZmF1bHQgRXh0ZW5zaW9uPSJ4bWwiIENvbnRlbnRUeXBlPSJhcHBsaWNhdGlvbi94bWwiLz48T3ZlcnJpZGUgUGFydE5hbWU9Ii93b3JkL2RvY3VtZW50LnhtbCIgQ29udGVudFR5cGU9ImFwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1vZmZpY2Vkb2N1bWVudC53b3JkcHJvY2Vzc2luZ21sLmRvY3VtZW50Lm1haW4reG1sIi8+PE92ZXJyaWRlIFBhcnROYW1lPSIvd29yZC9zdHlsZXMueG1sIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLW9mZmljZWRvY3VtZW50LndvcmRwcm9jZXNzaW5nbWwuc3R5bGVzK3htbCIvPjxPdmVycmlkZSBQYXJ0TmFtZT0iL2RvY1Byb3BzL2NvcmUueG1sIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLXBhY2thZ2UuY29yZS1wcm9wZXJ0aWVzK3htbCIvPjxPdmVycmlkZSBQYXJ0TmFtZT0iL3dvcmQvY29tbWVudHMueG1sIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLW9mZmljZWRvY3VtZW50LndvcmRwcm9jZXNzaW5nbWwuY29tbWVudHMreG1sIi8+PE92ZXJyaWRlIFBhcnROYW1lPSIvd29yZC9jb21tZW50c0V4dGVuZGVkLnhtbCIgQ29udGVudFR5cGU9ImFwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1vZmZpY2Vkb2N1bWVudC53b3JkcHJvY2Vzc2luZ21sLmNvbW1lbnRzRXh0ZW5kZWQreG1sIi8+PC9UeXBlcz5QSwMEFAAAAAAAAECBXXyMnre7AQAAuwEAAAsAAABfcmVscy8ucmVsczw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04IiBzdGFuZGFsb25lPSJ5ZXMiPz4KPFJlbGF0aW9uc2hpcHMgeG1sbnM9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy9wYWNrYWdlLzIwMDYvcmVsYXRpb25zaGlwcyI+PFJlbGF0aW9uc2hpcCBJZD0icklkMSIgVHlwZT0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL29mZmljZURvY3VtZW50LzIwMDYvcmVsYXRpb25zaGlwcy9vZmZpY2VEb2N1bWVudCIgVGFyZ2V0PSJ3b3JkL2RvY3VtZW50LnhtbCIvPjxSZWxhdGlvbnNoaXAgSWQ9InJJZDIiIFR5cGU9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy9wYWNrYWdlLzIwMDYvcmVsYXRpb25zaGlwcy9tZXRhZGF0YS9jb3JlLXByb3BlcnRpZXMiIFRhcmdldD0iZG9jUHJvcHMvY29yZS54bWwiLz48L1JlbGF0aW9uc2hpcHM+UEsDBBQAAAAAAABAgV1n4Qp9PSMAAD0jAAARAAAAd29yZC9kb2N1bWVudC54bWw8P3htbCB2ZXJzaW9uPSIxLjAiIGVuY29kaW5nPSJVVEYtOCIgc3RhbmRhbG9uZT0ieWVzIj8+Cjx3OmRvY3VtZW50IHhtbG5zOnc9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy93b3JkcHJvY2Vzc2luZ21sLzIwMDYvbWFpbiIgeG1sbnM6cj0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL29mZmljZURvY3VtZW50LzIwMDYvcmVsYXRpb25zaGlwcyIgeG1sbnM6bT0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL29mZmljZURvY3VtZW50LzIwMDYvbWF0aCIgeG1sbnM6dzE0PSJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL29mZmljZS93b3JkLzIwMTAvd29yZG1sIiB4bWxuczp3MTU9Imh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vb2ZmaWNlL3dvcmQvMjAxMi93b3JkbWwiPjx3OmJvZHk+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJUaXRsZSIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWwj+Wei+WtteWMlueusea4qeW6puaOp+WItijomZrmnoQpPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJIZWFkaW5nMSIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuaRmOimgTwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPumSiOWvueWwj+Wei+WtteWMlueusea4qeW6puazouWKqDwvdzp0PjwvdzpyPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7ovoPlpKc8L3c6dD48L3c6cj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+55qE6Zeu6aKYLOiuvuiuoeS6huS4gOenjeWfuuS6jiBQSUQg5rip5bqm5o6n5Yi25ZmoPC93OnQ+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPueahOWKoOeDreaOp+WItuezu+e7n+OAguagt+acuuWcqOiuvuWumua4qeW6pumZhOi/keS7jeWtmOWcqOazouWKqCzkvYbmlbTkvZPnu5PmnoTnroDljZXjgIHmiJDmnKzovoPkvY7jgII8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7mnKzmlofov5vkuIDmraXnu5nlh7rmuKnmjqfmlrnmoYjnmoTlrp7njrDnu4boioLjgILmjqfliLblmajku6XljZXniYfmnLrkuLrmoLjlv4Ms6YWN5ZCI54Ot5pWP55S16Zi75LiO5Zu65oCB57un55S15Zmo5a6M5oiQ5rip5bqm6YeH6ZuG5ZKM5Yqg54Ot6YCa5patLOaVtOacuueJqeaWmeaIkOacrOaOp+WItuWcqOi+g+S9juawtOW5s+OAguWcqCAyNSBX44CBNDAgV+OAgTYwIFcg5LiJ5qGj5Yqg54Ot5Yqf546H5LiL5YiG5Yir6L+b6KGM56m66L295LiO5ruh6L296K+V6aqMLOiusOW9leWNh+a4qeabsue6v+OAgei2heiwg+mHj+S4jueos+aAgeazouWKqOOAgue7k+aenOihqOaYjizor6U8L3c6dD48L3c6cj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5L2O5oiQ5pys5rip5o6nPC93OnQ+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuaWueahiOWcqOWwj+Wei+WtteWMlueuseWGhTwvdzp0PjwvdzpyPjx3OmNvbW1lbnRSYW5nZVN0YXJ0IHc6aWQ9IjIwMSIvPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj40MCBXIOaXtuWNh+a4qeaXtumXtOS4uiAzNCBtaW7jgIHotoXosIPph4/kuLogMC45IOKEgzwvdzp0PjwvdzpyPjx3OmNvbW1lbnRSYW5nZUVuZCB3OmlkPSIyMDEiLz48dzpyPjx3OnJQcj48dzpyU3R5bGUgdzp2YWw9IkNvbW1lbnRSZWZlcmVuY2UiLz48L3c6clByPjx3OmNvbW1lbnRSZWZlcmVuY2UgdzppZD0iMjAxIi8+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPizog73lpJ/mu6HotrPlrbXljJbliY3mnJ/lr7nmuKnluqbnqLPlrprmgKfnmoTln7rmnKzopoHmsYLjgII8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnBQcj48dzpwU3R5bGUgdzp2YWw9IkhlYWRpbmcxIi8+PC93OnBQcj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+MSDlvJXoqIA8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7lrbXljJbmuKnluqblr7nog5rog47lj5HogrLoh7PlhbPph43opoEs5bey5pyJ56CU56m25a+55a215YyW566x54Ot546v5aKD6L+b6KGM5LqG5bu65qih5LiO5Lu/55yfPC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlU3RhcnQgdzppZD0iMjAzIi8+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPlsxXTwvdzp0PjwvdzpyPjx3OmNvbW1lbnRSYW5nZUVuZCB3OmlkPSIyMDMiLz48dzpyPjx3OnJQcj48dzpyU3R5bGUgdzp2YWw9IkNvbW1lbnRSZWZlcmVuY2UiLz48L3c6clByPjx3OmNvbW1lbnRSZWZlcmVuY2UgdzppZD0iMjAzIi8+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuOAgjwvdzp0PjwvdzpyPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7mnKzmloflnKjkuIrov7Dlt6XkvZzln7rnoYDkuIos6ZKI5a+55bCP5Z6L5a215YyW566x57uZ5Ye65LiA56eN5L2O5oiQ5pys5rip5o6n5a6e546w44CCPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJIZWFkaW5nMSIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjIg5pa55rOVPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJIZWFkaW5nMiIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjIuMSDmuKnluqbmqKHlnos8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7ng63lubPooaHliIbmnpDku6XnrrHkvZPkuLrmjqfliLblr7nosaEs5b+955Wl566x5aOB5a+854Ot5LiO56m65rCU5a+55rWB5byV6LW355qE5qyh6KaB5o2f5aSxWzJd44CCPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpjb21tZW50UmFuZ2VTdGFydCB3OmlkPSIyMDIiLz48bTpvTWF0aFBhcmE+PG06b01hdGg+PG06cj48bTp0IHhtbDpzcGFjZT0icHJlc2VydmUiPkMgZFQvZHQgPSBQIOKIkiBoQShUIOKIkiBU4oieKTwvbTp0PjwvbTpyPjwvbTpvTWF0aD48L206b01hdGhQYXJhPjx3OmNvbW1lbnRSYW5nZUVuZCB3OmlkPSIyMDIiLz48dzpyPjx3OnJQcj48dzpyU3R5bGUgdzp2YWw9IkNvbW1lbnRSZWZlcmVuY2UiLz48L3c6clByPjx3OmNvbW1lbnRSZWZlcmVuY2UgdzppZD0iMjAyIi8+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5byP5LitLEMg5Li654Ot5a65LFAg5Li65Yqg54Ot5Yqf546HLGgg5Li65o2i54Ot57O75pWwLFTiiJ4g5Li6546v5aKD5rip5bqmLEEg5Li6566x5L2T6KGo6Z2i56ev44CCPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJIZWFkaW5nMiIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjIuMiDmjqfliLbnrZbnlaU8L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7kuLrpgb/lhY3liqDng63lmajplb/ml7bpl7Tmu6Hlip/njofov5DooYws5o6n5Yi25Zmo5a+56L6T5Ye65Y2g56m65q+U6K6+572uPC93OnQ+PC93OnI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPui+k+WHuumZkOW5hTwvdzp0PjwvdzpyPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4s5LiK6ZmQ5Li6IDg1JeOAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuW9k+a1i+mHj+a4qeW6pui2hei/h+iuvuWumuWAvCAxLjUg4oSDIOaXtizmjqfliLblmajlsIbliqDng63ovpPlh7rop4bkuLrlhbPpl608L3c6dD48L3c6cj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+LOebtOiHs+a4qeW6puWbnuiQveWIsOiuvuWumuWAvOS7peS4i+OAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cFByPjx3OnBTdHlsZSB3OnZhbD0iSGVhZGluZzEiLz48L3c6cFByPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4zIOe7k+aenDwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWcqCA0MCBXIOWKoOeDreWKn+eOh+S4iyznrrHlhoXmuKnluqbnmoTotoXosIPph4/kuI3otoXov4cgPC93OnQ+PC93OnI+PHc6ZGVsIHc6aWQ9IjIwNiIgdzphdXRob3I9IuWvvOW4iCIgdzpkYXRlPSIyMDI2LTExLTIwVDA5OjA1OjAwWiI+PHc6cj48dzpkZWxUZXh0IHhtbDpzcGFjZT0icHJlc2VydmUiPjEg4oSDPC93OmRlbFRleHQ+PC93OnI+PC93OmRlbD48dzppbnMgdzppZD0iMjA3IiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMjBUMDk6MDY6MDBaIj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+MS4wIOKEgzwvdzp0PjwvdzpyPjwvdzppbnM+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPiznqLPlrprlkI7ms6LliqjlsI/kuo4gwrEwLjIg4oSD44CCPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJDYXB0aW9uIi8+PC93OnBQcj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+6KGoIDEg5LiN5ZCM5Yqg54Ot5Yqf546H5LiL55qE5oCn6IO95a+55q+UPC93OnQ+PC93OnI+PC93OnA+PHc6dGJsPjx3OnRibFByPjx3OnRibFcgdzp3PSIwIiB3OnR5cGU9ImF1dG8iLz48dzp0YmxCb3JkZXJzPjx3OnRvcCB3OnZhbD0ic2luZ2xlIiB3OnN6PSI4IiB3OnNwYWNlPSIwIiB3OmNvbG9yPSIwMDAwMDAiLz48dzpsZWZ0IHc6dmFsPSJuaWwiLz48dzpib3R0b20gdzp2YWw9InNpbmdsZSIgdzpzej0iOCIgdzpzcGFjZT0iMCIgdzpjb2xvcj0iMDAwMDAwIi8+PHc6cmlnaHQgdzp2YWw9Im5pbCIvPjx3Omluc2lkZUggdzp2YWw9Im5pbCIvPjx3Omluc2lkZVYgdzp2YWw9Im5pbCIvPjwvdzp0YmxCb3JkZXJzPjwvdzp0YmxQcj48dzp0YmxHcmlkPjx3OmdyaWRDb2wgdzp3PSIzMDAwIi8+PHc6Z3JpZENvbCB3Onc9IjMwMDAiLz48dzpncmlkQ29sIHc6dz0iMzAwMCIvPjwvdzp0YmxHcmlkPjx3OnRyPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp0Y0JvcmRlcnM+PHc6Ym90dG9tIHc6dmFsPSJzaW5nbGUiIHc6c3o9IjgiIHc6c3BhY2U9IjAiIHc6Y29sb3I9IjAwMDAwMCIvPjwvdzp0Y0JvcmRlcnM+PHc6dkFsaWduIHc6dmFsPSJjZW50ZXIiLz48L3c6dGNQcj48dzpwPjx3OnI+PHc6clByPjx3OmIvPjwvdzpyUHI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7liqDng63lip/njocvVzwvdzp0PjwvdzpyPjwvdzpwPjwvdzp0Yz48dzp0Yz48dzp0Y1ByPjx3OnRjVyB3Onc9IjMwMDAiIHc6dHlwZT0iZHhhIi8+PHc6dGNCb3JkZXJzPjx3OmJvdHRvbSB3OnZhbD0ic2luZ2xlIiB3OnN6PSI4IiB3OnNwYWNlPSIwIiB3OmNvbG9yPSIwMDAwMDAiLz48L3c6dGNCb3JkZXJzPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnJQcj48dzpiLz48L3c6clByPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5Y2H5rip5pe26Ze0L21pbjwvdzp0PjwvdzpyPjwvdzpwPjwvdzp0Yz48dzp0Yz48dzp0Y1ByPjx3OnRjVyB3Onc9IjMwMDAiIHc6dHlwZT0iZHhhIi8+PHc6dGNCb3JkZXJzPjx3OmJvdHRvbSB3OnZhbD0ic2luZ2xlIiB3OnN6PSI4IiB3OnNwYWNlPSIwIiB3OmNvbG9yPSIwMDAwMDAiLz48L3c6dGNCb3JkZXJzPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnJQcj48dzpiLz48L3c6clByPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+6LaF6LCD6YePL+KEgzwvdzp0PjwvdzpyPjwvdzpwPjwvdzp0Yz48L3c6dHI+PHc6dHI+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+MjU8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+NTI8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+MC40PC93OnQ+PC93OnI+PC93OnA+PC93OnRjPjwvdzp0cj48dzp0cj48dzp0Yz48dzp0Y1ByPjx3OnRjVyB3Onc9IjMwMDAiIHc6dHlwZT0iZHhhIi8+PHc6dkFsaWduIHc6dmFsPSJjZW50ZXIiLz48L3c6dGNQcj48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj40MDwvdzp0PjwvdzpyPjwvdzpwPjwvdzp0Yz48dzp0Yz48dzp0Y1ByPjx3OnRjVyB3Onc9IjMwMDAiIHc6dHlwZT0iZHhhIi8+PHc6dkFsaWduIHc6dmFsPSJjZW50ZXIiLz48L3c6dGNQcj48dzpwPjx3OmNvbW1lbnRSYW5nZVN0YXJ0IHc6aWQ9IjIwNCIvPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj4zNDwvdzp0PjwvdzpyPjx3OmNvbW1lbnRSYW5nZUVuZCB3OmlkPSIyMDQiLz48dzpyPjx3OnJQcj48dzpyU3R5bGUgdzp2YWw9IkNvbW1lbnRSZWZlcmVuY2UiLz48L3c6clByPjx3OmNvbW1lbnRSZWZlcmVuY2UgdzppZD0iMjA0Ii8+PC93OnI+PC93OnA+PC93OnRjPjx3OnRjPjx3OnRjUHI+PHc6dGNXIHc6dz0iMzAwMCIgdzp0eXBlPSJkeGEiLz48dzp2QWxpZ24gdzp2YWw9ImNlbnRlciIvPjwvdzp0Y1ByPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjAuOTwvdzp0PjwvdzpyPjwvdzpwPjwvdzp0Yz48L3c6dHI+PHc6dHI+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+NjA8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+Mjc8L3c6dD48L3c6cj48L3c6cD48L3c6dGM+PHc6dGM+PHc6dGNQcj48dzp0Y1cgdzp3PSIzMDAwIiB3OnR5cGU9ImR4YSIvPjx3OnZBbGlnbiB3OnZhbD0iY2VudGVyIi8+PC93OnRjUHI+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+MS44PC93OnQ+PC93OnI+PC93OnA+PC93OnRjPjwvdzp0cj48L3c6dGJsPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPueUseihqCAxIOWPr+efpSzpmo/nnYDliqDng63lip/njofmj5Dpq5gs5Y2H5rip5pe26Ze057yp55+tLOS9hui2heiwg+mHj+maj+S5i+WinuWkp+OAgjwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWbviAxKOatpOWkhOS4uuekuuaEjyzomZrmnoQpPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpwUHI+PHc6cFN0eWxlIHc6dmFsPSJIZWFkaW5nMSIvPjwvdzpwUHI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPjQg57uT6K66PC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+57u85LiKLOWcqCAyNeKAkzYwIFcg6IyD5Zu05YaFLDQwIFcg5Yqg54Ot5Yqf546H5ZCM5pe25ruh6Laz6LaF6LCD57qm5p2f5LiO6L6D55+t55qE5Y2H5rip5pe26Ze044CCPC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlU3RhcnQgdzppZD0iMjA1Ii8+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWxgOmZkOWcqOS6juWunumqjOS7heWcqOWNleS4gOeOr+Wig+a4qeW6puS4i+WujOaIkCzmub/luqbkuI7lvIDpl6jmibDliqjlsJrmnKrogIPomZEs5ZCO57ut5bCG6KGl5YWF55u45YWz5a6e6aqM44CCPC93OnQ+PC93OnI+PHc6Y29tbWVudFJhbmdlRW5kIHc6aWQ9IjIwNSIvPjx3OnI+PHc6clByPjx3OnJTdHlsZSB3OnZhbD0iQ29tbWVudFJlZmVyZW5jZSIvPjwvdzpyUHI+PHc6Y29tbWVudFJlZmVyZW5jZSB3OmlkPSIyMDUiLz48L3c6cj48L3c6cD48dzpwPjx3OnBQcj48dzpwU3R5bGUgdzp2YWw9IkhlYWRpbmcxIi8+PC93OnBQcj48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+5Y+C6ICD5paH54yuPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+WzFdIOWtmeafkOafkC4g5bCP5Z6L5a215YyW566x5rip5bqm5pm66IO95o6n5Yi256CU56m2W0pdLiDlhpzkuJrmnLrmorDlrabmiqUsIDIwMjMsIDU0KDYpOiAzMDEtMzA4Ljwvdzp0PjwvdzpyPjwvdzpwPjx3OnA+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPlsyXSDpmYjmn5Dmn5AuIOWfuuS6juWNleeJh+acuueahOWtteWMlueuseaOp+WItuezu+e7n1tKXS4g55S15a2Q5oqA5pyv5bqU55SoLCAyMDIwLCA0Nig3KTogNDUtNDguPC93OnQ+PC93OnI+PC93OnA+PHc6cD48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+WzNdIOi1teafkOafkC4g5a215YyW5rip5bqm5a+56IOa6IOO5Y+R6IKy55qE5b2x5ZONW0pdLiDkuK3lm73lrrbnpr0sIDIwMjEsIDQzKDkpOiAxMi0xNi48L3c6dD48L3c6cj48L3c6cD48dzpwPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj5bNF0g5ZGo5p+Q5p+QLiDnpr3om4vlrbXljJbmioDmnK/miYvlhoxbTV0uIOWMl+S6rDog5Lit5Zu95Yac5Lia5Ye654mI56S+LCAyMDE4Ljwvdzp0PjwvdzpyPjwvdzpwPjx3OnNlY3RQcj48dzpwZ1N6IHc6dz0iMTE5MDYiIHc6aD0iMTY4MzgiLz48dzpwZ01hciB3OnRvcD0iMTQ0MCIgdzpyaWdodD0iMTQ0MCIgdzpib3R0b209IjE0NDAiIHc6bGVmdD0iMTQ0MCIgdzpoZWFkZXI9Ijg1MSIgdzpmb290ZXI9Ijk5MiIgdzpndXR0ZXI9IjAiLz48L3c6c2VjdFByPjwvdzpib2R5Pjwvdzpkb2N1bWVudD5QSwMEFAAAAAAAAECBXdADF41pCAAAaQgAAA8AAAB3b3JkL3N0eWxlcy54bWw8P3htbCB2ZXJzaW9uPSIxLjAiIGVuY29kaW5nPSJVVEYtOCIgc3RhbmRhbG9uZT0ieWVzIj8+Cjx3OnN0eWxlcyB4bWxuczp3PSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvd29yZHByb2Nlc3NpbmdtbC8yMDA2L21haW4iPjx3OmRvY0RlZmF1bHRzPjx3OnJQckRlZmF1bHQ+PHc6clByPjx3OnJGb250cyB3OmFzY2lpPSJUaW1lcyBOZXcgUm9tYW4iIHc6aEFuc2k9IlRpbWVzIE5ldyBSb21hbiIgdzplYXN0QXNpYT0i5a6L5L2TIiB3OmNzPSJUaW1lcyBOZXcgUm9tYW4iLz48dzpzeiB3OnZhbD0iMjQiLz48dzpzekNzIHc6dmFsPSIyNCIvPjwvdzpyUHI+PC93OnJQckRlZmF1bHQ+PHc6cFByRGVmYXVsdD48dzpwUHI+PHc6c3BhY2luZyB3OmxpbmU9IjM2MCIgdzpsaW5lUnVsZT0iYXV0byIvPjwvdzpwUHI+PC93OnBQckRlZmF1bHQ+PC93OmRvY0RlZmF1bHRzPjx3OnN0eWxlIHc6dHlwZT0icGFyYWdyYXBoIiB3OmRlZmF1bHQ9IjEiIHc6c3R5bGVJZD0iTm9ybWFsIj48dzpuYW1lIHc6dmFsPSJOb3JtYWwiLz48dzpxRm9ybWF0Lz48L3c6c3R5bGU+PHc6c3R5bGUgdzp0eXBlPSJwYXJhZ3JhcGgiIHc6c3R5bGVJZD0iVGl0bGUiPjx3Om5hbWUgdzp2YWw9IlRpdGxlIi8+PHc6YmFzZWRPbiB3OnZhbD0iTm9ybWFsIi8+PHc6cUZvcm1hdC8+PHc6cFByPjx3OmpjIHc6dmFsPSJjZW50ZXIiLz48dzpzcGFjaW5nIHc6YmVmb3JlPSIyNDAiIHc6YWZ0ZXI9IjI0MCIvPjwvdzpwUHI+PHc6clByPjx3OnJGb250cyB3OmFzY2lpPSJUaW1lcyBOZXcgUm9tYW4iIHc6aEFuc2k9IlRpbWVzIE5ldyBSb21hbiIgdzplYXN0QXNpYT0i5a6L5L2TIiB3OmNzPSJUaW1lcyBOZXcgUm9tYW4iLz48dzpiLz48dzpzeiB3OnZhbD0iMzYiLz48L3c6clByPjwvdzpzdHlsZT48dzpzdHlsZSB3OnR5cGU9InBhcmFncmFwaCIgdzpzdHlsZUlkPSJIZWFkaW5nMSI+PHc6bmFtZSB3OnZhbD0iaGVhZGluZyAxIi8+PHc6YmFzZWRPbiB3OnZhbD0iTm9ybWFsIi8+PHc6bmV4dCB3OnZhbD0iTm9ybWFsIi8+PHc6cUZvcm1hdC8+PHc6cFByPjx3OmtlZXBOZXh0Lz48dzpzcGFjaW5nIHc6YmVmb3JlPSIyNDAiIHc6YWZ0ZXI9IjEyMCIvPjx3Om91dGxpbmVMdmwgdzp2YWw9IjAiLz48L3c6cFByPjx3OnJQcj48dzpyRm9udHMgdzphc2NpaT0iVGltZXMgTmV3IFJvbWFuIiB3OmhBbnNpPSJUaW1lcyBOZXcgUm9tYW4iIHc6ZWFzdEFzaWE9IuWui+S9kyIgdzpjcz0iVGltZXMgTmV3IFJvbWFuIi8+PHc6Yi8+PHc6c3ogdzp2YWw9IjMyIi8+PC93OnJQcj48L3c6c3R5bGU+PHc6c3R5bGUgdzp0eXBlPSJwYXJhZ3JhcGgiIHc6c3R5bGVJZD0iSGVhZGluZzIiPjx3Om5hbWUgdzp2YWw9ImhlYWRpbmcgMiIvPjx3OmJhc2VkT24gdzp2YWw9Ik5vcm1hbCIvPjx3Om5leHQgdzp2YWw9Ik5vcm1hbCIvPjx3OnFGb3JtYXQvPjx3OnBQcj48dzprZWVwTmV4dC8+PHc6c3BhY2luZyB3OmJlZm9yZT0iMTgwIiB3OmFmdGVyPSI5MCIvPjx3Om91dGxpbmVMdmwgdzp2YWw9IjEiLz48L3c6cFByPjx3OnJQcj48dzpyRm9udHMgdzphc2NpaT0iVGltZXMgTmV3IFJvbWFuIiB3OmhBbnNpPSJUaW1lcyBOZXcgUm9tYW4iIHc6ZWFzdEFzaWE9IuWui+S9kyIgdzpjcz0iVGltZXMgTmV3IFJvbWFuIi8+PHc6Yi8+PHc6c3ogdzp2YWw9IjI4Ii8+PC93OnJQcj48L3c6c3R5bGU+PHc6c3R5bGUgdzp0eXBlPSJwYXJhZ3JhcGgiIHc6c3R5bGVJZD0iQ2FwdGlvbiI+PHc6bmFtZSB3OnZhbD0iY2FwdGlvbiIvPjx3OmJhc2VkT24gdzp2YWw9Ik5vcm1hbCIvPjx3OnFGb3JtYXQvPjx3OnBQcj48dzpqYyB3OnZhbD0iY2VudGVyIi8+PHc6c3BhY2luZyB3OmJlZm9yZT0iMTIwIiB3OmFmdGVyPSI2MCIvPjwvdzpwUHI+PHc6clByPjx3OnJGb250cyB3OmFzY2lpPSJUaW1lcyBOZXcgUm9tYW4iIHc6aEFuc2k9IlRpbWVzIE5ldyBSb21hbiIgdzplYXN0QXNpYT0i5a6L5L2TIiB3OmNzPSJUaW1lcyBOZXcgUm9tYW4iLz48dzpzeiB3OnZhbD0iMjEiLz48L3c6clByPjwvdzpzdHlsZT48dzpzdHlsZSB3OnR5cGU9ImNoYXJhY3RlciIgdzpzdHlsZUlkPSJDb21tZW50UmVmZXJlbmNlIj48dzpuYW1lIHc6dmFsPSJhbm5vdGF0aW9uIHJlZmVyZW5jZSIvPjx3OnJQcj48dzpzeiB3OnZhbD0iMTYiLz48L3c6clByPjwvdzpzdHlsZT48L3c6c3R5bGVzPlBLAwQUAAAAAAAAQIFdwRMBACQCAAAkAgAAHAAAAHdvcmQvX3JlbHMvZG9jdW1lbnQueG1sLnJlbHM8P3htbCB2ZXJzaW9uPSIxLjAiIGVuY29kaW5nPSJVVEYtOCIgc3RhbmRhbG9uZT0ieWVzIj8+CjxSZWxhdGlvbnNoaXBzIHhtbG5zPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvcGFja2FnZS8yMDA2L3JlbGF0aW9uc2hpcHMiPjxSZWxhdGlvbnNoaXAgSWQ9InJJZDEiIFR5cGU9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy9vZmZpY2VEb2N1bWVudC8yMDA2L3JlbGF0aW9uc2hpcHMvc3R5bGVzIiBUYXJnZXQ9InN0eWxlcy54bWwiLz48UmVsYXRpb25zaGlwIElkPSJySWQyIiBUeXBlPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvb2ZmaWNlRG9jdW1lbnQvMjAwNi9yZWxhdGlvbnNoaXBzL2NvbW1lbnRzIiBUYXJnZXQ9ImNvbW1lbnRzLnhtbCIvPjxSZWxhdGlvbnNoaXAgSWQ9InJJZDMiIFR5cGU9Imh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vb2ZmaWNlLzIwMTEvcmVsYXRpb25zaGlwcy9jb21tZW50c0V4dGVuZGVkIiBUYXJnZXQ9ImNvbW1lbnRzRXh0ZW5kZWQueG1sIi8+PC9SZWxhdGlvbnNoaXBzPlBLAwQUAAAAAAAAQIFdk2kziG0FAABtBQAAEQAAAHdvcmQvY29tbWVudHMueG1sPD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9InllcyI/Pgo8dzpjb21tZW50cyB4bWxuczp3PSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvd29yZHByb2Nlc3NpbmdtbC8yMDA2L21haW4iIHhtbG5zOncxND0iaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS9vZmZpY2Uvd29yZC8yMDEwL3dvcmRtbCIgeG1sbnM6dzE1PSJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL29mZmljZS93b3JkLzIwMTIvd29yZG1sIj48dzpjb21tZW50IHc6aWQ9IjIwMSIgdzphdXRob3I9IuWvvOW4iCIgdzpkYXRlPSIyMDI2LTExLTIwVDA5OjAwOjAwWiIgdzppbml0aWFscz0i5a+85biIIj48dzpwIHcxNDpwYXJhSWQ9IjFBMkIwMDExIiB3MTQ6dGV4dElkPSI3Nzc3Nzc3NyI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuihpeWGmemHjeWkjeasoeaVsDwvdzp0PjwvdzpyPjwvdzpwPjwvdzpjb21tZW50Pjx3OmNvbW1lbnQgdzppZD0iMjAyIiB3OmF1dGhvcj0i5a+85biIIiB3OmRhdGU9IjIwMjYtMTEtMjBUMDk6MDE6MDBaIiB3OmluaXRpYWxzPSLlr7zluIgiPjx3OnAgdzE0OnBhcmFJZD0iMUEyQjAwMTIiIHcxNDp0ZXh0SWQ9Ijc3Nzc3Nzc3Ij48dzpyPjx3OnQgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+6KGl5YWs5byP57yW5Y+3PC93OnQ+PC93OnI+PC93OnA+PC93OmNvbW1lbnQ+PHc6Y29tbWVudCB3OmlkPSIyMDMiIHc6YXV0aG9yPSLlr7zluIgiIHc6ZGF0ZT0iMjAyNi0xMS0yMFQwOTowMjowMFoiIHc6aW5pdGlhbHM9IuWvvOW4iCI+PHc6cCB3MTQ6cGFyYUlkPSIxQTJCMDAxMyIgdzE0OnRleHRJZD0iNzc3Nzc3NzciPjx3OnI+PHc6dCB4bWw6c3BhY2U9InByZXNlcnZlIj7mlrDmlofnjK7lubTku73or7fmoLjlr7k8L3c6dD48L3c6cj48L3c6cD48L3c6Y29tbWVudD48dzpjb21tZW50IHc6aWQ9IjIwNCIgdzphdXRob3I9IuWvvOW4iCIgdzpkYXRlPSIyMDI2LTExLTIwVDA5OjAzOjAwWiIgdzppbml0aWFscz0i5a+85biIIj48dzpwIHcxNDpwYXJhSWQ9IjFBMkIwMDE0IiB3MTQ6dGV4dElkPSI3Nzc3Nzc3NyI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuaAjuS5iOadpeeahD/ku43mnKror7TmmI48L3c6dD48L3c6cj48L3c6cD48L3c6Y29tbWVudD48dzpjb21tZW50IHc6aWQ9IjIwNSIgdzphdXRob3I9IuWvvOW4iCIgdzpkYXRlPSIyMDI2LTExLTIwVDA5OjA0OjAwWiIgdzppbml0aWFscz0i5a+85biIIj48dzpwIHcxNDpwYXJhSWQ9IjFBMkIwMDE1IiB3MTQ6dGV4dElkPSI3Nzc3Nzc3NyI+PHc6cj48dzp0IHhtbDpzcGFjZT0icHJlc2VydmUiPuWxgOmZkOWGmeW+l+WFt+S9kyzlj6/ku6U8L3c6dD48L3c6cj48L3c6cD48L3c6Y29tbWVudD48L3c6Y29tbWVudHM+UEsDBBQAAAAAAABAgV082YBbmQEAAJkBAAAZAAAAd29yZC9jb21tZW50c0V4dGVuZGVkLnhtbDw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04IiBzdGFuZGFsb25lPSJ5ZXMiPz4KPHcxNTpjb21tZW50c0V4IHhtbG5zOncxNT0iaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS9vZmZpY2Uvd29yZC8yMDEyL3dvcmRtbCI+PHcxNTpjb21tZW50RXggdzE1OnBhcmFJZD0iMUEyQjAwMTEiIHcxNTpkb25lPSIwIi8+PHcxNTpjb21tZW50RXggdzE1OnBhcmFJZD0iMUEyQjAwMTIiIHcxNTpkb25lPSIwIi8+PHcxNTpjb21tZW50RXggdzE1OnBhcmFJZD0iMUEyQjAwMTMiIHcxNTpkb25lPSIwIi8+PHcxNTpjb21tZW50RXggdzE1OnBhcmFJZD0iMUEyQjAwMTQiIHcxNTpkb25lPSIwIi8+PHcxNTpjb21tZW50RXggdzE1OnBhcmFJZD0iMUEyQjAwMTUiIHcxNTpkb25lPSIwIi8+PC93MTU6Y29tbWVudHNFeD5QSwMEFAAAAAAAAECBXdzokFeCAgAAggIAABEAAABkb2NQcm9wcy9jb3JlLnhtbDw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04IiBzdGFuZGFsb25lPSJ5ZXMiPz4KPGNwOmNvcmVQcm9wZXJ0aWVzIHhtbG5zOmNwPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvcGFja2FnZS8yMDA2L21ldGFkYXRhL2NvcmUtcHJvcGVydGllcyIgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIiB4bWxuczpkY3Rlcm1zPSJodHRwOi8vcHVybC5vcmcvZGMvdGVybXMvIiB4bWxuczp4c2k9Imh0dHA6Ly93d3cudzMub3JnLzIwMDEvWE1MU2NoZW1hLWluc3RhbmNlIj48ZGM6dGl0bGU+5bCP5Z6L5a215YyW566x5rip5bqm5o6n5Yi2KOiZmuaehCk8L2RjOnRpdGxlPjxkYzpjcmVhdG9yPuWbnueov+ekuuS+iyjomZrmnoQpPC9kYzpjcmVhdG9yPjxjcDpsYXN0TW9kaWZpZWRCeT7lm57nqL/npLrkvoso6Jma5p6EKTwvY3A6bGFzdE1vZGlmaWVkQnk+PGRjdGVybXM6Y3JlYXRlZCB4c2k6dHlwZT0iZGN0ZXJtczpXM0NEVEYiPjIwMjYtMTItMDFUMDA6MDA6MDBaPC9kY3Rlcm1zOmNyZWF0ZWQ+PGRjdGVybXM6bW9kaWZpZWQgeHNpOnR5cGU9ImRjdGVybXM6VzNDRFRGIj4yMDI2LTEyLTAyVDAwOjAwOjAwWjwvZGN0ZXJtczptb2RpZmllZD48L2NwOmNvcmVQcm9wZXJ0aWVzPlBLAQIUABQAAAAAAABAgV1asfrwtQMAALUDAAATAAAAAAAAAAAAAAAAAAAAAABbQ29udGVudF9UeXBlc10ueG1sUEsBAhQAFAAAAAAAAECBXXyMnre7AQAAuwEAAAsAAAAAAAAAAAAAAAAA5gMAAF9yZWxzLy5yZWxzUEsBAhQAFAAAAAAAAECBXWfhCn09IwAAPSMAABEAAAAAAAAAAAAAAAAAygUAAHdvcmQvZG9jdW1lbnQueG1sUEsBAhQAFAAAAAAAAECBXdADF41pCAAAaQgAAA8AAAAAAAAAAAAAAAAANikAAHdvcmQvc3R5bGVzLnhtbFBLAQIUABQAAAAAAABAgV3BEwEAJAIAACQCAAAcAAAAAAAAAAAAAAAAAMwxAAB3b3JkL19yZWxzL2RvY3VtZW50LnhtbC5yZWxzUEsBAhQAFAAAAAAAAECBXZNpM4htBQAAbQUAABEAAAAAAAAAAAAAAAAAKjQAAHdvcmQvY29tbWVudHMueG1sUEsBAhQAFAAAAAAAAECBXTzZgFuZAQAAmQEAABkAAAAAAAAAAAAAAAAAxjkAAHdvcmQvY29tbWVudHNFeHRlbmRlZC54bWxQSwECFAAUAAAAAAAAQIFd3OiQV4ICAACCAgAAEQAAAAAAAAAAAAAAAACWOwAAZG9jUHJvcHMvY29yZS54bWxQSwUGAAAAAAgACAAFAgAARz4AAAAA" }
  ];
  function sampleBytes(fileName) {
    const item = SAMPLE_ROUNDS.find((row) => row.fileName === fileName);
    return item ? base64Decode(item.base64) : null;
  }

  // src/ui/notices.js
  var NOTICE_TEXTS = {
    STORE_WRITE_FAILED: "\u5199\u5165\u672C\u5730\u5B58\u50A8\u5931\u8D25,\u672C\u6B21\u5185\u5BB9\u4E0D\u4F1A\u88AB\u4FDD\u5B58\u3002",
    RECORD_SAVE_FAILED: "\u672C\u6761\u8BB0\u5F55\u672A\u80FD\u4FDD\u5B58\u3002",
    RESTORE_WRITE_FAILED: "\u6062\u590D\u672A\u5B8C\u6210,\u672C\u5730\u6570\u636E\u53EF\u80FD\u4E0D\u5B8C\u6574\u3002",
    BACKUP_FAILED: "\u5907\u4EFD\u672A\u80FD\u5BFC\u51FA,\u8BF7\u91CD\u8BD5\u3002",
    RESTORE_FAILED: "\u6062\u590D\u672A\u80FD\u5B8C\u6210,\u5F53\u524D\u6570\u636E\u672A\u6539\u52A8\u3002",
    READ_FAILED: "\u6587\u4EF6\u8BFB\u53D6\u5931\u8D25,\u8BF7\u91CD\u8BD5\u3002",
    PARSE_FAILED: "\u8FD9\u4E2A\u6587\u4EF6\u672A\u80FD\u89E3\u6790,\u5176\u4ED6\u6587\u4EF6\u4E0D\u53D7\u5F71\u54CD\u3002"
  };
  var FALLBACK = "\u64CD\u4F5C\u672A\u5B8C\u6210";
  function noticeText(code, detail) {
    const base = NOTICE_TEXTS[code];
    if (base) return detail ? `${base}(${detail})` : base;
    return detail ? `${FALLBACK}:${detail}` : FALLBACK;
  }
  function pushNotice(list, text) {
    if (Array.isArray(list)) list.push(text);
    return list;
  }

  // src/ui/main.js
  var document = globalThis.document;
  var byId = (id) => document.getElementById(id);
  var dom = {
    hero: byId("hero-receipt"),
    focus: byId("focus-root"),
    guideToggle: byId("guide-toggle"),
    warning: byId("warning-slot"),
    guide: byId("guide-root"),
    rounds: byId("rounds-root"),
    reader: byId("reader-root"),
    aside: byId("aside-root"),
    report: byId("report-root"),
    data: byId("data-root"),
    receipt: byId("receipt-root"),
    notice: byId("notice-slot"),
    fileInput: byId("file-input"),
    dropZone: byId("drop-zone"),
    loadSample: byId("load-sample")
  };
  var state = {
    backend: null,
    roundStore: null,
    recordStore: null,
    settingsStore: null,
    linkStore: null,
    settings: null,
    rounds: [],
    selectedId: null,
    views: null,
    records: [],
    links: [],
    traces: { byKey: /* @__PURE__ */ new Map(), pairs: [] },
    currentAllCards: [],
    filters: { status: "all", roundId: "current" },
    activeCardKey: null
  };
  var notices = [];
  var viewCache = /* @__PURE__ */ new Map();
  var reader = createReader({
    root: dom.reader,
    onActivate: onReaderActivate,
    onSettingsChange: saveSettings
  });
  var cardsView = createCardsView({
    root: dom.aside,
    onActivate: activateCard,
    onSave: saveRecord,
    onFilterChange: changeFilter,
    onLink: changeLink,
    onFocus: openFocus
  });
  var dataView = createDataView({
    root: dom.data,
    onExport: exportBackupFile,
    onRestoreText: restoreFromText
  });
  var receiptView = createReceiptView({ root: dom.receipt, getData: receiptData });
  var heroReceipt = createHeroReceipt(dom.hero);
  var focusView = createFocusView({ root: dom.focus, onSave: saveRecord, onLink: changeLink });
  var guide = null;
  function showWarning(text) {
    if (!dom.warning) return;
    dom.warning.textContent = text;
    dom.warning.hidden = !text;
  }
  function renderNotices() {
    if (!dom.notice) return;
    clear(dom.notice);
    const recent = notices.slice(-12);
    for (const text of recent) {
      dom.notice.appendChild(element(document, "div", "hg-notice", text));
    }
  }
  function setReport(parsed) {
    if (!dom.report) return;
    createReportView(dom.report, buildReport(parsed), document);
  }
  function formatSize(bytes) {
    const size = Number(bytes) || 0;
    if (size < 1024) return `${size} B`;
    return `${(size / 1024).toFixed(1)} KB`;
  }
  function viewsFor(round) {
    if (!viewCache.has(round.id)) {
      const views = buildViews(round.parsed);
      viewCache.set(round.id, { views, cards: buildCards(views, round.id) });
    }
    return viewCache.get(round.id);
  }
  function renderRounds() {
    clear(dom.rounds);
    if (state.rounds.length === 0) {
      dom.rounds.appendChild(element(document, "p", "hg-muted", "\u8FD8\u6CA1\u6709\u5BFC\u5165\u8F6E\u6B21,\u9009\u62E9\u6216\u62D6\u5165 .docx \u5F00\u59CB\u3002"));
      return;
    }
    const list = element(document, "div", "hg-rounds");
    state.rounds.forEach((round, index) => {
      const isSelected = round.id === state.selectedId;
      const row = element(document, "div", `hg-round${isSelected ? " is-selected" : ""}`);
      const info = element(document, "div", "hg-round-info");
      info.appendChild(element(document, "div", "hg-round-name", round.fileName));
      const meta = `\u7B2C ${index + 1} \u8F6E \xB7 ${formatSize(round.size)}${round.persisted === false ? " \xB7 \u672A\u4FDD\u5B58" : ""}`;
      info.appendChild(element(document, "div", "hg-round-meta", meta));
      row.appendChild(info);
      const actions = element(document, "div", "hg-round-actions");
      const view = element(document, "button", "hg-btn hg-btn-sm", "\u67E5\u770B");
      view.type = "button";
      view.addEventListener("click", () => {
        selectRound(round.id);
      });
      const up = element(document, "button", "hg-btn hg-btn-sm", "\u4E0A\u79FB");
      up.type = "button";
      up.disabled = index === 0;
      up.addEventListener("click", () => moveRound(round.id, "up"));
      const down = element(document, "button", "hg-btn hg-btn-sm", "\u4E0B\u79FB");
      down.type = "button";
      down.disabled = index === state.rounds.length - 1;
      down.addEventListener("click", () => moveRound(round.id, "down"));
      actions.appendChild(view);
      actions.appendChild(up);
      actions.appendChild(down);
      row.appendChild(actions);
      list.appendChild(row);
    });
    dom.rounds.appendChild(list);
  }
  function renderCards() {
    const filters = state.filters;
    const roundsCards = state.rounds.map((round) => ({
      roundId: round.id,
      cards: viewsFor(round).cards
    }));
    let allCards = [];
    if (filters.roundId === "all") {
      for (const round of roundsCards) allCards = allCards.concat(round.cards);
    } else {
      const selected = roundsCards.find((round) => round.roundId === state.selectedId);
      if (selected) allCards = selected.cards;
    }
    state.currentAllCards = allCards;
    const visible = filterCards(allCards, {
      status: filters.status,
      roundId: null,
      records: state.records
    });
    cardsView.render({
      cards: visible,
      allCards,
      summary: summarizeCards(allCards, state.records),
      records: state.records,
      rounds: state.rounds,
      selectedId: state.selectedId,
      filters,
      traces: state.traces,
      roundsCards,
      links: state.links,
      timeline: (key) => timelineFor(key, roundsCards)
    });
    updateHeroReceipt();
  }
  function updateHeroReceipt() {
    const round = state.rounds.find((item) => item.id === state.selectedId);
    const cards = round ? viewsFor(round).cards : [];
    const map = new Map(state.records.map((record) => [record.id, record]));
    const counts = { revised: 0, partial: 0, declined: 0, discuss: 0, none: 0 };
    for (const card of cards) {
      const row = map.get(card.key);
      const status = row && row.status ? row.status : "none";
      counts[status] = (counts[status] || 0) + 1;
    }
    heroReceipt.update({
      fileName: round ? round.fileName : "",
      date: /* @__PURE__ */ new Date(),
      total: cards.length,
      counts,
      linked: (state.links || []).length
    });
  }
  async function refreshTraces() {
    state.links = await state.linkStore.listLinks();
    const roundsCards = state.rounds.map((round) => ({
      roundId: round.id,
      cards: viewsFor(round).cards
    }));
    state.traces = traceRounds(roundsCards, { links: state.links });
  }
  function receiptData() {
    const round = state.rounds.find((item) => item.id === state.selectedId);
    return {
      fileName: round ? round.fileName : "",
      date: /* @__PURE__ */ new Date(),
      cards: round ? viewsFor(round).cards : [],
      records: state.records,
      traces: state.traces
    };
  }
  async function refreshRounds() {
    state.rounds = await state.roundStore.listRounds();
    renderRounds();
  }
  async function selectRound(id) {
    if (state.selectedId && state.selectedId !== id) await cardsView.flush();
    state.selectedId = id;
    state.activeCardKey = null;
    const round = state.rounds.find((item) => item.id === id);
    if (!round) {
      state.views = null;
      reader.clear();
      state.records = await state.recordStore.listRecords();
      renderRounds();
      renderCards();
      return;
    }
    const entry = viewsFor(round);
    state.views = entry.views;
    reader.setViews(entry.views, { fileName: round.fileName });
    state.records = await state.recordStore.listRecords();
    renderRounds();
    renderCards();
  }
  async function moveRound(id, direction) {
    try {
      if (direction === "up") await state.roundStore.moveUp(id);
      else await state.roundStore.moveDown(id);
    } catch (error) {
      pushNotice(notices, noticeText("STORE_WRITE_FAILED"));
      renderNotices();
    }
    await refreshRounds();
    await refreshTraces();
    renderCards();
  }
  async function changeLink(card, targetKey) {
    try {
      if (!targetKey) {
        const existing = state.links.find((link) => link.toKey === card.key);
        if (existing) await state.linkStore.removeLink(existing.id);
      } else {
        await state.linkStore.saveLink({ fromKey: targetKey, toKey: card.key });
      }
      await refreshTraces();
      renderCards();
    } catch (error) {
      pushNotice(notices, noticeText("STORE_WRITE_FAILED"));
      renderNotices();
    }
  }
  function onReaderActivate(anchorId) {
    const card = (state.currentAllCards || []).find((item) => item.anchorIds.includes(anchorId));
    if (!card) return;
    state.activeCardKey = card.key;
    cardsView.setActiveKey(card.key);
    cardsView.scrollToCard(card.key);
  }
  async function activateCard(card) {
    if (card.roundId !== state.selectedId) {
      state.filters.roundId = "current";
      await selectRound(card.roundId);
    }
    state.activeCardKey = card.key;
    cardsView.setActiveKey(card.key);
    reader.activate(card.anchorIds[0]);
  }
  async function saveRecord(card, status, note) {
    try {
      const saved = await state.recordStore.saveRecord({
        key: card.key,
        roundId: card.roundId,
        anchorIds: card.anchorIds,
        status,
        note
      });
      state.records = await state.recordStore.listRecords();
      cardsView.patchRecord(card.key, saved);
      cardsView.setSummary(summarizeCards(state.currentAllCards || [], state.records));
      updateHeroReceipt();
      return saved;
    } catch (error) {
      cardsView.markSaveFailed(card.key);
      pushNotice(notices, noticeText("RECORD_SAVE_FAILED"));
      renderNotices();
      return null;
    }
  }
  function openFocus(start) {
    const round = state.rounds.find((item) => item.id === state.selectedId);
    const cards = round ? viewsFor(round).cards : [];
    if (cards.length === 0) return;
    const roundsCards = state.rounds.map((item) => ({ roundId: item.id, cards: viewsFor(item).cards }));
    const startKey = typeof start === "string" ? start : start && start.key ? start.key : null;
    focusView.open({ cards, records: state.records, traces: state.traces, links: state.links, roundsCards, startKey });
  }
  async function changeFilter(patch) {
    await cardsView.flush();
    if (patch.status) {
      state.filters.status = patch.status;
      renderCards();
    }
    if (patch.roundId) {
      const value = patch.roundId;
      if (value === "current" || value === "all") {
        state.filters.roundId = value;
        renderCards();
      } else {
        state.filters.roundId = "current";
        await selectRound(value);
      }
    }
  }
  async function saveSettings(next) {
    try {
      state.settings = await state.settingsStore.save(next);
      reader.applySettings(state.settings);
    } catch (error) {
      pushNotice(notices, noticeText("STORE_WRITE_FAILED"));
      renderNotices();
    }
  }
  async function importFiles(files) {
    await ready;
    const list = Array.from(files || []);
    if (list.length === 0) return;
    let lastId = null;
    for (const file of list) {
      if (!/\.docx$/i.test(file.name)) {
        pushNotice(notices, `${file.name} \u4E0D\u662F .docx \u6587\u4EF6,\u5DF2\u8DF3\u8FC7\u3002`);
        continue;
      }
      let bytes;
      try {
        bytes = new Uint8Array(await file.arrayBuffer());
      } catch (error) {
        pushNotice(notices, noticeText("READ_FAILED", file.name));
        continue;
      }
      let parsed;
      try {
        parsed = parseDocx(file.name, bytes, { DOMParser: globalThis.DOMParser });
      } catch (error) {
        const reason = error && error.message ? error.message : "\u65E0\u6CD5\u89E3\u6790";
        pushNotice(notices, `${file.name}:${reason}`);
        continue;
      }
      setReport(parsed);
      state.records = await state.recordStore.listRecords();
      try {
        const record = await state.roundStore.addRound({
          fileName: file.name,
          size: bytes.length,
          bytes,
          parsed
        });
        lastId = record.id;
      } catch (error) {
        pushNotice(notices, noticeText("STORE_WRITE_FAILED"));
        if (error && error.record) lastId = error.record.id;
      }
    }
    renderNotices();
    await refreshRounds();
    await refreshTraces();
    if (lastId) await selectRound(lastId);
    else renderCards();
  }
  async function loadSample() {
    await ready;
    let lastId = null;
    for (const item of SAMPLE_ROUNDS) {
      const bytes = sampleBytes(item.fileName);
      if (!bytes || bytes.length === 0) continue;
      let parsed;
      try {
        parsed = parseDocx(item.fileName, bytes, { DOMParser: globalThis.DOMParser });
      } catch (error) {
        continue;
      }
      setReport(parsed);
      try {
        const record = await state.roundStore.addRound({
          fileName: item.fileName,
          size: bytes.length,
          bytes,
          parsed
        });
        lastId = record.id;
      } catch (error) {
        if (error && error.record) lastId = error.record.id;
        pushNotice(notices, noticeText("STORE_WRITE_FAILED"));
      }
    }
    pushNotice(notices, "\u5DF2\u8F7D\u5165\u865A\u6784\u793A\u4F8B(\u6837\u672C A \u7684 r1/r2),\u4EC5\u7528\u4E8E\u8BD5\u7528\u3002");
    renderNotices();
    await refreshRounds();
    await refreshTraces();
    if (lastId) await selectRound(lastId);
    else renderCards();
  }
  async function exportBackupFile() {
    await ready;
    try {
      await cardsView.flush();
      const rounds = await state.roundStore.listRounds();
      const records = await state.recordStore.listRecords();
      const settings = await state.settingsStore.load();
      const backup = buildBackup({ rounds, records, settings });
      const name = backupFileName(/* @__PURE__ */ new Date());
      const blob = new Blob([JSON.stringify(backup)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2e3);
      dataView.setStatus(`\u5DF2\u5BFC\u51FA\u5907\u4EFD:${name}`);
    } catch (error) {
      dataView.setStatus(noticeText("BACKUP_FAILED"), true);
    }
  }
  async function restoreFromText(text) {
    await ready;
    let backup;
    try {
      backup = readBackup(text);
    } catch (error) {
      const message = error.code === "BAD_JSON" ? "\u8FD9\u4E0D\u662F\u6709\u6548\u7684\u5907\u4EFD\u6587\u4EF6(JSON \u89E3\u6790\u5931\u8D25)\u3002" : error.message;
      dataView.setStatus(message, true);
      return;
    }
    let prepared;
    try {
      prepared = prepareRestore(backup, { parseDocx, DOMParser: globalThis.DOMParser });
    } catch (error) {
      dataView.setStatus(error.message, true);
      return;
    }
    const question = `\u5C06\u66FF\u6362\u5F53\u524D\u672C\u5730\u6570\u636E,\u7EE7\u7EED\u5417?
\u5907\u4EFD\u542B ${prepared.rounds.length} \u8F6E\u3001${prepared.records.length} \u6761\u8BB0\u5F55\u3002`;
    if (typeof globalThis.confirm === "function" && !globalThis.confirm(question)) {
      dataView.setStatus("\u5DF2\u53D6\u6D88\u6062\u590D,\u5F53\u524D\u6570\u636E\u672A\u6539\u52A8\u3002");
      return;
    }
    try {
      const result = await applyRestore(prepared, {
        roundStore: state.roundStore,
        settingsStore: state.settingsStore,
        backend: state.backend
      });
      viewCache.clear();
      state.records = await state.recordStore.listRecords();
      state.settings = await state.settingsStore.load();
      reader.applySettings(state.settings);
      await refreshRounds();
      await refreshTraces();
      if (state.rounds.length > 0) await selectRound(state.rounds[0].id);
      let message = `\u5DF2\u6062\u590D ${result.roundCount} \u8F6E\u3001${result.recordCount} \u6761\u8BB0\u5F55\u3002`;
      if (result.untrackedRecords > 0) {
        message += `\u5176\u4E2D ${result.untrackedRecords} \u6761\u8BB0\u5F55\u7684\u8F6E\u6B21\u5F85\u786E\u8BA4\u3002`;
      }
      dataView.setStatus(message);
    } catch (error) {
      const message = noticeText("RESTORE_WRITE_FAILED");
      dataView.setStatus(message, true);
      pushNotice(notices, message);
      renderNotices();
    }
  }
  function bindImport() {
    dom.fileInput.addEventListener("change", async () => {
      const files = Array.from(dom.fileInput.files || []);
      dom.fileInput.value = "";
      await importFiles(files);
    });
    dom.dropZone.addEventListener("click", () => dom.fileInput.click());
    dom.dropZone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dom.fileInput.click();
      }
    });
    dom.dropZone.addEventListener("dragover", (event) => {
      event.preventDefault();
      dom.dropZone.classList.add("is-over");
    });
    dom.dropZone.addEventListener("dragleave", () => dom.dropZone.classList.remove("is-over"));
    dom.dropZone.addEventListener("drop", async (event) => {
      event.preventDefault();
      dom.dropZone.classList.remove("is-over");
      await importFiles(Array.from(event.dataTransfer.files || []));
    });
    if (dom.loadSample) {
      dom.loadSample.addEventListener("click", () => {
        loadSample();
      });
    }
  }
  async function openBackend() {
    try {
      if (!globalThis.indexedDB) throw new Error("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 IndexedDB");
      const candidate = createIdbBackend(globalThis.indexedDB);
      await candidate.ready();
      return candidate;
    } catch (error) {
      const detail = error && error.message ? error.message : "\u672A\u77E5\u539F\u56E0";
      pushNotice(notices, `\u672C\u5730\u6570\u636E\u5E93\u4E0D\u53EF\u7528,\u672C\u6B21\u5185\u5BB9\u4E0D\u4F1A\u88AB\u4FDD\u5B58\u3002(${detail})`);
      renderNotices();
      return createMemoryBackend();
    }
  }
  async function bootGuide() {
    if (!dom.guide) return;
    guide = createGuideController({
      root: dom.guide,
      store: createGuideStore(state.backend),
      toggle: dom.guideToggle,
      onError: () => {
        pushNotice(notices, noticeText("STORE_WRITE_FAILED"));
        renderNotices();
      }
    });
    await guide.init();
  }
  async function boot() {
    bindImport();
    const backend = await openBackend();
    state.backend = backend;
    state.roundStore = createRoundStore(backend);
    state.recordStore = createRecordStore(backend);
    state.settingsStore = createSettingsStore(backend);
    state.linkStore = createLinkStore(backend);
    state.settings = await state.settingsStore.load();
    reader.applySettings(state.settings);
    if (!backend.persistent) showWarning("\u672C\u6B21\u5185\u5BB9\u4E0D\u4F1A\u88AB\u4FDD\u5B58(\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B\u672C\u5730\u6570\u636E\u5E93\u6216\u5DF2\u88AB\u7981\u7528)\u3002");
    if (dom.report) dom.report.textContent = "\u5BFC\u5165 docx \u540E,\u8FD9\u91CC\u663E\u793A\u89E3\u6790\u62A5\u544A\u3002";
    await bootGuide();
    await refreshRounds();
    await refreshTraces();
    if (state.rounds.length > 0) await selectRound(state.rounds[0].id);
    else {
      reader.clear();
      renderCards();
    }
    renderNotices();
  }
  var ready = boot().catch((error) => {
    showWarning(`\u9875\u9762\u521D\u59CB\u5316\u5931\u8D25:${error && error.message ? error.message : error}`);
  });
})();
