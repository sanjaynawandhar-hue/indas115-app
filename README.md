# Ind AS 115 — Revenue from Contracts with Customers
### @professorSK · Reference & Learning web app

A complete, interactive reference and learning app for **Ind AS 115** (which mirrors
IFRS 15). No build step, no dependencies — plain HTML/CSS/JS.

## Run it
- **Double-click `index.html`** — it opens in your browser and works from `file://`
  (classic scripts, no fetch/modules).
- Or serve the folder over HTTP if you prefer: `py -m http.server 8123` then open
  `http://localhost:8123`.

## What's inside
| View | Route | File that powers it |
|------|-------|---------------------|
| Home / index (landing) | `#/` | `js/app.js` → `renderHome` |
| The 5 steps | `#/step/step-1` … `step-5` | `js/content.js` (`SK.content.steps`) |
| Application topics | `#/topic/<id>` | `js/content.js` (`SK.content.topics`) |
| Examples library | `#/examples` (`#/examples/ex-49` deep-links) | `js/examples.js` (`SK.examples`) |
| **Ask @professorSK (assistant)** | `#/assistant` + floating chat button on every page | `js/assistant.js` (`SK.assistant`) |
| 5-Step wizard | `#/wizard` | `js/app.js` |
| Decision trees | `#/trees`, `#/tree/<id>` | `js/data-extra.js` (`SK.trees`) |
| Practice mode | `#/practice` | `js/data-extra.js` (`SK.questions`) |
| Disclosure checklist | `#/disclosure` | `js/data-extra.js` (`SK.disclosure`) |
| Global search | `#/search/<q>` or the sidebar box (press `/`) | `js/app.js` |

## The assistant ("Ask @professorSK")
A chat that answers Ind AS 115 questions in plain English so you don't have to
hunt through panels. Open it from the floating chat button (bottom-right, on any
page) or the `#/assistant` page.

- **How it works:** an on-device retrieval engine (TF-IDF + BM25-style term
  saturation, light plural stemming, domain synonyms) searches the whole corpus —
  every step, topic, all 67 examples, the practice bank — and any documents you
  add. Answers show the key passage, paragraph citations, and one-click **"Open
  full section"** links. **No backend, no API key — nothing leaves the browser.**
- **Teach it your documents:** in the "Knowledge sources" panel, drop a file or
  click to upload. Text is extracted **in-browser** — `.txt/.md/.csv/.html` read
  directly; **PDF** and **Word `.docx`** are decoded using the browser's built-in
  decompression (no libraries); or use "Paste text" for anything else. The text is
  chunked, indexed, persisted locally (`localStorage` key `sk-userdocs`) and used
  in answers. Distinctive content in your docs ranks first; the standard stays on
  top for general conceptual questions. Remove a source anytime via its ✕.
- **Not generative:** it retrieves and cites real passages rather than composing
  free-form prose — deliberate, for a reference tool where traceability matters. A
  generative Claude-API mode (RAG over the same retrieval) could be layered on
  later; it would need the user's own API key and network access.

## Design & branding
- All colour/type/spacing lives in **`css/tokens.css`**. Change the `--brand-*`
  seed values at the top to re-skin the entire app (light + dark) in one place.
- Light and dark mode both fully styled; toggle in the top bar (persists per browser).

## The verification system (important)
This is a learning/reference tool, **not** a substitute for the notified standard.
- Paragraph numbers and illustrative amounts are given so you can trace them back,
  but anything numeric or citation-specific is marked with an amber **Verify** flag.
- Toggle **Verify mode** (top bar) to outline every flagged item on the page.
- Always confirm against the bare Ind AS 115 text (Companies (Indian Accounting
  Standards) Rules) before relying on content for an engagement.

## Extending the content
It's all data-driven — no rendering code to touch:
- **Add an illustrative example:** append an object to `SK.examples` in
  `js/examples.js` (schema documented at the top of the file). Tag it with `step`
  and `topics` and it automatically appears in the library, search, and the relevant
  chapter's "worked examples" box.
- **Add a practice question:** append to `SK.questions` in `js/data-extra.js`.
- **Add/adjust a chapter section:** edit `SK.content.steps` / `SK.content.topics`
  in `js/content.js`. Set `verify: true` on any section to flag it.
- **Add a disclosure item or decision-tree node:** edit `SK.disclosure` / `SK.trees`
  in `js/data-extra.js`.
