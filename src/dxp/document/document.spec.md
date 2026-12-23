---
name: document
displayName: Document
namespace: ntg
description: One or more downloadable/viewable document cards -- file-type icon, title link, and format/size metadata, generated from selected Squiz File assets and/or a picked parent/folder asset.
_specVersion: 1
version: 0.3.5
type: edge
mainFunction: main
icon:
  id: description
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: assets
        type: array
        format: null
        required: true
        default: []
        title: Documents
        description: Select one or more files to link to.
        confidence: evidenced
        evidence: user
        notes: |
          Changed from a single `asset` field (0.2.0) to an array, so an editor can select multiple documents in one component instead of adding several component instances -- see assumption 4. Each item is `format: matrix-asset-uri`, restricted via `matrixAssetTypes` to the full set of document-format codes confirmed in Squiz's own authoritative asset-type enum; see assumption 2 for the two rounds of live-test correction this went through.
      - key: parentAsset
        type: string
        format: matrix-asset-uri
        required: false
        default: null
        title: Parent / folder
        description: Or select a folder or parent asset to include all of its children as documents.
        confidence: evidenced
        evidence: user
        notes: |
          No `default` key in the manifest itself (revision 0.3.4) -- an empty-string default on an optional matrix-asset-uri field fails Page Builder's own format validation (a "Must match format \"matrix-asset-uri\"" error surfaced on `card`'s identical `parentAsset` field, same root cause, fixed identically here). `main.js` still defaults it to `""` at the JS level via destructuring, unaffected.
          Single field, `matrixAssetTypes: ["folder","pageStandard","pageContent"]` -- reliably restricts the picker on a single (non-array) field, unlike `assets`. Its children are resolved via a Squiz Matrix Asset Listing configured as a JSON feed (a plain fetch(), not info.fns -- see assumption 7), then re-resolved through the exact same resolveAsset()/renderDocument() path as an individually-picked asset. Same mechanism as `card`'s own `parentAsset` field and `image-gallery`'s `imageFolder` field.
      - key: download
        type: boolean
        format: null
        required: false
        default: false
        title: Force download
        description: Prompts a file download instead of navigation.
        confidence: evidenced
        evidence: user
        notes: Applies to every rendered document link uniformly. The one remaining manually-set field -- a genuine display/behaviour toggle, not a "detail" of any one document, so it wasn't affected by the asset-derived-details request. `ariaLabel`/`target`/`rel` (present in 0.2.0) were dropped entirely per explicit user request -- see assumption 5.
previews:
  default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/default.data.json
  single:
    functionData:
      main:
        inputData:
          type: file
          path: previews/single.data.json
  without-description:
    functionData:
      main:
        inputData:
          type: file
          path: previews/without-description.data.json
  pdf:
    functionData:
      main:
        inputData:
          type: file
          path: previews/pdf.data.json
  xlsx:
    functionData:
      main:
        inputData:
          type: file
          path: previews/xlsx.data.json
  pptx:
    functionData:
      main:
        inputData:
          type: file
          path: previews/pptx.data.json
