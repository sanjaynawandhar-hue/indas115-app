/* ============================================================
   @professorSK · Ind AS 115 — In-app Assistant
   A retrieval ("RAG-style") assistant that answers questions from:
     • the app's own corpus (5 steps, topics, 67 examples, practice)
     • documents the user uploads / pastes (indexed locally)
   Runs entirely on-device. No backend, no API key, no data leaves
   the browser. Optional generative mode can be layered on later.
   ============================================================ */
window.SK = window.SK || {};

SK.assistant = (function () {
  "use strict";
  var C = SK.content, EX = SK.examples, Q = SK.questions;

  /* ---------- small utils ---------- */
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
  function strip(html){
    return String(html || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'")
      .replace(/\s+/g, " ").trim();
  }
  function uid(){ return "d" + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

  /* ---------- language model-lite: tokens, stopwords, synonyms ---------- */
  // NOTE: "over" / "under" are deliberately NOT stopwords — "over time" is core Ind AS 115 language.
  var STOP = {}; ("a an the is are was were be been being of to in on for and or but if then than that this these those with as at by it its i me my we our you your do does did what how when where why which who whom whose can could should would will shall may might must about into per any some all no not so such from get give tell explain mean means difference vs versus").split(" ").forEach(function(w){STOP[w]=1;});
  var KEEP2 = { po:1, ip:1, tp:1 }; // meaningful 2-letter domain tokens
  var SYN = {
    ssp:["standalone","selling","price"], standalone:["ssp","selling","price"],
    po:["performance","obligation"], obligation:["performance","po"], performance:["obligation"],
    licence:["license","ip","intellectual","property"], license:["licence","ip","intellectual","property"],
    ip:["intellectual","property","licence","license"],
    royalty:["royalties","usage","sales","licence"], royalties:["royalty"],
    principal:["agent","gross","net"], agent:["principal","gross","net","commission"],
    warranty:["warranties","assurance","service"], warranties:["warranty","assurance","service"],
    breakage:["unexercised","gift","loyalty","points","card"], gift:["breakage","card"], loyalty:["points","breakage"],
    financing:["interest","discount","time","value","present"], interest:["financing"],
    distinct:["separately","identifiable","bundle","series"],
    modification:["modify","change","order","claim","amend"], claim:["modification"],
    allocate:["allocation","relative","ssp"], allocation:["allocate","relative"],
    disclosure:["disclose","disclosures"], disclosures:["disclosure"],
    consignment:["consign","dealer","distributor"],
    repurchase:["forward","call","put","option"],
    upfront:["activation","joining","initiation","setup","fee"],
    recognise:["recognize","recognition"], recognize:["recognise","recognition"], recognition:["recognise"],
    control:["transfer","obtains"],
    variable:["constraint","estimate","rebate","bonus","refund","concession","discount"],
    constraint:["variable","highly","probable","reversal"],
    overtime:["over","time"], "bill":["hold","bill-and-hold"],
    contract:[], revenue:[], step:[], journal:["entry","entries","debit","credit","dr","cr"], entry:["journal"]
  };

  // Light plural → singular normalisation (applied to index and query alike) so
  // "royalties"→royalty, "points"→point, "bundles"→bundle, "obligations"→obligation.
  function singular(t){
    if (t.length <= 3) return t;
    if (/ies$/.test(t)) return t.slice(0, -3) + "y";
    if (/(sses|xes|zes|ches|shes)$/.test(t)) return t.slice(0, -2);
    if (/ss$/.test(t)) return t;
    if (/s$/.test(t) && !/(us|is|as|os|ss)$/.test(t)) return t.slice(0, -1);
    return t;
  }
  function tokenize(s){
    // Split on hyphens too, so "over-time" → over,time and "quixotic-pdf" → quixotic,pdf.
    return String(s || "").toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).map(function(t){
      return (t.length >= 3 || KEEP2[t]) ? singular(t) : t;
    }).filter(function(t){
      if (!t) return false;
      if (STOP[t]) return false;
      return t.length >= 3 || KEEP2[t];
    });
  }
  function expand(tokens){
    var out = {}; // token -> weight
    tokens.forEach(function(t){ out[t] = Math.max(out[t]||0, 1); });
    tokens.forEach(function(t){
      (SYN[t] || []).forEach(function(x){ out[x] = Math.max(out[x]||0, 0.5); });
    });
    return out; // {token: weight}
  }

  /* ---------- corpus ---------- */
  var corpus = [];     // built-in passages
  var userDocs = [];   // [{id,name,added,chunks:[str]}]

  function tfOf(title, text, cites){
    var toks = tokenize(text);
    // title tokens weighted ×3, citations ×2
    tokenize(title).forEach(function(t){ toks.push(t); toks.push(t); toks.push(t); });
    (cites || []).forEach(function(c){ tokenize(c).forEach(function(t){ toks.push(t); toks.push(t); }); });
    var tf = {}; toks.forEach(function(t){ tf[t] = (tf[t]||0) + 1; });
    return tf;
  }
  function makePassage(o){
    o.tf = tfOf(o.title, o.text, o.cites);
    o.lc = (o.title + " " + o.text).toLowerCase();
    return o;
  }

  function buildBuiltins(){
    var out = [];
    (C.steps || []).forEach(function(s){
      out.push(makePassage({ kind:"Step " + s.num, badge:s.icon, title:s.title + " (overview)", text:s.lead,
        cites:[], href:"#/step/" + s.id }));
      (s.sections || []).forEach(function(sec){
        out.push(makePassage({ kind:"Step " + s.num, badge:s.icon, title:sec.title + " — " + s.title,
          text: strip(sec.body), cites: sec.cite || [], href:"#/step/" + s.id + "#a=" + sec.id }));
      });
    });
    (C.topics || []).forEach(function(t){
      (t.sections || []).forEach(function(sec){
        out.push(makePassage({ kind:t.group, badge:t.icon, title:sec.title + " — " + t.title,
          text: strip(sec.body), cites: sec.cite || [], href:"#/topic/" + t.id + "#a=" + sec.id }));
      });
    });
    (EX || []).forEach(function(e){
      var an = (e.analysis || []).map(function(a){ return a.text; }).join(" ");
      var cites = (e.analysis || []).map(function(a){ return a.para; }).concat([e.ref]);
      out.push(makePassage({ kind:"Example", badge:"📚", title:e.ref + ": " + e.title,
        text: strip(e.facts) + " " + an + " " + strip(e.conclusion), cites: cites, href:"#/examples/" + e.id }));
    });
    (Q || []).forEach(function(q){
      out.push(makePassage({ kind:"Practice", badge:"🎯", title:q.prompt,
        text: q.prompt + " " + q.explain, cites: q.ref ? [q.ref] : [], href:"#/practice" }));
    });
    (SK.indiaFaqs || []).forEach(function(f){
      out.push(makePassage({ kind:"India FAQ", badge:"🇮🇳", title:"FAQ " + f.n + ": " + f.title,
        text: strip(f.q) + " " + strip(f.a) + " " + (f.tags || []).join(" "), cites: f.cites || [], href:"#/india-faqs/faq-" + f.n }));
    });
    return out;
  }

  var idf = {}, Ncorp = 0;
  function rebuildCorpus(){
    corpus = buildBuiltins();
    userDocs.forEach(function(doc){
      doc.chunks.forEach(function(ch, i){
        corpus.push(makePassage({ kind:"Your document", badge:"📄", title:doc.name + (doc.chunks.length>1 ? " · part " + (i+1) : ""),
          text: ch, cites:[], href:null, docId:doc.id }));
      });
    });
    // Inverse document frequency — so ubiquitous words ("revenue", "contract")
    // don't drown out discriminating ones ("over", "royalty", "breakage").
    Ncorp = corpus.length || 1;
    var df = {};
    corpus.forEach(function(p){ for (var t in p.tf){ df[t] = (df[t]||0) + 1; } });
    idf = {}; for (var t in df){ idf[t] = Math.log(1 + Ncorp / df[t]); }
  }
  function idfOf(t){ return idf[t] != null ? idf[t] : Math.log(1 + Ncorp); }

  /* ---------- persistence ---------- */
  function loadDocs(){ try{ userDocs = JSON.parse(localStorage.getItem("sk-userdocs") || "[]"); }catch(e){ userDocs = []; } }
  function saveDocs(){ try{ localStorage.setItem("sk-userdocs", JSON.stringify(userDocs)); }catch(e){ alert("Could not save the document locally — it may be too large for browser storage."); } }

  /* ---------- retrieval ---------- */
  function query(q){
    var qtokens = tokenize(q);
    var weights = expand(qtokens);
    var qlc = q.toLowerCase().trim();
    var K = 1.2;   // BM25-style term saturation: repeated common terms give diminishing returns,
                   // so a rare/distinctive match isn't drowned out by keyword-dense passages.
    var scored = corpus.map(function(p){
      var score = 0;
      for (var tk in weights){
        var tf = p.tf[tk];
        if (tf) score += weights[tk] * idfOf(tk) * (tf * (K + 1)) / (tf + K);
      }
      if (score > 0 && qlc.length > 4 && p.lc.indexOf(qlc) > -1) score += 4;   // exact-phrase bonus
      // User documents compete on merit (BM25 + idf): distinctive content wins naturally,
      // while the authoritative standard stays on top for general conceptual questions.
      return { p:p, score:score };
    }).filter(function(x){ return x.score > 0; })
      .sort(function(a,b){ return b.score - a.score; });
    return { list: scored.slice(0, 5), qtokens: qtokens };
  }

  function bestSentence(text, qtokens){
    var sentences = text.replace(/\s+/g," ").split(/(?<=[.!?])\s+/);
    var best = "", bestScore = -1;
    sentences.forEach(function(s){
      var lc = s.toLowerCase(), sc = 0;
      qtokens.forEach(function(t){ if (lc.indexOf(t) > -1) sc++; });
      if (sc > bestScore && s.length > 15){ bestScore = sc; best = s; }
    });
    return bestScore > 0 ? best.trim() : (sentences[0] || text).slice(0, 240).trim();
  }
  function snippet(text, qtokens){
    var lc = text.toLowerCase(), pos = -1;
    for (var i=0;i<qtokens.length;i++){ var p = lc.indexOf(qtokens[i]); if (p>-1 && (pos<0||p<pos)) pos = p; }
    if (pos < 0) pos = 0;
    var start = Math.max(0, pos - 70), end = Math.min(text.length, pos + 180);
    return (start>0?"…":"") + text.slice(start, end).trim() + (end<text.length?"…":"");
  }
  function highlight(text, qtokens){
    var out = esc(text);
    var uniq = qtokens.filter(function(t){ return t.length >= 3; });
    if (!uniq.length) return out;
    var re = new RegExp("(" + uniq.map(function(t){ return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); }).join("|") + ")", "ig");
    return out.replace(re, "<mark>$1</mark>");
  }
  function citeChips(cites){
    if (!cites || !cites.length) return "";
    var seen = {}, out = [];
    cites.forEach(function(c){
      if (!c || seen[c]) return; seen[c] = 1;
      var isEx = /Example/i.test(c);
      out.push('<span class="cite' + (isEx ? " ie" : "") + '">' + esc(String(c).replace(/^para\s*/i,"").replace(/^Example\s*/i,"")) + "</span>");
    });
    return out.slice(0,5).join(" ");
  }

  var GREET = /^(hi|hey|hello|yo|namaste|good (morning|afternoon|evening)|help|what can you do|who are you)\b/i;

  // Returns { html, sources:[passage...] } — synchronous, testable.
  function answer(qraw){
    var qtext = (qraw || "").trim();
    if (!qtext) return { html: "<p>Ask me anything about Ind AS 115.</p>", sources: [] };
    if (GREET.test(qtext) && qtext.split(/\s+/).length <= 4){
      return { html:
        "<p>Hi — I'm the <strong>@professorSK</strong> assistant for Ind AS 115. Ask me things like:</p>" +
        "<ul style='margin:6px 0 0;padding-left:18px;font-size:var(--fs-sm)'>" +
        "<li>“When is revenue recognised over time?”</li><li>“Principal vs agent — gross or net?”</li>" +
        "<li>“How is a sales-based royalty on a licence treated?”</li><li>“Show me the journal for a right of return.”</li></ul>" +
        "<p style='margin-top:8px;font-size:var(--fs-sm)'>I answer from the whole standard, all 67 worked examples, and any document you add below. Every answer links to the full text.</p>",
        sources: [] };
    }
    var r = query(qtext);
    if (!r.list.length){
      return { html:
        "<p>I couldn't find that in the standard or your documents. Try rephrasing with a key term — e.g. <em>variable consideration</em>, <em>financing component</em>, <em>licence</em>, <em>warranty</em>, <em>allocate</em>, <em>bill-and-hold</em> — or add a document below so I can learn from it.</p>",
        sources: [] };
    }
    var top = r.list[0].p;
    var lead = bestSentence(top.text, r.qtokens);
    var wantsJournal = /journal|entry|entries|debit|credit|\bdr\b|\bcr\b|book\b|accounting entry/i.test(qtext);
    var persona = top.kind === "Your document"
      ? "From your document:"
      : (top.kind === "Example" ? "Here's the closest worked example:" : "Here's what the standard says:");
    var html = "<p style='margin:0 0 6px;color:var(--ink-2);font-size:var(--fs-xs)'>" + persona + "</p>" +
      "<p>" + highlight(lead, r.qtokens) + "</p>" +
      (top.cites && top.cites.length ? "<div class='pill-row' style='margin:8px 0 0'>" + citeChips(top.cites) + "</div>" : "") +
      (wantsJournal && top.kind === "Example"
        ? "<p style='font-size:var(--fs-sm);margin-top:8px'>Open the example below for the full journal entries and workings.</p>" : "");
    return { html: html, sources: r.list.map(function(x){ return x.p; }), qtokens: r.qtokens };
  }

  /* ============================================================
     DOCUMENT INGESTION (in-browser text extraction, no libraries)
     ============================================================ */
  function latin1(bytes){
    var s = "", CH = 0x8000;
    for (var i=0;i<bytes.length;i+=CH){ s += String.fromCharCode.apply(null, bytes.subarray(i, i+CH)); }
    return s;
  }
  function u32(b, o){ return (b[o] | (b[o+1]<<8) | (b[o+2]<<16) | (b[o+3]<<24)) >>> 0; }
  function u16(b, o){ return b[o] | (b[o+1]<<8); }

  function canInflate(){ return typeof DecompressionStream !== "undefined"; }
  function inflate(bytes, fmt){ // fmt: 'deflate' (zlib) | 'deflate-raw'
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(fmt));
    return new Response(stream).arrayBuffer().then(function(buf){ return new Uint8Array(buf); });
  }

  function unescPdf(s){
    return s.replace(/\\([nrtbf()\\])/g, function(_, c){ return {n:"\n",r:"\r",t:"\t",b:"\b",f:"\f","(":"(",")":")","\\":"\\"}[c]; })
            .replace(/\\[0-7]{1,3}/g, function(o){ return String.fromCharCode(parseInt(o.slice(1),8)); });
  }
  function pdfTextFromContent(str){
    var out = [], m, re = /\((?:\\.|[^\\()])*\)/g;
    while ((m = re.exec(str))){ var t = unescPdf(m[0].slice(1,-1)); if (t) out.push(t); }
    return out.join(" ");
  }
  function extractPdf(bytes){
    if (!canInflate()) return Promise.resolve("");
    var s = latin1(bytes), jobs = [], re = /stream\r?\n/g, m;
    while ((m = re.exec(s))){
      var start = m.index + m[0].length, end = s.indexOf("endstream", start);
      if (end < 0) continue;
      var head = s.slice(Math.max(0, m.index - 400), m.index);
      var raw = bytes.subarray(start, end);
      // Trim the EOL that precedes "endstream" — trailing bytes break zlib inflation.
      var fraw = raw; while (fraw.length && (fraw[fraw.length-1] === 10 || fraw[fraw.length-1] === 13)) fraw = fraw.subarray(0, fraw.length-1);
      if (/\/FlateDecode/.test(head)){
        jobs.push(inflate(fraw, "deflate").catch(function(){ return inflate(fraw, "deflate-raw"); })
          .then(function(u){ return pdfTextFromContent(latin1(u)); }).catch(function(){ return ""; }));
      } else if (/BT|Tj|TJ/.test(latin1(raw).slice(0, 200))){
        jobs.push(Promise.resolve(pdfTextFromContent(latin1(raw))));
      }
    }
    return Promise.all(jobs).then(function(parts){ return parts.join(" ").replace(/\s+/g," ").trim(); });
  }

  function docxXmlToText(xml){
    return xml.replace(/<w:tab[^>]*\/?>/g, "\t")
      .replace(/<\/w:p>/g, "\n").replace(/<w:br[^>]*\/?>/g, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'")
      .replace(/\n{3,}/g,"\n\n").trim();
  }
  function extractDocx(bytes){
    if (!canInflate()) return Promise.resolve("");
    var s = latin1(bytes), idx = 0, sig = "PK\x03\x04";
    while ((idx = s.indexOf(sig, idx)) >= 0){
      var method = u16(bytes, idx+8), compSize = u32(bytes, idx+18),
          nameLen = u16(bytes, idx+26), extraLen = u16(bytes, idx+28);
      var name = s.slice(idx+30, idx+30+nameLen), dataStart = idx+30+nameLen+extraLen;
      if (name === "word/document.xml"){
        if (!compSize){ // data-descriptor: scan to next record (best effort)
          var nxt = s.indexOf("PK\x03\x04", dataStart), cd = s.indexOf("PK\x01\x02", dataStart);
          var stop = Math.min(nxt < 0 ? Infinity : nxt, cd < 0 ? Infinity : cd);
          compSize = (stop === Infinity ? bytes.length : stop) - dataStart;
        }
        var raw = bytes.subarray(dataStart, dataStart + compSize);
        var got = method === 8 ? inflate(raw, "deflate-raw") : Promise.resolve(raw);
        return got.then(function(u){ return docxXmlToText(new TextDecoder().decode(u)); }).catch(function(){ return ""; });
      }
      idx = dataStart + (compSize > 0 ? compSize : 0) + 1;
    }
    return Promise.resolve("");
  }

  function extractFile(file){
    var name = (file.name || "").toLowerCase();
    if (/\.(txt|md|markdown|csv|json|log|html?|xml|tsv)$/.test(name)) return file.text();
    return file.arrayBuffer().then(function(ab){
      var bytes = new Uint8Array(ab);
      if (/\.pdf$/.test(name) || (bytes[0]===0x25 && bytes[1]===0x50)) return extractPdf(bytes);           // %P
      if (/\.docx$/.test(name) || (bytes[0]===0x50 && bytes[1]===0x4B)) return extractDocx(bytes);          // PK
      return file.text();
    });
  }

  function chunk(text){
    text = String(text || "").replace(/\r/g,"").replace(/[ \t]+/g," ").trim();
    if (text.length > 200000) text = text.slice(0, 200000);   // cap for storage
    var paras = text.split(/\n{2,}|\.(?=\s)/), chunks = [], cur = "";
    paras.forEach(function(p){
      p = p.trim(); if (!p) return;
      if ((cur + " " + p).length > 700){ if (cur) chunks.push(cur.trim()); cur = p; }
      else cur += " " + p;
    });
    if (cur.trim()) chunks.push(cur.trim());
    return chunks.slice(0, 400);
  }

  function addDocument(name, text){
    var chunks = chunk(text);
    if (!chunks.length) return { ok:false, reason:"no-text" };
    var doc = { id: uid(), name: name || "Untitled", added: Date.now(), chunks: chunks,
                chars: chunks.join(" ").length };
    userDocs.unshift(doc); saveDocs(); rebuildCorpus();
    return { ok:true, doc: doc };
  }
  function removeDocument(id){
    userDocs = userDocs.filter(function(d){ return d.id !== id; });
    saveDocs(); rebuildCorpus();
  }

  /* ============================================================
     UI
     ============================================================ */
  var host = null;      // element currently hosting the chat body
  var chatlog = [];     // {role:'user'|'bot', html, sources?}
  var drawerEl = null;

  var SUGGESTED = [
    "When is revenue recognised over time?",
    "Principal vs agent — gross or net?",
    "How is a sales-based royalty on a licence treated?",
    "What is the constraint on variable consideration?",
    "Assurance vs service-type warranty?",
    "Journal entry for a right of return"
  ];

  function chatShellHTML(compact){
    return '' +
      '<div class="chat-body" id="chatBody"></div>' +
      '<div class="chat-input-row">' +
        '<textarea id="chatInput" rows="1" placeholder="Ask about Ind AS 115…" aria-label="Ask a question"></textarea>' +
        '<button class="btn primary icon" id="chatSend" aria-label="Send">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>' +
        '</button>' +
      '</div>' +
      knowledgeHTML() +
      '<div class="chat-foot">On-device · answers cite the standard &amp; your documents · not a substitute for the notified text</div>';
  }
  function knowledgeHTML(){
    return '<div class="kb"><div class="kb-head" id="kbHead"><span>📄 Knowledge sources <span class="kb-count" id="kbCount"></span></span><span id="kbChev">▸</span></div>' +
      '<div class="kb-body" id="kbBody" style="display:none">' +
        '<div class="dropzone" id="dropzone"><strong>Add a document</strong><div style="font-size:var(--fs-xs);color:var(--ink-2);margin-top:4px">Drop a file or click — PDF, Word (.docx), .txt, .md, .csv, .html. Stays on your device.</div>' +
          '<input type="file" id="fileInput" accept=".pdf,.docx,.txt,.md,.markdown,.csv,.json,.html,.htm,.xml,.tsv,.log" multiple style="display:none"></div>' +
        '<button class="btn ghost sm" id="pasteBtn" style="margin-top:8px">✎ Paste text instead</button>' +
        '<div id="pasteWrap" style="display:none;margin-top:8px">' +
          '<input class="txt" id="pasteName" placeholder="Source name (e.g. Engagement memo)" style="margin-bottom:6px">' +
          '<textarea id="pasteText" rows="4" placeholder="Paste text here…"></textarea>' +
          '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn primary sm" id="pasteAdd">Add to knowledge</button><button class="btn ghost sm" id="pasteCancel">Cancel</button></div>' +
        '</div>' +
        '<div id="docList"></div>' +
      '</div></div>';
  }

  function mountChat(container, compact){
    host = container;
    container.innerHTML = chatShellHTML(compact);
    var body = container.querySelector("#chatBody");
    if (!chatlog.length){
      appendBot(answer("help"), body);
      body.insertAdjacentHTML("beforeend",
        '<div class="chat-suggest">' + SUGGESTED.map(function(s){ return '<button class="filter-pill" data-q="' + esc(s) + '">' + esc(s) + "</button>"; }).join("") + "</div>");
    } else {
      chatlog.forEach(function(m){ renderMsg(m, body); });
    }
    wireChat(container);
    renderDocList(container);
    updateKbCount(container);
    body.scrollTop = body.scrollHeight;
  }

  function renderMsg(m, body){
    if (m.role === "user"){
      body.insertAdjacentHTML("beforeend", '<div class="chat-msg user">' + esc(m.text) + "</div>");
    } else {
      body.insertAdjacentHTML("beforeend",
        '<div class="chat-msg bot"><div class="chat-av">SK</div><div class="chat-bot-wrap"><div class="chat-bot-bubble">' + m.html + "</div>" + sourcesHTML(m.sources, m.qtokens) + "</div></div>");
      wireSources(body);
    }
  }
  function appendUser(text, body){ chatlog.push({ role:"user", text:text }); renderMsg(chatlog[chatlog.length-1], body); }
  function appendBot(res, body){ var m = { role:"bot", html:res.html, sources:res.sources, qtokens:res.qtokens }; chatlog.push(m); renderMsg(m, body); }

  function sourcesHTML(sources, qtokens){
    if (!sources || !sources.length) return "";
    return '<div class="chat-sources">' + sources.map(function(p){
      var snip = highlight(snippet(p.text, qtokens || []), qtokens || []);
      return '<div class="src">' +
        '<div class="src-top"><span class="src-badge">' + (p.badge || "§") + "</span><span>" + esc(p.kind) + "</span>" +
          (p.cites && p.cites.length ? "<span style='margin-left:auto'>" + citeChips(p.cites) + "</span>" : "") + "</div>" +
        "<h5>" + esc(p.title) + "</h5><p>" + snip + "</p>" +
        (p.href ? '<a class="src-open" data-href="' + esc(p.href) + '">Open full section →</a>' : "") +
        "</div>";
    }).join("") + "</div>";
  }
  function wireSources(scope){
    Array.prototype.slice.call(scope.querySelectorAll(".src-open")).forEach(function(a){
      if (a.__w) return; a.__w = 1;
      a.addEventListener("click", function(){ closeDrawer(); location.hash = a.getAttribute("data-href"); });
    });
  }

  function send(text){
    if (!host) return;
    var body = host.querySelector("#chatBody");
    var sug = body.querySelector(".chat-suggest"); if (sug) sug.remove();
    appendUser(text, body);
    body.scrollTop = body.scrollHeight;
    // typing indicator
    body.insertAdjacentHTML("beforeend", '<div class="chat-msg bot typing" id="typing"><div class="chat-av">SK</div><div class="chat-bot-bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div></div>');
    body.scrollTop = body.scrollHeight;
    var res = answer(text);
    setTimeout(function(){
      var t = body.querySelector("#typing"); if (t) t.remove();
      appendBot(res, body);
      body.scrollTop = body.scrollHeight;
    }, 260);
  }

  function wireChat(container){
    var input = container.querySelector("#chatInput");
    var sendBtn = container.querySelector("#chatSend");
    function go(){ var v = input.value.trim(); if (!v) return; input.value = ""; input.style.height = "auto"; send(v); }
    sendBtn.addEventListener("click", go);
    input.addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.shiftKey){ e.preventDefault(); go(); } });
    input.addEventListener("input", function(){ input.style.height = "auto"; input.style.height = Math.min(120, input.scrollHeight) + "px"; });
    container.addEventListener("click", function(e){
      var chip = e.target.closest ? e.target.closest(".chat-suggest [data-q]") : null;
      if (chip){ send(chip.getAttribute("data-q")); }
    });
    // knowledge base
    var kbHead = container.querySelector("#kbHead");
    kbHead.addEventListener("click", function(){
      var b = container.querySelector("#kbBody"), chev = container.querySelector("#kbChev");
      var open = b.style.display === "none"; b.style.display = open ? "block" : "none"; chev.textContent = open ? "▾" : "▸";
    });
    var fileInput = container.querySelector("#fileInput"), dz = container.querySelector("#dropzone");
    dz.addEventListener("click", function(){ fileInput.click(); });
    fileInput.addEventListener("change", function(){ handleFiles(fileInput.files, container); fileInput.value=""; });
    ["dragover","dragenter"].forEach(function(ev){ dz.addEventListener(ev, function(e){ e.preventDefault(); dz.classList.add("drag"); }); });
    ["dragleave","drop"].forEach(function(ev){ dz.addEventListener(ev, function(e){ e.preventDefault(); dz.classList.remove("drag"); }); });
    dz.addEventListener("drop", function(e){ if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files, container); });
    // paste
    container.querySelector("#pasteBtn").addEventListener("click", function(){ container.querySelector("#pasteWrap").style.display = "block"; this.style.display="none"; });
    container.querySelector("#pasteCancel").addEventListener("click", function(){ container.querySelector("#pasteWrap").style.display = "none"; container.querySelector("#pasteBtn").style.display="inline-flex"; });
    container.querySelector("#pasteAdd").addEventListener("click", function(){
      var name = container.querySelector("#pasteName").value.trim() || "Pasted text";
      var text = container.querySelector("#pasteText").value;
      var res = addDocument(name, text);
      if (!res.ok){ flash(container, "Nothing to add — paste some text first."); return; }
      container.querySelector("#pasteText").value = ""; container.querySelector("#pasteName").value = "";
      container.querySelector("#pasteWrap").style.display = "none"; container.querySelector("#pasteBtn").style.display="inline-flex";
      renderDocList(container); updateKbCount(container);
      flash(container, "Added “" + res.doc.name + "”. I can now answer from it.");
    });
  }

  function handleFiles(files, container){
    Array.prototype.slice.call(files).forEach(function(f){
      flash(container, "Reading “" + f.name + "”…");
      extractFile(f).then(function(text){
        if (!text || text.replace(/\s/g,"").length < 20){
          flash(container, "Couldn't extract readable text from “" + f.name + "”. Try the paste box instead.");
          return;
        }
        var res = addDocument(f.name, text);
        if (res.ok){ renderDocList(container); updateKbCount(container); flash(container, "Added “" + f.name + "” (" + res.doc.chunks.length + " sections). I can now answer from it."); }
      }).catch(function(){ flash(container, "Couldn't read “" + f.name + "”. Try the paste box."); });
    });
  }
  function flash(container, msg){
    var el = container.querySelector("#kbFlash");
    if (!el){ el = document.createElement("div"); el.id = "kbFlash"; el.className = "kb-flash"; var b = container.querySelector("#kbBody"); if (b) b.insertBefore(el, b.firstChild); }
    // ensure kb open
    var body = container.querySelector("#kbBody"), chev = container.querySelector("#kbChev");
    if (body && body.style.display === "none"){ body.style.display = "block"; if (chev) chev.textContent = "▾"; }
    if (el) { el.textContent = msg; el.style.opacity = "1"; }
  }
  function renderDocList(container){
    var list = container.querySelector("#docList"); if (!list) return;
    if (!userDocs.length){ list.innerHTML = '<div style="font-size:var(--fs-xs);color:var(--ink-3);margin-top:10px">No documents yet — the assistant currently uses the built-in Ind AS 115 content.</div>'; return; }
    list.innerHTML = userDocs.map(function(d){
      return '<div class="doc-chip"><span>📄</span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(d.name) + '</span><span style="color:var(--ink-3)">' + d.chunks.length + ' §</span><span class="rm" data-rm="' + d.id + '" title="Remove">✕</span></div>';
    }).join("");
    Array.prototype.slice.call(list.querySelectorAll("[data-rm]")).forEach(function(x){
      x.addEventListener("click", function(){ removeDocument(x.getAttribute("data-rm")); renderDocList(container); updateKbCount(container); });
    });
  }
  function updateKbCount(container){
    var c = container.querySelector("#kbCount"); if (c) c.textContent = userDocs.length ? "· " + userDocs.length : "";
  }

  /* ---------- full page ---------- */
  function renderPage(view){
    view.innerHTML =
      '<a class="back-index" href="#/">← Back to index</a>' +
      '<div class="chapter-head"><div class="step-chip">🤖 Ask @professorSK</div><h1>Your Ind AS 115 assistant</h1>' +
      '<p class="lead">Ask a question in plain English instead of hunting through panels. I answer from the whole standard, all 67 worked examples, and any document you add — every answer links back to the full text. Runs entirely on your device.</p></div>' +
      '<div class="assistant-page" id="assistantPage"></div>';
    mountChat(view.querySelector("#assistantPage"), false);
  }

  /* ---------- drawer + launcher ---------- */
  function mountLauncher(){
    if (document.getElementById("assistantFab")) return;
    var fab = document.createElement("button");
    fab.id = "assistantFab"; fab.className = "assistant-fab"; fab.setAttribute("aria-label","Ask @professorSK");
    fab.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.6-.8L3 21l1.9-5.3A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z"/></svg>';
    fab.addEventListener("click", openDrawer);
    document.body.appendChild(fab);

    var scrim = document.createElement("div"); scrim.id = "assistantScrim"; scrim.className = "assistant-scrim";
    scrim.addEventListener("click", closeDrawer); document.body.appendChild(scrim);

    drawerEl = document.createElement("aside"); drawerEl.id = "assistantDrawer"; drawerEl.className = "assistant-drawer";
    drawerEl.innerHTML =
      '<div class="chat-head"><div class="chat-av lg">SK</div><div style="flex:1"><h3 style="margin:0;font-size:var(--fs-md)">Ask @professorSK</h3><small style="color:var(--ink-2)">Ind AS 115 assistant · on-device</small></div>' +
      '<button class="btn ghost sm" id="drawerFull" title="Open full page">⤢</button>' +
      '<button class="btn ghost icon" id="drawerClose" aria-label="Close">✕</button></div>' +
      '<div class="drawer-host" id="drawerHost"></div>';
    document.body.appendChild(drawerEl);
    drawerEl.querySelector("#drawerClose").addEventListener("click", closeDrawer);
    drawerEl.querySelector("#drawerFull").addEventListener("click", function(){ closeDrawer(); location.hash = "#/assistant"; });
  }
  function openDrawer(){
    if (!drawerEl) mountLauncher();
    document.body.classList.add("assistant-open");
    mountChat(drawerEl.querySelector("#drawerHost"), true);
    setTimeout(function(){ var i = drawerEl.querySelector("#chatInput"); if (i) i.focus(); }, 120);
  }
  function closeDrawer(){ document.body.classList.remove("assistant-open"); }

  // hide the FAB when already on the assistant page
  function syncFab(){
    var fab = document.getElementById("assistantFab"); if (!fab) return;
    fab.classList.toggle("hidden", (location.hash || "").indexOf("/assistant") > -1);
  }

  function init(){
    loadDocs(); rebuildCorpus(); mountLauncher(); syncFab();
    window.addEventListener("hashchange", syncFab);
  }

  return { init: init, renderPage: renderPage, open: openDrawer, close: closeDrawer,
           // test/util hooks
           answer: answer, addDocument: addDocument, removeDocument: removeDocument,
           extractFile: extractFile, _corpusSize: function(){ return corpus.length; }, _docs: function(){ return userDocs; } };
})();
