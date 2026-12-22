(function () {
  var D = window.FHM, UI = D.ui, PAGES = D.pages, LISTS = D.lists;
  var app = document.getElementById("app");
  var foot = document.getElementById("foot");
  var lang = "en";
  var SVGNS = "http://www.w3.org/2000/svg";
  var ICONS = {
    userPlus: "M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M19 8v6 M22 11h-6",
    calendar: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M16 2v4 M8 2v4 M3 10h18",
    door: "M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17 M2 21h20 M11 12h.01 M15 7l5 0 M18 4l3 3-3 3",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.3-4.3",
    go: "M9 6l6 6-6 6",
    back: "M15 6l-6 6 6 6",
    check: "M5 12l5 5L20 7",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2",
    calc: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M8 7h8 M8 12h.01 M12 12h.01 M16 12h.01 M8 16h.01 M12 16h.01 M16 16h.01"
  };

  function t(b) { return b ? (b[lang] != null ? b[lang] : b.en) : ""; }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k === "html") { /* never used */ }
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(name, cls) {
    var s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("class", "icon " + (cls || ""));
    s.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(SVGNS, "path");
    p.setAttribute("d", ICONS[name]);
    s.appendChild(p);
    return s;
  }
  /* rich text: **bold** and {{page|label}} */
  function rich(str) {
    var f = document.createDocumentFragment();
    str.split(/(\*\*[^*]+\*\*|\{\{[^}|]+\|[^}]+\}\})/).forEach(function (part) {
      if (!part) return;
      if (part.slice(0, 2) === "**") f.appendChild(el("strong", { text: part.slice(2, -2) }));
      else if (part.slice(0, 2) === "{{") {
        var bits = part.slice(2, -2).split("|");
        f.appendChild(el("a", { href: "#" + bits[0], text: bits[1] }));
      } else f.appendChild(document.createTextNode(part));
    });
    return f;
  }
  function richEl(tag, str, attrs) { var e = el(tag, attrs); e.appendChild(rich(str)); return e; }

  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  function copyText(text, statusEl, okMsg) {
    var done = function (ok) { if (statusEl) statusEl.textContent = ok ? okMsg : t(UI.copyFail); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
        return;
      }
    } catch (e) { /* fall through */ }
    done(false);
  }

  /* ---------- blocks ---------- */
  function renderBlocks(blocks, pageId) {
    var box = document.createDocumentFragment();
    blocks.forEach(function (b) {
      if (b.h) box.appendChild(el("h2", { class: "h2", text: t(b.h) }));
      else if (b.p) box.appendChild(richEl("p", t(b.p)));
      else if (b.ul || b.ol) {
        var list = el(b.ul ? "ul" : "ol");
        t(b.ul || b.ol).forEach(function (x) { list.appendChild(richEl("li", x)); });
        box.appendChild(list);
      } else if (b.checks) {
        var cl = el("ul", { class: "checks" });
        t(b.checks).forEach(function (x) { cl.appendChild(el("li", null, [icon("check"), el("span", { text: x })])); });
        box.appendChild(cl);
      } else if (b.table) {
        var tb = el("table");
        var hr = el("tr");
        t(b.table.head).forEach(function (h) { hr.appendChild(el("th", { scope: "col", text: h })); });
        tb.appendChild(el("thead", null, [hr]));
        var tbd = el("tbody");
        b.table.rows.forEach(function (r) {
          var tr = el("tr");
          t(r).forEach(function (c) { tr.appendChild(el("td", { text: c })); });
          tbd.appendChild(tr);
        });
        tb.appendChild(tbd);
        box.appendChild(el("div", { class: "tw" }, [tb]));
      } else if (b.note) {
        var n = el("div", { class: "note " + b.note.tone });
        n.appendChild(el("span", { class: "nt", text: t(b.note.t) }));
        n.appendChild(richEl("p", t(b.note.x)));
        box.appendChild(n);
      } else if (b.cta) {
        box.appendChild(el("p", null, [el("a", { class: "btn primary", href: "#" + b.cta.to, text: t(b.cta.t) })]));
      } else if (b.soon) {
        box.appendChild(el("a", { class: "soon", href: "https://claude.ai/artifact/JXT2rNcQvWgbG2f2UFKzBN", target: "_blank", rel: "noopener noreferrer", style: "text-decoration:none;color:var(--accent);border-style:solid" }, [icon("go"), el("span", { text: t(UI.soon) })]));
      } else if (b.scopeNote) {
        box.appendChild(el("div", { class: "note info" }, [el("p", { text: t(UI.scope) })]));
      } else if (b.offerForm) box.appendChild(offerForm());
      else if (b.checklist) box.appendChild(checklist(b.checklist));
    });
    return box;
  }

  function checklist(items) {
    var wrap = el("div");
    var saved = {};
    try { saved = JSON.parse(safeGet("fhm-checks") || "{}"); } catch (e) { saved = {}; }
    items.forEach(function (it) {
      var cb = el("input", { type: "checkbox", id: it.id });
      if (saved[it.id]) cb.checked = true;
      cb.addEventListener("change", function () { saved[it.id] = cb.checked; safeSet("fhm-checks", JSON.stringify(saved)); });
      var lab = el("label", { for: it.id }, [el("b", { text: t(it.t) }), el("small", { text: t(it.d) })]);
      lab.appendChild(document.createTextNode(" "));
      lab.appendChild(el("a", { href: "#" + it.to, text: lang === "ms" ? "Lihat langkah" : "See the step" }));
      wrap.appendChild(el("div", { class: "todo" }, [cb, lab]));
    });
    var st = el("p", { class: "status", role: "status" });
    var btn = el("button", { type: "button", class: "btn small", text: t(UI.copyList) });
    btn.addEventListener("click", function () {
      var lines = items.map(function (it) { return "[ ] " + t(it.t) + " (" + t(it.d) + ")"; }).join("\n");
      copyText("Hirelah\n\n" + lines, st, t(UI.copied));
    });
    wrap.appendChild(el("div", { class: "tools" }, [btn]));
    wrap.appendChild(st);
    return wrap;
  }

  /* ---------- offer letter ---------- */
  var MONTHS = { en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], ms: ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"] };
  function money(v) {
    var n = parseFloat(v);
    if (!isFinite(n)) return null;
    return "RM" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function dateStr(v, ph) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    if (!m) return ph;
    return parseInt(m[3], 10) + " " + MONTHS[lang][parseInt(m[2], 10) - 1] + " " + m[1];
  }
  var FIELDS = [
    { id: "f-company", k: "company", l: B2("Business name", "Nama perniagaan"), ph: B2("Your business name", "Nama perniagaan anda"), type: "text", w: 1 },
    { id: "f-employee", k: "employee", l: B2("Employee name", "Nama pekerja"), ph: B2("Full name", "Nama penuh"), type: "text", w: 1 },
    { id: "f-title", k: "title", l: B2("Job title", "Jawatan"), ph: B2("For example, barista", "Contohnya, barista"), type: "text", w: 1 },
    { id: "f-start", k: "start", l: B2("Start date", "Tarikh mula"), type: "date", w: 1 },
    { id: "f-basic", k: "basic", l: B2("Basic salary a month (RM)", "Gaji pokok sebulan (RM)"), type: "number", def: "1700", note: B2("At least the minimum wage, RM1,700 today.", "Sekurang-kurangnya gaji minimum, RM1,700 hari ini.") },
    { id: "f-after", k: "after", l: B2("Basic after confirmation (RM), optional", "Gaji pokok selepas pengesahan (RM), pilihan"), type: "number" },
    { id: "f-meal", k: "meal", l: B2("Meal allowance per day attended (RM), optional", "Elaun makan setiap hari hadir (RM), pilihan"), type: "number" },
    { id: "f-prob", k: "prob", l: B2("Probation (months)", "Tempoh percubaan (bulan)"), type: "number", def: "3" },
    { id: "f-hours", k: "hours", l: B2("Working hours", "Waktu bekerja"), type: "text", defb: B2("9:00 am to 5:30 pm, with a 1-hour break, Monday to Saturday", "9:00 pagi hingga 5:30 petang, dengan rehat 1 jam, Isnin hingga Sabtu"), w: 1, note: B2("45 hours a week or less.", "45 jam seminggu atau kurang.") },
    { id: "f-rest", k: "rest", l: B2("Weekly rest day", "Hari rehat mingguan"), type: "text", defb: B2("Sunday", "Ahad") },
    { id: "f-nprob", k: "nprob", l: B2("Notice during probation", "Notis semasa percubaan"), type: "text", defb: B2("1 week", "1 minggu") },
    { id: "f-nconf", k: "nconf", l: B2("Notice after confirmation", "Notis selepas pengesahan"), type: "text", defb: B2("4 weeks", "4 minggu") }
  ];
  function B2(en, ms) { return { en: en, ms: ms }; }

  function buildLetter(v) {
    var P = function (val, enPh, msPh) { return val && String(val).trim() ? String(val).trim() : "[" + (lang === "ms" ? msPh : enPh) + "]"; };
    var company = P(v.company, "business name", "nama perniagaan");
    var emp = P(v.employee, "employee name", "nama pekerja");
    var title = P(v.title, "job title", "jawatan");
    var start = dateStr(v.start, lang === "ms" ? "[tarikh mula]" : "[start date]");
    var basic = money(v.basic) || (lang === "ms" ? "[gaji pokok]" : "[basic salary]");
    var after = money(v.after);
    var meal = money(v.meal);
    var prob = P(v.prob, "months", "bulan");
    var hours = P(v.hours, "working hours", "waktu bekerja");
    var rest = P(v.rest, "rest day", "hari rehat");
    var np = P(v.nprob, "notice", "notis");
    var nc = P(v.nconf, "notice", "notis");
    var L = [];
    if (lang === "ms") {
      L.push(company, "Tarikh: ____________", "", "Kepada " + emp, "", "TAWARAN PEKERJAAN: " + title.toUpperCase(), "",
        "Kami dengan sukacitanya menawarkan anda jawatan " + title + " di " + company + ", bermula pada " + start + ".", "",
        "1. Tempoh percubaan",
        "Anda akan menjalani percubaan selama " + prob + " bulan dari tarikh mula. Kami akan menilai kerja anda sebelum percubaan tamat, dan memaklumkan anda secara bertulis sama ada anda disahkan, tempoh dilanjutkan (jika kedua-dua pihak bersetuju) atau pekerjaan tamat. Semasa percubaan, mana-mana pihak boleh menamatkan pekerjaan dengan notis bertulis " + np + ".", "",
        "2. Gaji",
        "Gaji pokok anda ialah " + basic + " sebulan" + (after ? " semasa percubaan, dan " + after + " sebulan selepas disahkan." : ".") +
        (meal ? " Elaun makan " + meal + " dibayar bagi setiap hari anda hadir bekerja." : "") +
        " Gaji dibayar melalui pindahan bank tidak lewat daripada hari ke-7 selepas setiap bulan berakhir, dan slip gaji diberi setiap bulan.", "",
        "3. KWSP, PERKESO dan SIP",
        "Kami akan membayar caruman KWSP, PERKESO dan SIP dari hari pertama anda bekerja, termasuk semasa percubaan. Bahagian anda dipotong daripada gaji seperti dikehendaki undang-undang.", "",
        "4. Waktu bekerja dan hari rehat",
        "Waktu bekerja: " + hours + ". Hari rehat mingguan: " + rest + ". Waktu bekerja biasa tidak melebihi 8 jam sehari atau 45 jam seminggu. Kerja melebihi waktu ini ialah kerja lebih masa dan dibayar mengikut kadar di bawah Akta Kerja.", "",
        "5. Cuti",
        "Anda berhak mendapat cuti umum, cuti tahunan dan cuti sakit sekurang-kurangnya mengikut minimum di bawah Akta Kerja 1955. Cuti tahunan terkumpul dari hari pertama anda bekerja. Tarikh cuti tahunan dipersetujui bersama kami terlebih dahulu.", "",
        "6. Ketidakhadiran tanpa gaji",
        "Jika anda tidak hadir tanpa cuti yang diluluskan, hari itu tidak dibayar. Gaji bagi bulan tidak lengkap dikira dengan formula Akta: gaji bulanan × hari layak ÷ hari dalam tempoh gaji. Kami tidak mengenakan denda.", "",
        "7. Kerahsiaan",
        "Anda akan menjaga kerahsiaan maklumat perniagaan semasa dan selepas pekerjaan.", "",
        "8. Notis selepas pengesahan",
        "Selepas disahkan, mana-mana pihak memberi notis bertulis " + nc + ", atau membayar upah sebagai ganti notis.", "",
        "Jika anda bersetuju, sila tandatangan di bawah.", "",
        "Yang benar,", "", "____________________", company, "",
        "Saya menerima tawaran ini.", "", "____________________  Tarikh: ____________", emp);
    } else {
      L.push(company, "Date: ____________", "", "To " + emp, "", "OFFER OF EMPLOYMENT: " + title.toUpperCase(), "",
        "We are pleased to offer you the position of " + title + " at " + company + ", starting on " + start + ".", "",
        "1. Probation",
        "You will be on probation for " + prob + " months from your start date. We will review your work before probation ends and tell you in writing whether you are confirmed, probation is extended (if both sides agree) or employment ends. During probation, either side may end employment with " + np + " written notice.", "",
        "2. Pay",
        "Your basic salary is " + basic + " a month" + (after ? " during probation, and " + after + " a month after confirmation." : ".") +
        (meal ? " A meal allowance of " + meal + " is paid for each day you attend work." : "") +
        " Salary is paid by bank transfer no later than the 7th day after the end of each month, and a payslip is given every month.", "",
        "3. EPF, SOCSO and EIS",
        "We will pay EPF, SOCSO and EIS contributions from your first day of work, including during probation. Your share is deducted from your pay as the law requires.", "",
        "4. Working hours and rest day",
        "Working hours: " + hours + ". Weekly rest day: " + rest + ". Normal hours will not exceed 8 hours a day or 45 hours a week. Work beyond this is overtime and is paid at the rates under the Employment Act.", "",
        "5. Leave",
        "You are entitled to public holidays, annual leave and sick leave of at least the minimum under the Employment Act 1955. Annual leave builds up from your first day of work. Dates for annual leave are agreed with us in advance.", "",
        "6. Unpaid absence",
        "If you are absent without approved leave, you will not be paid for those days. Pay for an incomplete month is worked out with the Act's formula: monthly wages × days eligible ÷ days in the wage period. We do not fine staff.", "",
        "7. Confidentiality",
        "You will keep business information confidential during and after your employment.", "",
        "8. Notice after confirmation",
        "After confirmation, either side gives " + nc + " written notice, or pays wages in place of notice.", "",
        "If you accept, please sign below.", "",
        "Yours sincerely,", "", "____________________", company, "",
        "I accept this offer.", "", "____________________  Date: ____________", emp);
    }
    return L.join("\n");
  }

  var offerState = {};
  function offerForm() {
    var wrap = el("div");
    wrap.appendChild(el("h2", { class: "h2", text: t(UI.fillIn) }));
    var grid = el("div", { class: "grid2" });
    var out = el("div", { class: "letter", "aria-live": "polite" });
    var inputs = {};
    function values() {
      var v = {};
      FIELDS.forEach(function (f) {
        var val = inputs[f.k].value;
        if (!val && f.defb && !inputs[f.k].dataset.touched) val = t(f.defb);
        v[f.k] = val;
      });
      return v;
    }
    function refresh() { out.textContent = buildLetter(values()); }
    FIELDS.forEach(function (f) {
      var inp = el("input", { id: f.id, type: f.type, autocomplete: "off" });
      if (f.type === "number") { inp.setAttribute("inputmode", "decimal"); inp.setAttribute("min", "0"); inp.setAttribute("step", "0.01"); }
      if (f.def) inp.value = f.def;
      if (f.defb) { inp.placeholder = t(f.defb); }
      else if (f.ph) inp.placeholder = t(f.ph);
      inp.addEventListener("input", function () { inp.dataset.touched = "1"; refresh(); });
      inputs[f.k] = inp;
      var fd = el("div", { class: "field" + (f.w ? "" : "") }, [el("label", { for: f.id, text: t(f.l) }), inp]);
      if (f.note) fd.appendChild(el("small", { text: t(f.note) }));
      if (f.w) fd.style.gridColumn = "1 / -1";
      grid.appendChild(fd);
    });
    wrap.appendChild(grid);
    wrap.appendChild(el("h2", { class: "h2", text: t(UI.letterTitle) }));
    wrap.appendChild(out);
    var st = el("p", { class: "status", role: "status" });
    var btn = el("button", { type: "button", class: "btn primary", text: t(UI.copyLetter) });
    btn.addEventListener("click", function () { copyText(out.textContent, st, t(UI.copied)); });
    wrap.appendChild(el("div", { class: "tools" }, [btn]));
    wrap.appendChild(st);
    wrap.appendChild(el("div", { class: "note warn" }, [el("p", { text: t(UI.templateNote) })]));
    refresh();
    return wrap;
  }

  /* ---------- page chrome ---------- */
  function sourcesBlock(pg) {
    var box = el("div", { class: "src" });
    box.appendChild(el("strong", { text: t(UI.sources) }));
    var ul = el("ul");
    (pg.src || []).forEach(function (s) {
      ul.appendChild(el("li", null, [el("a", { href: s[1], target: "_blank", rel: "noopener noreferrer", text: s[0] })]));
    });
    box.appendChild(ul);
    box.appendChild(el("div", { text: fmt(t(UI.checked), { d: t(D.checked) }) }));
    return box;
  }
  function tools(id, pg) {
    var st = el("p", { class: "status", role: "status" });
    var share = el("button", { type: "button", class: "btn small", text: lang === "ms" ? "Kongsi" : "Share" });
    share.addEventListener("click", function () { copyText(location.href, st, lang === "ms" ? "Pautan disalin." : "Link copied."); });
    var rep = el("button", { type: "button", class: "btn small", text: t(UI.report) });
    rep.addEventListener("click", function () {
      var msg = "Hirelah, page: " + t(pg.t) + " (#" + id + "). What looks wrong: ";
      copyText(msg, st, t(UI.reported));
    });
    var w = el("div");
    w.appendChild(el("div", { class: "tools" }, [share, rep]));
    w.appendChild(st);
    return w;
  }
  function backLink(to, label) {
    return el("a", { class: "back", href: "#" + to }, [icon("back"), el("span", { text: label })]);
  }

  /* ---------- views ---------- */
  var allIds = [];
  function row(id) {
    var pg = PAGES[id];
    return el("a", { class: "row", href: "#" + id }, [
      el("span", { class: "tx" }, [el("span", { class: "t", text: t(pg.t) }), el("span", { class: "s", text: t(pg.sum) })]),
      icon("go", "go")
    ]);
  }
  var MN = "#1F2A44", MY = "#FFD23F";
  function mk(tag, attrs) { return "<" + tag + " " + attrs + "/>"; }
  var CAST = [
    { s: "#FFE2B8", b: "#fff", back: "", front: '<path d="M12 22C12 8 42 8 42 22Z" fill="' + MY + '" stroke="' + MN + '" stroke-width="2.5" stroke-linejoin="round"/><rect x="9" y="20" width="36" height="5" rx="2.5" fill="' + MY + '" stroke="' + MN + '" stroke-width="2.5"/>', p: "" },
    { s: "#E8B98A", b: MY, back: "", front: '<path d="M13 24C12 10 42 10 41 24C38 17 16 17 13 24Z" fill="' + MN + '"/>', p: '<circle cx="51" cy="52" r="9" fill="' + MY + '" stroke="' + MN + '" stroke-width="2.5"/><text x="51" y="55" text-anchor="middle" font-size="9" font-weight="700" fill="' + MN + '">RM</text>' },
    { s: "#FFE2B8", b: "#fff", tud: 1, back: '<path d="M10 30C8 6 46 6 44 30L45 40C45 46 9 46 9 40Z" fill="#FFF0B8" stroke="' + MN + '" stroke-width="2.5" stroke-linejoin="round"/>', front: "", p: '<rect x="40" y="42" width="18" height="22" rx="3" fill="#fff" stroke="' + MN + '" stroke-width="2.5"/><path d="M44 50h10M44 55h10M44 60h6" stroke="' + MN + '" stroke-width="2" stroke-linecap="round"/>' },
    { s: "#C98F5E", b: "#fff", back: "", front: '<path d="M13 24C12 9 42 9 41 24C36 15 22 14 13 24Z" fill="' + MN + '"/><circle cx="22" cy="28" r="4.5" fill="none" stroke="' + MN + '" stroke-width="1.8"/><circle cx="32" cy="28" r="4.5" fill="none" stroke="' + MN + '" stroke-width="1.8"/><path d="M26.5 28h1" stroke="' + MN + '" stroke-width="1.8"/>', p: '<rect x="38" y="46" width="22" height="15" rx="2" fill="#fff" stroke="' + MN + '" stroke-width="2.5"/><path d="M38 47l11 8 11-8" fill="none" stroke="' + MN + '" stroke-width="2.5" stroke-linejoin="round"/>' },
    { s: "#8D5A3B", b: MY, back: "", front: '<circle cx="16" cy="19" r="5" fill="' + MN + '"/><circle cx="22" cy="13" r="5" fill="' + MN + '"/><circle cx="30" cy="12" r="5" fill="' + MN + '"/><circle cx="37" cy="16" r="5" fill="' + MN + '"/><circle cx="40" cy="23" r="4" fill="' + MN + '"/>', p: '<rect x="38" y="46" width="22" height="15" rx="3" fill="#fff" stroke="' + MN + '" stroke-width="2.5"/><circle cx="46" cy="52" r="3" fill="' + MY + '" stroke="' + MN + '" stroke-width="1.8"/><path d="M52 51h5M52 56h5M42 58h6" stroke="' + MN + '" stroke-width="2" stroke-linecap="round"/>' },
    { s: "#FFE2B8", b: "#fff", back: "", front: '<path d="M13 22C13 9 41 9 41 22Z" fill="' + MN + '"/><path d="M38 20h11v4H38Z" fill="' + MN + '"/>', p: '<circle cx="50" cy="52" r="10" fill="#fff" stroke="' + MN + '" stroke-width="2.5"/><path d="M50 46v6l4 3" fill="none" stroke="' + MN + '" stroke-width="2.5" stroke-linecap="round"/>' },
    { s: "#E8B98A", b: MY, back: "", front: '<path d="M13 24C12 10 42 10 41 24C38 17 16 17 13 24Z" fill="' + MN + '"/><circle cx="27" cy="9" r="5.5" fill="' + MN + '"/>', p: '<rect x="36" y="48" width="24" height="13" rx="2" fill="#DDF2E3" stroke="' + MN + '" stroke-width="2.5"/><circle cx="48" cy="54.5" r="3.5" fill="none" stroke="' + MN + '" stroke-width="2"/>' },
    { s: "#C98F5E", b: "#fff", nosmile: 1, back: "", front: '<circle cx="22" cy="28" r="4.5" fill="none" stroke="' + MN + '" stroke-width="1.8"/><circle cx="32" cy="28" r="4.5" fill="none" stroke="' + MN + '" stroke-width="1.8"/><path d="M26.5 28h1" stroke="' + MN + '" stroke-width="1.8"/><path d="M21 36Q27 33 33 36" fill="none" stroke="' + MN + '" stroke-width="2.5" stroke-linecap="round"/>', p: '<path d="M38 48h9l3 3h10v12H38Z" fill="' + MY + '" stroke="' + MN + '" stroke-width="2.5" stroke-linejoin="round"/>' }
  ];
  function mascot(i) {
    var c = CAST[i] || CAST[0];
    var ey = c.tud ? 29 : 30;
    var head = c.tud
      ? '<ellipse cx="27" cy="29" rx="10.5" ry="11.5" fill="' + c.s + '" stroke="' + MN + '" stroke-width="2.5"/>'
      : '<circle cx="27" cy="26" r="14" fill="' + c.s + '" stroke="' + MN + '" stroke-width="2.5"/>';
    var mouth = c.nosmile ? "" : '<path d="M22 ' + (ey + 5) + "Q27 " + (ey + 9) + " 32 " + (ey + 5) + '" fill="none" stroke="' + MN + '" stroke-width="2" stroke-linecap="round"/>';
    var s = el("span", { class: "mascot", "aria-hidden": "true" });
    s.innerHTML = '<svg width="64" height="64" viewBox="0 0 64 64"><path d="M8 64C8 44 14 38 27 38C40 38 46 44 46 64Z" fill="' + c.b + '" stroke="' + MN + '" stroke-width="2.5" stroke-linejoin="round"/>' + c.back + head + c.front + '<circle cx="22" cy="' + ey + '" r="1.8" fill="' + MN + '"/><circle cx="32" cy="' + ey + '" r="1.8" fill="' + MN + '"/>' + mouth + c.p + "</svg>";
    return s;
  }
  function viewHome() {
    var f = el("div");
    f.appendChild(el("h1", { class: "h1", text: t(UI.heroTitle) }));
    f.appendChild(el("p", { class: "lead", text: t(UI.heroSub) }));
    var q = el("input", { id: "q", type: "search", placeholder: t(UI.searchPh), "aria-label": t(UI.searchPh), autocomplete: "off" });
    f.appendChild(el("div", { class: "search" }, [icon("search"), q]));
    var results = el("div", { class: "rows", "aria-live": "polite" });
    var main = el("div");
    f.appendChild(results);
    main.appendChild(el("div", { class: "says" }, [mascot(0), el("p", { class: "bubble", text: t(UI.bubble) })]));

    var t0 = UI.tasks[0];
    main.appendChild(el("a", { class: "row main", href: "#" + t0.to }, [
      el("span", { class: "ic" }, [icon(t0.icon)]),
      el("span", { class: "tx" }, [el("span", { class: "t", text: t(UI.startTitle) }), el("span", { class: "s", text: t(UI.startSub) })]),
      icon("go", "go")
    ]));
    main.appendChild(el("p", { class: "label", text: t(UI.stepsLabel) }));
    var pn = el("div", { class: "panels" });
    for (var i = 1; i <= 7; i++) {
      pn.appendChild(el("a", { class: "panel", href: "#step-" + i }, [el("span", { class: "sbadge", text: String(i) }), el("span", { class: "pt", text: t(PAGES["step-" + i].t) })]));
    }
    main.appendChild(pn);
    main.appendChild(el("p", { class: "label", text: t(UI.jump) }));
    var rows = el("div", { class: "rows" });
    UI.tasks.slice(1).forEach(function (k) {
      rows.appendChild(el("a", { class: "row", href: "#" + k.to }, [
        el("span", { class: "ic" }, [icon(k.icon)]),
        el("span", { class: "tx" }, [el("span", { class: "t", text: t(k.t) }), el("span", { class: "s", text: t(k.s) })]),
        icon("go", "go")
      ]));
    });
    main.appendChild(rows);
    main.appendChild(el("a", { class: "row calc", href: "https://claude.ai/artifact/JXT2rNcQvWgbG2f2UFKzBN", target: "_blank", rel: "noopener noreferrer" }, [
      el("span", { class: "ic" }, [icon("calc")]),
      el("span", { class: "tx" }, [el("span", { class: "t", text: t(UI.calcTitle) }), el("span", { class: "s", text: t(UI.calcSub) })]),
      icon("go", "go")
    ]));
    var note = el("div", { class: "note warn" }, [el("span", { class: "nt", text: t(UI.comingTitle) }), el("p", null, [document.createTextNode(t(UI.comingText) + " "), el("a", { href: "#ref-contrib", text: t(UI.comingLink) })])]);
    main.appendChild(note);
    main.appendChild(el("p", { class: "label", text: t(UI.browse) }));
    var br = el("div", { class: "rows" });
    ["howto", "ref", "explain", "template"].forEach(function (k) {
      var ty = UI.types[k];
      br.appendChild(el("a", { class: "row", href: "#" + ty.to }, [el("span", { class: "tx" }, [el("span", { class: "t", text: t(ty.t) }), el("span", { class: "s", text: t(ty.s) })]), icon("go", "go")]));
    });
    main.appendChild(br);
    main.appendChild(el("p", { class: "sub", text: lang === "ms" ? "Kadar disemak pada " + t(D.checked) + "." : "Rates last checked on " + t(D.checked) + "." }));
    f.appendChild(main);

    q.addEventListener("input", function () {
      var s = q.value.trim().toLowerCase();
      results.textContent = "";
      if (!s) { main.hidden = false; return; }
      main.hidden = true;
      var words = s.split(/\s+/);
      var hits = Object.keys(PAGES).filter(function (id) {
        var pg = PAGES[id];
        var hay = (pg.t.en + " " + pg.t.ms + " " + pg.sum.en + " " + pg.sum.ms + " " + (pg.kw || "")).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) > -1; });
      });
      if (!hits.length) results.appendChild(el("p", { class: "sub", text: t(UI.noResults) }));
      hits.forEach(function (id) { results.appendChild(row(id)); });
    });
    return f;
  }

  function viewList(id) {
    var L = LISTS[id];
    var f = el("div");
    f.appendChild(backLink("home", t(UI.backHome)));
    f.appendChild(el("h1", { class: "h1", text: t(L.t) }));
    f.appendChild(el("p", { class: "lead", text: t(L.intro) }));
    var rows = el("div", { class: "rows" });
    if (id === "list-hired" || id === "list-exit" || id === "list-howto" || id === "list-ref" || id === "list-explain" || id === "list-template") {
      if (id === "list-howto" || id === "list-hired") { /* include first-step link at top of hired list */ }
      L.items.forEach(function (x) { rows.appendChild(row(x)); });
    }
    f.appendChild(rows);
    return f;
  }

  function viewStep(id) {
    var pg = PAGES[id], n = pg.n, total = 7;
    var f = el("div");
    f.appendChild(el("div", { class: "stephead" }, [backLink(n === 1 ? "home" : "step-" + (n - 1), t(UI.back)), el("span", { text: fmt(t(UI.step), { n: n, t: total }) })]));
    var bar = el("div", { class: "prog", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(n) }, [el("i")]);
    bar.firstChild.style.width = Math.round(n / total * 100) + "%";
    f.appendChild(bar);
    var art = el("article");
    art.appendChild(el("h1", { class: "h1 hstep" }, [el("span", { class: "sbadge", text: String(n), "aria-hidden": "true" }), el("span", { text: t(pg.t) })]));
    art.appendChild(el("div", { class: "says" }, [mascot(n), el("p", { class: "lead bubble", text: t(pg.intro) })]));
    art.appendChild(renderBlocks(pg.blocks, id));
    f.appendChild(art);
    var nav = el("div", { class: "nav" });
    nav.appendChild(el("a", { class: "btn", href: "#" + (n === 1 ? "home" : "step-" + (n - 1)), text: t(UI.back) }));
    if (n < total) {
      var nx = PAGES["step-" + (n + 1)];
      nav.appendChild(el("a", { class: "btn primary", href: "#step-" + (n + 1), text: fmt(t(UI.next), { x: t(nx.t) }) }));
    } else nav.appendChild(el("a", { class: "btn primary", href: "#list-hired", text: t(UI.nextDone) }));
    f.appendChild(nav);
    f.appendChild(sourcesBlock(pg));
    f.appendChild(tools(id, pg));
    return f;
  }

  function viewPage(id) {
    var pg = PAGES[id];
    var f = el("div");
    var parent = { howto: "list-howto", ref: "list-ref", explain: "list-explain", template: "list-template" }[pg.type] || "home";
    var parentTitle = parent === "home" ? t(UI.backHome) : t(LISTS[parent].t);
    f.appendChild(backLink(parent, parentTitle));
    var art = el("article");
    art.appendChild(el("h1", { class: "h1", text: t(pg.t) }));
    art.appendChild(el("p", { class: "lead", text: t(pg.intro) }));
    art.appendChild(renderBlocks(pg.blocks, id));
    f.appendChild(art);
    f.appendChild(sourcesBlock(pg));
    f.appendChild(tools(id, pg));
    return f;
  }

  /* ---------- router ---------- */
  function route() {
    var id = (location.hash || "").replace(/^#/, "") || "home";
    var view;
    if (id === "home") view = viewHome();
    else if (LISTS[id]) view = viewList(id);
    else if (PAGES[id] && PAGES[id].type === "step") view = viewStep(id);
    else if (PAGES[id]) view = viewPage(id);
    else { id = "home"; view = viewHome(); }
    app.textContent = "";
    app.appendChild(view);
    var pg = PAGES[id];
    document.title = (pg ? t(pg.t) + " | " : "") + "Hirelah";
    window.scrollTo(0, 0);
    renderFoot(id);
  }
  function renderFoot(id) {
    foot.textContent = "";
    foot.appendChild(el("p", { text: t(UI.notAdvice) }));
    if (lang === "ms") foot.appendChild(el("p", { text: t(UI.translationNote) }));
  }
  function setLang(l, remember) {
    lang = l;
    document.documentElement.lang = l === "ms" ? "ms" : "en";
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l ? "true" : "false"); });
    if (remember) safeSet("fhm-lang", l);
    route();
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });
  window.addEventListener("hashchange", route);
  var stored = safeGet("fhm-lang");
  var initial = stored === "ms" || stored === "en" ? stored : ((navigator.language || "en").toLowerCase().indexOf("ms") === 0 ? "ms" : "en");
  setLang(initial, false);
})();