_specAssumptions:
  - ref: 1
    subject: functions.main.input (asset-based selection, this revision 0.2.0 -- supersedes the original plain-URL design)
    assumed: |
      SUPERSEDED this revision. The original design (title/href/fileType/fileSize typed in manually, no Squiz asset resolution -- see the superseded reasoning below) is replaced with a single `asset` field (`format: matrix-asset-uri`, Asset-Tree-only, restricted to File-type assets). `title`/`href`/`fileType`/`fileSize` are now all derived from the resolved asset at render time via `info.fns.resolveUri`, the same confirmed-working mechanism `card` uses (see `card.spec.md` assumption 4 for the envelope-unwrapping detail reused verbatim here). The `metadata` override field (a manual replacement for the auto-generated "TYPE | SIZE" line) is dropped entirely -- once the line is asset-derived, a manual override field contradicts the point of the redesign.

      Original reasoning (now superseded, kept for history): `href` was a literal URL string, not a `matrix-asset-uri`-format asset picker field -- this component did not resolve a Squiz asset at all; the content author supplied title/href/fileType/fileSize directly, faithfully matching the original React reference component's own plain-string prop table.
    alternatives: [Keep manual entry (rejected -- explicit user request to switch to Asset-Tree selection, matching this project's `card`/`image-gallery`/`topic-listing` architecture); keep a manual `metadata` override alongside the derived line (rejected -- redundant once the line is asset-derived, and contradicts "keep it clean" instruction to minimise fields/help text)]
    reason: Explicit user request, with a reference screenshot of a legacy Matrix/JS template's asset-attribute variable names (`asset_type_code`, `asset_url`, `asset_attribute_title`, `asset_file_size_readable`, etc.) as the intended source of "document details."
    impact: Content editors now pick a file from the Asset Tree instead of typing a URL and manually re-entering its title/type/size -- consistent with every other asset-driven component in this project, and impossible to get out of sync with the actual file. See ref 2-5 for how this design was further corrected/expanded in 0.3.0 after live testing.
  - ref: 2
    subject: functions.main.input.assets (matrixAssetTypes type codes, this revision 0.3.1 -- corrects 0.3.0)
    assumed: |
      The Asset Tree picker is restricted to `["file", "pdfFile", "pdf", "docx", "wordDoc", "xlsx", "excelDoc", "pptx", "powerpointDoc"]` -- every document-format-relevant code confirmed present in the authoritative `matrixAssetEnum` from Squiz's own `DxContentMetaSchema.json` (located this revision via `gh api` code search across GitHub, since `@squiz/dxp-cli-next` -- which contains this same file -- isn't installed on this machine; found real copies vendored in two other orgs' public repos, including one in `ntgovernment`'s own `ai-knowledge-base` repo). This is a complete enum listing every valid Squiz Matrix asset type, not a guess -- confirmed real codes for word/excel/powerpoint include BOTH a modern-format code (`docx`/`xlsx`/`pptx`) and a separate legacy/generic "Doc" code (`wordDoc`/`excelDoc`/`powerpointDoc`), and PDF has both `pdfFile` and a separate bare `pdf`. All are included since it's unknown which Squiz actually assigns to real uploaded files on this instance.

      0.3.0's `["file", "pdfFile"]` was still too narrow -- user reported it let them pick *any* asset in the tree, not just files, which doesn't match either code being simply "not restrictive enough" (both are valid, narrow codes) -- more likely the underlying platform behaviour is that an incomplete/partial `matrixAssetTypes` list doesn't filter at all in this Squiz instance/version, rather than filtering down to just the listed codes. Using the complete, authoritative list is the most defensible fix regardless of which explanation is correct.
    alternatives: [Keep guessing individual codes one at a time based on live-test feedback (rejected -- slow, and each failed guess is a full deploy-test-report cycle; the authoritative enum removes the guessing entirely); restrict to only `file` (the broadest catch-all) and drop the rest (rejected -- doesn't address the user's specific request to explicitly cover "word, excel, powerpoint, pdf")]
    reason: Direct user report from live Squiz testing, both after 0.2.0 ("I cannot pick any assets") and after 0.3.0 ("I can pick any asset, it should be restricted... refer to official guide for checking") -- the second report explicitly asked for the authoritative source to be checked rather than guessed again.
    impact: This is now sourced from Squiz's own real schema enum, not inference -- the highest-confidence version of this field so far. If the Asset Tree still shows non-document assets after this, that would point to the "incomplete list doesn't filter at all" platform-behaviour theory above rather than a wrong-code problem, which would need a different fix (e.g. confirming with Squiz support whether matrixAssetTypes enforcement has version-specific behaviour).
  - ref: 3
    subject: functions.main (resolveUri response fields for a File asset: attributes.file_size_readable, metadata['page-description'], fileType)
    assumed: |
      `title`/`href` are read from `resolved.name`/`resolved.url` -- the same two fields already confirmed present on every resolved asset via `card`'s live-tested usage, so these two are high-confidence, not a guess. `fileType` is deliberately NOT read from any field -- it's derived from the resolved `url`'s own file extension (e.g. `.pdf` -> `pdf`), reliable regardless of what a type-code field is actually called. `fileSize` is read from `resolved.attributes.file_size_readable` (unchanged from 0.3.0). `description` is now read from `resolved.metadata['page-description']` (first array value, via the same `firstMetadataValue` helper `card` uses for its own metadata fields) -- corrected this revision per explicit user instruction, replacing 0.3.0's `resolved.attributes.description` guess, which was wrong.
    alternatives: [Keep description under `attributes.description` (0.3.0's guess, explicitly corrected by the user this revision -- rejected); guess a different metadata key name for description (rejected -- the user named the exact field, `page-description`, directly, so no guessing was needed here unlike file size)]
    reason: Explicit user correction: "description should be get from page-description metadata field."
    impact: Description should now populate correctly wherever a resolved File asset has a `page-description` metadata field set. `file_size_readable`'s location remains an unconfirmed guess (the user did not correct it this revision) -- if it turns out to also live under `metadata` rather than `attributes`, the same kind of correction would apply there too.
  - ref: 4
    subject: functions.main.input (assets array, this revision 0.3.0 -- corrects 0.2.0's single asset field)
    assumed: "`asset` (a single `matrix-asset-uri` string) changed to `assets` (an array of them, default `[]`), so one component instance can render multiple document cards -- one per selected asset, in selection order -- instead of requiring a separate component instance per document. `main.js` resolves every entry in parallel (`Promise.all`) and renders each into its own `.document` card inside a new `.document-list` wrapper; any entry that fails to resolve is silently dropped rather than breaking the others. (The wrapper's layout -- originally a vertical stack -- was corrected to a horizontal grid the following revision; see ref 6.)"
    alternatives: [Keep a single asset per instance (rejected -- explicit user request: \"it should have option to pick more than one assets\"); render multiple documents via nested/repeated component instances instead of an array field on one instance (rejected -- more clicks for the same result, and inconsistent with how `card`/`banner` already handle \"select several, render several\" via one array field)]
    reason: Explicit user request, immediately after the first asset-based revision (0.2.0) was tested live.
    impact: Reused `card`'s exact array-resolution pattern (`Promise.all` + per-item resolve + filter failures), so this is a proven, already-working shape in this project, not new architecture.
  - ref: 5
    subject: functions.main.input (ariaLabel/target/rel removed, this revision 0.3.0)
    assumed: "`ariaLabel` (accessible label override), `target` (link target), and `rel` (link rel) are removed entirely -- no manual entry, and main.js no longer emits `target`/`rel`/`aria-label` attributes on the title link at all. `download` is the only manually-set field left, since it's a behaviour toggle rather than a per-document \"detail.\""
    alternatives: [Keep target/rel as optional manual fields, since they're link behaviour rather than document \"details\" per se (considered, but explicitly rejected by name in the user's own request: \"no need options link target, link rel to manually enter also accessible label override no need\")]
    reason: Explicit, itemised user request.
    impact: Simpler manifest (2 fields total: `assets`, `download`) and simpler main.js (no conditional attribute-string assembly for target/rel/aria-label). Documents always open in the same tab, with no `rel` attribute and no accessible-name override, unless a future revision reintroduces one of these deliberately.
  - ref: 6
    subject: document.css (.document-list layout, this revision 0.3.1 -- corrects 0.3.0's vertical stack)
    assumed: "`.document-list` changed from a vertical flex stack (`flex-direction: column`) to a responsive grid -- 1 column on mobile, 2 on tablet (`min-width: 768px`), 3 on desktop (`min-width: 992px`) -- laying documents out horizontally/side-by-side instead of one per row. The exact breakpoints/gap token (`--sp-xl`) are copied verbatim from `card`'s own `.card-grid`, the established pattern in this project for \"selected items laid out horizontally, responsive down to one column\"."
    alternatives: [A plain single-row flex layout (`display: flex; flex-direction: row`) instead of a responsive grid (rejected -- would either overflow or force every card to shrink uncomfortably narrow once more than 2-3 documents are selected, with no responsive fallback for mobile; the grid pattern is this project's own established, already-proven solution to exactly this problem)]
    reason: Explicit user request: "documents should be list horizontally."
    impact: Matches the visual pattern already used by `card` for its own multi-select grid, rather than introducing a second, different multi-item layout convention into this project.
  - ref: 7
    subject: functions.main (parent/folder auto-expansion added, this revision 0.3.2)
    assumed: |
      A new `parentAsset` field (single matrix-asset-uri, `matrixAssetTypes: ["folder","pageStandard","pageContent"]`) lets an editor pick one parent/folder asset whose children are unioned into `assets`. Mechanism, identical to `card`'s own `parentAsset` field added the same session: `resolveParentChildUris()` parses `parentAsset`'s domain and numeric ID directly out of its own `matrix-asset-uri` (no `info.fns` call needed for this step), fetches `{ASSET_LISTING_BASE_URL}?rootId={id}` (a Squiz Matrix Asset Listing configured, in Matrix, as a JSON feed with a Dynamic Parameter of type "Replacement Root Node" -- both the base URL and the `rootId` param name are hardcoded constants in main.js, not editor-configurable), and extracts only each returned item's `id`. Those IDs are rebuilt into full `matrix-asset://{domain}/{id}` strings and unioned with `assets` (de-duplicated by uri) *before* `resolveAsset()`/`renderDocument()` run -- so a parent-derived child still resolves through the exact same path as an individually-picked asset, and this component's own confirmed `page-description`/`file_size_readable`/url-extension field handling (assumption 1, and the description-field confirmation history above) applies unchanged.
    alternatives: [Map the Asset Listing feed's own {id, name, url, metadata} items directly into document card content, skipping the second resolveUri() round-trip (rejected -- same reasoning as `card`'s ref 8: the feed's metadata keys observed in testing were inconsistent, so relying on it directly risked silently blank fields); Expose the Asset Listing base URL/param name as editor-configurable manifest fields (rejected -- same explicit user decision already established for `asset-children-picker`/`image-gallery`/`card`: hardcode in code, don't surface to the editor)]
    reason: Direct user request to add the same parent/folder picking option already built for `image-gallery` and `card` this session, reusing the exact same confirmed-working Asset Listing JSON feed mechanism.
    impact: Editors can now populate the document list by picking individual files, a parent/folder, or both together (unioned, de-duplicated by uri). If a picked parent/folder contains non-file children (e.g. pages, images), they'll still attempt to resolve and render as a document card -- likely a mostly-empty or oddly-typed card (wrong icon, no real file extension) rather than an error, since nothing in `renderDocument()` currently checks the resolved asset's actual type against `assets`' own `matrixAssetTypes` restriction. Not yet tested against a folder containing a mix of documents and other asset types.
  - ref: 8
    subject: functions.main.input (parentAsset's manifest-level "" default removed, this revision 0.3.4 -- Squiz Page Builder validation bug)
    assumed: |
      `parentAsset` no longer carries `"default": ""` in the manifest -- an empty string fails the `matrix-asset-uri` format validator, and this was the only optional matrix-asset-uri field in this component with an explicit `""` default (required matrix-asset-uri fields elsewhere in this project simply omit `default`). Same bug and same fix as `card.spec.md` assumption 13, where it was first reported (a "Must match format \"matrix-asset-uri\"" error in Page Builder), and identically fixed in `image-gallery.imageFolder` too, since all three fields were copied from the same pattern this session.
    alternatives: [See card.spec.md assumption 13 -- same reasoning applies verbatim]
    reason: Same root cause as `card`'s `parentAsset`, fixed proactively here once diagnosed there, rather than waiting for a separate bug report on this component.
    impact: No functional change to how the field behaves once an editor picks something -- `main.js` already defaults it to `""` at the JS level, unaffected by the manifest-level default's removal.
  - ref: 9
    subject: functions.main (Asset Listing feed swapped for CONTENT_API_URL, this revision 0.3.11)
    assumed: |
      `resolveParentChildUris()` now fetches `{CONTENT_API_URL}?rootId={id}` (a new optional environment variable, `info.env.CONTENT_API_URL`) instead of the previously-hardcoded `ASSET_LISTING_BASE_URL` Asset Listing feed constant. The mechanism is otherwise unchanged: only each returned item's `id` is trusted (rebuilt into a full `matrix-asset://{domain}/{id}` string, re-resolved via `resolveAsset()`/`renderDocument()` exactly as before, per ref 7) -- name/url/metadata from the feed itself are still never used for document content, so this swap carries none of `image-gallery`'s response-shape risk. CONTENT_API_URL is intended to point at a Matrix REST resource configured as an authenticated Content API proxy -- confirmed live-working via `content-api-picker` and already migrated for `image-gallery`/`card`/`side-navigation` in the same batch. No fallback: if the env var is unset, `resolveParentChildUris()` returns `[]`, same as any other resolution failure.
    alternatives: [Keep the Asset Listing feed hardcoded as a fallback when CONTENT_API_URL is unset]
    reason: Direct user instruction to migrate every remaining Asset Listing consumer to the same CONTENT_API_URL mechanism, following the same swap already done for `image-gallery` ("let's replace other component which using asset listing into content api environment variable").
    impact: Whoever configures the DXP environment now needs `CONTENT_API_URL` set for `parentAsset` to have any effect at all -- the previously-hardcoded feed is gone, not kept as a fallback. Since only `id` was ever trusted from the feed, no document-content mapping logic changed.
---

# Document

## 1. Purpose
One or more document cards -- file-type icon, title link, and a "TYPE | SIZE" metadata line, all generated from selected Squiz File assets and/or every child of a picked parent/folder asset, plus an optional description also read from each asset. See assumption 1 for the switch from manual entry to Asset-Tree selection, assumption 4 for multi-select, and assumption 7 for parent/folder auto-expansion.

## 2. Inputs
Single function (`main`), three inputs. Full structured form in frontmatter `functions[0].input`; see assumptions 1-7 for the asset-resolution design and its unconfirmed fields.

Behavioural rules:
- Every entry in `assets`, plus every child of `parentAsset` (if set), is resolved and rendered as its own document card, inside one `.document-list` wrapper -- the two sources are unioned and de-duplicated by uri before rendering. See assumption 7.
- The metadata line is auto-generated as `"{fileType uppercased} | {fileSize}"` from each resolved asset, omitting either half if blank.
- The description paragraph renders only when the resolved asset's `attributes.description` is non-empty.
- `download`, when true, is added to every rendered title link.
- An asset that fails to resolve is silently skipped -- it contributes no card, rather than breaking the others or throwing.

## 3. Structure and markup
Before any card renders, `resolveCombinedAssets(assets, parentAsset, contentApiUrl)` unions the two input fields into one list:
```
resolveCombinedAssets(assets, parentAsset, contentApiUrl)
  -> resolveParentChildUris(parentAsset, contentApiUrl):
       -> parse domain + numeric id out of parentAsset's own matrix-asset-uri (no info.fns call)
       -> fetch(`${contentApiUrl}?rootId=${id}`) -- contentApiUrl is info.env.CONTENT_API_URL, plain fetch(), not info.fns
       -> extract only each returned item's `id`, rebuild as matrix-asset://{domain}/{id}
       -> any failure (no parentAsset, env var unset, bad uri, network error, non-array response) -> zero uris, never throws
  -> concatenate assets + parentChildUris, de-duplicated by uri
```
```
div.document-list                            (one per render call, always present even for a single document -- responsive grid, 1/2/3 columns, see assumption 6)
  -- repeated once per resolved asset in the combined list, in order --
  div.document
    div.document__header
      div.document__icon-wrapper
        div.document__icon
          i[class~="fa-file-*"]                (Font Awesome classic/thin, aria-hidden; icon choice by fileType, derived from the resolved url's extension)
      div.document__meta
        a.document__title[href]                {resolved asset name} (download applied when true)
        span.document__info                    auto-generated "{FILE_TYPE} | {fileSize}"
    p.document__description                    {resolved asset's attributes.description} (omitted entirely if absent)
```

All dynamic text and attributes are HTML-escaped in the renderer. No field in this component is `data-sq-field`-tagged/inline-editable any more -- every visible value (title, metadata line, description) is derived from the selected asset(s), not authored directly in Page Builder.

## 4. States and variants
- **Default:** multiple assets selected. See `default` preview.
- **Single document:** one asset selected -- the `.document-list` wrapper still renders, with one card inside it. See `single` preview.
- **Without description:** the resolved asset has no `attributes.description` set -- the description paragraph is not rendered at all (not an empty element).
- **File types:** the icon is chosen from the resolved asset url's own file extension (`pdf`/`doc`/`docx`/`ppt`/`pptx`/`xls`/`xlsx` map to distinct icons; anything else falls back to a generic file icon). See the `pdf`/`xlsx`/`pptx` previews.
- **Unresolvable asset:** an asset that fails to resolve is dropped from the list; the other, resolvable assets still render normally.
- **Parent/folder set, `assets` empty:** every child of the picked parent/folder becomes a document card. See assumption 7.
- **Both `parentAsset` and `assets` set:** union of both, de-duplicated by uri.
- **`parentAsset` set but the Asset Listing feed fails, or the parent has no children:** contributes zero additional cards, same graceful degradation as an unresolvable `assets` entry.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (`main`) | main.js | first combines `assets` with `parentAsset`'s children (via `resolveCombinedAssets()` -- the latter fetched from a Matrix Asset Listing JSON feed, not `info.fns`), then resolves every entry via `info.fns.resolveUri`, deriving title/href/fileType/fileSize/description from each |
| static CSS | document.css | imported via project `entry.js`, not referenced in manifest; `.document-list` (responsive grid, matching `card`'s own breakpoints) + `.document` |
| preview `default` | previews/default.data.json + previews/mocks/document-400{1-4}.json | four documents, one of every supported file type |
| preview `single` | previews/single.data.json + previews/mocks/document-4001.json | one document, with a description |
| preview `without-description` | previews/without-description.data.json + previews/mocks/document-4002.json | resolved asset has no description attribute |
| preview `pdf` | previews/pdf.data.json + previews/mocks/document-4003.json | .pdf url |
| preview `xlsx` | previews/xlsx.data.json + previews/mocks/document-4002.json | .xlsx url |
| preview `pptx` | previews/pptx.data.json + previews/mocks/document-4004.json | .pptx url |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **`resolved.attributes.file_size_readable`** -- best-effort field name/location for the file-size half of the metadata line; not confirmed against a real resolved File asset (unlike `description`, which the user has now directly confirmed lives at `metadata['page-description']`). See `_specAssumptions` ref 3.
2. **Whether the full `matrixAssetTypes` list actually restricts the Asset Tree as expected** -- sourced from Squiz's own authoritative schema enum (high confidence in the *codes themselves*), but whether an incomplete list silently disabled filtering entirely on this Squiz instance/version (this revision's working theory for why 0.3.0's narrower list "let the user pick any asset") remains unconfirmed pending a live retest. See `_specAssumptions` ref 2.
3. **Whether a folder containing non-document children renders sensibly.** `parentAsset`'s children are never type-checked against `assets`' own `matrixAssetTypes` restriction before rendering -- a picked folder containing pages or images alongside documents would still attempt to render every child as a `.document` card. See `_specAssumptions` ref 7.

## 7. Design tokens
- Icon chip: `--clr-bg-shade` (background), `--radii-sm` (corner radius -- the reference's own CSS indirects this through a `--document-icon-radius` custom property to support its own multi-theme `[data-theme]` system; this project is single-theme, so the token is used directly).
- Icon: Font Awesome classic/thin (`fa-thin fa-file-pdf` etc., matching `topic-listing`'s own convention), colour `--clr-link-default`.
- Title link: colour `--clr-link-default` / `--clr-link-hover` (hover) / `--clr-link-visited` (visited). Typography uses `--type-body-default-size` + `--type-body-default-bold-weight` + `--type-body-default-bold-lh` -- NOT the reference's own `--type-link-default-bold-*` family, which (checked directly in this project's vendored `ntg.tokens.css`) is defined only inside its `@media (max-width: 768px)` block, undefined at desktop. Same substitution logic as `banner.spec.md` assumption 10/`_specNotes` for the equivalent `--type-heading-h4-*` case, which affects `.document__icon i`'s font-size here too -- substituted with the bare `--type-h4-size`.
- Metadata/description text: `--type-body-sm-*` (metadata line, muted via `--clr-text-muted`), `--type-body-sm-*` + `--clr-text-default` (description) -- matching the reference CSS's own choices exactly (both are safely root-defined in this project's tokens).
- Focus: the reference's own focus treatment is deliberately kept, not replaced with this project's usual `--outline-focus` ring -- `background: var(--clr-focus-focus); border-bottom: 4px solid var(--clr-border-strong-01); outline: none;`. Unlike `banner`'s `outline:none` (which had no replacement and was rejected as an a11y regression), this is a real, deliberate alternative visible-focus treatment from the reference's own CSS, so it's ported faithfully. The reference's own `--shadow-focus-ntg` token isn't defined in this project's vendored tokens (same gap noted in `banner.spec.md`), but this component's real reference CSS doesn't actually use it for `.document__title`'s own focus state (only a separate, unused `--document-focus-shadow` custom property references it) -- so no substitution is even needed here.
- No hardcoded hex/rgb/px values remain in `document.css` except the icon's own `26.67px` height, a literal already present in the reference CSS (an icon-aspect-ratio artifact, not invented here).

## 8. Accessibility
- The title is the only interactive element in each card -- an `<a>` whose accessible name is the resolved asset's own title text (no manual override field any more -- see `_specAssumptions` ref 5).
- The icon is `aria-hidden="true"`; file type/size is conveyed as visible adjoining text, not solely via the icon.
- Focus is clearly visible via the reference's own background-highlight + bottom-border treatment (see §7) -- not removed without replacement.
- All dynamic text/attributes are HTML-escaped.

## 9. Source evidence
- **Reference PNG** (provided by the user): a Default/Hover/Focus x DOCX/PDF/XLS/PPTX state grid -- confirms the icon chip, title/metadata/description layout, and the three interactive states' visual treatment.
- **Reference `Document.css`** (provided directly by the user): the actual source CSS. Authoritative for class names, layout, and every design-token reference -- see §7 for the two token substitutions this required (the same "media-query-only token" issue already documented in `banner.spec.md`).
- **Reference Storybook docs PDF export** (provided by the user, from the live reference site): the exact prop table (`title`, `href`, `fileType`, `fileSize`, `description`, `ariaLabel`, `metadata`, `target`, `rel`, `download`, `className`) and several real stories (Default, Without Description, PDF, XLSX, PPTX, All File Types, plus NTG/Central theme variants not applicable to this single-theme project). Authoritative for the input contract -- the richest, most directly-evidenced source this project's factory has had for any component so far, hence very few `⚠ UNCONFIRMED` items in this spec.
- **This project's `topic-listing` component:** its file-icon map (`fa-thin fa-file-*` per extension) and its `Font Awesome classic/thin` icon convention are reused here verbatim for one consistent file-type icon surface across both components.
- **Legacy Matrix/JS template screenshot** (0.2.0, provided by the user): a photographed snippet of variable assignments (`var cardFileLink = asset.asset_url;`, `var cardFileTitle = asset.asset_attribute_title;`, `var cardFileSize = asset.asset_file_size_readable;`, etc.) from an older, non-DXP template -- confirms the intent (document details should come from the selected asset's own attributes, not be typed manually) and the conceptual field mapping (title/url/size/type), but its exact `asset_*` snake_case variable names are legacy Matrix API naming, not this project's DXP `resolveUri()` response shape (confirmed via `card`'s own live-tested usage to be `name`/`url`/`metadata`/`thumbnail`, no `asset_` prefix) -- used as a mapping guide, not copied verbatim.
- **This project's `card` component:** its `resolveUri` result handling -- wrapped `{ ok, data }` or bare asset, both accepted by `resolveAsset()` (`card.spec.md` assumption 4), `matrixAssetTypes`-restriction pattern (assumption 3), and its confirmed real resolved-asset shape (`attributes`/`metadata`/`thumbnail` as separate top-level objects, per `previews/mocks/page-1001.json`) are all reused here verbatim -- the same confirmed-working asset-resolution architecture, applied to File assets instead of Page assets, and extended to an array (`assets`) the same way `card`'s own `assets` field already works.
- **Squiz Component Service official docs** (`manifest.json` reference, found via web search in 0.3.0): the `matrixAssetTypes: ["pdfFile", "audioFile", "file"]` example, first confirming those two codes -- `docs.squiz.net` itself returns 403 to this environment's fetch tooling (confirmed directly this revision, both via the WebFetch tool and a plain `curl` with a browser user-agent -- a server-side block, not a tool limitation), so this was sourced via search-result snippets, not a direct page fetch.
- **`DxContentMetaSchema.json`'s `matrixAssetEnum`** (this revision, 0.3.1, found via `gh api search/code` across all of GitHub for `matrixAssetTypes`): the complete, authoritative list of every valid Squiz Matrix asset type code, including every document-format code used in `_specAssumptions` ref 2. Retrieved from a real copy of this file vendored in `qld-gov-au/squiz-dxp-component-system-squiz-qol-collab`'s `spec/DxContentMetaSchema.json` (a public repo); a second copy was also found in `ntgovernment/ai-knowledge-base`'s `schemas/content-meta.schema.json` -- the same GitHub organisation this project belongs to, suggesting that repo may be a useful source of truth to check directly for future Squiz schema questions, rather than searching GitHub broadly each time.
- **Parent-mode auto-expansion added (this revision, 0.3.2):** direct user request to add the same parent/folder picking option already built this session for `image-gallery` (`imageFolder` field) and `card` (`parentAsset` field), reusing the identical Squiz Matrix Asset Listing JSON feed mechanism confirmed working by the purpose-built `asset-children-picker` debug component. See `_specAssumptions` ref 7 for the full mechanism.
- **Direct user requests** (0.3.0, then 0.3.1): "I cannot pick any assets, seems like restricted with wrong types. Also, it should have option to pick more than one assets... description should come from asset attributes... no need options link target, link rel to manually enter also accessible label override no need. All the details should come from the assets that pick by the user" (0.3.0), then "description should be get from page-description metadata field. Also documents should be list horizontally. Currently, I can pick any asset, it should be restricted to all document types in Squiz such as word, excel, powerpoint, pdf etc.. refer to official guide for cehcking" (0.3.1) -- drove every change across both revisions; see `_specAssumptions` ref 2-6.
