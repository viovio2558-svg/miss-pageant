(function () {
  "use strict";
  var BANK = { bank: "ธนาคารกสิกรไทย", no: "0711739793", holder: "ชวิศ ทิพยามาตย์" };
  var CONT = [
    { key: "africa", label: "Africa" }, { key: "america", label: "America" },
    { key: "europe", label: "Europe" }, { key: "asia", label: "Asia & Oceania" }
  ];
  var LISTS = {"africa":"Algeria|Angola|Benin|Botswana|Burkina Faso|Burundi|Cabo Verde|Cameroon|Central African Republic|Chad|Comoros|Congo|Côte d'Ivoire|Djibouti|Egypt|Equatorial Guinea|Eritrea|Eswatini|Ethiopia|Gabon|Gambia|Ghana|Guinea|Kenya|Lesotho|Liberia|Libya|Madagascar|Malawi|Mali|Mauritania|Mauritius|Morocco|Mozambique|Namibia|Nigeria|Rwanda|São Tomé and Príncipe|Senegal|Seychelles|Sierra Leone|Somalia|South Africa|South Sudan|Sudan|Tanzania|Togo|Tunisia|Uganda|Zambia|Zimbabwe|Réunion|Mayotte|Western Sahara|Saint Helena","america":"Antigua and Barbuda|Argentina|Bahamas|Barbados|Belize|Bolivia|Brazil|Canada|Chile|Colombia|Costa Rica|Cuba|Dominican Republic|Ecuador|El Salvador|Grenada|Guatemala|Guyana|Haiti|Honduras|Jamaica|Mexico|Nicaragua|Panama|Paraguay|Peru|Saint Kitts and Nevis|Saint Lucia|Saint Vincent and the Grenadines|Suriname|Trinidad and Tobago|United States|Uruguay|Venezuela|Puerto Rico|Aruba|Bermuda|Cayman Islands|Curaçao|Greenland|Guadeloupe|Martinique|U.S. Virgin Islands|Turks and Caicos Islands|Anguilla|Montserrat|French Guiana|Falkland Islands|Bonaire|Saba|Sint Eustatius|Saint Barthélemy|Saint Martin","europe":"Albania|Andorra|Austria|Belarus|Belgium|Bosnia and Herzegovina|Bulgaria|Croatia|Czechia|Denmark|Estonia|Finland|France|Germany|Greece|Hungary|Iceland|Ireland|Italy|Kosovo|Latvia|Liechtenstein|Lithuania|Luxembourg|Malta|Moldova|Monaco|Montenegro|Netherlands|North Macedonia|Norway|Poland|Portugal|Romania|Russia|San Marino|Serbia|Slovakia|Slovenia|Spain|Sweden|Switzerland|Ukraine|United Kingdom|Vatican City|Gibraltar|Isle of Man|Jersey|Guernsey|Faroe Islands|Åland Islands","asia":"Afghanistan|Armenia|Australia|Azerbaijan|Bahrain|Bangladesh|Bhutan|Brunei|Cambodia|China|Cyprus|Fiji|Georgia|India|Indonesia|Iran|Iraq|Israel|Japan|Jordan|Kazakhstan|Kiribati|Kuwait|Kyrgyzstan|Laos|Lebanon|Malaysia|Maldives|Marshall Islands|Micronesia|Mongolia|Myanmar|Nauru|Nepal|New Zealand|North Korea|Oman|Pakistan|Palau|Palestine|Papua New Guinea|Philippines|Qatar|Samoa|Saudi Arabia|Singapore|Solomon Islands|South Korea|Sri Lanka|Syria|Taiwan|Tajikistan|Thailand|Timor-Leste|Tonga|Turkey|Turkmenistan|Tuvalu|United Arab Emirates|Uzbekistan|Vanuatu|Vietnam|Yemen|Hong Kong|Macau|Guam|New Caledonia|French Polynesia|Cook Islands|Niue|Northern Mariana Islands"};
  var PROMPT_LINES = [
    "Use the exact same character from the reference image, STRICTLY preserve Roblox character identity, keep the exact same face, facial features, makeup, hairstyle, hair color, outfit, accessories, body shape, and proportions EXACTLY, do not change anything",
    "stylized Roblox character render, NOT real human, NOT photorealistic / game-like aesthetic, smooth plastic-like texture",
    "single character in a high-fashion beauty queen editorial photoshoot (no crown)",
    "@POSE@",
    "facial expression: neutral confident face, subtle smirk (slight corner lip raise), sharp eyes, fierce and calm, beauty queen attitude, spies vibe, NOT smiling, NOT cheerful",
    "strong eye contact with camera, slightly lifted chin for powerful presence",
    "professional black studio setup: deep black seamless background, luxury minimal aesthetic",
    "studio lighting: soft key light from front for face clarity, strong rim light from behind to create glowing edge highlights around hair and body, subtle shadow contrast for dramatic depth, glossy highlights on outfit",
    "cinematic high contrast lighting, rich shadows, premium editorial mood",
    "ultra sharp focus, crisp details, high clarity, 8k quality",
    "clean dark color grading, gold/neutral highlight tones, polished luxury finish",
    "minimal composition, centered framing",
    "4:5 aspect ratio"
  ];
  var POSES = [
    "elegant pose: standing confidently, body slightly angled, one hand on waist, model posture, poised and graceful",
    "elegant pose: standing confidently, body slightly angled, one hand softly touching the collarbone, model posture, poised and graceful"
  ];
  var RULES = [
    { h: "คุณสมบัติผู้สมัคร", items: [
      "ผู้สมัครลงแข่งขันได้มากสุด 2 ทวีป",
      "หากลง 2 ทวีป ต้องใช้ชื่อจริงไม่ซ้ำกัน",
      "ใช้นามสกุลเดียวกันได้",
      "ไม่สามารถนำสังกัดบ้านมาใช้เป็นนามสกุลได้",
      "ห้ามใช้ทั้งชื่อและนามสกุลที่เป็นชื่อเดียวกับบุคคลในชีวิตจริง"
    ] },
    { h: "กติกาการสมัคร", items: [
      "ผู้สมัครต้องเลือกประเทศที่ต้องการลงประกวด",
      { key: "ประเทศที่ยืนยันแล้วถูกล็อกทันที ใครกดยืนยันก่อนได้ก่อน" },
      { key: "หลังกดยืนยัน ต้องโอนค่าสมัครและแนบสลิปภายใน 5 นาที ถ้าไม่ทัน ประเทศจะหลุดทันทีและต้องกรอกใหม่" },
      "ชื่อจะขึ้นในทำเนียบผู้สมัครหลังทีมงานยืนยันการชำระแล้ว",
      "เมื่อส่งใบสมัคร ถือว่ายอมรับกติกาและผลการตัดสินทั้งหมดของเวที",
      "ตรวจเช็กทุกอย่างให้เรียบร้อยก่อนกดยืนยัน"
    ] }
  ];
  var VIEWS = ["home", "roster", "wiki", "register", "admin"];

  function slugify(n) { return n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  var COUNTRIES = [];
  CONT.forEach(function (c) { LISTS[c.key].split("|").sort(function (a, b) { return a.localeCompare(b); }).forEach(function (n) { COUNTRIES.push({ slug: slugify(n), name: n, cont: c.key }); }); });
  var BY_SLUG = {}; COUNTRIES.forEach(function (c) { BY_SLUG[c.slug] = c; });

  function $(id) { return document.getElementById(id); }
  function mk(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function contLabel(k) { for (var i = 0; i < CONT.length; i++) if (CONT[i].key === k) return CONT[i].label; return k; }
  function fmtAcct(n) { return n.slice(0, 3) + "-" + n.slice(3, 4) + "-" + n.slice(4, 9) + "-" + n.slice(9); }
  function baht(n) { return Number(n).toLocaleString("th-TH") + " บาท"; }
  function fmtDate(v) { try { return new Date(v).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Bangkok" }); } catch (e) { return String(v || ""); } }
  function mmss(ms) { if (ms < 0) ms = 0; var s = Math.ceil(ms / 1000), m = Math.floor(s / 60); s = s % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }
  function dhm(ms) { var m = Math.max(1, Math.round(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60); m = m % 60; return (d ? d + " วัน " : "") + (h ? h + " ชม. " : "") + (d ? "" : m + " นาที"); }
  function toLocalInput(ms) { if (!ms) return ""; var d = new Date(ms), p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes()); }
  function fromLocalInput(v) { if (!v) return null; var t = new Date(v).getTime(); return isNaN(t) ? null : t; }

  /* ---------- owner token (identifies this browser) ---------- */
  function makeToken() { var a = new Uint8Array(24); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return b.toString(16).padStart(2, "0"); }).join(""); }
  var memToken = null;
  function ownerToken() {
    try { var t = localStorage.getItem("mm-owner"); if (!t) { t = makeToken(); localStorage.setItem("mm-owner", t); } return t; }
    catch (e) { if (!memToken) memToken = makeToken(); return memToken; }
  }

  var S = {
    aSel: {}, aVis: [], offset: 0, settings: {}, content: {}, taken: {}, approved: [], me: [], admin: false, role: "", perms: [], staffName: "", adminList: [],
    loaded: false, view: "home", tab: "africa", q: "", sel: null, busy: false, lastMe: {},
    rTab: "all", rQ: "", aTab: "all", aQ: "", mineSig: "", themeSig: "", brandSig: "", edSig: "", heroSig: "", settingsFilled: false,
    heroIdx: 0, heroTimer: null, polling: false, pollTimer: null, queue: Promise.resolve(), blobs: {}
  };
  function nowMs() { return Date.now() + S.offset; }
  // สิทธิ์ของผู้ที่ล็อกอินหน้าแอดมิน (แอดมินหลักได้ทั้งหมด) ฝั่งเซิร์ฟเวอร์เช็กซ้ำทุกคำสั่ง ตรงนี้แค่ซ่อนปุ่ม
  function can(k) { return S.admin && (S.role === "admin" || S.perms.indexOf(k) !== -1); }

  /* ---------- api ---------- */
  async function api(path, opts) {
    opts = opts || {};
    var headers = { "x-owner": ownerToken() };
    var init = { method: opts.method || "GET", headers: headers, credentials: "same-origin" };
    if (opts.json) { headers["content-type"] = "application/json"; init.body = JSON.stringify(opts.json); }
    if (opts.form) init.body = opts.form;
    var res, data = {};
    try { res = await fetch(path, init); } catch (e) { return { ok: false, status: 0, data: { message: "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้" } }; }
    try { data = await res.json(); } catch (e) {}
    return { ok: res.ok, status: res.status, data: data };
  }
  async function poll() {
    if (S.polling) return; S.polling = true;
    try {
      var r = await api("/api/state");
      if (r.ok) {
        var d = r.data; S.offset = d.now - Date.now(); S.settings = d.settings || {}; S.content = d.content || {};
        S.taken = d.taken || {}; S.approved = d.approved || []; S.admin = !!d.admin; S.role = d.role || ""; S.perms = d.perms || []; S.staffName = d.staffName || "";
        var prev = S.lastMe; S.me = d.me || []; S.lastMe = {};
        S.me.forEach(function (m) { S.lastMe[m.slug] = m; });
        if (S.loaded) Object.keys(prev).forEach(function (k) { if (!S.lastMe[k] && !prev[k].slipAt) setStatus("ประเทศ " + prev[k].country + " ไม่ได้อยู่กับคุณแล้ว (หมดเวลาหรือถูกปล่อย) ต้องกรอกและเลือกใหม่", true); });
        S.loaded = true; $("adminLink").hidden = !S.admin;
        if (can("list") && S.view === "admin") { var l = await api("/api/admin/list"); if (l.ok) S.adminList = l.data.list || []; }
        if (!$("status").dataset.sticky) setStatus("");
        render();
        if (S.view === "wiki" && !W.draft) loadWiki();
      } else { setStatus("เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กำลังลองใหม่...", true); }
    } finally { S.polling = false; scheduleNext(); }
  }
  function scheduleNext() {
    clearTimeout(S.pollTimer);
    var ms = S.view === "register" ? 5000 : S.view === "admin" ? 8000 : 20000;
    S.pollTimer = setTimeout(function () { if (document.hidden) scheduleNext(); else poll(); }, ms);
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) poll(); });

  /* ---------- derived state ---------- */
  var STATE_TH = { unpaid: "รอชำระ", pending: "รอตรวจสลิป", approved: "ยืนยันแล้ว", rejected: "สลิปไม่ผ่าน" };
  var STATE_TH_FREE = { unpaid: "รอตรวจสอบ", pending: "รอตรวจสอบ", approved: "ยืนยันแล้ว", rejected: "ไม่ผ่าน" };
  function stateTh(st) { return (isFree() ? STATE_TH_FREE : STATE_TH)[st]; }
  function chip(st, rej) { return mk("span", "chip " + st, rej ? "ไม่ผ่าน · รอแก้ไข" : stateTh(st)); }
  function chFee(ch) { return ch && ch.fee != null && ch.fee !== "" ? ch.fee : (S.settings.fee != null && S.settings.fee !== "" ? S.settings.fee : null); }
  function feeTextFor(ch) { var f = chFee(ch); return f != null ? baht(f) : "ตามที่ทีมงานแจ้ง"; }
  function feeText() { return S.settings.fee != null && S.settings.fee !== "" ? baht(S.settings.fee) : "ตามที่ทีมงานแจ้ง"; }
  function schedule() {
    var s = S.settings, now = nowMs();
    if (s.open === false) return { open: false, text: "ปิดรับสมัครชั่วคราว" };
    if (s.opensAt && now < s.opensAt) return { open: false, text: "เปิดรับสมัคร " + fmtDate(s.opensAt) + " (อีก " + dhm(s.opensAt - now) + ")" };
    if (s.closesAt && now >= s.closesAt) return { open: false, text: "ปิดรับสมัครแล้ว" };
    if (s.closesAt) return { open: true, text: "ปิดรับสมัคร " + fmtDate(s.closesAt) + " (เหลือ " + dhm(s.closesAt - now) + ")" };
    return { open: true, text: "เปิดรับสมัครแล้ว" };
  }
  function isOpen() { return schedule().open; }
  function mineOf(slug) { return S.lastMe[slug] || null; }

  function setStatus(msg, warn) {
    var n = $("status");
    if (!msg) { n.hidden = true; delete n.dataset.sticky; return; }
    n.hidden = false; n.textContent = msg; n.className = "notice" + (warn ? " warn" : "");
  }
  function copyText(text, btn, label) {
    var done = function () { btn.textContent = "คัดลอกแล้ว"; setTimeout(function () { btn.textContent = label; }, 1500); };
    var fb = function () { btn.textContent = "คัดลอกไม่ได้ เลือกข้อความเอง"; };
    try { navigator.clipboard.writeText(text).then(done, fb); } catch (e) { fb(); }
  }
  function makeTabs(host, items, cur, onPick) {
    host.textContent = "";
    items.forEach(function (it) {
      var b = mk("button", "tab"); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(cur === it.key));
      b.appendChild(mk("span", null, it.label)); if (it.sub != null) b.appendChild(mk("small", null, it.sub));
      b.addEventListener("click", function () { onPick(it.key); }); host.appendChild(b);
    });
  }

  /* ---------- images ---------- */
  function checkFile(f) {
    if (!f) return "กรุณาเลือกรูป";
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return "รองรับเฉพาะไฟล์ png, jpg หรือ webp";
    if (f.size > 30 * 1024 * 1024) return "ไฟล์ใหญ่เกิน 30 MB";
    return "";
  }
  function toBlob(cv, type, q) { return new Promise(function (res) { cv.toBlob(res, type, q); }); }
  async function compress(file, maxDim, maxBytes) {
    maxBytes = maxBytes || 1700000;
    var bmp = await createImageBitmap(file), scale = Math.min(1, maxDim / Math.max(bmp.width, bmp.height)), best = null;
    for (var round = 0; round < 5; round++) {
      var w = Math.max(1, Math.round(bmp.width * scale)), h = Math.max(1, Math.round(bmp.height * scale));
      var cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      var ctx = cv.getContext("2d"); ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h); ctx.drawImage(bmp, 0, 0, w, h);
      for (var q = 0.9; q >= 0.45; q -= 0.15) {
        var b = await toBlob(cv, "image/webp", q);
        if (!b || b.type !== "image/webp") b = await toBlob(cv, "image/jpeg", q);
        if (b) { best = b; if (b.size <= maxBytes) return b; }
      }
      scale *= 0.8;
    }
    if (bmp.close) bmp.close();
    return best;
  }
  function imgUrl(id) { return "/img/" + id; }
  function picEl(assetId, alt) {
    if (assetId) {
      var img = document.createElement("img"); img.alt = alt || ""; img.src = imgUrl(assetId); img.loading = "lazy";
      img.addEventListener("error", function () { img.replaceWith(mk("div", "ph", "✦")); });
      return img;
    }
    return mk("div", "ph", "✦");
  }
  async function secureBlobUrl(id) {
    if (S.blobs[id]) return S.blobs[id];
    var res = await fetch("/img/" + id, { headers: { "x-owner": ownerToken() }, credentials: "same-origin" });
    if (!res.ok) throw new Error("http " + res.status);
    return (S.blobs[id] = URL.createObjectURL(await res.blob()));
  }
  function secureImg(id, alt, cls) {
    var img = mk("img", cls || ""); img.alt = alt || ""; img.style.background = "var(--panel-2)";
    secureBlobUrl(id).then(function (u) { img.src = u; }, function () { img.replaceWith(mk("div", "ph", "✦")); });
    return img;
  }
  function saveBlob(filename, blob) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }

  /* ---------- modal ---------- */
  function closeModal() { $("modalHost").textContent = ""; document.removeEventListener("keydown", onEsc); }
  function onEsc(e) { if (e.key === "Escape" && !S.busy) closeModal(); }
  function modal(build, wide) {
    var host = $("modalHost"); host.textContent = "";
    var veil = mk("div", "veil"), m = mk("div", "modal" + (wide ? " wide" : ""));
    m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    build(m); veil.appendChild(m); host.appendChild(veil);
    veil.addEventListener("click", function (e) { if (e.target === veil && !S.busy) closeModal(); });
    document.addEventListener("keydown", onEsc);
    var f = m.querySelector("button.btn:not(.ghost)"); if (f) f.focus();
    return m;
  }
  function summary(m, rows) { var dl = mk("dl"); rows.forEach(function (r) { dl.appendChild(mk("dt", null, r[0])); dl.appendChild(mk("dd", null, r[1])); }); m.appendChild(dl); }
  function appendNewsLinks(m) {
    var ls = getLinks().filter(function (l) { return l.url && /^https?:\/\//i.test(l.url); });
    if (!ls.length) return;
    m.appendChild(mk("p", null, "ติดตามข่าวสารต่อได้ที่"));
    var box = mk("div", "flinks"); box.style.marginBottom = "14px";
    ls.forEach(function (l) { var a = mk("a", l.live ? "live" : "", l.label || l.url); a.href = l.url; a.target = "_blank"; a.rel = "noopener noreferrer"; box.appendChild(a); });
    m.appendChild(box);
  }
  function showResult(m, title, body, ok, links) {
    m.textContent = ""; m.appendChild(mk("h3", null, title)); if (body) m.appendChild(mk("p", null, body));
    if (links) appendNewsLinks(m);
    var row = mk("div", "row"); row.style.justifyContent = "flex-end";
    var b = mk("button", "btn", ok ? "เรียบร้อย" : "ปิด"); b.type = "button"; b.addEventListener("click", closeModal);
    row.appendChild(b); m.appendChild(row); b.focus();
  }
  function lightbox(title, srcPromise, saveFn) {
    modal(function (m) {
      m.appendChild(mk("h3", null, title));
      var img = mk("img", "big"); img.alt = title; m.appendChild(img);
      Promise.resolve(srcPromise).then(function (u) { img.src = u; });
      var row = mk("div", "row"); row.style.justifyContent = "flex-end";
      if (saveFn) { var sv = mk("button", "btn", "บันทึกรูป"); sv.type = "button"; sv.addEventListener("click", saveFn); row.appendChild(sv); }
      var cl = mk("button", "btn ghost", "ปิด"); cl.type = "button"; cl.addEventListener("click", closeModal); row.appendChild(cl); m.appendChild(row);
    }, true);
  }

  function isFree() { return S.settings.free === true; }
  // โหมดไม่เก็บค่าสมัคร: เปลี่ยนข้อความกติกา 2 ข้อที่พูดถึงการโอนเงิน
  var FREE_RULES = { "หลังกดยืนยัน ต้องโอนค่าสมัครและแนบสลิปภายใน 5 นาที ถ้าไม่ทัน ประเทศจะหลุดทันทีและต้องกรอกใหม่": "ไม่เก็บค่าสมัคร หลังกดยืนยันไม่ต้องโอนเงิน ทีมงานจะตรวจสอบใบสมัครของคุณ", "ชื่อจะขึ้นในทำเนียบผู้สมัครหลังทีมงานยืนยันการชำระแล้ว": "ชื่อจะขึ้นในทำเนียบผู้สมัครหลังทีมงานตรวจสอบและยืนยันแล้ว" };
  function renderRules(host) {
    host.textContent = "";
    RULES.forEach(function (g) {
      var d = mk("div"); d.appendChild(mk("h3", null, g.h)); var ul = mk("ul");
      g.items.forEach(function (it) { var tx = typeof it === "string" ? it : it.key; if (isFree() && FREE_RULES[tx]) tx = FREE_RULES[tx]; ul.appendChild(mk("li", typeof it === "string" ? "" : "key", tx)); });
      d.appendChild(ul); host.appendChild(d);
    });
  }
  function defaultPayments() { return [{ name: BANK.bank, no: "071-1-73979-3", holder: BANK.holder, note: "", qr: "", logo: "" }]; }
  function getPayments() { var p = S.content && S.content.payments; return p && p.length ? p : defaultPayments(); }
  var payPick = 0;
  function payCard(ch, showNote) {
    var b = mk("div", "bank");
    if (ch.name) b.appendChild(mk("div", "pn", ch.name));
    if (ch.no) b.appendChild(mk("div", "acct", ch.no));
    if (ch.holder) b.appendChild(mk("div", null, "ชื่อบัญชี " + ch.holder));
    if (showNote && ch.note) b.appendChild(mk("div", "hint", ch.note));
    if (ch.qr) {
      var q = mk("img", "payqr"); q.src = imgUrl(ch.qr); q.alt = "QR " + (ch.name || "ชำระเงิน"); q.loading = "lazy";
      q.addEventListener("click", function () { lightbox("QR " + (ch.name || "ชำระเงิน"), Promise.resolve(imgUrl(ch.qr))); }); b.appendChild(q);
    }
    if (ch.no) {
      var cp = mk("button", "btn ghost sm", "คัดลอกเลขบัญชี"); cp.type = "button"; cp.style.alignSelf = "flex-start";
      var digits = ch.no.replace(/[^0-9]/g, "");
      cp.addEventListener("click", function () { copyText(digits.length >= 6 ? digits : ch.no, cp, "คัดลอกเลขบัญชี"); }); b.appendChild(cp);
    }
    return b;
  }
  function bankBox(onFee) {
    var w = mk("div", "paybox"), chs = getPayments();
    var feeRow = mk("div", "bank"), feeAmt = mk("span", "amt");
    feeRow.appendChild(document.createTextNode("ค่าสมัคร ")); feeRow.appendChild(feeAmt);
    function showFee(ch) { feeAmt.textContent = feeTextFor(ch); if (onFee) onFee(chFee(ch)); }
    if (chs.length === 1) { w.appendChild(payCard(chs[0], true)); showFee(chs[0]); w.appendChild(feeRow); return w; }
    w.appendChild(mk("div", "hint", "เลือกช่องทางชำระเงิน"));
    var grid = mk("div", "paygrid"), detail = mk("div", "paydetail");
    function pick(i) {
      payPick = i;
      Array.prototype.forEach.call(grid.children, function (el, k) { el.setAttribute("aria-pressed", String(k === i)); });
      detail.textContent = ""; detail.appendChild(payCard(chs[i], false)); showFee(chs[i]);
    }
    chs.forEach(function (ch, i) {
      var t = mk("button", "paytile"); t.type = "button";
      var head = mk("span", "pth");
      if (ch.logo) { var lg = mk("img", "ptl"); lg.src = imgUrl(ch.logo); lg.alt = ""; lg.loading = "lazy"; head.appendChild(lg); }
      head.appendChild(mk("span", "ptn", ch.name || "ช่องทาง")); t.appendChild(head);
      if (ch.note) t.appendChild(mk("span", "ptd", ch.note));
      if (ch.fee != null && ch.fee !== "") t.appendChild(mk("span", "ptf", baht(ch.fee)));
      t.addEventListener("click", function () { pick(i); }); grid.appendChild(t);
    });
    w.appendChild(grid); w.appendChild(detail); pick(Math.min(payPick, chs.length - 1));
    w.appendChild(feeRow);
    return w;
  }

  /* ---------- HOME ---------- */
  function renderHero() {
    var slides = (S.content.hero || []).filter(function (x) { return x && x.asset; });
    var sig = slides.map(function (x) { return x.asset; }).join(",");
    if (sig !== S.heroSig) {
      S.heroSig = sig; S.heroIdx = 0;
      var stage = $("heroStage"), dots = $("heroDots"); stage.textContent = ""; dots.textContent = "";
      if (S.heroTimer) { clearInterval(S.heroTimer); S.heroTimer = null; }
      if (!slides.length) stage.appendChild(mk("div", "hero-empty"));
      else {
        slides.forEach(function (s, i) {
          var im = mk("img", "slide" + (i === 0 ? " on" : "")); im.alt = "ภาพหน้าแรก " + (i + 1); im.src = imgUrl(s.asset); stage.appendChild(im);
          if (slides.length > 1) { var d = mk("button"); d.type = "button"; d.setAttribute("aria-label", "ภาพที่ " + (i + 1)); d.setAttribute("aria-current", String(i === 0)); d.addEventListener("click", function () { goHero(i); }); dots.appendChild(d); }
        });
        if (slides.length > 1 && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          S.heroTimer = setInterval(function () { goHero((S.heroIdx + 1) % slides.length); }, 5500);
        }
      }
    }
    $("heroSt").textContent = schedule().text;
  }
  function goHero(i) {
    S.heroIdx = i;
    document.querySelectorAll("#heroStage .slide").forEach(function (el, k) { el.classList.toggle("on", k === i); });
    document.querySelectorAll("#heroDots button").forEach(function (el, k) { el.setAttribute("aria-current", String(k === i)); });
  }
  function renderHall() {
    var items = (S.content.hall || []).filter(function (x) { return x && x.asset; }), host = $("hall");
    host.textContent = "";
    $("hallSec").hidden = !items.length && !can("content");
    $("hallHint").hidden = !!items.length || !can("content");
    host.className = "hall" + (items.length >= 3 ? " many" : "");
    items.forEach(function (it) {
      var f = mk("figure", "hcard"), im = mk("img"); im.alt = it.name || "ผู้ชนะ"; im.src = imgUrl(it.asset); im.loading = "lazy"; f.appendChild(im);
      if (it.name || it.title || it.tiktok) {
        var c = mk("figcaption"); if (it.name) c.appendChild(mk("span", "hn", it.name)); if (it.title) c.appendChild(mk("span", "ht", it.title));
        if (it.tiktok && /^https:\/\/([a-z0-9-]+\.)*tiktok\.com\//i.test(it.tiktok)) {
          var m = it.tiktok.match(/\/(@[^\/?#]+)/), lk = mk("a", "htk", "TikTok" + (m ? " " + m[1] : ""));
          lk.href = it.tiktok; lk.target = "_blank"; lk.rel = "noopener noreferrer"; c.appendChild(lk);
        }
        f.appendChild(c);
      }
      host.appendChild(f);
    });
  }
  function personCard(c) {
    var li = mk("li", "person" + (mineOf(c.slug) ? " me" : ""));
    var pic = mk("div", "pic"); pic.appendChild(picEl(c.photoId, "รูปของ " + c.fullName)); li.appendChild(pic);
    var m = mk("div", "meta");
    m.appendChild(mk("div", "c", c.country)); m.appendChild(mk("div", "nm", c.fullName)); m.appendChild(mk("div", "u", contLabel(c.continent)));
    m.appendChild(chip("approved")); li.appendChild(m); return li;
  }
  var FIG_URL = "data:image/png;base64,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";
  (function () {
    var st = document.createElement("style");
    st.textContent = ".fig { display: inline-block; height: var(--fh, clamp(46px, 11vw, 74px)); aspect-ratio: 133 / 300; background: currentColor; -webkit-mask: url(" + FIG_URL + ") center / contain no-repeat; mask: url(" + FIG_URL + ") center / contain no-repeat; }";
    document.head.appendChild(st);
  })();
  function figEl(scale) {
    var s = document.createElement("span"); s.className = "fig"; s.setAttribute("aria-hidden", "true");
    if (scale && scale !== 1) s.style.height = "calc(" + scale + " * var(--fh, clamp(46px, 11vw, 74px)))";
    return s;
  }
  function ordinal(n) { var s = ["TH", "ST", "ND", "RD"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function renderStage(host, x, last) {
    var st = mk("div", "stg"), l = mk("div", "stg-l");
    if (x.pill) l.appendChild(mk("span", "stg-pill", x.pill));
    l.appendChild(mk("div", "stg-big", x.label || "")); st.appendChild(l);
    var mid = mk("div", "stg-mid"), ic = mk("div", "stg-ic");
    if (x.kind === "podium") {
      var n = Math.max(0, Math.min(8, x.count | 0)), arr = [{ k: 0 }];
      for (var k = 1; k <= n; k++) { if (k % 2) arr.unshift({ k: k }); else arr.push({ k: k }); }
      var row = mk("div", "stg-line podium");
      arr.forEach(function (o) {
        var d = mk("div", o.k === 0 ? "pd win" : "pd"); d.appendChild(figEl(o.k === 0 ? 1.3 : Math.max(0.6, 1 - 0.12 * Math.ceil(o.k / 2))));
        d.appendChild(mk("small", null, o.k === 0 ? "WINNER" : ordinal(o.k) + " RUNNER UP")); row.appendChild(d);
      });
      ic.appendChild(row);
    } else {
      var segs = (x.segments || []).filter(function (s) { return s.count > 0; }), cnt = Math.max(0, Math.min(60, x.count | 0)), g = mk("div", "stg-grid");
      if (segs.length) cnt = Math.min(60, segs.reduce(function (t, s) { return t + s.count; }, 0));
      var per = x.perRow > 0 ? Math.min(30, x.perRow) : (window.innerWidth >= 700 ? Math.min(cnt, 12) : 0);
      if (per > 0) { g.style.gridTemplateColumns = "repeat(" + per + ", var(--iw))"; g.style.width = "auto"; ic.style.flex = "0 0 auto"; }
      if (segs.length) {
        segs.forEach(function (sg) {
          var tier = mk("div", "stg-tier"), tg = mk("div", "stg-grid");
          tg.style.gridTemplateColumns = "repeat(" + Math.min(sg.count, per > 0 ? per : 30) + ", var(--iw))"; tg.style.width = "auto";
          for (var j = 0; j < sg.count && j < 30; j++) tg.appendChild(figEl());
          tier.appendChild(tg); if (sg.label) tier.appendChild(mk("div", "stg-tl", sg.label)); ic.appendChild(tier);
        });
      } else {
        for (var i = 0; i < cnt; i++) g.appendChild(figEl());
        if (cnt) ic.appendChild(g);
      }
    }
    if (x.sub) ic.appendChild(mk("div", "stg-sub", x.sub));
    if (ic.childNodes.length) mid.appendChild(ic);
    var ex = (x.extras || []).filter(Boolean);
    if (ex.length) {
      var xw = mk("div", "stg-x"); xw.appendChild(mk("span", "pl", "+"));
      var box = mk("div"); if (x.extraTitle) box.appendChild(mk("span", "stg-xt", x.extraTitle));
      var xr = mk("div", "stg-x"); ex.forEach(function (t) { var xi = mk("div", "stg-xi"); xi.appendChild(figEl(1.15)); xi.appendChild(mk("small", null, t)); xr.appendChild(xi); });
      box.appendChild(xr); xw.appendChild(box); mid.appendChild(xw);
    }
    st.appendChild(mid); host.appendChild(st);
    if (x.note || !last) host.appendChild(mk("div", x.note ? "stg-sep has" : "stg-sep", x.note || ""));
  }
  var DEF_PRIZES = [{ title: "MISS MOOHONG", text: "เงิน 1,000 บาท และ Platinum Hongpass 1 เดือน มูลค่า 799 บาท" }, { title: "1ST RUNNER UP", text: "Platinum Hongpass 1 เดือน มูลค่า 799 บาท" }, { title: "2ND RUNNER UP", text: "Gold Hongpass 1 เดือน มูลค่า 399 บาท" }, { title: "TOP 5", text: "Gold Hongpass 5 สิทธิ์ มูลค่า 149 บาท" }, { title: "TOP 10", text: "Gold Hongpass 2 สิทธิ์ มูลค่า 59 บาท" }];
  function getPrizes() { var i = S.content && S.content.info; return i && Array.isArray(i.prizes) ? i.prizes : DEF_PRIZES; }
  function pz(x, k) { return x[k]; }
  function renderInfo() {
    var info = S.content.info || {}, f = (info.format || []).filter(function (x) { return x.label || x.count || x.pill; });
    var sch = (info.schedule || []).filter(function (x) { return x.when || x.title || x.text; });
    var pr = getPrizes().filter(function (x) { return x.title || x.text; });
    $("infoSec").hidden = !f.length && !sch.length && !pr.length; $("prizeSec").hidden = !pr.length;
    var pl = $("prizeList"); pl.textContent = ""; pr.forEach(function (x) { var li = mk("li"); li.appendChild(mk("div", "pt", pz(x, "title"))); li.appendChild(mk("div", "px", pz(x, "text"))); pl.appendChild(li); }); $("fmtSec").hidden = !f.length; $("schSec").hidden = !sch.length;
    var fl = $("fmtList"); fl.textContent = ""; var fin = mk("div", "fmt-inner"); fl.appendChild(fin); f.forEach(function (x, i) { renderStage(fin, x, i === f.length - 1); });
    var tp = $("fmtTop"), ft = String(info.formatTitle || "").trim(); tp.hidden = !ft; tp.textContent = ""; if (ft) { var pi = ft.indexOf("+"); if (pi >= 0) { tp.appendChild(document.createTextNode(ft.slice(0, pi).trim())); tp.appendChild(starEl()); tp.appendChild(mk("b", null, ft.slice(pi + 1).trim())); } else tp.appendChild(document.createTextNode(ft)); }
    var sl = $("schList"); sl.textContent = "";
    var groups = [];
    sch.forEach(function (x) { var l = groups[groups.length - 1]; if (l && x.when && l.when === x.when) l.items.push(x); else groups.push({ when: x.when, items: [x] }); });
    groups.forEach(function (gp) {
      var li = mk("li"); if (gp.when) li.appendChild(mk("div", "w", gp.when));
      gp.items.forEach(function (x) {
        var ev = mk("div", "ev"); if (x.time) ev.appendChild(mk("span", "tm", x.time));
        var bd = mk("div", "evb"); if (x.title) bd.appendChild(mk("div", "t", x.title)); if (x.text) bd.appendChild(mk("div", "d", x.text));
        if (x.url && /^https?:\/\//i.test(x.url)) { var lk = mk("a", "lk", x.linkText || "เปิดลิงก์"); lk.href = x.url; lk.target = "_blank"; lk.rel = "noopener noreferrer"; bd.appendChild(lk); }
        ev.appendChild(bd); li.appendChild(ev);
      });
      sl.appendChild(li);
    });
  }
  function renderHome() {
    renderHero(); renderHall(); renderInfo();
    var note = S.settings.note; $("homeNote").hidden = !note; if (note) $("homeNote").textContent = note;
    var list = S.approved.slice(-8).reverse(), host = $("homePeople"); host.textContent = "";
    list.forEach(function (c) { host.appendChild(personCard(c)); });
    $("homeEmpty").hidden = list.length > 0;
  }
  function renderRoster() {
    var all = S.approved;
    makeTabs($("rTabs"), [{ key: "all", label: "ทั้งหมด", sub: all.length }].concat(CONT.map(function (c) {
      return { key: c.key, label: c.label, sub: all.filter(function (x) { return x.continent === c.key; }).length };
    })), S.rTab, function (k) { S.rTab = k; renderRoster(); });
    var q = S.rQ.trim().toLowerCase();
    var list = all.filter(function (c) {
      if (S.rTab !== "all" && c.continent !== S.rTab) return false;
      return !q || (c.country + " " + c.fullName).toLowerCase().indexOf(q) !== -1;
    }).sort(function (x, y) { return x.country.localeCompare(y.country, "th"); });
    var host = $("rPeople"); host.textContent = ""; list.forEach(function (c) { host.appendChild(personCard(c)); });
    $("rEmpty").hidden = list.length > 0;
  }

  /* ---------- REGISTER ---------- */
  var photoFile = null;
  function renderConts() {
    var host = $("conts"); host.textContent = "";
    var imgs = S.content.continents || {};
    CONT.forEach(function (c) {
      var total = 0, taken = 0;
      COUNTRIES.forEach(function (x) { if (x.cont === c.key) { total++; if (S.taken[x.slug]) taken++; } });
      var b = mk("button", "cont"); b.type = "button"; b.setAttribute("aria-pressed", String(S.tab === c.key && !S.q.trim()));
      if (imgs[c.key]) { var im = mk("img"); im.alt = ""; im.src = imgUrl(imgs[c.key]); b.appendChild(im); }
      var lb = mk("div", "lb"); lb.appendChild(mk("b", null, c.label)); lb.appendChild(mk("span", null, "ว่าง " + (total - taken) + " / " + total)); b.appendChild(lb);
      b.addEventListener("click", function () { S.tab = c.key; S.q = ""; $("q").value = ""; renderRegisterBoard(); });
      host.appendChild(b);
    });
  }
  function renderRegisterBoard() {
    renderConts();
    var host = $("grid"); host.textContent = "";
    var q = S.q.trim().toLowerCase(), open = isOpen();
    var list = COUNTRIES.filter(function (c) { return q ? c.name.toLowerCase().indexOf(q) !== -1 : c.cont === S.tab; });
    $("noMatch").hidden = list.length > 0;
    list.forEach(function (c) {
      var t = S.taken[c.slug], li = mk("li");
      if (t) {
        var mine = mineOf(c.slug);
        li.className = "tile " + (mine ? "mine" : "taken");
        li.appendChild(mk("span", "n", c.name));
        li.appendChild(mk("span", "w", mine ? "ของคุณ" : t.paid ? "จองแล้ว" : "กำลังจอง..."));
      } else {
        var b = mk("button", "tile"); b.type = "button"; b.setAttribute("aria-pressed", String(S.sel === c.slug));
        b.disabled = !S.loaded || !open;
        b.appendChild(mk("span", "n", c.name)); b.appendChild(mk("span", "w", q ? contLabel(c.cont) : "ว่าง"));
        b.addEventListener("click", function () { S.sel = S.sel === c.slug ? null : c.slug; renderRegisterBoard(); renderDock(); });
        li.appendChild(b);
      }
      host.appendChild(li);
    });
  }
  function myClaims() { return S.me; }
  function dockProblem(c) {
    if (!c) return "";
    var mine = myClaims();
    if (mine.length >= 2) return "คุณลงสมัครครบ 2 ทวีปแล้ว";
    if (mine.some(function (m) { return m.continent === c.cont; })) return "ลงแข่งขันได้ทวีปละ 1 ประเทศ เลือกทวีปอื่นสำหรับใบสมัครที่ 2";
    return "";
  }
  function renderDock() {
    var c = S.sel && BY_SLUG[S.sel];
    if (c && S.taken[c.slug]) { S.sel = null; c = null; }
    var open = isOpen(), prob = dockProblem(c);
    $("dock").hidden = !(c && S.view === "register" && open);
    $("dockMsg").hidden = !prob; $("dockMsg").textContent = prob;
    $("goBtn").disabled = !open || !!prob;
    if (c) { $("dockName").textContent = c.name; $("dockCont").textContent = contLabel(c.cont); }
  }
  function mineSignature() {
    return JSON.stringify(S.me.map(function (m) { return [m.slug, m.photoId || "", m.slipAt || 0, m.expiresAt || 0, m.state, (m.slip || {}).imageId || "", m.note || "", JSON.stringify(m.reject || 0), m.fullName, S.settings.fee, S.settings.free, JSON.stringify((S.content && S.content.payments) || 0)]; }));
  }
  function renderMine(force) {
    $("mineSec").hidden = S.me.length === 0;
    var lkr = document.querySelector('[data-link="register"]'); if (lkr) lkr.classList.toggle("alert", S.me.some(function (m) { return !!m.reject; }));
    var sig = mineSignature(); if (!force && sig === S.mineSig) return; S.mineSig = sig;
    var host = $("mineList"); host.textContent = "";
    S.me.forEach(function (m) {
      var card = mk("div", "card"), top = mk("div", "top"); top.appendChild(picEl(m.photoId, "รูปของ " + m.fullName));
      var b = mk("div", "b");
      b.appendChild(mk("div", "c", m.country)); b.appendChild(mk("div", "s", contLabel(m.continent))); b.appendChild(mk("div", "s", m.fullName + " · " + m.username));
      if (!m.photoId && !m.reject) {
        var lab = mk("label", "btn ghost sm", "อัปโหลดรูปโปรไฟล์"); lab.style.cursor = "pointer"; lab.style.marginTop = "6px";
        var inp = mk("input"); inp.type = "file"; inp.accept = "image/png,image/jpeg,image/webp"; inp.style.display = "none";
        inp.addEventListener("change", function () { if (inp.files[0]) attachPhoto(m.slug, inp.files[0], lab); });
        lab.appendChild(inp); b.appendChild(lab);
      }
      top.appendChild(b); card.appendChild(top); if (m.reject) { card.classList.add("needfix"); card.appendChild(rejectBox(m)); } card.appendChild(payPanel(m)); host.appendChild(card);
    });
    updateTimers();
  }
  function rejectBox(m) {
    var rj = m.reject, bx = mk("div", "rejbox"), needFull = rj.reasons.indexOf("realname") >= 0 && !String(m.fullName || "").trim(); bx.appendChild(mk("h4", null, "ใบสมัครของคุณไม่ผ่าน ต้องแก้ไข"));
    var ul = mk("ul");
    if (rj.reasons.indexOf("surname") >= 0) ul.appendChild(mk("li", null, "ใช้สังกัดบ้านเป็นนามสกุล: นามสกุลถูกลบแล้ว กรุณากรอกนามสกุลใหม่ (ห้ามใช้ชื่อสังกัดบ้าน)"));
    if (rj.reasons.indexOf("realname") >= 0) ul.appendChild(mk("li", null, "ชื่อและนามสกุลซ้ำกับบุคคลในชีวิตจริง: ชื่อและนามสกุลถูกลบแล้ว กรุณากรอกใหม่ (ห้ามใช้ชื่อเดียวกับบุคคลในชีวิตจริง)"));
    if (rj.reasons.indexOf("photo") >= 0) ul.appendChild(mk("li", null, "รูป Portrait ไม่ผ่าน: รูปถูกลบแล้ว กรุณาอัปโหลดรูปใหม่ตามหลักเกณฑ์"));
    bx.appendChild(ul);
    if (rj.msg) bx.appendChild(mk("div", "rmsg", "ข้อความจากทีมงาน: " + rj.msg));
    var rn = mk("div", "rnote", "หมายเหตุ: กรุณาอ่านคุณสมบัติและกติกาอย่างละเอียด "); var rl = mk("a", null, "ไปที่กติกา"); rl.href = "#h-rules";
    rl.addEventListener("click", function (e) { e.preventDefault(); var t = $("h-rules"); if (t && t.scrollIntoView) t.scrollIntoView({ behavior: "smooth", block: "start" }); });
    rn.appendChild(rl); bx.appendChild(rn);
    if (!needFull && rj.reasons.indexOf("surname") >= 0 && String(m.fullName || "").trim().split(/\s+/).length < 2) {
      var fr = mk("div", "fixrow"), li = mk("input", "input"); li.placeholder = "นามสกุลใหม่"; li.setAttribute("aria-label", "นามสกุลใหม่"); li.autocomplete = "off";
      var sv = mk("button", "btn sm", "บันทึกนามสกุล"); sv.type = "button";
      var er = mk("div", "err");
      sv.addEventListener("click", async function () {
        var v = li.value.trim(); if (!v) { er.textContent = "กรอกนามสกุล"; return; }
        sv.disabled = true; var r = await api("/api/fix", { method: "POST", json: { slug: m.slug, lastName: v } });
        if (!r.ok) { sv.disabled = false; er.textContent = r.data.message || "บันทึกไม่สำเร็จ"; return; }
        S.mineSig = ""; await poll();
      });
      fr.appendChild(li); fr.appendChild(sv); bx.appendChild(fr); bx.appendChild(er);
    }
    if (needFull) {
      var fr2 = mk("div", "fixrow"), ni = mk("input", "input"); ni.placeholder = "ชื่อและนามสกุลใหม่"; ni.setAttribute("aria-label", "ชื่อและนามสกุลใหม่"); ni.autocomplete = "off"; ni.maxLength = 60;
      var sv2 = mk("button", "btn sm", "บันทึกชื่อและนามสกุล"); sv2.type = "button";
      var er2 = mk("div", "err");
      sv2.addEventListener("click", async function () {
        var v = ni.value.trim().replace(/\s+/g, " "); if (v.length < 3 || !/\s/.test(v)) { er2.textContent = "กรอกทั้งชื่อและนามสกุล"; return; }
        sv2.disabled = true; var r = await api("/api/fix", { method: "POST", json: { slug: m.slug, fullName: v } });
        if (!r.ok) { sv2.disabled = false; er2.textContent = r.data.message || "บันทึกไม่สำเร็จ"; return; }
        S.mineSig = ""; await poll();
      });
      fr2.appendChild(ni); fr2.appendChild(sv2); bx.appendChild(fr2); bx.appendChild(er2);
    }
    if (rj.reasons.indexOf("photo") >= 0 && !m.photoId) {
      var lab = mk("label", "btn sm", "อัปโหลดรูป Portrait ใหม่"); lab.style.cursor = "pointer"; lab.style.alignSelf = "flex-start";
      var inp = mk("input"); inp.type = "file"; inp.accept = "image/png,image/jpeg,image/webp"; inp.style.display = "none";
      inp.addEventListener("change", function () { if (inp.files[0]) attachPhoto(m.slug, inp.files[0], lab); });
      lab.appendChild(inp); bx.appendChild(lab);
    }
    return bx;
  }
  function payPanel(m) {
    var st = m.state, slip = m.slip;
    if (isFree() && !slip) {
      // ไม่เก็บค่าสมัคร: ไม่มีขั้นโอนเงิน/สลิป แสดงแค่สถานะการตรวจ
      var fp = mk("div", "pay"), fh = mk("h4"); fh.appendChild(document.createTextNode("สถานะใบสมัคร ")); fh.appendChild(chip(st, m.reject)); fp.appendChild(fh);
      if (m.reject) fp.appendChild(mk("div", "hint", "หลังแก้ไขตามด้านบน ทีมงานจะตรวจใหม่อัตโนมัติ"));
      else if (st === "approved") fp.appendChild(mk("div", "hint", "ทีมงานยืนยันแล้ว ชื่อของคุณขึ้นในทำเนียบผู้สมัครแล้ว"));
      else if (st === "rejected") fp.appendChild(mk("div", "notice warn", "ใบสมัครไม่ผ่าน" + (m.note ? ": " + m.note : "") + " กรุณาติดต่อทีมงาน"));
      else fp.appendChild(mk("div", "hint", "ไม่ต้องชำระค่าสมัคร ทีมงานกำลังตรวจสอบใบสมัครของคุณ"));
      return fp;
    }
    var p = mk("div", "pay"), h = mk("h4"); h.appendChild(document.createTextNode("ค่าสมัคร ")); h.appendChild(chip(st, m.reject)); p.appendChild(h);
    if (st === "unpaid") {
      var t = mk("div", "timer"); t.dataset.slug = m.slug;
      t.appendChild(mk("div", "tm", mmss(m.expiresAt - nowMs()))); t.appendChild(mk("div", "tx", "โอนและแนบสลิปให้ทันเวลา ถ้าหมดเวลา ประเทศจะหลุดทันทีและต้องกรอกใหม่")); p.appendChild(t);
    }
    if (slip) {
      var row = mk("div", "row"), th = secureImg(slip.imageId, "สลิปของคุณ", "slipthumb");
      th.addEventListener("click", function () { lightbox("สลิปของคุณ", secureBlobUrl(slip.imageId)); });
      row.appendChild(th); row.appendChild(mk("span", "hint", "ส่งเมื่อ " + fmtDate(slip.uploadedAt))); p.appendChild(row);
    }
    if (m.reject) { p.appendChild(mk("div", "hint", "ส่งสลิปแล้ว หลังแก้ไขตามด้านบน ทีมงานจะตรวจใหม่อัตโนมัติ")); return p; }
    if (st === "approved") { p.appendChild(mk("div", "hint", "ทีมงานยืนยันการชำระแล้ว ชื่อของคุณขึ้นในทำเนียบผู้สมัครแล้ว")); return p; }
    if (st === "pending") { p.appendChild(mk("div", "hint", "ส่งสลิปแล้ว ทีมงานกำลังตรวจสอบ ไม่สามารถส่งสลิปใหม่ได้ หากส่งผิดให้ติดต่อทีมงาน")); return p; }
    if (st === "rejected") p.appendChild(mk("div", "notice warn", "สลิปไม่ผ่าน" + (m.note ? ": " + m.note : "") + " กรุณาส่งสลิปใหม่"));
    var amtId = "amt-" + m.slug, fileId = "slip-" + m.slug, autoFee = "";
    p.appendChild(bankBox(function (f) {
      var el = document.getElementById(amtId), v = f != null ? String(f) : "";
      if (el && (el.value === "" || el.value === autoFee)) el.value = v;
      autoFee = v;
    }));
    var f1 = mk("div", "field"), l1 = mk("label", null, "จำนวนเงินที่โอน (บาท)"); l1.htmlFor = amtId;
    var amt = mk("input", "input"); amt.id = amtId; amt.type = "number"; amt.min = "0"; amt.inputMode = "numeric";
    if (autoFee) amt.value = autoFee;
    f1.appendChild(l1); f1.appendChild(amt); p.appendChild(f1);
    var f2 = mk("div", "field"), l2 = mk("label", "drop"); l2.htmlFor = fileId;
    var tx = mk("span", "t", "เลือกรูปสลิป (png, jpg, webp)"), fi = mk("input"); fi.type = "file"; fi.id = fileId; fi.accept = "image/png,image/jpeg,image/webp";
    fi.addEventListener("change", function () { tx.textContent = fi.files[0] ? fi.files[0].name : "เลือกรูปสลิป (png, jpg, webp)"; });
    l2.appendChild(mk("span", "ph", "✦")); l2.appendChild(tx); l2.appendChild(fi);
    var er = mk("div", "err"); f2.appendChild(l2); f2.appendChild(er); p.appendChild(f2);
    var send = mk("button", "btn", st === "unpaid" ? "ส่งสลิป" : "ส่งสลิปใหม่"); send.type = "button"; send.style.alignSelf = "flex-start";
    send.addEventListener("click", function () {
      var f = fi.files[0], e = checkFile(f); if (e) { er.textContent = e; return; }
      er.textContent = ""; sendSlip(m.slug, f, amt.value, send, er);
    });
    p.appendChild(send);
    return p;
  }
  async function sendSlip(slug, file, amount, btn, er) {
    btn.disabled = true; btn.textContent = "กำลังส่ง...";
    try {
      var blob = await compress(file, 1600);
      var fd = new FormData(); fd.append("slug", slug); if (amount) fd.append("amount", amount); fd.append("slip", blob, "slip.webp");
      var r = await api("/api/slip", { method: "POST", form: fd });
      if (!r.ok) { btn.disabled = false; btn.textContent = "ส่งสลิป"; er.textContent = r.data.message || "ส่งสลิปไม่สำเร็จ ลองอีกครั้ง"; if (r.status === 410 || r.status === 409) poll(); return; }
      setStatus(""); S.mineSig = ""; await poll();
    } catch (e) { btn.disabled = false; btn.textContent = "ส่งสลิป"; er.textContent = "ย่อรูปไม่สำเร็จ ลองรูปอื่น"; }
  }
  async function attachPhoto(slug, file, labelEl) {
    var err = checkFile(file); if (err) { setStatus(err, true); return; }
    labelEl.firstChild.nodeValue = "กำลังอัปโหลด...";
    try {
      var blob = await compress(file, 1600), fd = new FormData(); fd.append("slug", slug); fd.append("photo", blob, "photo.webp");
      var r = await api("/api/photo", { method: "POST", form: fd });
      if (!r.ok) { setStatus(r.data.message || "อัปโหลดรูปไม่สำเร็จ", true); renderMine(true); return; }
      await poll();
    } catch (e) { setStatus("ย่อรูปไม่สำเร็จ ลองรูปอื่น", true); renderMine(true); }
  }
  function updateTimers() {
    document.querySelectorAll(".timer").forEach(function (t) {
      var c = mineOf(t.dataset.slug); if (!c) return;
      var left = c.expiresAt - nowMs(), tm = t.querySelector(".tm");
      tm.textContent = left > 0 ? mmss(left) : "หมดเวลา"; t.classList.toggle("late", left <= 0);
    });
  }

  function normUser(v) { v = v.trim(); if (v && v.charAt(0) !== "@") v = "@" + v; return v; }
  function firstName(n) { return n.trim().split(/\s+/)[0].toLowerCase(); }
  function setErr(fieldId, errId, msg) { $(errId).textContent = msg || ""; $(fieldId).classList.toggle("invalid", !!msg); }
  function validate() {
    var ok = true, first = null;
    function bad(fieldId, errId, msg) { setErr(fieldId, errId, msg); ok = false; if (!first) first = $(fieldId); }
    setErr("f-user", "e-user", ""); setErr("f-name", "e-name", ""); setErr("f-photo", "e-photo", ""); $("e-agree").textContent = "";
    if (!$("agree").checked) { $("e-agree").textContent = "กรุณาติ๊กรับทราบกติกาก่อน"; ok = false; first = first || $("agree"); }
    var u = normUser($("username").value);
    if (!/^@[A-Za-z0-9_.]{2,32}$/.test(u)) bad("f-user", "e-user", "กรอกชื่อผู้ใช้ในเกม เช่น @mali (ตัวอักษร ตัวเลข _ และ . เท่านั้น)");
    var fn1 = $("firstname").value.trim(), ln1 = $("lastname").value.trim().replace(/\s+/g, " "), name = (fn1 + " " + ln1).trim();
    if (!fn1 || !ln1) bad("f-name", "e-name", "กรอกทั้งชื่อและนามสกุลที่ใช้ประกวด");
    else if (/\s/.test(fn1)) bad("f-name", "e-name", "ช่องชื่อใส่ได้คำเดียว ส่วนที่เหลือใส่ในช่องนามสกุล");
    var fe = checkFile(photoFile); if (fe) bad("f-photo", "e-photo", fe);
    var c = S.sel && BY_SLUG[S.sel];
    if (!c) { setStatus("เลือกประเทศก่อน", true); ok = false; }
    else if (dockProblem(c)) { ok = false; }
    else if (fn1 && ln1 && S.me.some(function (m) { return firstName(m.fullName) === firstName(name); })) bad("f-name", "e-name", "ลง 2 ทวีป ต้องใช้ชื่อจริงไม่ซ้ำกับใบสมัครแรก");
    if (first && first.scrollIntoView) first.scrollIntoView({ block: "center", behavior: "smooth" });
    return ok ? { username: u, fullName: name, country: c } : null;
  }
  function openConfirm(v) {
    modal(function (m) {
      m.appendChild(mk("h3", null, "ยืนยันเลือก " + v.country.name + "?"));
      summary(m, [["ประเทศ", v.country.name], ["ทวีป", contLabel(v.country.cont)], ["Username", v.username], ["ชื่อที่ใช้ประกวด", v.fullName], ["รูป", photoFile ? photoFile.name : "ไม่ได้แนบ"], ["ค่าสมัคร", isFree() ? "ฟรี" : feeText()]]);
      m.appendChild(mk("div", "lock", isFree() ? "เมื่อกดยืนยัน ประเทศนี้ถูกล็อกให้คุณทันที ไม่ต้องโอนเงิน ทีมงานจะตรวจสอบใบสมัครของคุณ" : "เมื่อกดยืนยัน ประเทศนี้ถูกล็อกให้คุณทันที และมีเวลา 5 นาทีในการโอนค่าสมัครพร้อมแนบสลิป ถ้าไม่ทัน ประเทศจะหลุดทันทีและต้องกรอกใหม่"));
      var row = mk("div", "row"); row.style.justifyContent = "flex-end";
      var cancel = mk("button", "btn ghost", "กลับไปแก้"); cancel.type = "button"; cancel.addEventListener("click", closeModal);
      var go = mk("button", "btn", "ยืนยัน จองเลย"); go.type = "button"; go.addEventListener("click", function () { runClaim(m, v, go, cancel); });
      row.appendChild(cancel); row.appendChild(go); m.appendChild(row);
    });
  }
  async function runClaim(m, v, go, cancel) {
    if (S.busy) return;
    S.busy = true; go.disabled = true; cancel.disabled = true; go.textContent = "กำลังจอง...";
    try {
      var fd = new FormData(); fd.append("slug", v.country.slug); fd.append("username", v.username); fd.append("fullName", v.fullName);
      if (photoFile) { go.textContent = "กำลังย่อรูป..."; fd.append("photo", await compress(photoFile, 1600), "photo.webp"); go.textContent = "กำลังจอง..."; }
      var r = await api("/api/claim", { method: "POST", form: fd });
      if (!r.ok) {
        S.sel = null; await poll(); renderDock();
        showResult(m, r.data.error === "taken" ? "ประเทศนี้ถูกจองไปแล้ว" : "จองไม่สำเร็จ", r.data.error === "taken" ? "มีคนกดยืนยันก่อนคุณเสี้ยววินาที เลือกประเทศอื่นที่ยังว่างได้เลย" : (r.data.message || "ลองกดยืนยันอีกครั้ง"), false);
        return;
      }
      S.sel = null; photoFile = null; $("photo").value = ""; $("firstname").value = ""; $("lastname").value = ""; updatePhotoUi(); setStatus("");
      S.mineSig = ""; await poll(); renderDock();
      showResult(m, "จอง " + v.country.name + " สำเร็จ", isFree() ? "ประเทศนี้เป็นของคุณแล้ว ไม่ต้องโอนเงิน ทีมงานจะตรวจสอบและยืนยันใบสมัครให้ ดูสถานะในใบสมัครของคุณ" : "ตอนนี้โอนค่าสมัครและแนบสลิปภายใน 5 นาที ดูนาฬิกานับถอยหลังในใบสมัครของคุณ ถ้าไม่ทัน ประเทศจะหลุดทันที", true, true);
      setTimeout(function () { var s = $("mineSec"); if (s.scrollIntoView) s.scrollIntoView({ behavior: "smooth", block: "start" }); }, 300);
    } catch (e) {
      showResult(m, "จองไม่สำเร็จ", "ย่อรูปหรือส่งข้อมูลไม่สำเร็จ ลองใหม่อีกครั้งหรือเปลี่ยนรูป", false);
    } finally { S.busy = false; }
  }
  function updatePhotoUi() {
    var prev = $("photoPrev"), ph = $("photoPh");
    if (photoFile) { prev.src = URL.createObjectURL(photoFile); prev.hidden = false; ph.hidden = true; $("photoName").textContent = photoFile.name; }
    else { prev.hidden = true; ph.hidden = false; $("photoName").textContent = "เลือกรูปภาพ (png, jpg, webp)"; }
  }
  /* ---------- guide (หลักเกณฑ์ภาพและพรอมต์) ---------- */
  function defaultGuide() {
    return {
      rows: [
        { label: "เครื่องแต่งกาย", text: "ชุดเรียบหรู (plain elegant dress) ไม่มีลวดลาย ไม่ปักเพชร และไม่มีรายละเอียดซับซ้อน" },
        { label: "ทรงผม", text: "จัดทรงให้เรียบร้อย ผมไม่บังใบหน้า" },
        { label: "พื้นหลัง", text: "สีดำเรียบ ไม่มีลวดลายหรือสิ่งรบกวนสายตา" },
        { label: "องค์ประกอบ", text: "ถ้าทรงผมหรือเครื่องประดับสูง ต้องเห็นครบทั้งหมดในกรอบภาพ" },
        { label: "การปรับแต่ง", text: "ปรับความคมชัดได้ด้วยแอปแต่งภาพ เช่น Wink หรือ Meitu แต่ห้ามเปลี่ยนโครงสร้างตัวละคร" }
      ],
      prompts: POSES.map(function (pose, i) {
        return { title: "Prompt AI ท่าที่ " + (i + 1) + " (ChatGPT / Gemini)", text: PROMPT_LINES.map(function (l) { return l === "@POSE@" ? pose : l; }).join("\n\n") };
      })
    };
  }
  function getGuide() {
    var g = S.content.guide;
    if (g && (g.rows || g.prompts)) return { rows: g.rows || [], prompts: g.prompts || [] };
    return defaultGuide();
  }
  function renderGuide() {
    var g = getGuide(), sig = JSON.stringify(g);
    if (sig === S.guideSig) return; S.guideSig = sig;
    var host = $("guideBody"); host.textContent = "";
    if (g.rows.length) {
      var dl = mk("dl");
      g.rows.forEach(function (r) { dl.appendChild(mk("dt", null, r.label)); dl.appendChild(mk("dd", null, r.text)); });
      host.appendChild(dl);
    }
    g.prompts.forEach(function (p) {
      var box = mk("div", "prompt"), head = mk("div", "prompt-head");
      head.appendChild(mk("span", null, p.title));
      var cp = mk("button", "btn ghost sm", "คัดลอก"); cp.type = "button"; var pre = mk("pre", null, p.text);
      cp.addEventListener("click", function () {
        var done = function () { cp.textContent = "คัดลอกแล้ว"; setTimeout(function () { cp.textContent = "คัดลอก"; }, 1500); };
        var fb = function () { var r = document.createRange(); r.selectNodeContents(pre); var s = getSelection(); s.removeAllRanges(); s.addRange(r); cp.textContent = "เลือกข้อความแล้ว"; };
        try { navigator.clipboard.writeText(p.text).then(done, fb); } catch (e) { fb(); }
      });
      head.appendChild(cp); box.appendChild(head); box.appendChild(pre); host.appendChild(box);
    });
  }
  function saveGuide(mut) {
    return edit(function (n) {
      var g = n.guide && (n.guide.rows || n.guide.prompts) ? n.guide : (n.guide = defaultGuide());
      g.rows = g.rows || []; g.prompts = g.prompts || []; mut(g);
    });
  }
  function paymentsEditor(host) {
    function savePay(mut) { return edit(function (n) { if (!n.payments || !n.payments.length) n.payments = defaultPayments(); mut(n.payments); }); }
    var wrap = mk("div"); wrap.style.marginTop = "18px";
    wrap.appendChild(mk("div", "sub-h", "ช่องทางชำระเงิน (หน้าสมัคร)"));
    wrap.appendChild(mk("div", "hint", "เพิ่มได้สูงสุด 6 ช่องทาง เช่น ธนาคารอื่น ทรูมันนี่ พร้อมเพย์ แนบรูป QR ได้ แก้ข้อความแล้วคลิกออกจากช่อง ระบบบันทึกให้อัตโนมัติ"));
    var list = mk("div"); list.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:10px";
    var chs = getPayments();
    chs.forEach(function (ch, i) {
      var c = mk("div", "gcard");
      function fld(ph, val, key) {
        var inp = mk("input", "input"); inp.placeholder = ph; inp.value = val || ""; inp.setAttribute("aria-label", ph);
        inp.addEventListener("change", function () { savePay(function (x) { x[i][key] = inp.value.trim(); }); }); c.appendChild(inp);
      }
      fld("ชื่อช่องทาง เช่น ธนาคารกรุงเทพ / TrueMoney", ch.name, "name");
      fld("เลขบัญชี / เบอร์ / พร้อมเพย์", ch.no, "no");
      fld("ชื่อบัญชี", ch.holder, "holder");
      var fi = mk("input", "input"); fi.type = "number"; fi.min = "0"; fi.inputMode = "numeric"; fi.placeholder = "ค่าสมัครของช่องทางนี้ (บาท) ว่าง = ใช้ค่าสมัครปกติ"; fi.value = ch.fee != null ? ch.fee : ""; fi.setAttribute("aria-label", "ค่าสมัครของช่องทางนี้");
      fi.addEventListener("change", function () { savePay(function (x) { x[i].fee = fi.value === "" ? null : Number(fi.value); }); }); c.appendChild(fi);
      fld("คำอธิบายสั้น ๆ บนกล่อง เช่น จ่ายผ่านแอปได้ทันที (ไม่บังคับ)", ch.note, "note");
      if (ch.logo) { var lm = mk("div", "im"); lm.style.maxWidth = "64px"; lm.appendChild(picEl(ch.logo, "โลโก้")); c.appendChild(lm); }
      if (ch.qr) { var im = mk("div", "im"); im.style.maxWidth = "160px"; im.appendChild(picEl(ch.qr, "QR")); c.appendChild(im); }
      var row = mk("div", "row");
      row.appendChild(uploadBtn(ch.logo ? "เปลี่ยนโลโก้" : "เพิ่มโลโก้", false, 256, function (ids) { var old = ch.logo; return savePay(function (x) { x[i].logo = ids[0]; }).then(function () { removeAsset(old); }); }));
      if (ch.logo) row.appendChild(moveBtn("ลบโลโก้", function () { var old = ch.logo; savePay(function (x) { x[i].logo = ""; }).then(function () { removeAsset(old); }); }));
      row.appendChild(uploadBtn(ch.qr ? "เปลี่ยน QR" : "เพิ่มรูป QR", false, 900, function (ids) { var old = ch.qr; return savePay(function (x) { x[i].qr = ids[0]; }).then(function () { removeAsset(old); }); }));
      if (ch.qr) row.appendChild(moveBtn("ลบ QR", function () { var old = ch.qr; savePay(function (x) { x[i].qr = ""; }).then(function () { removeAsset(old); }); }));
      row.appendChild(moveBtn("↑", function () { savePay(function (x) { if (i > 0) { var t = x[i - 1]; x[i - 1] = x[i]; x[i] = t; } }); }, i === 0));
      row.appendChild(moveBtn("ลบช่องทาง", function () { var oq = ch.qr, ol = ch.logo; savePay(function (x) { x.splice(i, 1); }).then(function () { removeAsset(oq); removeAsset(ol); }); }, chs.length <= 1));
      c.appendChild(row); list.appendChild(c);
    });
    wrap.appendChild(list);
    var add = mk("div", "row"); add.style.marginTop = "10px";
    add.appendChild(moveBtn("+ เพิ่มช่องทาง", function () { savePay(function (x) { if (x.length < 6) x.push({ name: "ช่องทางใหม่", no: "", holder: "", note: "", qr: "", logo: "" }); }); }, chs.length >= 6));
    wrap.appendChild(add);
    host.appendChild(wrap);
  }
  function getInfo() { var i = S.content.info || {}; return { formatTitle: i.formatTitle || "", format: i.format || [], schedule: i.schedule || [] }; }
  function saveInfo(fn) { return edit(function (x) { x.info = x.info || {}; if (!x.info.prizes) x.info.prizes = DEF_PRIZES.map(function (l) { return { title: l.title, text: l.text }; }); if (!x.info.links) x.info.links = DEF_LINKS.map(function (l) { return { label: l.label, url: l.url, live: !!l.live }; }); x.info.format = x.info.format || []; x.info.schedule = x.info.schedule || []; fn(x.info); }); }
  function lines(v) { return String(v || "").split("\n").map(function (s) { return s.trim(); }).filter(Boolean); }
  function prizesEditor(host) {
    var wrap = mk("div"); wrap.appendChild(mk("div", "sub-h", "PRIZES & PERKS (รางวัลและสิทธิพิเศษ)"));
    wrap.appendChild(mk("div", "hint", "แสดงบนหน้าแรก ช่องภาษาอังกฤษไม่บังคับ (ถ้าเว้นว่าง โหมด EN จะใช้ข้อความไทย) แก้แล้วคลิกออกจากช่อง ระบบบันทึกให้อัตโนมัติ"));
    var list = mk("div"); list.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:10px";
    getPrizes().forEach(function (r, i) {
      var c = mk("div", "gcard");
      function fld(ph, val, key, multi) {
        var e = mk(multi ? "textarea" : "input", "input"); e.value = val || ""; e.placeholder = ph; e.setAttribute("aria-label", ph); if (multi) e.style.minHeight = "56px";
        e.addEventListener("change", function () { saveInfo(function (x) { x.prizes[i][key] = e.value.trim(); }); }); c.appendChild(e);
      }
      fld("ชื่ออันดับ เช่น MISS MOOHONG", r.title, "title"); fld("รางวัล/สิทธิ์ (ไทย)", r.text, "text", true);
     
      var row = mk("div", "row");
      row.appendChild(moveBtn("↑", function () { saveInfo(function (x) { if (i > 0) { var t = x.prizes[i - 1]; x.prizes[i - 1] = x.prizes[i]; x.prizes[i] = t; } }); }, i === 0));
      row.appendChild(moveBtn("↓", function () { saveInfo(function (x) { if (i < x.prizes.length - 1) { var t = x.prizes[i + 1]; x.prizes[i + 1] = x.prizes[i]; x.prizes[i] = t; } }); }, i === getPrizes().length - 1));
      row.appendChild(moveBtn("ลบ", function () { saveInfo(function (x) { x.prizes.splice(i, 1); }); }));
      c.appendChild(row); list.appendChild(c);
    });
    wrap.appendChild(list);
    var ar = mk("div", "row"); ar.style.marginTop = "10px"; ar.appendChild(moveBtn("+ เพิ่มรางวัล", function () { saveInfo(function (x) { x.prizes.push({ title: "TOP 3", text: "" }); }); })); wrap.appendChild(ar);
    host.appendChild(wrap);
  }
  function infoEditor(host) {
    var g = getInfo(), wrap = mk("div");
    wrap.appendChild(mk("div", "sub-h", "รูปแบบการแข่งขัน (ใต้ HALL OF FAME)"));
    wrap.appendChild(mk("div", "hint", "แถวไอคอนแต่ละรอบ ปรับจำนวนคนได้ และแบ่งสีตามทวีปได้ แก้แล้วคลิกออกจากช่อง ระบบบันทึกให้อัตโนมัติ ถ้าไม่ใส่อะไร หัวข้อนี้จะไม่แสดง"));
    var ft = mk("input", "input"); ft.value = g.formatTitle; ft.placeholder = "หัวกรอบ เช่น MISS MOOHONG + FORMAT (เครื่องหมาย + จะกลายเป็นดาว)"; ft.setAttribute("aria-label", "หัวข้อ"); ft.style.marginTop = "8px";
    ft.addEventListener("change", function () { saveInfo(function (x) { x.formatTitle = ft.value.trim(); }); }); wrap.appendChild(ft);
    var list = mk("div"); list.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:10px";
    g.format.forEach(function (r, i) {
      var c = mk("div", "gcard");
      function fld(ph, val, key, aria, num) {
        var inp = mk("input", "input"); inp.value = val == null ? "" : val; inp.placeholder = ph; inp.setAttribute("aria-label", aria); if (num) { inp.type = "number"; inp.min = "0"; inp.inputMode = "numeric"; }
        inp.addEventListener("change", function () { saveInfo(function (x) { x.format[i][key] = num ? (parseInt(inp.value, 10) || 0) : inp.value.trim(); }); }); return inp;
      }
      c.appendChild(fld("ชื่อรอบ (ตัวใหญ่ด้านซ้าย) เช่น TOP 10", r.label, "label", "ชื่อรอบ"));
      c.appendChild(fld("ป้ายเล็กเหนือชื่อรอบ (ไม่บังคับ) เช่น FROM 77 DELEGATES", r.pill, "pill", "ป้ายเล็ก"));
      var k = mk("select", "input"); k.setAttribute("aria-label", "รูปแบบ");
      [["row", "แถวไอคอนตามจำนวนคน"], ["podium", "ผู้ชนะ + รองอันดับ (ช่วงสวมมง)"]].forEach(function (o) { var op = mk("option", null, o[1]); op.value = o[0]; if ((r.kind || "row") === o[0]) op.selected = true; k.appendChild(op); });
      k.addEventListener("change", function () { saveInfo(function (x) { x.format[i].kind = k.value; }); }); c.appendChild(k);
      c.appendChild(fld(r.kind === "podium" ? "จำนวนรองอันดับ (ไม่รวมผู้ชนะ)" : "จำนวนคน (ไอคอน)", r.count != null ? r.count : 0, "count", "จำนวนคน", true));
      if (r.kind !== "podium") c.appendChild(fld("ไอคอนต่อ 1 แถว (0 = แถวเดียว) เช่น 10", r.perRow || 0, "perRow", "ไอคอนต่อแถว", true));
      var sg = mk("textarea", "input"); sg.value = (r.segments || []).map(function (s) { return s.label + ":" + s.count; }).join("\n"); sg.placeholder = "แบ่งเป็นชั้น (ไม่บังคับ) 1 บรรทัด = ชื่อที่จะแสดงใต้ชั้น:จำนวนไอคอน เช่น\nAFRICA:3\nEUROPE:3"; sg.style.minHeight = "70px"; sg.setAttribute("aria-label", "แบ่งตามกลุ่ม");
      sg.addEventListener("change", function () { saveInfo(function (x) { x.format[i].segments = lines(sg.value).map(function (ln) { var m = ln.match(/^(.*?)[:：]\s*(\d+)\s*$/); return m ? { label: m[1].trim(), count: parseInt(m[2], 10) } : { label: ln, count: 1 }; }); }); });
      if (r.kind !== "podium") c.appendChild(sg);
      c.appendChild(fld("ข้อความเล็กใต้ไอคอน (ไม่บังคับ) เช่น TOP 18 FINALISTS", r.sub, "sub", "ข้อความใต้ไอคอน"));
      c.appendChild(fld("หัวข้อกลุ่มไอคอนพิเศษ (ไม่บังคับ) เช่น FAST TRACK WINNERS", r.extraTitle, "extraTitle", "หัวข้อไอคอนพิเศษ"));
      var xt = mk("textarea", "input"); xt.value = (r.extras || []).join("\n"); xt.placeholder = "ไอคอนพิเศษต่อท้าย (+) 1 บรรทัด = 1 ไอคอน เช่น\nPOPULAR VOTE\nBEST SELLER"; xt.style.minHeight = "60px"; xt.setAttribute("aria-label", "ไอคอนพิเศษ");
      xt.addEventListener("change", function () { saveInfo(function (x) { x.format[i].extras = xt.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean); }); }); c.appendChild(xt);
      c.appendChild(fld("ข้อความบรรทัดคั่นใต้รอบนี้ (ไม่บังคับ) เช่น SCORING BY JUDGES 70% + VOTES 30%", r.note, "note", "ข้อความบรรทัดคั่น"));
      var row = mk("div", "row");
      row.appendChild(moveBtn("↑", function () { saveInfo(function (x) { if (i > 0) { var a = x.format[i - 1]; x.format[i - 1] = x.format[i]; x.format[i] = a; } }); }, i === 0));
      row.appendChild(moveBtn("ลบ", function () { saveInfo(function (x) { x.format.splice(i, 1); }); }));
      c.appendChild(row); list.appendChild(c);
    });
    wrap.appendChild(list);
    var a1 = mk("div", "row"); a1.style.marginTop = "10px";
    a1.appendChild(moveBtn("+ เพิ่มรอบ", function () { saveInfo(function (x) { x.format.push({ label: "TOP 5", kind: "row", count: 5, perRow: 0, extras: [], segments: [] }); }); }));
    a1.appendChild(moveBtn("ใส่ตัวอย่าง Miss Moohong", function () { saveInfo(function (x) { x.formatTitle = x.formatTitle || "MISS MOOHONG + FORMAT"; x.format = [{ label: "TOP 12", kind: "row", count: 12, perRow: 6, segments: [{ label: "Africa", count: 3 }, { label: "America", count: 3 }, { label: "Europe", count: 3 }, { label: "Asia & Oceania", count: 3 }], note: "SCORING BY JUDGES 70% + VOTES 30%" }, { label: "TOP 9", kind: "row", count: 9, perRow: 12, note: "SCORING BY JUDGES 70% + VOTES 30%" }, { label: "TOP 6", kind: "row", count: 6, perRow: 12, note: "SCORING BY JUDGES 70% + VOTES 30%" }, { label: "TOP 3", kind: "row", count: 3, perRow: 12, note: "SCORING BY JUDGES 70% + VOTES 30%" }, { label: "WINNER", kind: "podium", count: 2 }]; }); }));
    wrap.appendChild(a1);
    var sh = mk("div", "sub-h", "SCHEDULE (ใต้ HALL OF FAME)"); sh.style.marginTop = "18px"; wrap.appendChild(sh);
    wrap.appendChild(mk("div", "hint", "แสดงเป็นไทม์ไลน์ ใส่วันที่เดียวกันหลายรายการ = รวมเป็นวันเดียว หลายกิจกรรม (ใช้ปุ่ม + กิจกรรมในวันเดียวกัน) มีลิงก์แนบได้"));
    var sl = mk("div"); sl.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:10px";
    g.schedule.forEach(function (r, i) {
      var c = mk("div", "gcard");
      function f(ph, val, key, aria, ta) { var el = mk(ta ? "textarea" : "input", "input"); el.value = val || ""; el.placeholder = ph; el.setAttribute("aria-label", aria); if (key === "url") el.type = "url"; el.addEventListener("change", function () { saveInfo(function (x) { x.schedule[i][key] = el.value.trim(); }); }); return el; }
      c.appendChild(f("วันที่ เช่น 5 ธ.ค. (วันเดียวกันจะรวมเป็นกลุ่มเดียว)", r.when, "when", "วันและเวลา"));
      c.appendChild(f("เวลา เช่น 20:00 (ไม่บังคับ)", r.time, "time", "เวลา"));
      c.appendChild(f("กิจกรรม เช่น ปิดรับสมัคร", r.title, "title", "กิจกรรม"));
      c.appendChild(f("รายละเอียดเพิ่มเติม (ไม่บังคับ)", r.text, "text", "รายละเอียด", true));
      c.appendChild(f("ลิงก์ (ไม่บังคับ) เช่น https://...", r.url, "url", "ลิงก์"));
      c.appendChild(f("ข้อความปุ่มลิงก์ เช่น สมัครที่นี่", r.linkText, "linkText", "ข้อความลิงก์"));
      var row = mk("div", "row");
      row.appendChild(moveBtn("↑", function () { saveInfo(function (x) { if (i > 0) { var a = x.schedule[i - 1]; x.schedule[i - 1] = x.schedule[i]; x.schedule[i] = a; } }); }, i === 0));
      row.appendChild(moveBtn("+ กิจกรรมในวันเดียวกัน", function () { saveInfo(function (x) { x.schedule.splice(i + 1, 0, { when: x.schedule[i].when, time: "", title: "กิจกรรมใหม่", text: "" }); }); }));
      row.appendChild(moveBtn("ลบ", function () { saveInfo(function (x) { x.schedule.splice(i, 1); }); }));
      c.appendChild(row); sl.appendChild(c);
    });
    wrap.appendChild(sl);
    var a2 = mk("div", "row"); a2.style.marginTop = "10px"; a2.appendChild(moveBtn("+ เพิ่มกำหนดการ", function () { saveInfo(function (x) { x.schedule.push({ when: "", title: "กิจกรรมใหม่", text: "" }); }); })); wrap.appendChild(a2);
    host.appendChild(wrap);
  }
  var DEF_LINKS = [
    { label: "LINE OpenChat", url: "https://line.me/ti/g2/sdflDNGf7Dfsa9BHz92GpYxL3UfTR82mnBAmdg" },
    { label: "TikTok", url: "https://www.tiktok.com/@moohong.org" },
    { label: "Discord", url: "https://discord.gg/UwT4NY8aGF" },
    { label: "ดูไลฟ์ TikTok", url: "https://www.tiktok.com/@ywoueeiei", live: true }
  ];
  function getLinks() { var i = S.content && S.content.info; return i && Array.isArray(i.links) ? i.links : DEF_LINKS; }
  function renderLinks() {
    var h = $("footLinks"); if (!h) return; h.textContent = "";
    getLinks().forEach(function (l) {
      if (!l.url || !/^https?:\/\//i.test(l.url)) return;
      var a = mk("a", l.live ? "live" : "", l.label || l.url); a.href = l.url; a.target = "_blank"; a.rel = "noopener noreferrer"; h.appendChild(a);
    });
  }
  function linksEditor(host) {
    var wrap = mk("div"); wrap.appendChild(mk("div", "sub-h", "LINKS (ลิงก์ติดตามข่าวสาร/ไลฟ์ ท้ายเว็บ)"));
    wrap.appendChild(mk("div", "hint", "แก้แล้วคลิกออกจากช่อง ระบบบันทึกให้อัตโนมัติ ติ๊ก \"ช่องไลฟ์\" เพื่อให้ปุ่มมีจุดแดง"));
    var list = mk("div"); list.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:10px";
    getLinks().forEach(function (r, i) {
      var c = mk("div", "gcard");
      var l = mk("input", "input"); l.value = r.label || ""; l.placeholder = "ชื่อปุ่ม เช่น TikTok"; l.setAttribute("aria-label", "ชื่อปุ่ม");
      var u = mk("input", "input"); u.type = "url"; u.value = r.url || ""; u.placeholder = "https://..."; u.setAttribute("aria-label", "ลิงก์");
      l.addEventListener("change", function () { saveInfo(function (x) { x.links[i].label = l.value.trim(); }); });
      u.addEventListener("change", function () { saveInfo(function (x) { x.links[i].url = u.value.trim(); }); });
      var lb = mk("label", "check"), cb = mk("input"); cb.type = "checkbox"; cb.checked = !!r.live; lb.appendChild(cb); lb.appendChild(mk("span", null, " ช่องไลฟ์"));
      cb.addEventListener("change", function () { saveInfo(function (x) { x.links[i].live = cb.checked; }); });
      c.appendChild(l); c.appendChild(u); c.appendChild(lb);
      var row = mk("div", "row");
      row.appendChild(moveBtn("↑", function () { saveInfo(function (x) { if (i > 0) { var t = x.links[i - 1]; x.links[i - 1] = x.links[i]; x.links[i] = t; } }); }, i === 0));
      row.appendChild(moveBtn("ลบ", function () { saveInfo(function (x) { x.links.splice(i, 1); }); }));
      c.appendChild(row); list.appendChild(c);
    });
    wrap.appendChild(list);
    var ar = mk("div", "row"); ar.style.marginTop = "10px"; ar.appendChild(moveBtn("+ เพิ่มลิงก์", function () { saveInfo(function (x) { x.links.push({ label: "ลิงก์ใหม่", url: "", live: false }); }); })); wrap.appendChild(ar);
    host.appendChild(wrap);
  }
  function guideEditor(host) {
    var g = getGuide(), wrap = mk("div");
    wrap.appendChild(mk("div", "sub-h", "หลักเกณฑ์ภาพและพรอมต์ AI (หน้าสมัคร)"));
    wrap.appendChild(mk("div", "hint", "แก้ข้อความแล้วคลิกออกจากช่อง ระบบบันทึกให้อัตโนมัติ"));
    var list = mk("div"); list.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:10px";
    g.rows.forEach(function (r, i) {
      var c = mk("div", "gcard");
      var l = mk("input", "input"); l.value = r.label; l.placeholder = "หัวข้อ เช่น ทรงผม"; l.setAttribute("aria-label", "หัวข้อ");
      var t = mk("textarea", "input"); t.value = r.text; t.placeholder = "รายละเอียด"; t.setAttribute("aria-label", "รายละเอียด");
      l.addEventListener("change", function () { saveGuide(function (x) { x.rows[i].label = l.value.trim(); }); });
      t.addEventListener("change", function () { saveGuide(function (x) { x.rows[i].text = t.value.trim(); }); });
      c.appendChild(l); c.appendChild(t);
      var row = mk("div", "row");
      row.appendChild(moveBtn("↑", function () { saveGuide(function (x) { if (i > 0) { var a = x.rows[i - 1]; x.rows[i - 1] = x.rows[i]; x.rows[i] = a; } }); }, i === 0));
      row.appendChild(moveBtn("ลบ", function () { saveGuide(function (x) { x.rows.splice(i, 1); }); }));
      c.appendChild(row); list.appendChild(c);
    });
    wrap.appendChild(list);
    var addRow = mk("div", "row"); addRow.style.marginTop = "10px";
    addRow.appendChild(moveBtn("+ เพิ่มหัวข้อ", function () { saveGuide(function (x) { x.rows.push({ label: "หัวข้อใหม่", text: "" }); }); }));
    wrap.appendChild(addRow);
    var plist = mk("div"); plist.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:16px";
    g.prompts.forEach(function (p, i) {
      var c = mk("div", "gcard pr");
      var l = mk("input", "input"); l.value = p.title; l.placeholder = "ชื่อพรอมต์"; l.setAttribute("aria-label", "ชื่อพรอมต์");
      var t = mk("textarea", "input"); t.value = p.text; t.placeholder = "ข้อความพรอมต์"; t.setAttribute("aria-label", "ข้อความพรอมต์");
      l.addEventListener("change", function () { saveGuide(function (x) { x.prompts[i].title = l.value.trim(); }); });
      t.addEventListener("change", function () { saveGuide(function (x) { x.prompts[i].text = t.value; }); });
      c.appendChild(l); c.appendChild(t);
      var row = mk("div", "row");
      row.appendChild(moveBtn("ลบ", function () { saveGuide(function (x) { x.prompts.splice(i, 1); }); }));
      c.appendChild(row); plist.appendChild(c);
    });
    wrap.appendChild(plist);
    var addP = mk("div", "row"); addP.style.marginTop = "10px";
    addP.appendChild(moveBtn("+ เพิ่มพรอมต์", function () { saveGuide(function (x) { x.prompts.push({ title: "พรอมต์ใหม่", text: "" }); }); }));
    addP.appendChild(moveBtn("คืนค่าเริ่มต้นทั้งหมด", function () { edit(function (n) { delete n.guide; }); }));
    wrap.appendChild(addP);
    host.appendChild(wrap);
  }

  function renderRegister() {
    var sc = schedule(); $("closedNote").hidden = sc.open; $("closedNote").textContent = sc.text;
    renderGuide(); renderRegisterBoard(); renderDock(); renderMine(false);
  }

  /* ---------- ADMIN ---------- */
  async function gateSubmit() {
    var err = $("gateErr"); err.textContent = ""; $("gateBtn").disabled = true;
    var nm = $("gateName").value.trim();
    // มีชื่อ = co-admin (ใช้ชื่อและรหัสของตัวเอง) ไม่มีชื่อ = แอดมินหลัก
    var r = nm ? await api("/api/co/login", { method: "POST", json: { name: nm, password: $("gateCode").value } }) : await api("/api/admin/login", { method: "POST", json: { password: $("gateCode").value } });
    $("gateBtn").disabled = false;
    if (!r.ok) { err.textContent = r.data.message || "เข้าสู่ระบบไม่สำเร็จ"; return; }
    $("gateCode").value = ""; await poll();
    if (nm && !S.admin) err.textContent = "บัญชีนี้ยังไม่ได้รับสิทธิ์เข้าหน้าแอดมิน (แก้หน้าสรุปการแข่งขันได้อย่างเดียว) ให้แอดมินหลักติ๊กสิทธิ์ให้ก่อน";
  }
  async function logout() { await Promise.all([api("/api/admin/logout", { method: "POST" }), api("/api/co/logout", { method: "POST" })]); W.me = null; S.admin = false; S.role = ""; S.perms = []; S.staffName = ""; S.adminList = []; S.coLoaded = false; $("adminLink").hidden = true; render(); }
  function cxGet(k) { try { return localStorage.getItem("cx:" + k) === "1"; } catch (e) { return false; } }
  function cxSet(k, v) { try { localStorage.setItem("cx:" + k, v ? "1" : "0"); } catch (e) {} }
  function collapsible(head, isStop) {
    if (head.getAttribute("data-cx")) return; head.setAttribute("data-cx", "1");
    var key = (head.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60), arrow = mk("span", "cx-ar", "▾");
    head.insertBefore(arrow, head.firstChild); head.classList.add("cx-head"); head.setAttribute("role", "button"); head.tabIndex = 0;
    function set(c) {
      arrow.textContent = c ? "▸" : "▾"; head.setAttribute("aria-expanded", c ? "false" : "true");
      for (var n = head.nextElementSibling; n && !isStop(n); n = n.nextElementSibling) n.classList.toggle("cx-hide", c);
    }
    function toggle() { var c = !head.classList.contains("cx-closed"); head.classList.toggle("cx-closed", c); cxSet(key, c); set(c); }
    head.addEventListener("click", function (e) { if (e.target.closest("a,button,input,select")) return; toggle(); });
    head.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    if (cxGet(key)) { head.classList.add("cx-closed"); set(true); }
  }
  function setupCollapse() {
    var body = $("adminBody"); if (!body) return;
    body.querySelectorAll(":scope > section.sec > h2").forEach(function (h) { collapsible(h, function () { return false; }); });
    body.querySelectorAll(".sub-h").forEach(function (h) { collapsible(h, function (n) { return n.classList.contains("sub-h"); }); });
  }
  function renderAdmin() {
    $("adminGate").hidden = S.admin; $("adminBody").hidden = !S.admin; $("logoutBtn").hidden = !S.admin;
    if (!S.admin) return;
    $("logoutBtn").textContent = S.role === "co" ? "ออกจากระบบ (" + S.staffName + ")" : "ออกจากระบบ";
    // ซ่อนส่วนที่ไม่มีสิทธิ์ (data-perm="main" = เฉพาะแอดมินหลัก)
    document.querySelectorAll("#adminBody [data-perm]").forEach(function (el) { var k = el.getAttribute("data-perm"); el.hidden = k === "main" ? S.role !== "admin" : !can(k); });
    if (S.role === "admin" && !S.coLoaded) { S.coLoaded = true; coLoad(); }
    var all = can("list") ? S.adminList : [], cnt = { pending: 0, unpaid: 0, approved: 0, rejected: 0 };
    all.forEach(function (c) { cnt[c.state]++; });
    var fee = Number(S.settings.fee), st = $("aStats"); st.textContent = "";
    if (can("list")) [["จองอยู่ทั้งหมด", all.length], [isFree() ? "รอตรวจ" : "รอตรวจสลิป", cnt.pending], [isFree() ? "ยืนยันแล้ว" : "ชำระแล้ว", cnt.approved], ["รอชำระ", cnt.unpaid + cnt.rejected]].forEach(function (x) {
      var s = mk("div", "stat"); s.appendChild(mk("b", null, String(x[1]))); s.appendChild(mk("span", null, x[0])); st.appendChild(s);
    });
    var total = 0; all.forEach(function (c) { if (c.state === "approved") total += (c.slip && Number(c.slip.amount)) || (fee > 0 ? fee : 0); });
    if (total > 0) { var s2 = mk("div", "stat"); s2.appendChild(mk("b", null, total.toLocaleString("th-TH"))); s2.appendChild(mk("span", null, "ยอดที่ยืนยันแล้ว (บาท)")); st.appendChild(s2); }
    makeTabs($("aTabs"), [
      { key: "all", label: "ทั้งหมด", sub: all.length }, { key: "pending", label: "รอตรวจ", sub: cnt.pending },
      { key: "unpaid", label: "รอชำระ", sub: cnt.unpaid }, { key: "approved", label: isFree() ? "ยืนยันแล้ว" : "ชำระแล้ว", sub: cnt.approved }, { key: "rejected", label: isFree() ? "ไม่ผ่าน" : "สลิปไม่ผ่าน", sub: cnt.rejected }
    ], S.aTab, function (k) { S.aTab = k; renderAdmin(); });
    var q = S.aQ.trim().toLowerCase();
    var list = all.filter(function (c) {
      if (S.aTab !== "all" && c.state !== S.aTab) return false;
      return !q || (c.country + " " + c.fullName + " " + c.username).toLowerCase().indexOf(q) !== -1;
    });
    Object.keys(S.aSel).forEach(function (k) { if (!all.some(function (c) { return c.slug === k; })) delete S.aSel[k]; });
    S.aVis = list;
    var host = $("aList"); host.textContent = ""; list.forEach(function (c) { host.appendChild(adminRow(c)); });
    bulkSync();
    $("aEmpty").hidden = list.length > 0;
    if (can("content")) renderEditor();
    setupCollapse();
    if (!S.settingsFilled && S.loaded) {
      S.settingsFilled = true;
      $("setFee").value = S.settings.fee != null ? S.settings.fee : ""; $("setFree").checked = S.settings.free === true; $("setOpen").checked = S.settings.open !== false;
      $("setOpensAt").value = toLocalInput(S.settings.opensAt); $("setClosesAt").value = toLocalInput(S.settings.closesAt); $("setNote").value = S.settings.note || ""; $("setEdition").value = S.settings.edition || ""; $("setFont").value = S.settings.font || ""; $("setStar").checked = S.settings.star !== false; $("setTrial").checked = !!S.settings.trial; var th = S.settings.theme || {}; $("thBg").value = th.bg || THEME_DEF.bg; $("thAccent").value = th.accent || THEME_DEF.accent; $("thGold").value = th.gold || THEME_DEF.gold;
    }
  }
  function adminRow(c) {
    var st = c.state, slip = c.slip, reviewable = !!slip || c.slipAt != null;
    var r = mk("div", "arow" + (S.aSel[c.slug] ? " picked" : "")), th = mk("div", "thumbs");
    var pk = mk("label", "pick"), pc = mk("input"); pk.hidden = !(can("review") || can("release") || can("media")); pc.type = "checkbox"; pc.checked = !!S.aSel[c.slug]; pc.setAttribute("aria-label", "เลือก " + c.country);
    pc.addEventListener("change", function () { if (pc.checked) S.aSel[c.slug] = true; else delete S.aSel[c.slug]; r.classList.toggle("picked", pc.checked); bulkSync(); });
    pk.appendChild(pc); th.appendChild(pk);
    var media = can("media");
    var pb = mk("button"); pb.type = "button"; pb.setAttribute("aria-label", "ดูรูปโปรไฟล์"); if (media) pb.appendChild(picEl(c.photoId, "รูป " + c.fullName)); else pb.appendChild(mk("div", "ph", c.hasPhoto ? "ไม่มีสิทธิ์ดูรูป" : "ไม่มีรูป"));
    if (media && c.photoId) pb.addEventListener("click", function () { lightbox(c.country + " · " + c.fullName, secureBlobUrl(c.photoId), function () { savePhoto(c); }); }); else pb.style.cursor = "default";
    th.appendChild(pb);
    var sb = mk("button"); sb.type = "button"; sb.setAttribute("aria-label", "ดูสลิป");
    if (slip && !media) { sb.appendChild(mk("div", "ph", "ไม่มีสิทธิ์ดูสลิป")); sb.style.cursor = "default"; }
    else if (slip) { sb.appendChild(secureImg(slip.imageId, "สลิป")); sb.addEventListener("click", function () { lightbox("สลิป " + c.country + (slip.amount ? " · " + baht(slip.amount) : ""), secureBlobUrl(slip.imageId)); }); }
    else { sb.appendChild(mk("div", "ph", "ไม่มีสลิป")); sb.style.cursor = "default"; }
    th.appendChild(sb); r.appendChild(th);
    var info = mk("div", "info");
    info.appendChild(mk("div", "c", c.country + " · " + contLabel(c.continent)));
    info.appendChild(mk("div", "s", c.fullName + " · " + c.username));
    info.appendChild(mk("div", "s", "จองเมื่อ " + fmtDate(c.claimedAt)));
    if (slip) info.appendChild(mk("div", "s", "สลิปส่งเมื่อ " + fmtDate(slip.uploadedAt) + (slip.amount ? " · แจ้งโอน " + baht(slip.amount) : "")));
    if (c.reject) info.appendChild(mk("div", "s", "ไม่ผ่าน: " + c.reject.reasons.map(function (x) { return x === "surname" ? "ใช้สังกัดบ้านเป็นนามสกุล" : x === "realname" ? "ชื่อซ้ำบุคคลในชีวิตจริง" : "รูป Portrait"; }).join(" · ") + (c.reject.msg ? " — " + c.reject.msg : "")));
    else if (st === "rejected" && c.note) info.appendChild(mk("div", "s", "เหตุผล: " + c.note));
    var cw = mk("div"); cw.style.marginTop = "4px"; cw.appendChild(chip(st, c.reject)); info.appendChild(cw); r.appendChild(info);
    var acts = mk("div", "acts");
    function act(label, cls, fn) { var b = mk("button", "btn sm " + cls, label); b.type = "button"; b.addEventListener("click", fn); acts.appendChild(b); }
    if (can("review") && reviewable && st !== "approved") act("อนุมัติ", "ok", function () { review(c, "approved", ""); });
    if (can("review") && reviewable && st !== "rejected") act("ไม่ผ่าน", "warn", function () { openReject([c]); });
    if (media && c.photoId) act("บันทึกรูป", "ghost", function () { savePhoto(c); });
    if (can("release")) act("ปล่อยประเทศ", "warn", function () { openRelease(c); });
    r.appendChild(acts); return r;
  }
  function bulkPicked() { return S.aVis.filter(function (c) { return S.aSel[c.slug]; }); }
  function bulkSync() {
    var bar = $("aBulk"); if (!bar) return;
    var n = bulkPicked().length, tot = S.aVis.length;
    bar.hidden = !tot || !(can("review") || can("release") || can("media"));
    var all = $("aSelAll"); all.checked = tot > 0 && n === tot; all.indeterminate = n > 0 && n < tot;
    $("aSelTxt").textContent = n ? "เลือกแล้ว " + n + " จาก " + tot + " รายการ" : "เลือกทั้งหมด (" + tot + ")";
    var b = $("aRelSel"); b.disabled = !n; b.textContent = n ? "ปล่อยที่เลือก (" + n + ")" : "ปล่อยที่เลือก";
    var pk = bulkPicked(), ap = pk.filter(function (c) { return (c.slip || c.slipAt != null) && c.state !== "approved"; }).length, sl = pk.filter(function (c) { return c.slip || c.slipAt != null; }).length, ph = pk.filter(function (c) { return c.photoId; }).length;
    $("aApprSel").disabled = !ap; $("aApprSel").textContent = ap ? "อนุมัติที่เลือก (" + ap + ")" : "อนุมัติที่เลือก";
    $("aRejSel").disabled = !sl; $("aRejSel").textContent = sl ? "ไม่ผ่านที่เลือก (" + sl + ")" : "ไม่ผ่านที่เลือก";
    if (!$("aSaveSel").getAttribute("data-busy")) { $("aSaveSel").disabled = !ph; $("aSaveSel").textContent = ph ? "บันทึกรูปที่เลือก (" + ph + ")" : "บันทึกรูปที่เลือก"; }
  }
  function bulkSelectAll(on) {
    S.aVis.forEach(function (c) { if (on) S.aSel[c.slug] = true; else delete S.aSel[c.slug]; });
    document.querySelectorAll("#aList .arow").forEach(function (row) { row.classList.toggle("picked", on); var i = row.querySelector(".pick input"); if (i) i.checked = on; });
    bulkSync();
  }
  function openReleaseMany() {
    var picked = bulkPicked(); if (!picked.length) return;
    modal(function (m) {
      m.appendChild(mk("h3", null, "ปล่อย " + picked.length + " รายการคืน?"));
      var ul = mk("div", "s"); ul.style.maxHeight = "180px"; ul.style.overflowY = "auto"; ul.style.margin = "8px 0";
      picked.forEach(function (c) { ul.appendChild(mk("div", null, "• " + c.country + " · " + (c.fullName || "") + (c.username ? " (" + c.username + ")" : ""))); });
      m.appendChild(ul);
      m.appendChild(mk("div", "lock", "ประเทศ ที่เลือกจะกลับมาว่างให้ทุกคนเลือกได้ รูปและสลิปของผู้สมัครเหล่านี้จะถูกลบทั้งหมด ถ้าต้องการเก็บรูป ให้บันทึกรูปก่อน"));
      var row = mk("div", "row"); row.style.justifyContent = "flex-end";
      var cancel = mk("button", "btn ghost", "ยกเลิก"); cancel.type = "button"; cancel.addEventListener("click", closeModal);
      var go = mk("button", "btn", "ปล่อย " + picked.length + " รายการ"); go.type = "button";
      go.addEventListener("click", async function () {
        go.disabled = true;
        var slugs = picked.map(function (c) { return c.slug; });
        var r = await adminCall("/api/admin/release-many", { slugs: slugs }); closeModal();
        if (r.ok) { slugs.forEach(function (s) { delete S.aSel[s]; }); setStatus("ปล่อยแล้ว " + (r.data.released || slugs.length) + " รายการ"); await poll(); }
      });
      row.appendChild(cancel); row.appendChild(go); m.appendChild(row);
    });
  }
  async function adminCall(path, json) {
    var r = await api(path, { method: "POST", json: json });
    if (r.status === 401) { S.admin = false; render(); setStatus("หมดเวลาเข้าสู่ระบบ กรุณาเข้าสู่ระบบใหม่", true); }
    else if (!r.ok) setStatus(r.data.message || "ไม่สำเร็จ", true);
    return r;
  }
  async function review(c, status, note) { var r = await adminCall("/api/admin/review", { slug: c.slug, status: status, note: note }); if (r.ok) await poll(); }
  function openReject(list) {
    list = list.filter(function (c) { return c.slip || c.slipAt != null; }); if (!list.length) { setStatus("รายการที่เลือกยังไม่ชำระเงิน/ส่งสลิป ตรวจไม่ได้", true); return; }
    modal(function (m) {
      m.appendChild(mk("h3", null, list.length === 1 ? "ไม่ผ่าน: " + list[0].country : "ไม่ผ่าน " + list.length + " รายการ"));
      m.appendChild(mk("div", "s", "เลือกเหตุผล (ติ๊กได้หลายข้อ) ผู้สมัครจะเห็นเหตุผลและต้องแก้ไขเอง"));
      var boxes = {};
      [["surname", "ใช้สังกัดบ้านเป็นนามสกุล", "ลบนามสกุลออก ให้ผู้สมัครกรอกใหม่"], ["realname", "ชื่อ-นามสกุลซ้ำกับบุคคลในชีวิตจริง", "ลบชื่อและนามสกุลออก ให้ผู้สมัครกรอกใหม่"], ["photo", "รูป Portrait ไม่ผ่าน", "ลบรูปออก รอผู้สมัครอัปโหลดใหม่"]].forEach(function (x) {
        var lb = mk("label", "check"), cb = mk("input"); cb.type = "checkbox"; boxes[x[0]] = cb; lb.appendChild(cb);
        var sp = mk("span"); sp.appendChild(mk("b", null, x[1])); sp.appendChild(document.createTextNode(" · " + x[2])); lb.appendChild(sp); lb.style.margin = "8px 0"; m.appendChild(lb);
      });
      var f = mk("div", "field"), l = mk("label", null, "ข้อความจากทีมงาน (ไม่บังคับ ผู้สมัครจะเห็น)"); l.htmlFor = "rejNote";
      var t = mk("textarea", "input"); t.id = "rejNote"; t.placeholder = "เช่น ยอดโอนไม่ครบ หรือสลิปไม่ชัด"; f.appendChild(l); f.appendChild(t); m.appendChild(f);
      var er = mk("div", "err"); m.appendChild(er);
      var row = mk("div", "row"); row.style.justifyContent = "flex-end";
      var cancel = mk("button", "btn ghost", "ยกเลิก"); cancel.type = "button"; cancel.addEventListener("click", closeModal);
      var go = mk("button", "btn", "ยืนยันไม่ผ่าน"); go.type = "button";
      go.addEventListener("click", async function () {
        var reasons = Object.keys(boxes).filter(function (k) { return boxes[k].checked; });
        if (!reasons.length && !t.value.trim()) { er.textContent = "ติ๊กเหตุผลหรือพิมพ์ข้อความอย่างน้อยหนึ่งอย่าง"; return; }
        go.disabled = true;
        var r = await adminCall("/api/admin/review", { slugs: list.map(function (c) { return c.slug; }), status: "rejected", reasons: reasons, note: t.value.trim() });
        closeModal();
        if (r.ok) { list.forEach(function (c) { delete S.aSel[c.slug]; }); setStatus("ตีกลับแล้ว " + r.data.done + " รายการ"); await poll(); }
      });
      row.appendChild(cancel); row.appendChild(go); m.appendChild(row);
    });
  }
  function openApproveMany() {
    var picked = bulkPicked(), ok = picked.filter(function (c) { return (c.slip || c.slipAt != null) && c.state !== "approved"; });
    if (!ok.length) { setStatus("ไม่มีรายการที่อนุมัติได้ (ต้องมีสลิปและยังไม่อนุมัติ)", true); return; }
    modal(function (m) {
      m.appendChild(mk("h3", null, "อนุมัติ " + ok.length + " รายการ?"));
      var ul = mk("div", "s"); ul.style.maxHeight = "180px"; ul.style.overflowY = "auto"; ul.style.margin = "8px 0";
      ok.forEach(function (c) { ul.appendChild(mk("div", null, "• " + c.country + " · " + (c.fullName || "") + (c.username ? " (" + c.username + ")" : ""))); });
      m.appendChild(ul);
      if (picked.length > ok.length) m.appendChild(mk("div", "hint", "ข้าม " + (picked.length - ok.length) + " รายการ (ไม่มีสลิปหรืออนุมัติแล้ว)"));
      var row = mk("div", "row"); row.style.justifyContent = "flex-end";
      var cancel = mk("button", "btn ghost", "ยกเลิก"); cancel.type = "button"; cancel.addEventListener("click", closeModal);
      var go = mk("button", "btn", "อนุมัติ " + ok.length + " รายการ"); go.type = "button";
      go.addEventListener("click", async function () {
        go.disabled = true;
        var r = await adminCall("/api/admin/review", { slugs: ok.map(function (c) { return c.slug; }), status: "approved" }); closeModal();
        if (r.ok) { ok.forEach(function (c) { delete S.aSel[c.slug]; }); setStatus("อนุมัติแล้ว " + r.data.done + " รายการ"); await poll(); }
      });
      row.appendChild(cancel); row.appendChild(go); m.appendChild(row);
    });
  }
  async function savePickedPhotos(btn) {
    var list = bulkPicked().filter(function (c) { return c.photoId; });
    list.sort(function (x, y) { return x.country.localeCompare(y.country, "en"); });
    if (!list.length) { setStatus("รายการที่เลือกไม่มีรูป", true); return; }
    if (list.length === 1) { await savePhoto(list[0]); return; }
    if (!window.JSZip) { setStatus("โหลดตัวสร้าง ZIP ไม่สำเร็จ ลองโหลดหน้าใหม่", true); return; }
    var label = btn.textContent; btn.disabled = true; btn.setAttribute("data-busy", "1");
    try {
      var zip = new window.JSZip(), used = {}, fail = 0;
      for (var i = 0; i < list.length; i++) {
        btn.textContent = "กำลังรวมรูป " + (i + 1) + "/" + list.length;
        try { var b = await photoBlob(list[i].photoId), n = photoFilename(list[i], b); if (used[n]) n = n.replace(/(\.[a-z]+)$/, "_" + list[i].slug + "$1"); used[n] = 1; zip.file(n, b); } catch (e) { fail++; }
      }
      saveBlob("miss-moohong-photos-selected.zip", await zip.generateAsync({ type: "blob" }));
      setStatus(fail ? "รวมรูปไม่ได้ " + fail + " รูป ที่เหลืออยู่ในไฟล์ ZIP แล้ว" : "", !!fail);
    } catch (e) { setStatus("สร้าง ZIP ไม่สำเร็จ", true); }
    btn.removeAttribute("data-busy"); btn.disabled = false; btn.textContent = label; bulkSync();
  }
  function openRelease(c) {
    modal(function (m) {
      m.appendChild(mk("h3", null, "ปล่อย " + c.country + " คืน?"));
      summary(m, [["ผู้จอง", c.username || ""], ["ชื่อที่ใช้ประกวด", c.fullName || ""]]);
      m.appendChild(mk("div", "lock", "ประเทศจะกลับมาว่างให้ทุกคนเลือกได้ รูปและสลิปของผู้สมัครรายนี้จะถูกลบ ถ้าต้องการเก็บรูป ให้กด \"บันทึกรูป\" ก่อน"));
      var row = mk("div", "row"); row.style.justifyContent = "flex-end";
      var cancel = mk("button", "btn ghost", "ยกเลิก"); cancel.type = "button"; cancel.addEventListener("click", closeModal);
      var go = mk("button", "btn", "ปล่อยประเทศ"); go.type = "button";
      go.addEventListener("click", async function () { go.disabled = true; var r = await adminCall("/api/admin/release", { slug: c.slug }); closeModal(); if (r.ok) await poll(); });
      row.appendChild(cancel); row.appendChild(go); m.appendChild(row);
    });
  }

  /* ---- content editor ---- */
  function edit(fn) {
    S.queue = S.queue.then(async function () {
      var next = JSON.parse(JSON.stringify(S.content || {})); fn(next);
      var r = await adminCall("/api/admin/content", next);
      if (r.ok) { S.content = r.data.content; render(); }
    });
    return S.queue;
  }
  async function removeAsset(id) { if (id) await api("/api/admin/image-delete", { method: "POST", json: { id: id } }); }
  async function uploadSite(files, maxDim) {
    var ids = [];
    for (var i = 0; i < files.length; i++) {
      var e = checkFile(files[i]); if (e) { setStatus(files[i].name + ": " + e, true); continue; }
      try {
        var blob = await compress(files[i], maxDim), fd = new FormData(); fd.append("file", blob, "img.webp");
        var r = await api("/api/admin/image", { method: "POST", form: fd });
        if (r.ok) ids.push(r.data.id); else setStatus(r.data.message || "อัปโหลดไม่สำเร็จ", true);
      } catch (x) { setStatus("ย่อรูปไม่สำเร็จ: " + files[i].name, true); }
    }
    return ids;
  }
  function uploadBtn(label, multiple, maxDim, onIds) {
    var lab = mk("label", "btn ghost sm", label); lab.style.cursor = "pointer";
    var inp = mk("input"); inp.type = "file"; inp.accept = "image/png,image/jpeg,image/webp"; inp.multiple = !!multiple; inp.style.display = "none";
    inp.addEventListener("change", async function () {
      if (!inp.files.length) return; var t = lab.firstChild.nodeValue; lab.firstChild.nodeValue = "กำลังอัปโหลด...";
      var ids = await uploadSite(Array.prototype.slice.call(inp.files), maxDim); lab.firstChild.nodeValue = t; inp.value = "";
      if (ids.length) await onIds(ids);
    });
    lab.appendChild(inp); return lab;
  }
  function moveBtn(label, onClick, disabled) { var b = mk("button", "btn ghost sm", label); b.type = "button"; b.disabled = !!disabled; b.addEventListener("click", onClick); return b; }
  function renderEditor() {
    var sig = JSON.stringify(S.content); if (sig === S.edSig) return; S.edSig = sig;
    var host = $("contentEd"); host.textContent = "";
    var hero = S.content.hero || [], hall = S.content.hall || [], cont = S.content.continents || {};

    var h1 = mk("div"); h1.appendChild(mk("div", "sub-h", "รูปหน้าแรก (สไลด์)")); h1.appendChild(mk("div", "hint", "ภาพแนวนอนหรือโปสเตอร์ใหญ่ เช่น ผู้ชนะปีที่แล้ว ปุ่ม \"สมัคร\" จะอยู่กลางด้านล่างของภาพ"));
    var g1 = mk("div", "edit-grid"); g1.style.marginTop = "10px";
    hero.forEach(function (it, i) {
      var c = mk("div", "ecard"), im = mk("div", "im"); im.appendChild(picEl(it.asset, "สไลด์ " + (i + 1))); c.appendChild(im);
      var r = mk("div", "row");
      r.appendChild(moveBtn("←", function () { edit(function (n) { var a = n.hero; if (i > 0) { var t = a[i - 1]; a[i - 1] = a[i]; a[i] = t; } }); }, i === 0));
      r.appendChild(moveBtn("ลบ", function () { edit(function (n) { n.hero.splice(i, 1); }).then(function () { removeAsset(it.asset); }); }));
      c.appendChild(r); g1.appendChild(c);
    });
    h1.appendChild(g1);
    var u1 = mk("div", "row"); u1.style.marginTop = "10px";
    u1.appendChild(uploadBtn("+ เพิ่มรูปหน้าแรก", true, 2400, function (ids) { return edit(function (n) { n.hero = (n.hero || []).concat(ids.map(function (id) { return { asset: id }; })); }); }));
    h1.appendChild(u1); host.appendChild(h1);

    var h2 = mk("div"); h2.appendChild(mk("div", "sub-h", "HALL OF FAME")); h2.appendChild(mk("div", "hint", "ใบแรกจะแสดงใหญ่สุด ใส่ชื่อ ตำแหน่ง และ TikTok ได้ใต้รูป (บันทึกอัตโนมัติเมื่อออกจากช่อง)"));
    var g2 = mk("div", "edit-grid"); g2.style.marginTop = "10px";
    hall.forEach(function (it, i) {
      var c = mk("div", "ecard"), im = mk("div", "im"); im.appendChild(picEl(it.asset, it.name || "ผู้ชนะ")); c.appendChild(im);
      var n1 = mk("input", "input"); n1.placeholder = "ชื่อ"; n1.value = it.name || ""; n1.setAttribute("aria-label", "ชื่อผู้ชนะ");
      var n2 = mk("input", "input"); n2.placeholder = "ตำแหน่ง เช่น Miss Moohong 2025"; n2.value = it.title || ""; n2.setAttribute("aria-label", "ตำแหน่ง");
      var n3 = mk("input", "input"); n3.placeholder = "TikTok เช่น @moohong หรือลิงก์"; n3.value = it.tiktok || ""; n3.setAttribute("aria-label", "TikTok ของผู้ชนะ");
      n3.addEventListener("change", function () { edit(function (n) { n.hall[i].tiktok = n3.value.trim(); }); });
      n1.addEventListener("change", function () { edit(function (n) { n.hall[i].name = n1.value.trim(); }); });
      n2.addEventListener("change", function () { edit(function (n) { n.hall[i].title = n2.value.trim(); }); });
      c.appendChild(n1); c.appendChild(n2); c.appendChild(n3);
      var r = mk("div", "row");
      r.appendChild(moveBtn("←", function () { edit(function (n) { var a = n.hall; if (i > 0) { var t = a[i - 1]; a[i - 1] = a[i]; a[i] = t; } }); }, i === 0));
      r.appendChild(moveBtn("ลบ", function () { edit(function (n) { n.hall.splice(i, 1); }).then(function () { removeAsset(it.asset); }); }));
      c.appendChild(r); g2.appendChild(c);
    });
    h2.appendChild(g2);
    var u2 = mk("div", "row"); u2.style.marginTop = "10px";
    u2.appendChild(uploadBtn("+ เพิ่มรูปผู้ชนะ", true, 1600, function (ids) { return edit(function (n) { n.hall = (n.hall || []).concat(ids.map(function (id) { return { asset: id, name: "", title: "", tiktok: "" }; })); }); }));
    h2.appendChild(u2); host.appendChild(h2);

    var h3 = mk("div"); h3.appendChild(mk("div", "sub-h", "รูปปุ่มทวีป (หน้าสมัคร)"));
    var g3 = mk("div", "edit-grid"); g3.style.marginTop = "10px";
    CONT.forEach(function (c0) {
      var c = mk("div", "ecard"), im = mk("div", "im");
      if (cont[c0.key]) im.appendChild(picEl(cont[c0.key], c0.label)); else im.textContent = "ยังไม่มีรูป";
      c.appendChild(mk("b", null, c0.label)); c.appendChild(im);
      var r = mk("div", "row");
      r.appendChild(uploadBtn(cont[c0.key] ? "เปลี่ยนรูป" : "เพิ่มรูป", false, 1000, function (ids) { var old = cont[c0.key]; return edit(function (n) { n.continents = n.continents || {}; n.continents[c0.key] = ids[0]; }).then(function () { removeAsset(old); }); }));
      if (cont[c0.key]) r.appendChild(moveBtn("ลบ", function () { var old = cont[c0.key]; edit(function (n) { delete n.continents[c0.key]; }).then(function () { removeAsset(old); }); }));
      c.appendChild(r); g3.appendChild(c);
    });
    h3.appendChild(g3); host.appendChild(h3);
    prizesEditor(host);
    infoEditor(host);
    paymentsEditor(host);
    linksEditor(host);
    guideEditor(host);
  }

  /* ---- saving, export, settings ---- */
  function safeName(s) { return String(s).replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^_+|_+$/g, "") || "photo"; }
  function extOf(t) { return t === "image/png" ? "png" : t === "image/webp" ? "webp" : "jpg"; }
  async function photoBlob(id) { var res = await fetch("/img/" + id, { credentials: "same-origin" }); if (!res.ok) throw new Error("http"); return res.blob(); }
  function photoFilename(c, blob) { return safeName(c.country) + "_" + safeName((c.username || "").replace(/^@/, "")) + "." + extOf(blob.type); }
  async function savePhoto(c) {
    try { var b = await photoBlob(c.photoId); saveBlob(photoFilename(c, b), b); } catch (e) { setStatus("บันทึกรูปไม่สำเร็จ", true); }
  }
  async function zipPhotos(onlyPaid, btn) {
    if (!window.JSZip) { setStatus("โหลดตัวสร้าง ZIP ไม่สำเร็จ ลองโหลดหน้าใหม่", true); return; }
    var list = S.adminList.filter(function (c) { return c.photoId && (!onlyPaid || c.state === "approved"); });
    list.sort(function (x, y) { return x.country.localeCompare(y.country, "en"); });
    if (!list.length) { setStatus("ยังไม่มีรูปในหมวดนี้", true); return; }
    var label = btn.textContent; btn.disabled = true;
    try {
      var zip = new window.JSZip(), used = {}, fail = 0;
      for (var i = 0; i < list.length; i++) {
        btn.textContent = "กำลังรวมรูป " + (i + 1) + "/" + list.length;
        try { var b = await photoBlob(list[i].photoId), n = photoFilename(list[i], b); if (used[n]) n = n.replace(/(\.[a-z]+)$/, "_" + list[i].slug + "$1"); used[n] = 1; zip.file(n, b); } catch (e) { fail++; }
      }
      saveBlob(onlyPaid ? "miss-moohong-photos-paid.zip" : "miss-moohong-photos.zip", await zip.generateAsync({ type: "blob" }));
      if (fail) setStatus("รวมรูปไม่ได้ " + fail + " รูป ที่เหลืออยู่ในไฟล์ ZIP แล้ว", true); else setStatus("");
    } catch (e) { setStatus("สร้าง ZIP ไม่สำเร็จ", true); }
    btn.disabled = false; btn.textContent = label;
  }
  function csvCell(v) { v = String(v == null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function exportCsv() {
    var rows = [["country", "continent", "username", "name_surname", "claimed_at", "payment_status", "slip_amount", "slip_at", "review_note"]];
    S.adminList.forEach(function (c) { var s = c.slip; rows.push([c.country, contLabel(c.continent), c.username, c.fullName, new Date(c.claimedAt).toISOString(), stateTh(c.state), s && s.amount != null ? s.amount : "", s ? new Date(s.uploadedAt).toISOString() : "", c.note]); });
    var data = "﻿" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\n");
    saveBlob("miss-moohong-registrations.csv", new Blob([data], { type: "text/csv;charset=utf-8" }));
  }
  async function saveSettings() {
    var btn = $("setSave"), fee = $("setFee").value.trim(), o = fromLocalInput($("setOpensAt").value), c = fromLocalInput($("setClosesAt").value);
    $("setMsg").textContent = "";
    if (o && c && c <= o) { $("setMsg").textContent = "เวลาปิดต้องหลังเวลาเปิด"; return; }
    btn.disabled = true;
    var r = await adminCall("/api/admin/settings", { fee: fee === "" ? null : Number(fee), open: $("setOpen").checked, opensAt: o, closesAt: c, note: $("setNote").value.trim(), edition: $("setEdition").value.trim(), font: $("setFont").value, star: $("setStar").checked, trial: $("setTrial").checked, free: $("setFree").checked, theme: { bg: $("thBg").value, accent: $("thAccent").value, gold: $("thGold").value } });
    $("setMsg").textContent = r.ok ? "บันทึกแล้ว" : "บันทึกไม่สำเร็จ"; btn.disabled = false;
    if (r.ok) await poll();
  }

  /* ---------- สี / ฟอนต์ / ดาว (แก้ได้ที่แอดมิน) ---------- */
  var THEME_DEF = { bg: "#090d1e", accent: "#8ea4ff", gold: "#ecd9a0" };
  function hx(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function mixc(a, b, t) { var x = hx(a), y = hx(b); return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(x[i] + (y[i] - x[i]) * t).toString(16)).slice(-2); }).join(""); }
  function lum(h) { var c = hx(h); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }
  function applyTheme() {
    var t = S.settings.theme || {}, bg = t.bg || THEME_DEF.bg, ac = t.accent || THEME_DEF.accent, go = t.gold || THEME_DEF.gold;
    var sig = bg + ac + go; if (sig === S.themeSig) return; S.themeSig = sig;
    var light = lum(bg) > 0.55, fg = light ? "#000000" : "#ffffff", r = document.documentElement.style;
    r.setProperty("--bg", bg); r.setProperty("--panel", mixc(bg, fg, 0.06)); r.setProperty("--panel-2", mixc(bg, fg, 0.12)); r.setProperty("--line", mixc(bg, fg, 0.22));
    r.setProperty("--ink", light ? "#14172b" : "#eef1fb"); r.setProperty("--muted", mixc(bg, light ? "#000000" : "#ffffff", 0.6));
    r.setProperty("--accent", ac); r.setProperty("--accent-ink", lum(ac) > 0.55 ? "#0a0f2c" : "#ffffff"); r.setProperty("--gold", go);
    r.colorScheme = light ? "light" : "dark";
  }
  var STAR_D = (function () {
    var pts = [];
    for (var i = 0; i < 16; i++) { var r = i % 2 === 0 ? (i % 4 === 0 ? 50 : 21) : 6, a = (i * 22.5 - 90) * Math.PI / 180; pts.push((50 + r * Math.cos(a)).toFixed(1) + "," + (50 + r * Math.sin(a)).toFixed(1)); }
    return "M" + pts.join("L") + "Z";
  })();
  function starEl() {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"); s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("class", "starsvg"); s.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path"); p.setAttribute("d", STAR_D); s.appendChild(p); return s;
  }
  function fillBrand(el, star) {
    el.textContent = ""; el.appendChild(document.createTextNode("Miss"));
    if (star) el.appendChild(starEl()); else el.appendChild(document.createTextNode(" "));
    el.appendChild(document.createTextNode("Moohong"));
  }
  function applyFont() {
    var f = S.settings.font || "", sig = f + "|" + (S.settings.star !== false); if (sig === S.brandSig) return; S.brandSig = sig;
    var st = S.settings.star !== false; fillBrand($("brandName"), st); fillBrand($("heroName"), st);
    var wide = f === "Nunito Sans Expanded", name = wide ? "Nunito Sans" : f;
    var fam = f ? '"' + name + '", "Prompt", system-ui, sans-serif' : "";
    ["brandName", "heroName"].forEach(function (id) { $(id).style.fontFamily = fam; $(id).style.fontStretch = wide ? "125%" : ""; $(id).style.fontWeight = wide ? "300" : ""; $(id).style.letterSpacing = wide ? "-0.102em" : ""; });
    if (!f) return;
    if (!document.getElementById("fontLink")) { var l = document.createElement("link"); l.id = "fontLink"; l.rel = "stylesheet"; document.head.appendChild(l); }
    document.getElementById("fontLink").href = "https://fonts.googleapis.com/css2?family=" + (wide ? "Nunito+Sans:wdth,wght@75..125,200..1000" : encodeURIComponent(name).replace(/%20/g, "+") + ":wght@400;700") + "&display=swap";
  }

  /* ---------- โหมดลองสมัคร (เปลี่ยนแค่หน้าตา) ---------- */
  function applyTrial() {
    var on = !!S.settings.trial;
    document.querySelectorAll('[data-link="register"]').forEach(function (a) { a.textContent = on ? "ลองสมัคร" : "สมัคร"; });
    var hb = $("heroReg"); if (hb) hb.textContent = on ? "ลองสมัคร" : "สมัคร";
    var ey = $("regEyebrow"); if (ey) ey.textContent = on ? "ลองสมัคร (ช่วงทดลองระบบ)" : "สมัครเข้าประกวด";
    var bn = $("trialBanner"); if (bn) bn.hidden = !on;
    // โหมดไม่เก็บค่าสมัคร: ปรับข้อความหน้าต่าง ๆ ให้ไม่พูดถึงการโอนเงิน
    var fr = isFree();
    $("regLead").textContent = fr ? "อ่านกติกา กรอกข้อมูล เลือกทวีปและประเทศ แล้วกดยืนยัน ไม่เก็บค่าสมัคร" : "อ่านกติกา กรอกข้อมูล เลือกทวีปและประเทศ แล้วโอนค่าสมัครภายใน 5 นาทีหลังกดยืนยัน";
    $("rosterLead").textContent = fr ? "แสดงเฉพาะผู้สมัครที่ทีมงานตรวจสอบและยืนยันแล้ว" : "แสดงเฉพาะผู้สมัครที่ทีมงานยืนยันการชำระค่าสมัครแล้ว";
    $("homeEmpty").textContent = fr ? "ยังไม่มีผู้เข้าประกวดที่ยืนยันแล้ว เป็นคนแรกได้เลย" : "ยังไม่มีผู้เข้าประกวดที่ยืนยันชำระแล้ว เป็นคนแรกได้เลย";
    $("mineSub").textContent = fr ? "ไม่เก็บค่าสมัคร รอทีมงานตรวจสอบ" : "โอนค่าสมัครและแนบสลิปให้ทันเวลา";
    if (S.freeSig !== fr) { S.freeSig = fr; renderRules($("rulesReg")); }
  }

  /* ---------- edition (ครั้งที่) ---------- */
  function edLabel() { return String(S.settings.edition || "").trim() || "3rd"; }
  function applyEdition() {
    var e = edLabel(), full = e + " Miss Moohong";
    $("hero").setAttribute("aria-label", full); $("heroEd").textContent = e.toUpperCase();
    $("rosterEyebrow").textContent = "ทำเนียบ · " + full; $("regTitle").textContent = "Register Now for " + full; $("adminTitle").textContent = "แอดมิน " + full;
  }

  /* ---------- co-admin (หน้าแอดมิน) ---------- */
  var PERM_LIST = [
    ["list", "ดูรายชื่อผู้สมัคร (รวม export CSV)"], ["media", "ดูสลิปและรูปผู้สมัคร"], ["review", "ตรวจผู้สมัคร (อนุมัติ / ไม่ผ่าน)"],
    ["release", "ปล่อยประเทศ"], ["settings", "แก้ตั้งค่าการรับสมัคร"], ["content", "แก้เนื้อหาเว็บและรูปหน้าแรก"]
  ];
  var PERM_NEEDS = { media: ["list"], review: ["list", "media"], release: ["list"] };
  // ช่องติ๊กสิทธิ์: ติ๊กสิทธิ์ที่ต้องพึ่งสิทธิ์อื่นแล้วจะติ๊กสิทธิ์นั้นให้เอง (เช่น ตรวจผู้สมัคร ต้องดูรายชื่อและสลิปได้) ส่วนเซิร์ฟเวอร์ปรับให้ตรงกันซ้ำอีกชั้น
  function permBoxes(initial, onChange) {
    var wrap = mk("div"), boxes = {}; wrap.style.cssText = "display:flex;flex-direction:column;gap:6px;margin:6px 0";
    function current() { return PERM_LIST.filter(function (x) { return boxes[x[0]].checked; }).map(function (x) { return x[0]; }); }
    PERM_LIST.forEach(function (x) {
      var lb = mk("label", "check"), cb = mk("input"); cb.type = "checkbox"; cb.checked = (initial || []).indexOf(x[0]) !== -1; boxes[x[0]] = cb;
      cb.addEventListener("change", function () {
        if (cb.checked) (PERM_NEEDS[x[0]] || []).forEach(function (n) { boxes[n].checked = true; });
        else PERM_LIST.forEach(function (y) { if ((PERM_NEEDS[y[0]] || []).indexOf(x[0]) !== -1) boxes[y[0]].checked = false; });
        if (onChange) onChange(current());
      });
      lb.appendChild(cb); lb.appendChild(mk("span", null, x[1])); wrap.appendChild(lb);
    });
    var fixed = mk("label", "check"), fc = mk("input"); fc.type = "checkbox"; fc.checked = true; fc.disabled = true; fixed.appendChild(fc); fixed.appendChild(mk("span", null, "แก้หน้าสรุปการแข่งขัน (ทุกคนมีเสมอ)")); wrap.appendChild(fixed);
    wrap.current = current; return wrap;
  }
  var newCoPerms = null;
  async function coLoad() { var r = await api("/api/admin/coadmins"); if (r.ok) { S.coList = r.data.list || []; renderCo(); } }
  function renderCo() {
    var host = $("coList"); host.textContent = "";
    if (!newCoPerms) { newCoPerms = permBoxes([]); $("coPerms").appendChild(newCoPerms); }
    if (!(S.coList || []).length) { host.appendChild(mk("div", "hint", "ยังไม่มี co-admin")); return; }
    S.coList.forEach(function (c) {
      var row = mk("div", "gcard"), top = mk("div", "row"); top.style.justifyContent = "space-between";
      var nm = mk("b", null, c.name); top.appendChild(nm);
      var act = mk("div", "row");
      var pw = mk("button", "btn ghost sm", "เปลี่ยนรหัส"); pw.type = "button";
      var del = mk("button", "btn ghost sm", "ลบ"); del.type = "button";
      act.appendChild(pw); act.appendChild(del); top.appendChild(act); row.appendChild(top);
      var pm = mk("div", "hint"), saveT = null;
      row.appendChild(permBoxes(c.perms, function (list) {
        clearTimeout(saveT); pm.textContent = "กำลังบันทึกสิทธิ์...";
        saveT = setTimeout(async function () {
          var r = await adminCall("/api/admin/coadmin-perms", { id: c.id, perms: list });
          pm.textContent = r.ok ? "บันทึกสิทธิ์แล้ว (มีผลทันที)" : "บันทึกสิทธิ์ไม่สำเร็จ";
          if (r.ok) c.perms = r.data.perms;
        }, 400);
      })); row.appendChild(pm);
      pw.addEventListener("click", function () {
        if (row.querySelector(".copw")) return;
        var f = mk("div", "row copw"), i = mk("input", "input"); i.type = "password"; i.placeholder = "รหัสผ่านใหม่ (8 ตัวอักษรขึ้นไป)"; i.autocomplete = "new-password"; i.style.flex = "1";
        var ok = mk("button", "btn sm", "บันทึก"); ok.type = "button";
        ok.addEventListener("click", async function () {
          var r = await adminCall("/api/admin/coadmin-passwd", { id: c.id, password: i.value });
          if (r.ok) { f.remove(); setStatus("เปลี่ยนรหัสของ " + c.name + " แล้ว"); setTimeout(function () { setStatus(""); }, 3000); }
        });
        f.appendChild(i); f.appendChild(ok); row.appendChild(f); i.focus();
      });
      del.addEventListener("click", async function () {
        if (!window.confirm("ลบ co-admin “" + c.name + "” ? เขาจะเข้าแก้หน้าสรุปการแข่งขันและหน้าแอดมินไม่ได้ทันที")) return;
        var r = await adminCall("/api/admin/coadmin-delete", { id: c.id }); if (r.ok) coLoad();
      });
      host.appendChild(row);
    });
  }
  async function coAdd() {
    var n = $("coName"), p = $("coPass"), m = $("coMsg"); m.textContent = "";
    var r = await adminCall("/api/admin/coadmin-add", { name: n.value, password: p.value, perms: newCoPerms ? newCoPerms.current() : [] });
    if (r.ok) { n.value = ""; p.value = ""; $("coPerms").textContent = ""; newCoPerms = null; m.textContent = "เพิ่มแล้ว แจ้งชื่อและรหัสให้ co-admin เข้าที่หน้าแอดมินโดยกรอกชื่อและรหัสของตัวเอง"; coLoad(); } else m.textContent = r.data.message || "ไม่สำเร็จ";
  }

  /* ---------- สรุปการแข่งขัน (หน้าเรียบ ๆ ชื่อ + ข้อความ + หัวข้อ + ตาราง) ---------- */
  var W = { data: null, me: null, draft: null, loginOpen: false, loginErr: "", wtab: 0 };
  function canWiki() { return !!W.me; }
  async function loadWiki() {
    var r = await api("/api/wiki"); if (!r.ok) return;
    W.data = r.data.wiki || { title: "Miss Moohong", intro: "", blocks: [], updatedAt: 0 }; W.me = r.data.me || null;
    if (!W.draft) renderWiki();
  }
  function wkParas(text, host) { String(text || "").split(/\n{2,}/).forEach(function (p) { p = p.trim(); if (p) host.appendChild(mk("p", null, p)); }); }
  function wkTable(heads, rows) {
    var w = mk("div", "wk-scroll"), t = mk("table", "wtable"), th = mk("thead"), hr = mk("tr");
    heads.forEach(function (h) { hr.appendChild(mk("th", null, h)); }); th.appendChild(hr); t.appendChild(th);
    var tb = mk("tbody"); rows.forEach(function (r) { var tr = mk("tr"); r.forEach(function (c) { tr.appendChild(mk("td", null, c)); }); tb.appendChild(tr); });
    t.appendChild(tb); w.appendChild(t); return w;
  }
  function wkPlacements(b) {
    var w = mk("div", "wk-scroll"), t = mk("table", "wtable wplace"), th = mk("thead"), hr = mk("tr");
    b.cols.forEach(function (h) { hr.appendChild(mk("th", null, h)); }); th.appendChild(hr); t.appendChild(th);
    var tb = mk("tbody");
    b.groups.forEach(function (g) {
      var tr = mk("tr", g.color ? "pc-" + g.color : ""), l = mk("td", "pl", g.label), r = mk("td"), ul = mk("ul");
      g.items.forEach(function (it) { var li = mk("li"); if (it.country) li.appendChild(mk("b", null, it.country)); if (it.name) li.appendChild(document.createTextNode((it.country ? " – " : "") + it.name)); ul.appendChild(li); });
      r.appendChild(ul); tr.appendChild(l); tr.appendChild(r); tb.appendChild(tr);
    });
    t.appendChild(tb); w.appendChild(t); return w;
  }
  function wkBlock(b, host) {
    if (b.type === "placements") { host.appendChild(wkPlacements(b)); return; }
    if (b.type === "heading") host.appendChild(mk("h3", "wk-h", b.text));
    else if (b.type === "text") { var t = mk("div", "wk-text"); wkParas(b.text, t); host.appendChild(t); }
    else if (b.type === "table") {
      var rows = b.rows.slice();
      if (rows.length || b.cols.some(function (c) { return c; })) host.appendChild(wkTable(b.cols, rows));
    }
  }
  // หัวข้อแต่ละอันกลายเป็นแท็บด้านบน (เช่น 1st Miss Moohong | 2nd | 3rd) เนื้อหาใต้หัวข้อนั้นอยู่ในแท็บของมัน
  function wikiArticle(d) {
    var art = mk("article", "wk"), head = [], tabs = [];
    d.blocks.forEach(function (b) {
      if (b.type === "heading") tabs.push({ label: b.text || "(ไม่มีชื่อ)", blocks: [] });
      else if (tabs.length) tabs[tabs.length - 1].blocks.push(b); else head.push(b);
    });
    if (d.title) art.appendChild(mk("h2", "wk-title", d.title));
    var intro = mk("div", "wk-text"); wkParas(d.intro, intro); if (intro.childNodes.length) art.appendChild(intro);
    head.forEach(function (b) { wkBlock(b, art); });
    if (tabs.length) {
      if (!(W.wtab >= 0 && W.wtab < tabs.length)) W.wtab = 0;
      var bar = mk("div", "tabs wk-tabs"); bar.setAttribute("role", "tablist");
      makeTabs(bar, tabs.map(function (t, i) { return { key: i, label: t.label }; }), W.wtab, function (k) { W.wtab = k; renderWiki(); });
      art.appendChild(bar);
      var pane = mk("div", "wk-pane"); tabs[W.wtab].blocks.forEach(function (b) { wkBlock(b, pane); });
      if (!pane.childNodes.length) pane.appendChild(mk("div", "empty", "ยังไม่มีเนื้อหาในหัวข้อนี้"));
      art.appendChild(pane);
    }
    if (!d.intro && !d.blocks.length) art.appendChild(mk("div", "empty", canWiki() ? "ยังไม่มีเนื้อหา กด “แก้ไขหน้านี้” เพื่อเริ่มเขียน" : "ยังไม่มีข้อมูลสรุปการแข่งขัน"));
    return art;
  }
  function renderWiki() {
    var host = $("wBody"); host.textContent = "";
    if (!W.data) { host.appendChild(mk("div", "empty", "กำลังโหลด...")); renderWikiFoot(); return; }
    host.appendChild(wikiArticle(W.data)); renderWikiFoot();
  }
  function renderWikiFoot() {
    var f = $("wFoot"); f.textContent = "";
    if (W.draft) return;
    if (W.me) {
      var row = mk("div", "row");
      var b1 = mk("button", "btn sm", "แก้ไขหน้านี้"); b1.type = "button"; b1.addEventListener("click", function () { W.draft = JSON.parse(JSON.stringify(W.data)); renderWikiEditor(); window.scrollTo(0, 0); }); row.appendChild(b1);
      if (W.me.role === "co") { var b3 = mk("button", "btn ghost sm", "ออกจากระบบ (" + W.me.name + ")"); b3.type = "button"; b3.addEventListener("click", async function () { await api("/api/co/logout", { method: "POST" }); W.me = null; renderWiki(); }); row.appendChild(b3); }
      f.appendChild(row);
    } else if (!W.loginOpen) {
      var l = mk("button", "linkbtn", "ผู้ช่วยแอดมินเข้าสู่ระบบ"); l.type = "button"; l.addEventListener("click", function () { W.loginOpen = true; renderWikiFoot(); }); f.appendChild(l);
    } else {
      var box = mk("div", "gcard"); box.style.maxWidth = "360px";
      var n = mk("input", "input"); n.placeholder = "ชื่อ co-admin"; n.autocomplete = "username"; n.setAttribute("aria-label", "ชื่อ co-admin");
      var p = mk("input", "input"); p.type = "password"; p.placeholder = "รหัสผ่าน"; p.autocomplete = "current-password"; p.setAttribute("aria-label", "รหัสผ่าน");
      var er = mk("div", "err", W.loginErr), go = mk("button", "btn sm", "เข้าสู่ระบบ"); go.type = "button";
      async function submit() {
        go.disabled = true; var r = await api("/api/co/login", { method: "POST", json: { name: n.value, password: p.value } }); go.disabled = false;
        if (!r.ok) { W.loginErr = r.data.message || "เข้าสู่ระบบไม่สำเร็จ"; er.textContent = W.loginErr; return; }
        W.loginErr = ""; W.loginOpen = false; await loadWiki();
      }
      go.addEventListener("click", submit); p.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
      box.appendChild(n); box.appendChild(p); box.appendChild(er); box.appendChild(go); f.appendChild(box);
    }
    if (W.data && W.data.updatedAt) f.appendChild(mk("div", "hint", "แก้ไขล่าสุด " + fmtDate(W.data.updatedAt) + (W.data.updatedBy ? " โดย " + W.data.updatedBy : "")));
  }

  /* --- ตัวแก้ไข --- */
  // แปลงข้อความที่คัดลอกมา (Excel / Google Sheets / พิมพ์เอง) เป็นแถว: 1 บรรทัด = 1 แถว คั่นช่องด้วยแท็บ | หรือ ,
  function parsePaste(text, ncols) {
    var lines = String(text || "").replace(/\r/g, "").split("\n");
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    return lines.map(function (ln) {
      var cells = ln.indexOf("\t") >= 0 ? ln.split("\t") : ln.indexOf("|") >= 0 ? ln.split("|") : (ncols > 1 && /\s[–—-]\s/.test(ln)) ? ln.split(/\s[–—-]\s/) : (ncols > 1 && ln.indexOf(",") >= 0) ? ln.split(",") : ncols > 1 ? ln.split(/\s{2,}/) : [ln];
      return cells.map(function (c) { return c.trim(); });
    }).filter(function (r) { return r.some(function (c) { return c; }); });
  }
  function fillRows(b, r0, c0, grid) {
    grid.forEach(function (cells, k) {
      var ri = r0 + k; if (ri >= 300) return;
      while (b.rows.length <= ri) b.rows.push(b.cols.map(function () { return ""; }));
      cells.forEach(function (v, j) { if (c0 + j < b.cols.length) b.rows[ri][c0 + j] = v; });
    });
  }
  function renderWikiEditor() {
    var d = W.draft, host = $("wBody"), y = window.scrollY; host.textContent = ""; $("wFoot").textContent = "";
    function inp(val, ph, fn, area) { var i = mk(area ? "textarea" : "input", "input"); i.value = val || ""; if (ph) i.placeholder = ph; i.setAttribute("aria-label", ph || "ช่องกรอก"); i.addEventListener("input", function () { fn(i.value); }); return i; }
    function btn(label, fn, cls) { var b = mk("button", "btn " + (cls == null ? "ghost sm" : cls), label); b.type = "button"; b.addEventListener("click", fn); return b; }
    function again() { renderWikiEditor(); window.scrollTo(0, y); }
    var box = mk("div", "sec wed-box");
    box.appendChild(mk("h3", "wk-h", "แก้ไขหน้าสรุปการแข่งขัน"));
    var f1 = mk("div", "field"); f1.appendChild(mk("label", null, "ชื่อหน้า")); f1.appendChild(inp(d.title, "เช่น Miss Moohong", function (v) { d.title = v; })); box.appendChild(f1);
    var f2 = mk("div", "field"); f2.appendChild(mk("label", null, "ข้อความใต้ชื่อหน้า (เว้นบรรทัดว่างเพื่อขึ้นย่อหน้าใหม่)")); f2.appendChild(inp(d.intro, "ข้อความ", function (v) { d.intro = v; }, true)); box.appendChild(f2);
    d.blocks.forEach(function (b, i) {
      var c = mk("div", "gcard"), kind = b.type === "heading" ? "หัวข้อ" : b.type === "text" ? "ข้อความ" : b.type === "placements" ? "ตารางอันดับ" : "ตาราง";
      c.appendChild(mk("div", "hint", kind));
      if (b.type === "heading") c.appendChild(inp(b.text, "เช่น 1st Miss Moohong", function (v) { b.text = v; }));
      else if (b.type === "text") c.appendChild(inp(b.text, "ข้อความ", function (v) { b.text = v; }, true));
      else if (b.type === "placements") {
        var ph = mk("div", "wrow"); b.cols.forEach(function (col, ci) { ph.appendChild(inp(col, ci === 0 ? "หัวคอลัมน์ซ้าย เช่น ผลการประกวด" : "หัวคอลัมน์ขวา เช่น ผู้เข้าประกวด", function (v) { b.cols[ci] = v; })); }); c.appendChild(ph);
        var COLORS = [["", "ไม่มีสี"], ["gold", "ทอง"], ["yellow", "เหลือง"], ["silver", "เงิน"], ["bronze", "ทองแดง"], ["blue", "ฟ้า"], ["green", "เขียว"], ["pink", "ชมพู"]];
        b.groups.forEach(function (g, gi) {
          var gc = mk("div", "gcard wgroup"); gc.appendChild(mk("div", "hint", "กลุ่มที่ " + (gi + 1)));
          var top = mk("div", "wrow");
          top.appendChild(inp(g.label, "ชื่อกลุ่ม เช่น รองอันดับ 1 / 10 คนสุดท้าย", function (v) { g.label = v; }));
          var sel = mk("select", "input"); sel.setAttribute("aria-label", "สีแถว");
          COLORS.forEach(function (o) { var op = mk("option", null, "สีแถว: " + o[1]); op.value = o[0]; if (g.color === o[0]) op.selected = true; sel.appendChild(op); });
          sel.addEventListener("change", function () { g.color = sel.value; }); top.appendChild(sel); gc.appendChild(top);
          g.items.forEach(function (it, ii) {
            var row = mk("div", "wrow");
            var c1 = inp(it.country, "ประเทศ", function (v) { it.country = v; }), c2 = inp(it.name, "ชื่อ นามสกุล", function (v) { it.name = v; });
            [c1, c2].forEach(function (cell, ci) {
              cell.addEventListener("paste", function (ev) {
                var tx = (ev.clipboardData || window.clipboardData).getData("text");
                if (tx.indexOf("\n") < 0 && tx.indexOf("\t") < 0) return;
                ev.preventDefault(); var grid = parsePaste(tx, 2 - ci);
                grid.forEach(function (cells, k) { var tg = g.items[ii + k]; if (!tg) { tg = { country: "", name: "" }; g.items.push(tg); } if (ci === 0) { tg.country = cells[0] || ""; if (cells.length > 1) tg.name = cells[1]; } else tg.name = cells[0] || ""; });
                again();
              });
              row.appendChild(cell);
            });
            row.appendChild(btn("ลบ", function () { g.items.splice(ii, 1); again(); })); gc.appendChild(row);
          });
          var tools = mk("div", "row");
          tools.appendChild(btn("+ เพิ่มคน", function () { g.items.push({ country: "", name: "" }); again(); }));
          tools.appendChild(btn("↑ กลุ่ม", function () { if (gi > 0) { var t0 = b.groups[gi - 1]; b.groups[gi - 1] = g; b.groups[gi] = t0; again(); } }, ""));
          tools.appendChild(btn("ลบกลุ่ม", function () { b.groups.splice(gi, 1); again(); }));
          gc.appendChild(tools);
          var pb = mk("textarea", "input"); pb.placeholder = "วางรายชื่อหลายคนของกลุ่มนี้ (1 บรรทัด = 1 คน) เช่น ภูเก็ต – สุทธิดา เอียดปู หรือคั่นด้วยแท็บ | , แล้วกด “เติมลงกลุ่ม”"; pb.style.minHeight = "80px"; pb.setAttribute("aria-label", "วางรายชื่อของกลุ่ม");
          gc.appendChild(pb);
          var pr = mk("div", "row"); pr.appendChild(btn("เติมลงกลุ่ม", function () {
            var grid = parsePaste(pb.value, 2); if (!grid.length) return;
            g.items = g.items.filter(function (x) { return x.country || x.name; });
            grid.forEach(function (cells) { g.items.push({ country: cells[0] || "", name: cells[1] || "" }); }); again();
          }, "")); gc.appendChild(pr);
          c.appendChild(gc);
        });
        var ag = mk("div", "row"); ag.appendChild(btn("+ เพิ่มกลุ่มอันดับ", function () { b.groups.push({ label: "", color: "", items: [{ country: "", name: "" }] }); again(); })); c.appendChild(ag);
      }
      else {
        var hr = mk("div", "wrow"); b.cols.forEach(function (col, ci) { hr.appendChild(inp(col, "ชื่อคอลัมน์ " + (ci + 1), function (v) { b.cols[ci] = v; })); }); c.appendChild(hr);
        var cr = mk("div", "row");
        if (b.cols.length < 6) cr.appendChild(btn("+ คอลัมน์", function () { b.cols.push(""); b.rows.forEach(function (r) { r.push(""); }); again(); }));
        if (b.cols.length > 1) cr.appendChild(btn("− คอลัมน์สุดท้าย", function () { b.cols.pop(); b.rows.forEach(function (r) { r.pop(); }); again(); }));
        c.appendChild(cr);
        b.rows.forEach(function (r, ri) {
          var g = mk("div", "wrow"); b.cols.forEach(function (_, ci) {
            var cell = inp(r[ci], b.cols[ci] || "ข้อมูล", function (v) { r[ci] = v; });
            cell.addEventListener("paste", function (ev) {
              var tx = (ev.clipboardData || window.clipboardData).getData("text");
              if (tx.indexOf("\n") < 0 && tx.indexOf("\t") < 0) return; // วางข้อความธรรมดา ปล่อยตามปกติ
              ev.preventDefault(); fillRows(b, ri, ci, parsePaste(tx, b.cols.length - ci)); again();
            });
            g.appendChild(cell);
          });
          g.appendChild(btn("ลบแถว", function () { b.rows.splice(ri, 1); again(); })); c.appendChild(g);
        });
        var ar = mk("div", "row"); ar.appendChild(btn("+ เพิ่มแถว", function () { b.rows.push(b.cols.map(function () { return ""; })); again(); }));
        c.appendChild(ar);
        var pb = mk("textarea", "input"); pb.placeholder = "วางรายชื่อที่คัดลอกมาจาก Excel / Google Sheets ตรงนี้ (1 บรรทัด = 1 แถว คั่นช่องด้วยแท็บ , หรือ |) แล้วกด “เติมลงตาราง”"; pb.style.minHeight = "90px"; pb.setAttribute("aria-label", "วางรายชื่อหลายแถว");
        c.appendChild(pb);
        var pr = mk("div", "row"), pm = mk("span", "hint");
        pr.appendChild(btn("เติมลงตาราง", function () {
          var g = parsePaste(pb.value, b.cols.length); if (!g.length) { pm.textContent = "ยังไม่มีข้อความให้เติม"; return; }
          var start = b.rows.filter(function (r0) { return r0.some(function (x) { return x; }); }).length; b.rows = b.rows.filter(function (r0) { return r0.some(function (x) { return x; }); });
          fillRows(b, start, 0, g); again();
        }, ""));
        pr.appendChild(pm); c.appendChild(pr);
      }
      var r = mk("div", "row");
      r.appendChild(btn("↑", function () { if (i > 0) { var t = d.blocks[i - 1]; d.blocks[i - 1] = b; d.blocks[i] = t; again(); } }));
      r.appendChild(btn("↓", function () { if (i < d.blocks.length - 1) { var t = d.blocks[i + 1]; d.blocks[i + 1] = b; d.blocks[i] = t; again(); } }));
      r.appendChild(btn("ลบ" + kind, function () { d.blocks.splice(i, 1); again(); })); c.appendChild(r); box.appendChild(c);
    });
    var add = mk("div", "row");
    if (d.blocks.length < 120) {
      add.appendChild(btn("+ เพิ่มหัวข้อ", function () { d.blocks.push({ type: "heading", text: "" }); again(); }));
      add.appendChild(btn("+ เพิ่มข้อความ", function () { d.blocks.push({ type: "text", text: "" }); again(); }));
      add.appendChild(btn("+ เพิ่มตารางอันดับ", function () { d.blocks.push({ type: "placements", cols: ["ผลการประกวด", "ผู้เข้าประกวด"], groups: [{ label: "", color: "", items: [{ country: "", name: "" }] }] }); again(); }));
      add.appendChild(btn("+ เพิ่มตาราง", function () { d.blocks.push({ type: "table", cols: ["ชื่อ นามสกุล", "ประเทศ"], rows: [["", ""]] }); again(); }));
    }
    box.appendChild(add);
    var bar = mk("div", "row"), msg = mk("span", "hint");
    var save = btn("บันทึก", async function () {
      save.disabled = true; msg.textContent = "กำลังบันทึก...";
      var r = await api("/api/wiki/save", { method: "POST", json: { wiki: d, base: (W.data && W.data.updatedAt) || 0 } });
      save.disabled = false;
      if (!r.ok) { msg.textContent = r.data.message || "บันทึกไม่สำเร็จ"; if (r.status === 401) W.me = null; return; }
      W.data = r.data.wiki; W.draft = null; renderWiki();
    }, "");
    bar.appendChild(save); bar.appendChild(btn("ยกเลิก", function () { W.draft = null; renderWiki(); })); bar.appendChild(msg); box.appendChild(bar);
    host.appendChild(box);
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || "#home").slice(1); S.view = VIEWS.indexOf(h) !== -1 ? h : "home";
    document.querySelectorAll("[data-view]").forEach(function (el) { el.hidden = el.getAttribute("data-view") !== S.view; });
    document.querySelectorAll("[data-link]").forEach(function (a) { if (a.getAttribute("data-link") === S.view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    render(); window.scrollTo(0, 0);
    if (S.view === "wiki" && !W.draft) loadWiki();
    if (S.loaded) poll();
  }
  function render() {
    renderLinks();
    applyEdition(); applyTrial(); applyTheme(); applyFont();
    if (S.view === "home") renderHome(); else if (S.view === "roster") renderRoster(); else if (S.view === "wiki") { if (!W.draft) renderWiki(); } else if (S.view === "register") renderRegister(); else if (S.view === "admin") renderAdmin();
    renderDock();
  }
  function tick() {
    updateTimers();
    if (S.view === "home") $("heroSt").textContent = schedule().text;
    if (S.view === "register") { var sc = schedule(); $("closedNote").hidden = sc.open; $("closedNote").textContent = sc.text; renderDock(); }
  }

  $("q").addEventListener("input", function (e) { S.q = e.target.value; renderRegisterBoard(); });
  $("rQ").addEventListener("input", function (e) { S.rQ = e.target.value; renderRoster(); });
  $("aQ").addEventListener("input", function (e) { S.aQ = e.target.value; renderAdmin(); });
  $("aSelAll").addEventListener("change", function (e) { bulkSelectAll(e.target.checked); });
  $("aRelSel").addEventListener("click", openReleaseMany);
  $("aApprSel").addEventListener("click", openApproveMany);
  $("aRejSel").addEventListener("click", function () { openReject(bulkPicked()); });
  $("aSaveSel").addEventListener("click", function (e) { savePickedPhotos(e.currentTarget); });
  $("photo").addEventListener("change", function (e) { photoFile = e.target.files[0] || null; updatePhotoUi(); setErr("f-photo", "e-photo", ""); });
  $("username").addEventListener("blur", function (e) { e.target.value = normUser(e.target.value); });
  $("goBtn").addEventListener("click", function () { setStatus(""); var v = validate(); if (v) openConfirm(v); });
  $("csvBtn").addEventListener("click", exportCsv);
  $("zipAll").addEventListener("click", function (e) { zipPhotos(false, e.currentTarget); });
  $("zipPaid").addEventListener("click", function (e) { zipPhotos(true, e.currentTarget); });
  $("setSave").addEventListener("click", saveSettings);
  $("thReset").addEventListener("click", function () { $("thBg").value = THEME_DEF.bg; $("thAccent").value = THEME_DEF.accent; $("thGold").value = THEME_DEF.gold; });
  ["thBg", "thAccent", "thGold"].forEach(function (id) { $(id).addEventListener("input", function () { S.settings.theme = { bg: $("thBg").value, accent: $("thAccent").value, gold: $("thGold").value }; applyTheme(); }); });
  $("coAdd").addEventListener("click", coAdd);
  $("gateBtn").addEventListener("click", gateSubmit);
  $("gateCode").addEventListener("keydown", function (e) { if (e.key === "Enter") gateSubmit(); });
  $("gateName").addEventListener("keydown", function (e) { if (e.key === "Enter") gateSubmit(); });
  $("logoutBtn").addEventListener("click", logout);
  window.addEventListener("hashchange", route);

  renderRules($("rulesReg")); route();
  setInterval(tick, 1000);
  poll();
})();
