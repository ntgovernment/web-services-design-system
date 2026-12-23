---
name: content-nester
displayName: Content Nester
namespace: ntg
description: Renders another selected asset's own content inline on the current page -- the DXP equivalent of classic Matrix's "Nested Content" component, which new Content Pages have no built-in replacement for.
_specVersion: 1
version: 0.1.1
type: edge
mainFunction: main
icon:
  id: layers
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: asset
        type: string
        format: matrix-asset-uri
        required: false
        default: null
        title: Asset to nest
        description: The picked asset's content renders here. Blank shows nothing.
        confidence: evidenced
        evidence: user
        notes: |
          No `matrixAssetTypes` restriction -- per direct user request ("should have a single option to pick any asset"), any asset type can be picked. In practice only asset types that carry a non-empty `contents` field from `fns.resolveUri()` produce visible output; see assumption 1 for exactly which types were live-confirmed to do so.
previews:
  default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/default.data.json
  empty-contents:
    functionData:
      main:
        inputData:
          type: json
          data:
            asset: 'matrix-asset://ntg/9002'
  no-asset-selected:
    functionData:
      main:
        inputData:
          type: json
          data: {}
mockedUris:
  matrix-asset://ntg/9001:
    type: file
    path: previews/mocks/bodycopy-9001.json
  matrix-asset://ntg/9002:
    type: file
    path: previews/mocks/content-page-9002.json
_specAssumptions:
  - ref: 1
    subject: functions.main.input.asset (what "content" resolves to, and via which mechanism)
    assumed: |
      Direct user request: build a DXP equivalent of classic Matrix's "Nested Content" component (user provided the official Squiz Help Center PDF documenting it: pick an asset, its content renders inline; classic version also supports Paint Layout overrides, dynamic GET-param asset switching, and `%nested_*%`/`%list_current_*%`/`%nested_get_*%`/`%nested_post_*%` keyword substitution). None of those classic-Matrix-specific mechanisms carry over to the DXP edge-component model -- Squiz keyword substitution is already confirmed, repeatedly, not to run inside an edge component's own returned HTML output (see `card`/`breadcrumb`/`global-alert`'s own spec history), and Content Pages have no Paint Layout concept at all (they're component-assembled, not classic-print-rendered). This component intentionally does not attempt to replicate those parts -- it only replicates the core capability: render another picked asset's content inline.

      "Content" was confirmed, this session, via `dxp-inspector` live-tested against a real Squiz DXP backend (tenant `dxp-ntgov-web`), to mean the `contents` field `fns.resolveUri()` returns as part of its normal `MatrixAssetSchema`-shaped response -- NOT something requiring a separate API call or a metadata field guess. Two real assets were tested:
      - A `type: "page_content"` (Content Page) asset -- `contents` came back `""` (empty). Expected: Content Pages are component-assembled at render time, with no legacy raw-body storage to return.
      - A `type: "bodycopy"` (Bodycopy) asset, named "Page Contents", the child asset that holds a classic Standard Page's actual WYSIWYG body -- `contents` came back `""` on the first test (the asset had no body content saved yet), then came back populated with real HTML (`"Test data"` wrapped in markup) after the user added body text to it and re-tested. This is conclusive: `contents` is a real, working field for asset types that store raw body content (confirmed for `bodycopy`), and empty simply means "this particular asset has no body content," not "the field doesn't work."

      `fns.resolveMatrixAssetById`/`fns.resolveMatrixAssetByUrl` were also tested in the same session (with `attributes: ["contents", "metadata"]` requested) and remain confirmed unreliable on this tenant, consistent with this project's existing findings elsewhere -- both returned only a bare handful of fields (`id`/`type`/`name`/`status`/dates), never `metadata` or `contents`, and `resolveMatrixAssetByUrl` outright failed on one call ("Unable to resolve matrix asset from url"). Neither is used by this component; `fns.resolveUri()` is the only resolution path.

      A secondary mechanism was also explored and confirmed technically viable, but NOT used: a raw server-side `fetch()` of a real page's public URL succeeded (`status: 200`, real HTML body) when tested from inside a real deployed edge component (via a temporary `dxp-inspector` addition), even though the exact same URL returned HTTP 403 ("Just a moment...", a Cloudflare bot-challenge page) when fetched from an external sandbox/CLI -- confirming Cloudflare's protection is scoped to non-Squiz origins, not to the DXP edge runtime itself. This was abandoned as the primary mechanism once `contents` was confirmed working, since fetch-and-extract would require fragile regex/string-based HTML-region extraction (no DOM parser available in this runtime) and risks duplicating the nested page's own header/footer chrome -- `contents` avoids both problems entirely, returning just the body fragment directly.
    alternatives: [Fetch the picked asset's public URL server-side and extract a content region from the returned HTML (rejected as the primary mechanism once `contents` was confirmed working -- more fragile, duplicate-chrome risk, no DOM parser in this runtime; kept as a documented, technically-confirmed fallback path if a future asset type's `contents` turns out empty); Restrict `asset` to `matrixAssetTypes: ["bodycopy"]` only, since that's the one type confirmed to populate `contents` (rejected -- the user explicitly asked for "pick any asset," and restricting now would be guessing at which other types might also work; an editor picking an asset whose `contents` is empty simply sees nothing render, a safe, non-broken degradation, so there's no correctness cost to leaving it unrestricted)]
    reason: Direct user request, investigated live against a real Squiz DXP backend via `dxp-inspector` (both the existing `resolveUri`/`resolveMatrixAssetById`/`resolveMatrixAssetByUrl` probes and a new raw-`fetch()` test added specifically for this investigation) rather than guessed from documentation alone -- this project's established pattern for resolving genuinely uncertain platform questions.
    impact: Works today for Bodycopy assets (the classic Standard Page body-content type) with saved content, matching the user's original use case ("old Standard Pages have that option"). Whether other asset types (e.g. a Standard Page container itself, as opposed to its Bodycopy child) also populate `contents` is not yet tested -- if a picked asset's `contents` comes back empty, the component renders nothing, a safe default rather than an error. `dxp-inspector` (v0.1.31) permanently gained a `fetchUrlArg`/`fetchTest` debug field from this investigation, useful for any future "can this edge runtime reach URL X" question.
  - ref: 2
    subject: functions.main (icon.id, real deploy failure)
    assumed: |
      First deploy attempt failed validation: `icon.id: "stacks"` isn't a real value -- the live Squiz DXP `icon.id` enum (`DxComponentIcons.json`, read directly from the installed `@squiz/dxp-cli-next` package's `@squiz/dx-json-schema-lib` dependency, ~2,238 entries, a Material Symbols-derived icon set) has no `"stacks"` entry at all. Searched that real enum for nesting/layering-adjacent names and found `layers` (also `content_copy`/`copy_all`/`folder_copy`/`stacked_bar_chart`/`stacked_line_chart` as less-fitting alternatives) -- confirmed present in the enum, unlike the original guess.
    alternatives: [content_copy / copy_all / folder_copy (rejected -- read as "duplicate this asset," not "nest this asset's content here"); stacked_bar_chart / stacked_line_chart (rejected -- chart-specific, wrong domain entirely)]
    reason: A real deploy failure citing the exact invalid value and the schema's own enum name (`#/icon/id`) -- checked against the live enum directly rather than guessing a second icon name blind.
    impact: Purely cosmetic (which icon shows next to the component in the Matrix/DXP asset picker) -- no behavioural change. Serves as a reminder for any future new component in this project: `icon.id` must be verified against the real enum (e.g. by grepping the installed `DxComponentIcons.json`), not guessed from a plausible-sounding name, since this project's local schema copies have already been shown (see `banner.spec.md` assumption 16) to sometimes lag behind what the live platform actually enforces.
