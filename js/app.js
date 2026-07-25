/* ============================================================
   @professorSK · Ind AS 115 — Application engine
   Vanilla JS, hash router, no build step. Runs from file://
   ============================================================ */
(function () {
  "use strict";
  var C = SK.content, EX = SK.examples, Q = SK.questions, TREES = SK.trees, DISC = SK.disclosure;
  var view = document.getElementById("view");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  function initTheme() {
    var saved = localStorage.getItem("sk-theme") || "light";
    root.setAttribute("data-theme", saved);
    updateThemeBtn(saved);
  }
  function toggleTheme() {
    var cur = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", cur);
    localStorage.setItem("sk-theme", cur);
    updateThemeBtn(cur);
  }
  function updateThemeBtn(t) {
    var b = $("#themeBtn"); if (b) b.innerHTML = t === "dark" ? sun() : moon();
  }
  function sun(){ return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>'; }
  function moon(){ return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'; }

  /* ---------- Verify toggle ---------- */
  function initVerify() {
    var on = localStorage.getItem("sk-verify") === "1";
    document.body.classList.toggle("verify-on", on);
    var t = $("#verifyToggle"); if (t) t.classList.toggle("on", on);
  }
  function toggleVerify() {
    var on = !document.body.classList.contains("verify-on");
    document.body.classList.toggle("verify-on", on);
    localStorage.setItem("sk-verify", on ? "1" : "0");
    $("#verifyToggle").classList.toggle("on", on);
  }

  /* ---------- Chips ---------- */
  function citeChips(arr) {
    if (!arr || !arr.length) return "";
    return arr.map(function (c) {
      var ie = /^IE|Example|IE Example/i.test(c);
      var isEx = /Example/i.test(c);
      return '<span class="cite' + (isEx ? " ie" : "") + '">' + esc(c.replace(/^para\s*/i, "").replace(/^Example\s*/i, "")) + "</span>";
    }).join(" ");
  }
  function vflag() { return '<span class="vflag" data-verify title="Illustrative amounts / paragraph reference — verify against the bare Ind AS 115 text before relying on it.">Verify</span>'; }

  /* ============================================================
     NAV — sidebar
     ============================================================ */
  function buildNav() {
    var nav = $("#nav");
    var html = "";
    html += navGroup("The 5-Step Model", C.steps.map(function (s) {
      return navLink("#/step/" + s.id, s.icon, s.title, "Step " + s.num);
    }).join(""));

    var byGroup = {};
    C.topics.forEach(function (t) { (byGroup[t.group] = byGroup[t.group] || []).push(t); });
    Object.keys(byGroup).forEach(function (g) {
      html += navGroup(g, byGroup[g].map(function (t) {
        return navLink("#/topic/" + t.id, t.icon, t.title, "");
      }).join(""));
    });

    html += navGroup("Learn & Do", [
      navLink("#/assistant", "🤖", "Ask @professorSK", ""),
      navLink("#/examples", "📚", "Examples Library", String(EX.length)),
      navLink("#/india-faqs", "🇮🇳", "India FAQs", String((SK.indiaFaqs || []).length)),
      navLink("#/wizard", "✦", "5-Step Wizard", ""),
      navLink("#/trees", "🌳", "Decision Trees", "4"),
      navLink("#/practice", "🎯", "Practice Mode", String(Q.length)),
      navLink("#/disclosure", "🗂", "Disclosure Checklist", "")
    ].join(""));
    nav.innerHTML = html;
  }
  function navGroup(lbl, inner) { return '<div class="nav-group"><div class="lbl">' + esc(lbl) + "</div>" + inner + "</div>"; }
  function navLink(href, ico, txt, num) {
    return '<a class="nav-link" href="' + href + '" data-href="' + href + '"><span class="ico">' + ico + '</span><span>' + esc(txt) + "</span>" + (num ? '<span class="nav-num">' + num + "</span>" : "") + "</a>";
  }
  function setActiveNav(hash) {
    $$(".nav-link").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-href") === hash); });
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function router() {
    var hash = location.hash || "#/";
    document.body.classList.remove("nav-open");
    var parts = hash.replace(/^#\//, "").split("/");
    var route = parts[0] || "";
    window.scrollTo(0, 0);

    if (route === "" || route === "home") { renderHome(); setActiveNav("#/"); }
    else if (route === "step") { renderChapter(findStep(parts[1]), "step"); setActiveNav("#/step/" + parts[1]); }
    else if (route === "topic") { renderChapter(findTopic(parts[1]), "topic"); setActiveNav("#/topic/" + parts[1]); }
    else if (route === "examples") { renderExamples(parts[1]); setActiveNav("#/examples"); }
    else if (route === "wizard") { renderWizard(); setActiveNav("#/wizard"); }
    else if (route === "trees") { renderTreesIndex(); setActiveNav("#/trees"); }
    else if (route === "tree") { renderTree(parts[1]); setActiveNav("#/trees"); }
    else if (route === "practice") { renderPractice(); setActiveNav("#/practice"); }
    else if (route === "disclosure") { renderDisclosure(); setActiveNav("#/disclosure"); }
    else if (route === "assistant") { SK.assistant.renderPage(view); setActiveNav("#/assistant"); }
    else if (route === "india-faqs") { renderIndiaFaqs(parts[1]); setActiveNav("#/india-faqs"); }
    else if (route === "search") { renderSearch(decodeURIComponent(parts[1] || "")); }
    else { renderHome(); }

    updateCrumbs(hash);
    // If a sub-anchor is present via ?a=
    var anchor = hash.split("#a=")[1];
    if (anchor) setTimeout(function () { scrollToSec(anchor); }, 60);
  }

  function findStep(id) { return C.steps.filter(function (s) { return s.id === id; })[0]; }
  function findTopic(id) { return C.topics.filter(function (t) { return t.id === id; })[0]; }

  function updateCrumbs(hash) {
    var cr = $("#crumbs");
    var label = "Home";
    if (/step\//.test(hash)) { var s = findStep(hash.split("/")[2]); label = s ? "Step " + s.num + " · " + s.title : "Step"; }
    else if (/topic\//.test(hash)) { var t = findTopic(hash.split("/")[2]); label = t ? t.title : "Topic"; }
    else if (/examples/.test(hash)) label = "Examples Library";
    else if (/wizard/.test(hash)) label = "5-Step Wizard";
    else if (/tree/.test(hash)) label = "Decision Trees";
    else if (/practice/.test(hash)) label = "Practice Mode";
    else if (/disclosure/.test(hash)) label = "Disclosure Checklist";
    else if (/assistant/.test(hash)) label = "Ask @professorSK";
    else if (/india-faqs/.test(hash)) label = "India FAQs";
    else if (/search/.test(hash)) label = "Search";
    cr.innerHTML = '<a href="#/">Index</a> <span>/</span> <b>' + esc(label) + "</b>";
  }

  /* ============================================================
     HOME / INDEX
     ============================================================ */
  function renderHome() {
    var stepCards = C.steps.map(function (s) {
      return '<a class="card link" href="#/step/' + s.id + '">' +
        '<span class="num-badge">' + s.num + "</span>" +
        '<div class="kicker">Step ' + s.num + "</div>" +
        "<h3>" + esc(s.title) + "</h3><p>" + esc(s.lead) + "</p>" +
        '<span class="arrow">→</span></a>';
    }).join("");

    var byGroup = {};
    C.topics.forEach(function (t) { (byGroup[t.group] = byGroup[t.group] || []).push(t); });
    var topicSections = Object.keys(byGroup).map(function (g) {
      var cards = byGroup[g].map(function (t) {
        return '<a class="card link" href="#/topic/' + t.id + '">' +
          '<div class="kicker">' + t.icon + " " + esc(g) + "</div>" +
          "<h3>" + esc(t.title) + "</h3><p>" + esc(t.lead) + "</p><span class=\"arrow\">→</span></a>";
      }).join("");
      return sectionHead(g, byGroup[g].length + " topics") + '<div class="grid cols-3">' + cards + "</div>";
    }).join("");

    var tools = [
      { h: "#/assistant", ic: "🤖", t: "Ask @professorSK", d: "Chat your questions in plain English — answered from the whole standard, all examples, and documents you upload." },
      { h: "#/examples", ic: "📚", t: "Examples Library", d: EX.length + " worked illustrative examples, searchable & tagged by step and topic." },
      { h: "#/india-faqs", ic: "🇮🇳", t: "India FAQs", d: (SK.indiaFaqs || []).length + " India-specific practical Q&As (real estate, GST, telecom, software, transition), modelled on ICAI's Educational Material." },
      { h: "#/wizard", ic: "✦", t: "5-Step Wizard", d: "Walk a scenario through all five steps to a recognition conclusion and indicative journals." },
      { h: "#/trees", ic: "🌳", t: "Decision Trees", d: "Principal/agent, over-time vs point-in-time, licence type, warranty type." },
      { h: "#/practice", ic: "🎯", t: "Practice Mode", d: Q.length + " questions with worked @professorSK explanations." },
      { h: "#/disclosure", ic: "🗂", t: "Disclosure Checklist", d: "A tickable checklist for a real engagement, mapped to paras 110–129." }
    ].map(function (x) {
      return '<a class="card link tool-card" href="' + x.h + '"><div class="ic">' + x.ic + "</div><h3>" + esc(x.t) + "</h3><p>" + esc(x.d) + "</p><span class=\"arrow\">→</span></a>";
    }).join("");

    view.innerHTML =
      '<section class="hero">' +
        '<span class="eyebrow"><span class="dot"></span>@professorSK · Reference &amp; Learning · Ind AS 115</span>' +
        '<h1>Revenue from Contracts<br>with Customers, <span class="grad">made explorable.</span></h1>' +
        '<p class="lead">The complete Ind AS 115 — the five-step model, every application topic, and a worked library of illustrative examples. Built to be a trustworthy reference and a way to learn by doing.</p>' +
        '<div class="hero-cta"><a class="btn primary" href="#/step/step-1">Start with Step 1 →</a>' +
        '<a class="btn ghost" href="#/wizard">Open the 5-Step Wizard</a>' +
        '<a class="btn ghost" href="#/examples">Browse examples</a></div>' +
        '<div class="chip-legend"><span>' + vflagMini() + ' amber = verify against the bare standard</span><span><span class="cite">para</span> = paragraph reference</span><span><span class="cite ie">Ex</span> = illustrative example</span></div>' +
      "</section>" +
      disclaimerBanner() +
      sectionHead("The 5-Step Model", "Each step is its own explorable module") +
      '<div class="grid cols-5">' + stepCards + "</div>" +
      topicSections +
      sectionHead("Learn &amp; Do", "Interactive tools") +
      '<div class="grid cols-3">' + tools + "</div>" +
      footer();
    afterRender();
  }

  function vflagMini(){ return '<span class="vflag" style="pointer-events:none">Verify</span>'; }
  function disclaimerBanner() {
    return '<div class="disclaimer-banner">⚑ <div><strong>Reference tool, not the bare standard.</strong> Content reflects Ind AS 115 (based on IFRS 15, with India-specific carve-ins — see <a href="#/topic/india-specifics">Ind AS 115 vs IFRS 15</a>) as notified under the Companies (Indian Accounting Standards) Rules. Paragraph numbers and illustrative amounts marked <em>Verify</em> should be traced to the notified text before you rely on them for an engagement. Toggle <em>Verify mode</em> (top bar) to highlight every flagged item.</div></div>';
  }
  function sectionHead(t, sub) {
    return '<div class="section-head"><h2>' + t + "</h2>" + (sub ? '<span class="sub">' + sub + "</span>" : "") + '<span class="rule"></span></div>';
  }
  function footer() {
    return '<div class="footer">@professorSK · Ind AS 115 learning &amp; reference · Built 2026 · Content is educational and must be verified against the notified standard.</div>';
  }

  /* ============================================================
     CHAPTER (step or topic)
     ============================================================ */
  function renderChapter(ch, kind) {
    if (!ch) { renderHome(); return; }
    var chip = kind === "step"
      ? '<div class="step-chip">' + ch.icon + " Step " + ch.num + " of 5</div>"
      : '<div class="step-chip">' + ch.icon + " " + esc(ch.group) + "</div>";

    var secHtml = ch.sections.map(function (sec) {
      var cites = citeChips(sec.cite);
      var flag = sec.verify ? " " + vflag() : "";
      var exRefs = relatedExamples(sec, ch);
      return '<section class="sec" id="' + sec.id + '">' +
        '<h2>' + esc(sec.title) + "</h2>" +
        (cites || flag ? '<div class="pill-row">' + cites + flag + "</div>" : "") +
        sec.body +
        exRefs +
        "</section>";
    }).join("");

    var toc = ch.sections.map(function (sec) {
      return '<a href="javascript:void(0)" data-sec="' + sec.id + '">' + esc(sec.title) + "</a>";
    }).join("");

    var nextPrev = kind === "step" ? stepNav(ch) : "";

    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter">' +
        '<div class="chapter-body">' +
          '<div class="chapter-head">' + chip + "<h1>" + esc(ch.title) + '</h1><p class="lead">' + esc(ch.lead) + "</p></div>" +
          secHtml + nextPrev +
        "</div>" +
        '<aside class="chapter-toc"><div class="lbl">On this page</div>' + toc + "</aside>" +
      "</div>" + footer();

    // TOC click → smooth scroll + highlight
    $$(".chapter-toc a").forEach(function (a) {
      a.addEventListener("click", function () { scrollToSec(a.getAttribute("data-sec")); });
    });
    setupScrollSpy();
    afterRender();
  }

  function stepNav(ch) {
    var idx = C.steps.indexOf(ch);
    var prev = C.steps[idx - 1], next = C.steps[idx + 1];
    var h = '<div class="wiz-nav" style="margin-top:32px">';
    h += prev ? '<a class="btn ghost" href="#/step/' + prev.id + '">← Step ' + prev.num + "</a>" : "<span></span>";
    h += next ? '<a class="btn primary" href="#/step/' + next.id + '">Step ' + next.num + ": " + esc(next.title) + " →</a>"
              : '<a class="btn primary" href="#/examples">Explore the Examples Library →</a>';
    return h + "</div>";
  }

  function relatedExamples(sec, ch) {
    var topicId = ch.id;
    var rel = EX.filter(function (e) {
      return (e.topics && e.topics.indexOf(topicId) > -1);
    });
    // De-dupe against whole chapter: only show on first section to avoid repetition
    if (!rel.length || ch.sections[0].id !== sec.id) return "";
    var links = rel.slice(0, 6).map(function (e) {
      return '<a class="ex-tag" style="text-decoration:none" href="#/examples/' + e.id + '">' + esc(e.ref) + "</a>";
    }).join(" ");
    return '<div class="callout tip"><div class="tag">Worked examples for this chapter</div><p>' + links + ' — open the full workings in the <a href="#/examples">Examples Library</a>.</p></div>';
  }

  /* ---------- scroll + highlight ---------- */
  function scrollToSec(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    history.replaceState(null, "", location.hash.split("#a=")[0] + "#a=" + id);
  }
  function setupScrollSpy() {
    var links = $$(".chapter-toc a");
    if (!("IntersectionObserver" in window) || !links.length) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.id;
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-sec") === id); });
        }
      });
    }, { rootMargin: "-84px 0px -70% 0px" });
    $$(".sec").forEach(function (s) { obs.observe(s); });
  }

  /* ============================================================
     EXAMPLES LIBRARY
     ============================================================ */
  var exFilter = { topic: "all", q: "" };
  // Curated filter taxonomy — the 5 steps + application/topic groups (matches e.topics),
  // as the brief asks ("tagged by the step and topic they illustrate"). Only shows a
  // pill if at least one example carries that topic id.
  function exTaxonomy() {
    var t = [{ id: "all", label: "All" }];
    C.steps.forEach(function (s) { t.push({ id: s.id, label: "Step " + s.num }); });
    C.topics.forEach(function (tp) { t.push({ id: tp.id, label: tp.title }); });
    return t.filter(function (x) {
      return x.id === "all" || EX.some(function (e) { return (e.topics || []).indexOf(x.id) > -1; });
    });
  }
  function renderExamples(openId) {
    if (openId) exFilter = { topic: "all", q: "" };   // ensure a deep-linked example is visible
    var pills = exTaxonomy().map(function (x) {
      return '<button class="filter-pill' + (exFilter.topic === x.id ? " active" : "") + '" data-topic="' + esc(x.id) + '">' + esc(x.label) + "</button>";
    }).join("");

    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">📚 Examples Library</div><h1>Illustrative Examples</h1>' +
      '<p class="lead">' + EX.length + ' worked examples with fact pattern, paragraph-linked analysis, conclusion and journal entries. Search or filter by topic.</p></div>' +
      '<div class="nav-search" style="max-width:420px;margin-bottom:14px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>' +
      '<input id="exSearch" placeholder="Search examples — e.g. royalty, warranty, financing" value="' + esc(exFilter.q) + '"></div>' +
      '<div class="pill-row" id="exPills">' + pills + "</div>" +
      '<div class="ex-list" id="exList"></div>' + footer();

    $$("#exPills .filter-pill").forEach(function (b) {
      b.addEventListener("click", function () { exFilter.topic = b.getAttribute("data-topic"); renderExamples(); });
    });
    var si = $("#exSearch");
    si.addEventListener("input", function () { exFilter.q = si.value; drawExList(); });
    si.focus(); si.setSelectionRange(si.value.length, si.value.length);
    drawExList(openId);
    afterRender();
  }
  function drawExList(openId) {
    var q = exFilter.q.toLowerCase();
    var list = EX.filter(function (e) {
      var okTopic = exFilter.topic === "all" || (e.topics || []).indexOf(exFilter.topic) > -1;
      var hay = (e.ref + " " + e.title + " " + (e.tags || []).join(" ") + " " + e.facts).toLowerCase();
      var okQ = !q || hay.indexOf(q) > -1;
      return okTopic && okQ;
    });
    var box = $("#exList");
    if (!list.length) { box.innerHTML = '<div class="empty">No examples match. Try a different tag or search term.</div>'; return; }
    box.innerHTML = list.map(function (e) { return exCard(e, e.id === openId); }).join("");
    $$("#exList .ex-h").forEach(function (h) {
      h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); });
    });
    if (openId) { var el = document.getElementById("ex-" + openId.replace(/^ex-/, "")); }
    var opened = $("#exList .ex.open"); if (opened) opened.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function exCard(e, open) {
    var tags = (e.tags || []).map(function (t) { return '<span class="ex-tag">' + esc(t) + "</span>"; }).join("");
    var analysis = (e.analysis || []).map(function (a) {
      return '<div class="analysis-step"><span class="p cite">' + esc(a.para.replace(/^para\s*/i, "")) + "</span><span>" + esc(a.text) + "</span></div>";
    }).join("");
    var journals = (e.journals && e.journals.length) ? journalBlocks(e.journals) : "";
    var workings = e.workings ? '<h4>Workings</h4>' + e.workings : "";
    return '<div class="ex' + (open ? " open" : "") + '" id="exwrap-' + esc(e.id) + '">' +
      '<div class="ex-h"><span class="ref">' + esc(e.ref) + '</span><span class="t">' + esc(e.title) + (e.verify ? " " + vflag() : "") + '</span><span class="tags">' + tags + '</span><span class="chev">▾</span></div>' +
      '<div class="ex-body">' +
        "<h4>Fact pattern</h4><p>" + e.facts + "</p>" +
        "<h4>Step-by-step analysis</h4>" + analysis +
        "<h4>Conclusion</h4><p>" + e.conclusion + "</p>" +
        workings +
        (journals ? "<h4>Journal entries</h4>" + journals : "") +
      "</div></div>";
  }
  function jeAmt(v) {
    if (!v) return "";
    // Prefix ₹ only for numeric amounts; leave descriptive placeholders (PV, interest, a₁…) plain.
    return (/^[\d.,]/.test(String(v)) ? "₹" : "") + esc(v);
  }
  function journalBlocks(js) {
    return js.map(function (j) {
      var rows = j.lines.map(function (l) {
        var acct = '<td class="acct' + (l.indent ? " cr" : "") + '">' + esc(l.acct) + "</td>";
        var dr = '<td class="dr dr-amt">' + jeAmt(l.dr) + "</td>";
        var cr = '<td class="cr-amt">' + jeAmt(l.cr) + "</td>";
        return "<tr>" + acct + dr + cr + "</tr>";
      }).join("");
      return '<div class="je"><div class="je-head"><span>' + esc(j.narr) + "</span><span>Dr / Cr</span></div><table>" + rows + "</table></div>";
    }).join("");
  }

  /* ============================================================
     INDIA FAQ LIBRARY
     ============================================================ */
  var faqFilter = { ind: "all", q: "" };
  function faqIndustries() {
    var m = {};
    (SK.indiaFaqs || []).forEach(function (f) { (f.tags || []).forEach(function (t) { if (t.indexOf("industry:") === 0) m[t.slice(9)] = 1; }); });
    return ["all"].concat(Object.keys(m).sort());
  }
  function indLabel(x) { return x === "all" ? "All" : x.replace(/-/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); }); }
  function renderIndiaFaqs(openId) {
    if (openId) faqFilter = { ind: "all", q: "" };   // ensure a deep-linked FAQ is visible
    var faqs = SK.indiaFaqs || [];
    var pills = faqIndustries().map(function (x) {
      return '<button class="filter-pill' + (faqFilter.ind === x ? " active" : "") + '" data-ind="' + esc(x) + '">' + esc(indLabel(x)) + "</button>";
    }).join("");
    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">🇮🇳 India FAQs</div><h1>India-specific practical FAQs</h1>' +
      '<p class="lead">' + faqs.length + ' practical questions on applying Ind AS 115 in India — real estate, GST, telecom, software/SaaS, transition and more. Paraphrased and answered afresh, modelled on the issues in ICAI\'s Educational Material on Ind AS 115 (2018) — read the ICAI material for the authoritative wording.</p></div>' +
      '<div class="nav-search" style="max-width:440px;margin-bottom:14px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>' +
      '<input id="faqSearch" placeholder="Search FAQs — e.g. GST, real estate, consignment, transition" value="' + esc(faqFilter.q) + '"></div>' +
      '<div class="pill-row" id="faqPills">' + pills + "</div>" +
      '<div class="ex-list" id="faqList"></div>' + footer();
    $$("#faqPills .filter-pill").forEach(function (b) {
      b.addEventListener("click", function () { faqFilter.ind = b.getAttribute("data-ind"); renderIndiaFaqs(); });
    });
    var si = $("#faqSearch");
    si.addEventListener("input", function () { faqFilter.q = si.value; drawFaqList(); });
    si.focus(); si.setSelectionRange(si.value.length, si.value.length);
    drawFaqList(openId);
    afterRender();
  }
  function drawFaqList(openId) {
    var q = faqFilter.q.toLowerCase();
    var list = (SK.indiaFaqs || []).filter(function (f) {
      var okInd = faqFilter.ind === "all" || (f.tags || []).indexOf("industry:" + faqFilter.ind) > -1;
      var hay = (f.title + " " + strip(f.q) + " " + strip(f.a) + " " + (f.tags || []).join(" ")).toLowerCase();
      return okInd && (!q || hay.indexOf(q) > -1);
    });
    var box = $("#faqList");
    if (!list.length) { box.innerHTML = '<div class="empty">No FAQs match. Try a different industry or search term.</div>'; return; }
    box.innerHTML = list.map(function (f) { return faqCard(f, ("faq-" + f.n) === openId); }).join("");
    $$("#faqList .ex-h").forEach(function (h) { h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); }); });
    var opened = $("#faqList .ex.open"); if (opened) opened.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function faqCard(f, open) {
    var ind = (f.tags || []).filter(function (t) { return t.indexOf("industry:") === 0; }).map(function (t) { return '<span class="ex-tag">' + esc(indLabel(t.slice(9))) + "</span>"; }).join(" ");
    var cites = (f.cites && f.cites.length) ? '<div class="pill-row" style="margin:6px 0 0">' + citeChips(f.cites) + "</div>" : "";
    return '<div class="ex' + (open ? " open" : "") + '" id="faqwrap-' + f.n + '">' +
      '<div class="ex-h"><span class="ref">FAQ ' + f.n + '</span><span class="t">' + esc(f.title) + (f.verify ? " " + vflag() : "") + '</span><span class="tags">' + ind + '</span><span class="chev">▾</span></div>' +
      '<div class="ex-body">' +
        "<h4>Question</h4><p>" + f.q + "</p>" +
        "<h4>Answer</h4>" + f.a + cites +
      "</div></div>";
  }

  /* ============================================================
     DECISION TREES
     ============================================================ */
  function renderTreesIndex() {
    var cards = Object.keys(TREES).map(function (k) {
      var t = TREES[k];
      return '<a class="card link" href="#/tree/' + k + '"><div class="kicker">🌳 ' + esc(t.cite) + '</div><h3>' + esc(t.title) + "</h3><p>" + esc(t.subtitle) + '</p><span class="arrow">→</span></a>';
    }).join("");
    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">🌳 Decision Trees</div><h1>Judgement-heavy areas, walked step by step</h1>' +
      '<p class="lead">Answer one question at a time and land on a reasoned conclusion with the paragraph reference. Great for the areas where Ind AS 115 turns on judgement.</p></div>' +
      '<div class="grid cols-2">' + cards + "</div>" + footer();
    afterRender();
  }
  var treeState = {};
  function renderTree(key) {
    var tree = TREES[key];
    if (!tree) { renderTreesIndex(); return; }
    treeState = { key: key, node: tree.root, path: [] };
    drawTree();
  }
  function drawTree() {
    var tree = TREES[treeState.key];
    var node = tree.nodes[treeState.node];
    var crumbs = treeState.path.map(function (p) { return '<span class="crumb">' + esc(p) + "</span>"; }).join("");
    var body;
    if (node.result) {
      body = '<div class="tree-node tree-result' + (node.warn ? " warn" : "") + '">' +
        (crumbs ? '<div class="tree-path">' + crumbs + "</div>" : "") +
        "<h3>" + esc(node.title) + (node.warn ? " " + vflag() : "") + "</h3><p>" + esc(node.body) + "</p>" +
        '<div class="tree-choices"><button class="btn" id="treeRestart">↻ Start over</button>' +
        '<a class="btn ghost" href="#/trees">All trees</a></div></div>';
    } else {
      body = '<div class="tree-node">' +
        (crumbs ? '<div class="tree-path">' + crumbs + "</div>" : "") +
        '<div class="q">' + esc(node.q) + "</div>" +
        '<div class="cite" style="display:inline-flex">' + esc(node.cite) + "</div>" +
        '<div class="tree-choices" style="margin-top:20px"><button class="btn primary" data-ans="yes">Yes</button><button class="btn" data-ans="no">No</button></div></div>';
    }
    view.innerHTML =
      '<a class="back-index" href="#/trees">← All decision trees</a>' +
      '<div class="chapter-head"><div class="step-chip">🌳 ' + esc(tree.cite) + '</div><h1>' + esc(tree.title) + '</h1><p class="lead">' + esc(tree.subtitle) + "</p></div>" +
      '<div class="tree">' + body + "</div>" + footer();

    $$('.tree [data-ans]').forEach(function (b) {
      b.addEventListener("click", function () {
        var ans = b.getAttribute("data-ans");
        var node = TREES[treeState.key].nodes[treeState.node];
        treeState.path.push((ans === "yes" ? "✓ " : "✗ ") + shortQ(node.q));
        treeState.node = node[ans];
        drawTree();
      });
    });
    var rs = $("#treeRestart"); if (rs) rs.addEventListener("click", function () { renderTree(treeState.key); });
    afterRender();
  }
  function shortQ(q) { return q.length > 46 ? q.slice(0, 44) + "…" : q; }

  /* ============================================================
     PRACTICE MODE
     ============================================================ */
  var quiz = { order: [], i: 0, score: 0, answered: false };
  function renderPractice() {
    quiz = { order: shuffle(Q.map(function (_, i) { return i; })), i: 0, score: 0, answered: false };
    drawQuiz();
  }
  function drawQuiz() {
    if (quiz.i >= quiz.order.length) { drawQuizDone(); return; }
    var q = Q[quiz.order[quiz.i]];
    var opts = q.options.map(function (o, idx) {
      return '<div class="choice" data-idx="' + idx + '"><span class="rad"></span><div class="c-txt"><b>' + esc(o) + "</b></div></div>";
    }).join("");
    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">🎯 Practice Mode</div><h1>Test your judgement</h1></div>' +
      '<div class="quiz"><div class="quiz-meta"><span>Question ' + (quiz.i + 1) + " of " + quiz.order.length + '</span><span class="score-pill">Score: ' + quiz.score + "</span></div>" +
      '<div class="wiz-card"><div class="wiz-step-lbl">' + (q.tags || []).map(esc).join(" · ") + '</div>' +
      "<p style=\"font-size:var(--fs-md);color:var(--ink-0)\">" + esc(q.prompt) + "</p>" +
      '<div class="choice-row" id="quizOpts">' + opts + "</div>" +
      '<div id="quizExplain"></div>' +
      '<div class="wiz-nav"><span></span><button class="btn primary" id="quizNext" style="display:none">Next →</button></div>' +
      "</div></div>" + footer();

    quiz.answered = false;
    $$("#quizOpts .choice").forEach(function (c) {
      c.addEventListener("click", function () {
        if (quiz.answered) return;
        quiz.answered = true;
        var idx = +c.getAttribute("data-idx");
        var correct = idx === q.answer;
        if (correct) quiz.score++;
        $$("#quizOpts .choice").forEach(function (cc, ci) {
          if (ci === q.answer) cc.classList.add("correct");
          else if (ci === idx) cc.classList.add("incorrect");
        });
        $("#quizExplain").innerHTML = '<div class="explain ' + (correct ? "correct" : "wrong") + '"><strong>' +
          (correct ? "✓ Correct. " : "✗ Not quite. ") + '</strong>' + esc(q.explain) +
          (q.ref ? ' <span class="cite' + (/Example/i.test(q.ref) ? " ie" : "") + '">' + esc(q.ref.replace(/^para\s*/i, "").replace(/^Example\s*/i, "")) + "</span>" : "") + "</div>";
        $("#quizNext").style.display = "inline-flex";
      });
    });
    $("#quizNext").addEventListener("click", function () { quiz.i++; drawQuiz(); });
    afterRender();
  }
  function drawQuizDone() {
    var pct = Math.round(quiz.score / quiz.order.length * 100);
    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="quiz" style="text-align:center"><div class="wiz-card">' +
      '<div class="wiz-step-lbl">Practice complete</div>' +
      '<h1 style="font-size:var(--fs-2xl)">' + quiz.score + " / " + quiz.order.length + "</h1>" +
      "<p>You scored <strong>" + pct + "%</strong>. " + (pct >= 80 ? "Strong grasp of the standard." : pct >= 50 ? "Solid — revisit the flagged topics." : "Worth another pass through the 5 steps.") + "</p>" +
      '<div class="tree-choices"><button class="btn primary" id="quizAgain">↻ Try again</button><a class="btn ghost" href="#/examples">Study the examples</a></div>' +
      "</div></div>" + footer();
    $("#quizAgain").addEventListener("click", renderPractice);
    afterRender();
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ============================================================
     DISCLOSURE CHECKLIST
     ============================================================ */
  function renderDisclosure() {
    var saved = JSON.parse(localStorage.getItem("sk-disc") || "{}");
    var total = 0, done = 0;
    DISC.forEach(function (g) { g.items.forEach(function (it) { total++; if (saved[it.id]) done++; }); });

    var groups = DISC.map(function (g) {
      var items = g.items.map(function (it) {
        var on = !!saved[it.id];
        return '<div class="check-item' + (on ? " done" : "") + '" data-id="' + it.id + '"><span class="check-box">' + (on ? "✓" : "") + '</span><span class="c-label">' + esc(it.text) + "</span></div>";
      }).join("");
      return '<div class="check-group"><div class="section-head"><h2 style="font-size:var(--fs-md)">' + esc(g.group) + '</h2><span class="cite">' + esc(g.cite.replace(/^para\s*/i, "")) + '</span><span class="rule"></span></div>' + items + "</div>";
    }).join("");

    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">🗂 Disclosure Checklist</div><h1>Ind AS 115 disclosure checklist</h1>' +
      '<p class="lead">Tick through the disclosures for a real engagement. Your progress is saved in this browser.</p></div>' +
      '<div class="check-progress"><div style="display:flex;justify-content:space-between"><strong>Progress</strong><span id="discCount">' + done + " / " + total + '</span></div><div class="progress-bar"><i id="discBar" style="width:' + (total ? done / total * 100 : 0) + '%"></i></div>' +
      '<div style="margin-top:10px"><button class="btn sm ghost" id="discReset">Reset checklist</button></div></div>' +
      groups + footer();

    $$(".check-item").forEach(function (el) {
      el.addEventListener("click", function () {
        var id = el.getAttribute("data-id");
        var s = JSON.parse(localStorage.getItem("sk-disc") || "{}");
        s[id] = !s[id];
        if (!s[id]) delete s[id];
        localStorage.setItem("sk-disc", JSON.stringify(s));
        el.classList.toggle("done", !!s[id]);
        $(".check-box", el).textContent = s[id] ? "✓" : "";
        refreshDiscProgress();
      });
    });
    $("#discReset").addEventListener("click", function () {
      localStorage.removeItem("sk-disc"); renderDisclosure();
    });
    afterRender();
  }
  function refreshDiscProgress() {
    var saved = JSON.parse(localStorage.getItem("sk-disc") || "{}");
    var total = 0, done = 0;
    DISC.forEach(function (g) { g.items.forEach(function (it) { total++; if (saved[it.id]) done++; }); });
    $("#discCount").textContent = done + " / " + total;
    $("#discBar").style.width = (total ? done / total * 100 : 0) + "%";
  }

  /* ============================================================
     5-STEP WIZARD
     ============================================================ */
  var wiz = null;
  function renderWizard() {
    wiz = { step: 0, data: { scenario: "", price: "", criteria: [], distinct: null, poCount: "", variable: null, financing: null, alloc: null, timing: null } };
    drawWizard();
  }
  var WIZ_STEPS = [
    "Describe the scenario", "Step 1 · Contract", "Step 2 · Performance obligations",
    "Step 3 · Transaction price", "Step 4 · Allocation", "Step 5 · Recognition", "Conclusion"
  ];
  function drawWizard() {
    var segs = WIZ_STEPS.map(function (_, i) {
      var cls = i < wiz.step ? "done" : (i === wiz.step ? "cur" : "");
      return '<div class="seg ' + cls + '"></div>';
    }).join("");
    var body = wizardStep(wiz.step);
    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">✦ Guided 5-Step Wizard</div><h1>Work a scenario through Ind AS 115</h1>' +
      '<p class="lead">Answer as you go. The wizard applies each step\'s tests and lands on an indicative recognition conclusion. It is a learning aid — always confirm against the standard.</p></div>' +
      '<div class="wizard"><div class="wiz-progress">' + segs + "</div>" + body + "</div>" + footer();
    wireWizard();
    afterRender();
  }
  function wizardStep(s) {
    var d = wiz.data;
    if (s === 0) return card("Describe the scenario",
      field("Scenario (what is being sold, to whom, on what terms?)", '<textarea id="w_scenario" rows="4" placeholder="e.g. We license software for 3 years with installation, updates and support for a fixed fee of ₹1,200,000...">' + esc(d.scenario) + "</textarea>") +
      field("Total contract consideration (optional)", '<input class="txt" id="w_price" placeholder="e.g. 1,200,000" value="' + esc(d.price) + '">'),
      null, "Begin →");

    if (s === 1) return card("Step 1 · Does a contract exist? (para 9)",
      '<p class="hint">Tick each criterion that is met.</p>' + checkList("w_crit", [
        "Parties have approved and are committed to perform",
        "Each party's rights are identifiable",
        "Payment terms are identifiable",
        "The contract has commercial substance",
        "Collection of the consideration is probable"
      ], d.criteria), "← Back", "Next →");

    if (s === 2) return card("Step 2 · Identify performance obligations (para 22, 27)",
      field("Are the promised goods/services distinct (capable + separately identifiable)?",
        choices("w_distinct", [
          { v: "yes", b: "Yes — one or more distinct POs", s: "Each distinct promise is a separate performance obligation" },
          { v: "no", b: "No — a single combined PO", s: "e.g. a significant integration/customisation service (para 29)" }
        ], d.distinct)) +
      field("How many performance obligations did you identify?", '<input class="txt" id="w_po" placeholder="e.g. 4" value="' + esc(d.poCount) + '">'),
      "← Back", "Next →");

    if (s === 3) return card("Step 3 · Determine the transaction price (para 47)",
      field("Is any consideration variable (discounts, rebates, bonuses, royalties, returns)?",
        choices("w_var", [
          { v: "yes", b: "Yes — estimate + apply the constraint", s: "Expected value or most likely amount; include only if highly probable no significant reversal (para 56)" },
          { v: "no", b: "No — consideration is fixed", s: "" }
        ], d.variable)) +
      field("Is there a significant financing component (payment &gt; 1 year from transfer)?",
        choices("w_fin", [
          { v: "yes", b: "Yes — adjust for time value of money", s: "Recognise revenue at cash selling price; the rest is interest (para 60)" },
          { v: "no", b: "No / within the 1-year expedient", s: "para 63" }
        ], d.financing)),
      "← Back", "Next →");

    if (s === 4) return card("Step 4 · Allocate the transaction price (para 76)",
      field("On what basis will you allocate to the performance obligations?",
        choices("w_alloc", [
          { v: "ssp", b: "Relative standalone selling price", s: "The default — observable SSP, or estimate (para 76–79)" },
          { v: "discount", b: "Discount allocated to specific PO(s)", s: "Only if para 82 conditions are met" },
          { v: "single", b: "Single PO — no allocation needed", s: "Whole price to the one obligation" }
        ], d.alloc)),
      "← Back", "Next →");

    if (s === 5) return card("Step 5 · Recognise revenue (para 35)",
      field("Is at least one over-time criterion met?",
        choices("w_timing", [
          { v: "over", b: "Over time", s: "Simultaneous consumption / customer-controlled asset / no alternative use + right to payment" },
          { v: "point", b: "Point in time", s: "None of the three over-time criteria met — use para 38 indicators" }
        ], d.timing)) +
      '<div class="callout tip"><div class="tag">Tip</div><p>Unsure? Walk the <a href="#/tree/over-time">over-time vs point-in-time decision tree</a>.</p></div>',
      "← Back", "See conclusion →");

    if (s === 6) return wizardResult();
  }

  function wizardResult() {
    var d = wiz.data;
    var critMet = d.criteria.length === 5;
    var P = (d.price || "").toString().replace(/[^\d.,]/g, "");   // cleaned amount, if given
    var A = P || "X";                                             // amount token for journals

    var lines = [];
    lines.push(["Contract exists?", critMet ? "Yes — all five para 9 criteria met" : "Not yet — " + (5 - d.criteria.length) + " criterion(s) unmet; do not account for as a contract until met (para 14)"]);
    lines.push(["Performance obligations", d.distinct === "no" ? "A single combined PO (not distinct — para 29)" : ((d.poCount || "one or more") + " distinct PO(s), each a unit of account (para 22)")]);
    lines.push(["Transaction price", (d.variable === "yes" ? "Includes variable consideration — estimate and constrain (para 56). " : "Fixed consideration. ") + (d.financing === "yes" ? "Adjusted to cash selling price for a significant financing component (para 60)." : "No financing adjustment.")]);
    lines.push(["Allocation", d.alloc === "ssp" ? "Relative standalone selling price (para 76)" : d.alloc === "discount" ? "Discount allocated to specific PO(s) (para 82)" : d.alloc === "single" ? "Whole price to the single PO" : "—"]);
    lines.push(["Recognition", d.timing === "over" ? "Over time — measure progress with a single method (para 39)" : d.timing === "point" ? "At the point control transfers — weigh the para 38 indicators" : "—"]);

    var summaryLines = lines.map(function (l) {
      return '<div class="result-line"><span class="k">' + esc(l[0]) + "</span><span>" + l[1] + "</span></div>";
    }).join("");

    // ---- Build tailored indicative journals ----
    var js = [];
    if (!critMet) {
      js.push({ narr: "Consideration received before a contract exists (para 15) — recognise a liability, not revenue", lines: [
        { acct: "Cash", dr: A },
        { acct: "Refund / deposit liability", cr: A, indent: true }
      ]});
    } else if (d.financing === "yes") {
      // financing: revenue at cash selling price, interest over time
      if (d.timing === "over") {
        js.push({ narr: "As performance occurs (over time), at present value of consideration", lines: [
          { acct: "Contract asset / Receivable", dr: A + " × progress%" },
          { acct: "Revenue", cr: A + " × progress%", indent: true }
        ]});
      } else {
        js.push({ narr: "On transfer of control — revenue at the cash selling price (PV of consideration)", lines: [
          { acct: "Receivable", dr: "PV" },
          { acct: "Revenue" + (d.distinct !== "no" && d.alloc !== "single" ? " (allocated per PO)" : ""), cr: "PV", indent: true }
        ]});
      }
      js.push({ narr: "Over the financing period — unwind the discount", lines: [
        { acct: "Receivable", dr: "interest" },
        { acct: "Interest income", cr: "interest", indent: true }
      ]});
      if (d.variable === "yes") js.push({ narr: "Variable consideration constrained / expected returns — deferred", lines: [
        { acct: "Cash / Receivable", dr: "variable portion" },
        { acct: "Refund liability (constrained amount)", cr: "variable portion", indent: true }
      ]});
    } else if (d.timing === "over") {
      js.push({ narr: "As performance occurs (over time) — revenue by measure of progress", lines: [
        { acct: "Contract asset / Receivable", dr: A + " × progress%" },
        { acct: "Revenue", cr: A + " × progress%", indent: true }
      ]});
      if (d.variable === "yes") js.push({ narr: "Variable consideration constrained out is deferred", lines: [
        { acct: "Cash / Receivable", dr: "variable portion" },
        { acct: "Refund liability (constrained amount)", cr: "variable portion", indent: true }
      ]});
    } else {
      var pointLines = [{ acct: "Receivable / Cash", dr: A }];
      if (d.distinct !== "no" && d.alloc !== "single") {
        pointLines.push({ acct: "Revenue — PO 1 (allocated)", cr: "a₁", indent: true });
        pointLines.push({ acct: "Revenue — PO 2 (allocated)", cr: "a₂", indent: true });
        pointLines.push({ acct: "… further PO(s)", cr: "…", indent: true });
      } else {
        pointLines.push({ acct: "Revenue", cr: (d.variable === "yes" ? "amount not constrained" : A), indent: true });
      }
      if (d.variable === "yes") pointLines.push({ acct: "Refund liability (constrained / expected returns)", cr: "variable portion", indent: true });
      js.push({ narr: "On transfer of control (point in time)", lines: pointLines });
    }

    // ---- Scenario-matched recommendations ----
    var recIds = [];
    if (!critMet) recIds.push("ex-1", "ex-2");
    recIds.push(d.distinct === "no" ? "ex-10" : "ex-11");
    if (d.variable === "yes") recIds.push("ex-21", "ex-22");
    if (d.financing === "yes") recIds.push("ex-28", "ex-30");
    if (d.alloc === "discount") recIds.push("ex-34"); else if (d.alloc === "ssp") recIds.push("ex-33");
    if (d.timing === "over") recIds.push("ex-13", "ex-19"); else if (d.timing === "point") recIds.push("ex-17");
    var seen = {}, recLinks = recIds.filter(function (id) { if (seen[id]) return false; seen[id] = 1; return true; })
      .map(function (id) { return EX.filter(function (e) { return e.id === id; })[0]; })
      .filter(Boolean).slice(0, 6)
      .map(function (e) { return '<a class="ex-tag" style="text-decoration:none" href="#/examples/' + e.id + '">' + esc(e.ref) + " · " + esc(e.title) + "</a>"; }).join(" ");

    var treeLink = d.timing ? '<a href="#/tree/over-time">over-time vs point-in-time</a>' : '<a href="#/trees">the decision trees</a>';

    return '<div class="wiz-card">' +
      '<div class="wiz-step-lbl">Indicative conclusion</div>' +
      (d.scenario ? '<div class="callout"><div class="tag">Your scenario</div><p>' + esc(d.scenario) + "</p></div>" : "") +
      '<div class="result-summary"><strong>Recognition summary</strong>' + summaryLines + "</div>" +
      "<h4 style=\"font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2);margin:16px 0 8px\">Indicative journal entries " + vflag() + "</h4>" +
      journalBlocks(js) +
      (recLinks ? '<div class="callout tip"><div class="tag">Study these closely-matching examples</div><p>' + recLinks + "</p></div>" : "") +
      '<div class="callout"><div class="tag">Sharpen the judgement calls</div><p>Walk ' + treeLink + " for the recognition timing, and re-check any variable or licence elements against their topic pages.</p></div>" +
      '<div class="callout tip"><div class="tag">Remember</div><p>This is a guided learning output, not advice. Confirm each judgement against the notified Ind AS 115 text and your specific facts.</p></div>' +
      '<div class="wiz-nav"><button class="btn ghost" data-wiz="back">← Revise answers</button><button class="btn primary" data-wiz="restart">↻ New scenario</button></div>' +
      "</div>";
  }

  function card(title, inner, back, next) {
    return '<div class="wiz-card"><div class="wiz-step-lbl">' + esc(WIZ_STEPS[wiz.step]) + '</div><h3 style="font-size:var(--fs-md);margin-bottom:16px">' + esc(title) + "</h3>" + inner +
      '<div class="wiz-nav">' +
      (back ? '<button class="btn ghost" data-wiz="back">' + esc(back) + "</button>" : "<span></span>") +
      (next ? '<button class="btn primary" data-wiz="next">' + esc(next) + "</button>" : "<span></span>") +
      "</div></div>";
  }
  function field(label, inner) { return '<div class="field"><label>' + label + "</label>" + inner + "</div>"; }
  function choices(name, opts, selected) {
    return '<div class="choice-row" data-choicegroup="' + name + '">' + opts.map(function (o) {
      return '<div class="choice' + (selected === o.v ? " sel" : "") + '" data-val="' + o.v + '"><span class="rad"></span><div class="c-txt"><b>' + o.b + "</b>" + (o.s ? "<span>" + o.s + "</span>" : "") + "</div></div>";
    }).join("") + "</div>";
  }
  function checkList(name, items, selected) {
    return '<div class="choice-row" data-checkgroup="' + name + '">' + items.map(function (it, i) {
      var on = selected.indexOf(i) > -1;
      return '<div class="choice' + (on ? " sel" : "") + '" data-idx="' + i + '"><span class="rad"></span><div class="c-txt"><b>' + esc(it) + "</b></div></div>";
    }).join("") + "</div>";
  }
  function wireWizard() {
    // capture text
    var sc = $("#w_scenario"); if (sc) sc.addEventListener("input", function () { wiz.data.scenario = sc.value; });
    var pr = $("#w_price"); if (pr) pr.addEventListener("input", function () { wiz.data.price = pr.value; });
    var po = $("#w_po"); if (po) po.addEventListener("input", function () { wiz.data.poCount = po.value; });
    // single choices
    $$('[data-choicegroup]').forEach(function (grp) {
      var name = grp.getAttribute("data-choicegroup");
      $$(".choice", grp).forEach(function (c) {
        c.addEventListener("click", function () {
          $$(".choice", grp).forEach(function (x) { x.classList.remove("sel"); });
          c.classList.add("sel");
          var v = c.getAttribute("data-val");
          if (name === "w_distinct") wiz.data.distinct = v;
          if (name === "w_var") wiz.data.variable = v;
          if (name === "w_fin") wiz.data.financing = v;
          if (name === "w_alloc") wiz.data.alloc = v;
          if (name === "w_timing") wiz.data.timing = v;
        });
      });
    });
    // criteria checklist
    $$('[data-checkgroup] .choice').forEach(function (c) {
      c.addEventListener("click", function () {
        c.classList.toggle("sel");
        var idx = +c.getAttribute("data-idx");
        var arr = wiz.data.criteria;
        var p = arr.indexOf(idx);
        if (p > -1) arr.splice(p, 1); else arr.push(idx);
      });
    });
    // nav
    $$('[data-wiz]').forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-wiz");
        if (a === "next" && wiz.step < 6) wiz.step++;
        else if (a === "back" && wiz.step > 0) wiz.step--;
        else if (a === "restart") { renderWizard(); return; }
        drawWizard();
      });
    });
  }

  /* ============================================================
     SEARCH (global)
     ============================================================ */
  function renderSearch(q) {
    q = (q || "").trim();
    var ql = q.toLowerCase();
    var results = [];
    if (ql) {
      C.steps.forEach(function (s) {
        s.sections.forEach(function (sec) {
          if ((s.title + " " + sec.title + " " + strip(sec.body)).toLowerCase().indexOf(ql) > -1)
            results.push({ type: "Step " + s.num, title: sec.title, sub: s.title, href: "#/step/" + s.id + "#a=" + sec.id });
        });
      });
      C.topics.forEach(function (t) {
        t.sections.forEach(function (sec) {
          if ((t.title + " " + sec.title + " " + strip(sec.body)).toLowerCase().indexOf(ql) > -1)
            results.push({ type: t.group, title: sec.title, sub: t.title, href: "#/topic/" + t.id + "#a=" + sec.id });
        });
      });
      EX.forEach(function (e) {
        if ((e.ref + " " + e.title + " " + (e.tags || []).join(" ") + " " + e.facts).toLowerCase().indexOf(ql) > -1)
          results.push({ type: e.ref, title: e.title, sub: "Illustrative example", href: "#/examples/" + e.id });
      });
      Q.forEach(function (qq) {
        if (qq.prompt.toLowerCase().indexOf(ql) > -1)
          results.push({ type: "Practice", title: qq.prompt, sub: "Practice question", href: "#/practice" });
      });
    }
    var list = results.length
      ? results.map(function (r) {
        return '<a class="card link" href="' + r.href + '" style="margin-bottom:12px;display:block"><div class="kicker">' + esc(r.type) + "</div><h3 style=\"font-size:var(--fs-base)\">" + esc(r.title) + "</h3><p>" + esc(r.sub) + '</p><span class="arrow">→</span></a>';
      }).join("")
      : '<div class="empty">No matches for “' + esc(q) + '”. Try a paragraph topic like <em>royalty</em>, <em>financing</em>, <em>warranty</em>, or <em>allocation</em>.</div>';
    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">🔎 Search</div><h1>' + results.length + ' result' + (results.length === 1 ? "" : "s") + ' for “' + esc(q) + '”</h1></div>' +
      list + footer();
    afterRender();
  }
  function strip(html) { return html.replace(/<[^>]+>/g, " "); }

  /* ============================================================
     Post-render: intercept internal links for example deep-links
     ============================================================ */
  function afterRender() {
    // examples deep link like #/examples/ex-57
    $$('a[href^="#/examples/"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        // let hashchange handle it, but we also parse
      });
    });
  }

  /* Handle #/examples/:id and #/search/:q routing inside router already via parts */
  // patch router for examples with id
  var _origHash = router;

  /* ============================================================
     Global wiring
     ============================================================ */
  function wireGlobal() {
    $("#themeBtn").addEventListener("click", toggleTheme);
    $("#verifyToggle").addEventListener("click", toggleVerify);
    $("#hamburger").addEventListener("click", function () { document.body.classList.toggle("nav-open"); });
    $("#navScrim").addEventListener("click", function () { document.body.classList.remove("nav-open"); });
    $("#brand").addEventListener("click", function () { location.hash = "#/"; });

    var gs = $("#globalSearch");
    gs.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && gs.value.trim()) {
        location.hash = "#/search/" + encodeURIComponent(gs.value.trim());
        gs.blur();
      }
    });
    window.addEventListener("hashchange", router);
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault(); gs.focus();
      }
    });
  }

  // extend router to handle examples/:id
  function boot() {
    initTheme(); initVerify(); buildNav(); wireGlobal();
    if (SK.assistant) SK.assistant.init();
    router();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
