---
name: side-navigation
displayName: Side Navigation
namespace: ntg
description: A section side-nav -- a link back to the parent/section page, and a list of its other sub-pages with the current page highlighted.
_specVersion: 1
version: 0.3.1
type: edge
mainFunction: main
icon:
  id: list_alt
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input: []
previews:
  default:
    functionData:
      main:
        inputData:
          type: json
          data: {}
_specAssumptions:
  - ref: 1
    subject: functions.main (sub-page list sourced from the Asset Listing JSON feed, not info.fns)
    assumed: |
      `parentAsset`'s children are fetched via a plain unauthenticated `fetch()` against the same Squiz Matrix Asset Listing JSON feed already reused by `image-gallery`'s `imageFolder`, `card`'s `parentAsset`, and `document`'s `parentAsset` this session (`ASSET_LISTING_BASE_URL`/`ROOT_ID_PARAM_NAME`, both hardcoded constants, not editor-configurable) -- confirmed working against both a folder asset and a `page_content` asset via the purpose-built `asset-children-picker` debug component. Unlike `card`'s equivalent feature, this component does *not* re-resolve each child via a second `fns.resolveUri()` call -- it only needs each child's `id` (for the current-page match, see assumption 2), `name` (the label), and `url` (the link), all of which the feed already returns directly, and none of which depend on the feed's metadata shape being schema-guaranteed (unlike `card`, which needs full metadata per child and therefore re-resolves through the metadata-guaranteed `fns.resolveUri()` path instead of trusting the feed's own loosely-defined metadata).
      `parentAsset` itself (the "back" link's own title/href) *is* resolved via `fns.resolveUri()` -- a confirmed-reliable mechanism throughout this project, since it's a real, editor-picked `matrix-asset-uri`, not a value coming from the feed.
    alternatives: [Re-resolve every child via fns.resolveUri() like card does, to guarantee identical field handling (rejected -- unnecessary extra round-trips: this component only ever needs id/name/url, all already present on the feed's own response, none of which are metadata fields with an uncertain shape); Require info.ctx-based automatic parent detection instead of an editor-picked parentAsset field, matching breadcrumb's "nothing to select" design (rejected -- this session's research conclusively found no lineage/parent data available via info.ctx or info.fns on this tenant; without a real parent asset ID, there is no way to fetch a real sibling list at all, so a manual picker is the only viable option, not a design preference)]
    reason: Direct user request to build this component, informed by this session's own established, confirmed-working Asset Listing pattern and its confirmed limits (no automatic lineage/parent detection possible).
    impact: Requires one manual Asset Tree selection per page instance (the section/parent page) -- unlike `breadcrumb`, this component cannot be fully automatic, since there's no way to discover "the current page's parent" without either an editor's selection or a live-backend lineage mechanism this tenant doesn't expose to edge components (see `breadcrumb.spec.md` for the full investigation). If the Asset Listing feed is ever reconfigured to change its response shape, only `id`/`name`/`url` are depended on here.
  - ref: 2
    subject: functions.main (current-page detection via exact asset ID match)
    assumed: |
      A child is marked as the current page when `String(child.id) === String(info.ctx.assetId)` -- an exact match between two real Matrix asset IDs, not a URL or label comparison. `info.ctx.assetId` is confirmed reliably available (dumped directly via `dxp-inspector` earlier this session). The matched item renders as a non-interactive `<span aria-current="page">` instead of an `<a>` (no self-link), with a bold weight and a left border accent -- matching the reference screenshot's "Before you begin" treatment.
    alternatives: [Compare each child's url against info.ctx.url instead of ID (rejected -- URL comparison is fragile against Squiz's own cache-buster path segments (`_nocache`/`_recache`, confirmed present on real URLs this session -- see breadcrumb.spec.md assumption 4) and trailing-slash/query-string variance; an ID match is exact and immune to all of that)]
    reason: Direct user requirement: "it should give the state of the current page" -- i.e. visibly indicate which item in the list is the one currently being viewed.
    impact: If `info.ctx.assetId` is ever unavailable/unparsable, no item is marked current (graceful degradation -- the full list still renders, just without a highlighted item) rather than guessing incorrectly or throwing.
  - ref: 3
    subject: previews/stories (dummy content, not real site text)
    assumed: |
      Preview/story fixtures use fully generic placeholder names ("Section page", "Sub-page one", etc.), not the real page names/text visible in the user's reference screenshot ("Developing a functional records disposal schedule", "Before you begin", etc.) -- following the same standing instruction already established for `featured-content` and `breadcrumb` this session ("don't use real text"/"don't use real names in the component").
    alternatives: []
    reason: Direct user instruction, given proactively before any build work started this time: "please don't use actual text."
    impact: None functional -- fixtures only.
  - ref: 4
    subject: functions.main (current page's own sub-pages nested beneath it, this revision 0.1.1)
    assumed: |
      When the current page (matched by `info.ctx.assetId`, per assumption 2) itself has sub-pages, they're fetched via a *third* call to the same `fetchChildren()` function used for the sibling list -- this time rooted at `info.ctx.assetId` directly rather than `parentAsset` -- and rendered as a nested `<ol class="side-navigation__sublist">` inside the current item's own `<li>`, indented beneath it. Only the current item ever gets nested children; every other sibling's own potential sub-pages are not fetched or shown (fetching every sibling's children up front would multiply the number of feed calls per render for no benefit, since only the active page's own section is ever expanded in this design -- there's no interactive expand/collapse, just "show what's relevant to where you are").
    alternatives: [Fetch every sibling's children too, so any of them could show nested sub-pages if the user hovers/expands it (rejected -- no such interactive affordance was requested, and it would mean N+1 feed calls per render instead of 2, for children that only matter once a different page becomes current); Reuse the same `siblings` fetch's own result if the current page happens to already be a "parent" node returned by that call (rejected -- the sibling list and the current-page's-children list are conceptually different asset trees rooted at different IDs; there's no way to get the second from the first without a dedicated fetch)]
    reason: Direct user request, given after this component's first version already shipped: "it should also display siblings" -- clarified via a direct follow-up question to mean nesting the current page's own children beneath it, not a change to the sibling list itself (which was already correct).
    impact: One additional Asset Listing fetch per render (parent's children + current page's own children, previously just the former) -- still just two parallel `fetch()` calls total, no meaningful performance cost. If the current page has no sub-pages of its own, `children` is simply an empty array and nothing extra renders, identical to the previous behaviour.
  - ref: 5
    subject: functions.main (Asset Listing feed swapped for CONTENT_API_URL, this revision 0.1.2)
    assumed: |
      `fetchChildren()` now fetches `{CONTENT_API_URL}?rootId={id}` (a new optional environment variable, `info.env.CONTENT_API_URL`) instead of the previously-hardcoded `ASSET_LISTING_BASE_URL` Asset Listing feed constant. The mechanism is otherwise unchanged: `id`/`name`/`url` are still read directly off each returned item (per ref 1), nothing nested under a `metadata` key was ever relied on here, so this swap carries none of `image-gallery`'s response-shape risk. CONTENT_API_URL is intended to point at a Matrix REST resource configured as an authenticated Content API proxy -- confirmed live-working via `content-api-picker` and already migrated for `image-gallery`/`card`/`document` in the same batch. No fallback: if the env var is unset, both `fetchChildren()` calls (siblings and current-page's-own-children) return `[]`, so the component renders with no back link content changes but an empty `<ol>`.
    alternatives: [Keep the Asset Listing feed hardcoded as a fallback when CONTENT_API_URL is unset]
    reason: Direct user instruction to migrate every remaining Asset Listing consumer to the same CONTENT_API_URL mechanism, following the same swap already done for `image-gallery` ("let's replace other component which using asset listing into content api environment variable").
    impact: Whoever configures the DXP environment now needs `CONTENT_API_URL` set for this component to render any sibling/sub-page list at all -- the previously-hardcoded feed is gone, not kept as a fallback. Since `id`/`name`/`url` were the only fields ever trusted from the feed, no mapping logic (`toNavItem()`/`toChildLink()`) changed.
  - ref: 6
    subject: parentAsset (editor-picked Asset Tree field) removed entirely; parent/current-asset detection now template-populated via metadata + keyword (this revision 0.2.0)
    assumed: |
      The editor-picked `parentAsset` field (assumption 1's "the only viable option, not a design preference," given breadcrumb's conclusive finding that no lineage/parent data is available via `info.ctx`/`info.fns`) is removed entirely. The user is placing this component into a shared content template applied to every page, and created two per-page Matrix metadata fields to solve automatic parent/current detection instead: `sidebar_parent` (a Related Asset field storing the parent page's bare numeric ID, same shape as `card`'s `content-cardImagePhoto`) and `sidebar_current_asset` (the current page's own bare numeric ID). Both are surfaced into this component not via runtime `fns.resolveUri()`/`info.ctx.assetId` lookups, but by configuring the *template's own* per-instance field values with Squiz keywords that read those metadata fields per page -- e.g. `%asset_metadata_sidebar_parent%` -> `parentAssetId`, `%asset_metadata_sidebar_current_asset%` -> `currentAssetId`. This sidesteps two problems at once: (1) `info.ctx.assetId` was reported unreliable once the component sits in a shared template rather than being placed directly on each page, and (2) there is no way to resolve the current page's own asset record via `fns.resolveUri()` without a matrix-asset-uri domain segment, which `info.ctx` never exposes (only a bare `assetId`) -- Squiz's own template-level keyword substitution resolves metadata server-side before this edge component ever runs, so no domain is needed on this component's side at all.

      Extending the same approach one step further (this component's own addition, not explicitly requested): the "back" link needs the parent's display name and URL, not just its ID, so `parentAssetName`/`parentAssetUrl` were added as two more template-populated input fields, intended to be set via the `^as_asset:asset_name`/`^as_asset:asset_url` keyword modifiers on the same `sidebar_parent` metadata field (the same modifier syntax already seen in this project's original, since-replaced News Cards keyword -- see `card.spec.md` ref 16 -- confirmed NOT to work when emitted into an edge component's own HTML output, but here it's used to populate component *input* via the template's own configuration, a different, Squiz-side substitution context this hasn't been separately confirmed working for, unlike the metadata-ID fields the user explicitly described).
    alternatives: [Keep resolving the current asset via fns.resolveUri() once a domain is known some other way (rejected -- no such domain source exists without editor input); Have the template only populate parentAssetId/currentAssetId and derive the back link's name/url some other way, e.g. omitting it or deriving from ctx.url path segments like breadcrumb (rejected for now -- extending the identical keyword-modifier pattern to two more fields is the more consistent, lower-effort option, and the user can request a fallback to a generic "Back" label if they'd rather not configure two more keyword fields)]
    reason: Direct user request: "in side-navigation, it should not give user to pick the asset parent... instead in the Squiz matrix I created a metadata field for each page called asset_metadata_sidebar_parent," followed by: "I am planning to add this component into a content template which is a common template apply to all the pages.. to get the current asset, I created another metadata called sidebar_current_asset." Delivery mechanism (input fields via template keyword, not runtime fns lookup) and value shape (bare numeric ID) both explicitly confirmed by the user directly.
    impact: `main.js` no longer imports or calls `fns`/`resolveAsset()`/`unwrapResolved()` at all -- the component is now driven entirely by four plain string inputs and the CONTENT_API_URL feed (ref 5). Editors placing this component no longer pick anything; correct behaviour now depends entirely on the shared template's keyword configuration being set up correctly outside this codebase, which is UNCONFIRMED to actually resolve as expected -- particularly the `^as_asset:asset_name`/`^as_asset:asset_url` modifiers for `parentAssetName`/`parentAssetUrl`, which this component's own addition assumes exist and behave analogously to the ID-only keyword the user already confirmed. See UNCONFIRMED item 3.
    _supersededBy: ref 7 -- the template/keyword-populated input fields from this revision were never shipped; ref 7 reverts to zero input fields, resolving everything via `fns.resolveUri()` instead.
  - ref: 7
    subject: All four template-populated input fields removed; component now silently resolves everything itself via fns.resolveUri() (this revision 0.3.0, supersedes ref 6)
    assumed: |
      Before this revision could ship, the user redirected: no manifest input fields at all -- "every page's metadata has those value.. I wanted you to grab them silently by calling API and get the current asset's metadata with following 2 fields" (`sidebar_parent`, `sidebar_current_asset`). This requires resolving the *current* asset's own record via `fns.resolveUri()`, which needs a full `matrix-asset://<domain>/<id>` URI -- `info.ctx` only ever exposes a bare `assetId`, no domain (confirmed exhaustively via `dxp-inspector`'s shape-inspection utility). Live-tested via `dxp-inspector` (user picked an asset in its `resolveUriArg` Asset Tree field): the real matrix-asset-uri was `matrix-asset://dxp-ntgov-web/1628941`, confirming this tenant's real domain is `dxp-ntgov-web` -- hardcoded as `MATRIX_DOMAIN` in main.js. The same live test's `resolveUri` result included the full `metadata` object, confirming `sidebar_parent: ["1628454"]` and `sidebar_current_asset: ["1628941"]` (both single-item arrays, standard Matrix metadata shape) are real, present fields. Also confirmed in the same test: `resolveMatrixAssetById` is *still* broken on this tenant (`"Unable to resolve matrix asset"`), ruling out that alternative again.

      New flow: `main()` builds `matrix-asset://dxp-ntgov-web/{ctx.assetId}`, resolves it via `fns.resolveUri()`, reads `metadata.sidebar_parent`/`metadata.sidebar_current_asset` off the result (via the same `firstMetadataValue()` helper `card`/`document` use), then resolves the parent the same way (`matrix-asset://dxp-ntgov-web/{parentId}`) for the back link's name/url -- replacing all four of ref 6's template-populated fields. `sidebar_current_asset`'s value (not `info.ctx.assetId` directly) is used for the sibling-current match, per the user's explicit instruction, even though in the live test both values were identical (`1628941`) -- the user's own stated reason for creating this field was distrust of `ctx.assetId` once the component sits in a shared template, so the metadata-sourced value is treated as authoritative.
    alternatives: [Keep info.ctx.assetId for current-page matching and only use metadata for sidebar_parent (rejected -- user explicitly asked for both fields to be read from metadata, and gave a specific reason: ctx.assetId reliability concerns in a shared-template context); Set up a second CONTENT_API_URL-style REST resource for single-asset lookup instead of fns.resolveUri() (this was the recommended option in the immediately-preceding question, but the user chose to retest fns.resolveMatrixAssetById()/fns.resolveUri() first, and resolveUri() turned out to work fine once a real domain was known -- no new REST resource was needed)]
    reason: Direct user correction: "sorry no need to have Current asst ID, Parent asset ID, parent asset name, Parent asset URL fields in the manifest... I wanted you to grab them silently by calling API," followed by a live `dxp-inspector` test the user ran at my request, which supplied the previously-missing domain value and confirmed both metadata fields' real shape.
    impact: Manifest input is now empty (`componentCustomisation` only) -- this component needs zero configuration wherever it's placed, fully automatic like `breadcrumb`, but (unlike `breadcrumb`) still shows real sibling *data*, not just cosmetic labels. One extra sequential `fns.resolveUri()` round-trip is now required before the parent/siblings/current-children fetches can start (need the current asset's metadata to know the parent's ID first) -- previously everything could run in one parallel batch. `MATRIX_DOMAIN = "dxp-ntgov-web"` is now a hardcoded, tenant-wide assumption -- confirmed correct for the one asset tested, not proven invariant across every asset/site this tenant might host. See UNCONFIRMED item 4.
  - ref: 8
    subject: functions.main (opt-in gate via sidebar_items metadata, this revision 0.3.1)
    assumed: |
      The component now renders nothing at all (returns `""` from `main()`) unless the current page's `sidebar_items` metadata (a multi-value field, e.g. `["sidebar_nav", "anchor_nav"]`, confirmed present in the same live `dxp-inspector` test that established `MATRIX_DOMAIN` in ref 7) includes the literal value `"sidebar_nav"`. Checked immediately after resolving the current asset (same `fns.resolveUri()` call already needed for `sidebar_parent`/`sidebar_current_asset`, no extra round-trip) and *before* the parent/siblings/current-children fetches run -- a page that hasn't opted in short-circuits before any of that work happens, not just before rendering. Reads the full array via a new `metadataValues()` helper (returns `[]` for a missing/non-array field) rather than `firstMetadataValue()`, since membership across the whole array is what matters here, not just the first entry.
    alternatives: [Render an empty <nav> shell instead of an empty string when not opted in (rejected -- explicit user instruction: "otherwise return empty," and an empty semantic landmark with nothing in it has no accessibility or layout benefit over nothing at all); Check sidebar_items after fetching siblings/parent instead of before (rejected -- checking first avoids wasted CONTENT_API_URL calls and a second fns.resolveUri() for pages that were never going to render anything anyway)]
    reason: Direct user request: "similar to you get currentasset ID and parent IDs, I wanted you to check below metadata in side-navigation / sidebar_items / it will give you an output like below / sidebar_nav; anchor_nav / if that contains sidebar_nav then only render the side navigation HTML, otherwise return empty."
    impact: Placing this component in the shared template no longer means every page gets a side-nav -- only pages whose `sidebar_items` metadata explicitly includes `"sidebar_nav"` do. Pages without that metadata field at all (e.g. ones predating this convention) also get nothing, same as pages that explicitly list other values only.
---

# Side Navigation

## 1. Purpose
A section side-navigation panel: a "back" link to the parent/section page at the top, and a vertical list of that section's other sub-pages below it, with whichever one is the current page visually distinguished (bold, left border accent, non-interactive). Fully automatic, like `breadcrumb` -- zero configuration wherever it's placed, including inside a shared content template applied to every page. Resolves the current page's own `sidebar_parent`/`sidebar_current_asset`/`sidebar_items` Matrix metadata itself via `fns.resolveUri()` at render time, and only renders anything at all when the current page has opted in via `sidebar_items` -- see assumption 8.

## 2. Inputs
Single function (`main`), no inputs beyond the shared `componentCustomisation` group. Nothing for an editor (or a template) to configure.

## 3. Structure and markup
```
main(input, info)
  -> resolveAsset(`matrix-asset://dxp-ntgov-web/{info.ctx.assetId}`, info.fns)   -- the current page's own record, incl. metadata
  -> if !metadataValues(current.metadata, "sidebar_items").includes("sidebar_nav"): return ""   -- see assumption 8
  -> parentId = firstMetadataValue(current.metadata, "sidebar_parent")
  -> currentAssetId = firstMetadataValue(current.metadata, "sidebar_current_asset") || info.ctx.assetId
  -> in parallel:
       resolveAsset(`matrix-asset://dxp-ntgov-web/{parentId}`, info.fns)   -- the parent's own record, for the back link's name/url
       fetchChildren(parentId, CONTENT_API_URL)         -- plain fetch(), for the sibling list
       fetchChildren(currentAssetId, CONTENT_API_URL)   -- same feed, rooted at the current page -- for its own nested sub-pages, see assumption 4
  -> map each sibling onto {label, href, current, children}
       -- current = String(child.id) === String(currentAssetId)
       -- children = the current page's own fetched children (assumption 4), attached ONLY when current is true; [] otherwise
  -> render:
       nav.side-navigation[aria-label="Section navigation"]
         a.side-navigation__back[href]            (omitted entirely if the parent asset fails to resolve)
           svg (chevron-left, aria-hidden)
           span                                    parent's resolved name/short_name
         ol.side-navigation__list
           -- repeated once per sibling from the feed --
           li.side-navigation__item[.side-navigation__item--current]
             a.side-navigation__link[href]          non-current items
             -- or --
             span.side-navigation__link--current[aria-current=page]   the current page only, no href
             ol.side-navigation__sublist            (only present on the current item, only when it has its own children)
               -- repeated once per current-page child --
               li.side-navigation__subitem
                 a.side-navigation__link--sub[href]
```

## 4. States and variants
- **Default:** the current page's `sidebar_items` includes `"sidebar_nav"` and `sidebar_parent` resolves with 2+ children -- back link + full list render. See `default` preview and `Default` story.
- **Not opted in:** `sidebar_items` is present but doesn't include `"sidebar_nav"` (e.g. only `["anchor_nav"]`), or the field is missing/empty entirely -- `main()` returns `""`, no markup at all, not an empty `<nav>` shell. See `NotOptedIn` story and assumption 8.
- **Current page highlighted:** whichever child's `id` matches `sidebar_current_asset` renders bold with a left border accent, as a non-interactive `<span>` instead of a link.
- **Current page has its own sub-pages:** they render nested, indented, directly beneath the current item -- see assumption 4 and the `WithNestedSubPages` story.
- **Current page has no sub-pages of its own:** no nested list at all for it (not an empty `<ol>`) -- identical markup to a page with no children, just the highlighted item on its own.
- **No current page match:** none of the children's IDs match `sidebar_current_asset` (e.g. this component placed on a page that isn't itself one of the section's children) -- the full list still renders, just with nothing highlighted, and nothing nested anywhere. See `NoCurrentPageMatch` story.
- **Current page itself fails to resolve** (e.g. `fns.resolveUri()` fails, or `info.ctx.assetId` is missing): no metadata can be read at all, so `sidebar_items` is treated as empty -- `main()` returns `""`, same as "Not opted in," rather than an empty `<nav>` shell (this is a behaviour change from before assumption 8: previously rendered an empty `<nav>`). See `CurrentPageUnresolvable` story.
- **Parent fails to resolve:** the back link is omitted entirely; the sibling list (still fed by `parentId` alone) still attempts to render.
- **Feed fails / parent has no children:** empty list, no error -- graceful degradation, same convention as every other component built this session.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | resolves the current page via `fns.resolveUri()`, checks `sidebar_items` before doing anything else (assumption 8), reads `sidebar_parent`/`sidebar_current_asset` off its metadata, resolves the parent the same way, and fetches both the sibling list and the current page's own children via CONTENT_API_URL; marks the current item by exact ID match, see assumption 4 and assumption 7 |
| static CSS | side-navigation.css | imported via project entry.js, not referenced in manifest |
| preview default | inline in this spec's frontmatter -- empty input, since everything is now resolved via `info.ctx`/`info.fns` rather than input fields | |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **Whether the Content API feed's children are returned in a meaningful order** (tree/menu order vs. arbitrary). Not tested this session -- the list renders in whatever order the feed returns, unmodified.
2. **Whether a dedicated title metadata field would be a better back-link label** than the parent's own `name`/`short_name`. Not addressed here -- `card`/`document` prefer a `content-cardTitle`-style metadata field over `name` when available; this component doesn't, since no reference screenshot specified a preference.
3. ~~Whether the `^as_asset:asset_name`/`^as_asset:asset_url` keyword modifiers work for populating input fields via template config~~ -- moot as of ref 7; no keyword-populated input fields remain.
4. **`MATRIX_DOMAIN = "dxp-ntgov-web"` is confirmed correct for exactly one tested asset, not proven invariant.** If this tenant hosts multiple Matrix domains/sites and this component ever runs on a page belonging to a different one, `fns.resolveUri()` would fail to resolve the current asset entirely, degrading to an empty `<nav>` (see the "Current page itself fails to resolve" state) rather than an error -- worth confirming across more than one real page/site if this component gets used broadly.
5. **Whether `sidebar_parent`/`sidebar_current_asset` are reliably present on every page this component might be placed on**, given it's meant for a shared template applied to *all* pages -- if a page's editor hasn't set `sidebar_parent`, the component silently renders an empty nav (`firstMetadataValue` returns `""`, `parentId` is falsy, nothing resolves) rather than surfacing that the metadata is missing.

## 7. Design tokens
- Container: `var(--clr-bg-default)` background, `var(--border-width-md)` solid `var(--clr-border-subtle)` border, `var(--sp-xl)` padding.
- Back link: `var(--type-h5-*)` typography (bold, larger than list items -- matches the reference screenshot's heading-like treatment), `var(--clr-link-default)`/`var(--clr-link-hover)`, a `var(--border-width-md)` solid `var(--clr-border-strong-01)` divider beneath it (darker/heavier than the list's own item dividers, matching the screenshot).
- List items: `var(--border-width-md)` solid `var(--clr-border-subtle)` divider between each (last item has none); `var(--border-width-xl)` solid transparent left border by default, coloured `var(--clr-link-default)` only for the current item -- transparent-by-default (rather than adding the border only when current) keeps every item's text at the same horizontal position, avoiding a layout shift for the highlighted one.
- Links: `var(--type-body-default-*)` typography, `var(--clr-link-default)`/`var(--clr-link-hover)`. Current item: `var(--clr-text-default)`, `var(--type-h6-weight)` (bold, matching the reference's bold current-item treatment), no link colour since it isn't a link.
- Nested sub-page list (assumption 4): indented via `var(--sp-md)` left padding, links at `var(--type-body-sm-size)` -- smaller than top-level items, signalling a subordinate level without a second colour/weight system.
- Focus: `var(--outline-focus)` on the back link and every list link, nested or not.
- `@media (forced-colors: active)`: container border and current-item left border both override to `CanvasText`.

## 8. Accessibility
- The whole thing is a `<nav aria-label="Section navigation">` -- a landmark, distinguishable from other navs on the page (e.g. a main site nav or breadcrumb).
- The current page is a `<span aria-current="page">`, not a link -- standard pattern, matches `breadcrumb`'s own current-page treatment in this project.
- The back link and every list link have a visible focus outline.
- List items use `<ol>` -- an ordered sequence of sibling pages, semantically appropriate.

## 9. Source evidence
- **User-provided screenshot:** a right-hand side panel (highlighted in yellow by the user to mark it as the component in scope, separate from the page's own "On this page" in-content list, which was not requested) showing a bold "‹ {section title}" back link, a divider, then a list of sibling page links with the current one ("Before you begin") bold and marked with a left accent bar. Directly informed the CSS token choices in §7 and the states in §4.
- **Direct user requirement:** "it should give the state of the current page and go back option to previous parent page" -- the core current-page-highlighting and back-link requirements.
- **Direct user instruction:** "please don't use actual text" -- drove the generic placeholder fixtures, see assumption 3.
- **This session's own `breadcrumb` investigation:** conclusively established that no lineage/parent data is available via `info.ctx`/`info.fns` on this tenant -- the original reason (assumption 1) an editor-picked `parentAsset` field was used at all, before the metadata + `fns.resolveUri()` approach (assumption 7) replaced it. Lineage still isn't available; what changed is that the *parent's own ID* is now readable from the current page's own metadata instead, sidestepping the need for lineage entirely.
- **This project's `card`/`document`/`image-gallery` components:** the CONTENT_API_URL feed mechanism (`ROOT_ID_PARAM_NAME`, see ref 5) and the `fns.resolveUri()`/`unwrapResolved()`/`firstMetadataValue()` patterns are all reused verbatim.
- **Direct user request (revision 0.2.0, later superseded):** "in side-navigation, it should not give user to pick the asset parent... instead in the Squiz matrix I created a metadata field for each page called asset_metadata_sidebar_parent," then "I am planning to add this component into a content template which is a common template apply to all the pages.. to get the current asset, I created another metadata called sidebar_current_asset" -- established the two metadata field names and the shared-template placement context. See ref 6 (superseded) and ref 7.
- **Direct user correction (this revision, 0.3.0):** "sorry no need to have Current asst ID, Parent asset ID, parent asset name, Parent asset URL fields in the manifest... I wanted you to grab them silently by calling API" -- rejected ref 6's template-populated-input-fields approach in favour of the component resolving everything itself. See assumption 7.
- **Live `dxp-inspector` test (this revision, user-run at my request):** confirmed `resolveMatrixAssetById` still broken (`"Unable to resolve matrix asset"`); confirmed `resolveUri()` succeeds and returns full `metadata` including `sidebar_parent: ["1628454"]`/`sidebar_current_asset: ["1628941"]`; confirmed this tenant's real Matrix domain is `dxp-ntgov-web` (via the Asset-Tree-picked `resolveUriArg`'s resulting URI) -- the single piece of evidence that unblocked resolving the current asset without an editor-picked field at all. See assumption 7.
- **`card.spec.md` ref 16 (this session):** established that Squiz keyword substitution doesn't run on an edge component's own returned HTML, only in classic Matrix template/print rendering -- part of why ref 6's now-superseded approach tried routing metadata through template-level keyword substitution into input fields in the first place, before ref 7 found a simpler, fully self-contained path via `fns.resolveUri()`.
- **Direct user follow-up (revision 0.1.1):** "it should also display siblings," clarified via a direct clarifying question to mean nesting the current page's own sub-pages beneath it in the list -- the sibling list itself was already correct from the first version. See assumption 4.
- **Direct user request (this revision, 0.3.1):** "similar to you get currentasset ID and parent IDs, I wanted you to check below metadata in side-navigation / sidebar_items / it will give you an output like below / sidebar_nav; anchor_nav / if that contains sidebar_nav then only render the side navigation HTML, otherwise return empty" -- established the `sidebar_items` opt-in gate. The same live `dxp-inspector` test that confirmed `MATRIX_DOMAIN` (ref 7) had already shown `sidebar_items: ["sidebar_nav", "anchor_nav"]` as a real field on the tested asset, so no further live-testing was needed to implement this. See assumption 8.