---

# Content Nester

## 1. Purpose
Renders another selected asset's own content inline on the current page -- the DXP-edge equivalent of classic Matrix's "Nested Content" component (see assumption 1 for the official feature this replaces, and which parts of it don't carry over). Typical use: nesting a classic Standard Page's body content (its "Page Contents" Bodycopy asset) into a new Content Page, since Content Pages have no native nested-content mechanism of their own.

## 2. Inputs
Single function (`main`), one input.

- `asset` (string, `format: matrix-asset-uri`, optional, no `matrixAssetTypes` restriction) -- the asset whose `contents` (from `fns.resolveUri()`) renders inline. Blank, unresolvable, or an asset with empty `contents` all render nothing -- see assumption 1.

## 3. Structure and markup
```
div[data-component="content-nester"]
  {asset's resolved `contents`, rendered as raw HTML}
```

Only one region -- no title, no wrapper chrome beyond the component root. The rendered content is whatever HTML the picked asset's `contents` field contains (arbitrary paragraphs/headings/lists/links from the classic Matrix WYSIWYG body editor), inserted as-is, matching this project's existing convention for trusted rich-text/WYSIWYG content (e.g. `callout`'s `body` FormattedText field). Not escaped -- the source is Squiz's own CMS body editor, not arbitrary user input.

Resolution:
```
resolveContents(asset, info.fns)
  -> info.fns.resolveUri(asset) -- skipped entirely if asset is blank
  -> unwrap the { ok, data } envelope (same convention as card/document/topic-listing)
  -> read resolved.contents, trimmed
  -> any failure, missing asset, or empty contents -> "" (renders nothing), never throws
```

All dynamic output is the trusted `contents` HTML; there is no other user-facing text this component renders or escapes.

## 4. States and variants
- **Populated:** the picked asset resolves and its `contents` is non-empty -- renders that HTML inline, with baseline paragraph/heading/list spacing restored (this project's global reset zeroes all margins by default; links and list markers already get baseline styling from the project's shared `links`/`lists` CSS with no extra work needed here). See `default` preview.
- **Empty contents:** the picked asset resolves but `contents` is `""` (e.g. a Content Page, which has no legacy raw-body storage) -- renders nothing. See `empty-contents` preview.
- **No asset selected:** `asset` is blank -- renders nothing. See `no-asset-selected` preview.
- **Unresolvable asset:** `asset` is set but `fns.resolveUri()` fails or returns no data -- renders nothing, never throws (same graceful-degradation convention as every other asset-resolving component in this project).

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (`main`) | main.js | resolves `asset` via `fns.resolveUri()`, renders its `contents` field as raw HTML |
| static CSS | content-nester.css | imported via project `entry.js`, not referenced in manifest; restores paragraph/heading/list spacing the project's global reset otherwise zeroes out |
| preview `default` | previews/default.data.json | uses the existing `matrix-asset://ntg/9001` Bodycopy mock with real-shaped placeholder `contents` HTML |
| preview `empty-contents` | inline | `asset` resolves to a Content Page mock with `contents: ""` -- renders nothing |
| preview `no-asset-selected` | inline | `asset` omitted entirely -- renders nothing |
| mocked URI | previews/mocks/bodycopy-9001.json | schema-conformant Bodycopy asset mock, `type: "bodycopy"`, populated `contents` |
| mocked URI | previews/mocks/content-page-9002.json | schema-conformant Content Page asset mock, `type: "page_content"`, `contents: ""` |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **Which asset types populate `contents` beyond Bodycopy** -- only `bodycopy` (with saved body content) has been live-confirmed to return non-empty `contents`; a `page_content` (Content Page) asset was live-confirmed to return empty `contents` (expected, not a bug). Classic Standard Page container assets themselves (as opposed to their Bodycopy children), and other classic asset types, have not been tested. See `_specAssumptions` ref 1. Since an empty `contents` degrades to "renders nothing" rather than an error, this is safe to leave unconfirmed -- editors simply need to pick the Bodycopy child (typically named "Page Contents") under a Standard Page, not the page container itself, until/unless further testing shows the container also works.

## 7. Design tokens
- Text colour, font family: inherited from the surrounding page (no colour/font overrides in this component -- nested content should read as part of the current page, not a distinctly-styled block).
- Spacing: `var(--sp-md)` (paragraph/list bottom margin), `var(--sp-sm)` (heading bottom margin) -- restoring vertical rhythm the project's global `*:not(dialog) { margin: 0; }` reset otherwise removes. No other component-specific CSS -- links (`a`) and lists (`ul`/`ol`) already get full baseline styling from `src/css-components/links`/`src/css-components/lists`, which apply to bare elements project-wide with no class needed.

## 8. Accessibility
- No heading level is imposed by this component itself -- whatever heading levels exist in the nested `contents` HTML render as-authored. Editors nesting content should check the resulting heading hierarchy makes sense in the context of the page it's nested into (the classic Matrix WYSIWYG editor doesn't know what page it'll end up nested inside).
- `contents` is inserted as raw, trusted HTML (same trust model as `callout`'s FormattedText `body`) -- authors are responsible for producing valid, accessible markup via the Matrix WYSIWYG editor; this component performs no sanitisation or validation of it.
- No interactive elements are added by this component itself -- any links/buttons come from the nested content's own markup and keep their native semantics.

## 9. Source evidence
- **Official Squiz Help Center documentation** ("Nested content component" PDF, provided directly by the user): describes the classic Matrix 5 component this replaces -- asset picker, Paint Layout override options (Raw / default / arbitrary), Dynamic Options (GET-param-driven asset switching), Additional GET Parameters, and four keyword-substitution families (`%nested_*%`, `%globals_*%`, `%list_current_*%`, `%nested_get_*%`/`%nested_post_*%`). Directly informed the decision to replicate only the core "render another asset's content inline" capability -- the rest depends on classic Matrix's Print/Paint-Layout rendering pipeline and keyword-substitution engine, neither of which the DXP edge-component model exposes. See assumption 1.
- **Live `dxp-inspector` testing against the real `dxp-ntgov-web` Squiz DXP backend, this conversation:** three rounds of testing, each reported directly by the user:
  1. `resolveUri()` on a `page_content` (Content Page) asset (`1633217`, "DCDD annual report") -- `contents: ""`.
  2. `resolveUri()`/`resolveMatrixAssetById()`/`resolveMatrixAssetByUrl()` on a `bodycopy` asset (`1633813`, "Page Contents", child of a real Standard Page) -- `contents: ""` (asset had no body content saved yet); `resolveMatrixAssetById`/`resolveMatrixAssetByUrl` returned only bare fields, no `metadata`/`contents`, confirming them unreliable here (matching this project's existing findings for other components).
  3. Same `bodycopy` asset re-tested after the user added real body text to it -- `resolveUri()`'s `contents` came back populated with real HTML. Conclusive confirmation `contents` is a working, populated field for this asset type.
  - A fourth test, added specifically for this investigation (a temporary `fetchUrlArg`/`fetchTest` field added to `dxp-inspector`, v0.1.31), confirmed a raw server-side `fetch()` of a real page's public URL succeeds (`status: 200`) from inside the real deployed edge runtime, despite the same URL being blocked (HTTP 403, Cloudflare bot-challenge) when fetched from an external sandbox. Documented as a viable fallback mechanism, not used as the primary path -- see assumption 1.
