# Training section

Hidden behind the "Training" button in the site footer. Static files only (GitHub Pages).

## Add a module (N)
1. Copy `_template.html` to `mN.html`; set `data-module="N"`.
2. Add an entry to `modules.js` under `modules:` (`id`, `subject`, `short`, `shortSub`, `title`, `subtitle`, `objectives`, and optionally `summary`, `mistakes`, `pages`, `file`, `source`). `subject` must match an id in `TRAINING.subjects` (add a new subject there for a new course); `short`/`shortSub` are the labels shown in the on-page module map and pager. Drop the PDF in `modules/module-N.pdf` and set `file`/`pages`, or omit both if the module has no PDF (set `source` instead to credit where the content came from).
3. Widgets: add `<div class="widget" data-w="name" data-title="...">` and register `Widgets.name = (body, UI) => {...}` in `wN.js` (see `w1.js`).
4. After every `<div class="formula">`, add a `<dl class="vars">` with one `<div><dt>symbol</dt><dd>plain meaning <span class="ex">example</span></dd></div>` per symbol. In lesson view, these explanations open on demand so the main reading flow stays skimmable; glossary and search still read the full definitions.
5. Glossary, search, cheat sheets and the final quiz read the lesson files at runtime, so they update automatically (formulas, `.vars` blocks and `.check` quizzes are what they harvest). The landing page groups modules by `subject` automatically too.

## Gotchas
- Use ASCII HTML entities (`&Sigma;`, `&approx;`) for symbols; never pipe non-ASCII text through PowerShell.
- Preview via `python -m http.server` from the repo root (file:// breaks the fetch-based pages).
- Keep SVG text at font-size 12+ in viewBox units, dark on light.
