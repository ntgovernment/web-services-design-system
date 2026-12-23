---
name: breadcrumb
displayName: Breadcrumb
namespace: ntg
description: Automatic breadcrumb trail (Home > ... > current page) derived from the current page's URL. Nothing to select -- truncated to the 3 closest levels to the current page.
_specVersion: 1
version: 0.1.3
type: edge
mainFunction: main
icon:
  id: navigate_next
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
    subject: functions.main (breadcrumb source mechanism and truncation)
    assumed: |
      The breadcrumb trail is built entirely from the current page's own URL (`info.ctx.url`), with no `info.fns` call and no editor-facing input fields at all -- explicit requirement ("there is nothing for user to select. It should automatically pick the current page and previous pages"). "Home" is always the URL's origin (`{protocol}//{host}/`); every other level is one path segment. Truncated to a maximum of 3 levels total (`MAX_LEVELS` in main.js), right-truncated -- i.e. whenever the real path is deeper than 2 segments, the levels *closest to the current page* are kept and the ones closest to Home are simply dropped (no ellipsis or "..." placeholder), rather than left-truncating or evenly sampling. A page with 0 path segments (the homepage itself) renders as a single, non-linked "Home" item; a page with only 1 segment renders "Home > {segment}" (2 levels, not padded to 3) -- "up to 3 levels" is read as a maximum cap, not a fixed count.
      Two other mechanisms were investigated and explicitly rejected before landing here, both this session: (1) `info.fns`-based ancestor resolution -- ruled out, since `info.fns` (`resolveUri`/`resolveMatrixAssetById`/`resolveMatrixAssetByUrl`) has no ancestor/lineage-listing capability at all on this tenant, confirmed by inspecting two real resolved asset payloads this session (a folder and a page_content asset) -- neither carried any parent/lineage field anywhere in the object; (2) a Squiz Matrix keyword (`%globals_asset_linking_lineage%`, a real, user-supplied SSJS snippet) -- ruled out for a *reusable DXP component* specifically, since it resolves lineage for "whichever asset is currently rendering it," a live Matrix templating-engine computation with no direct bridge into an isolated edge function's `main.js`; using it would require either a parameterised external JSON feed (mirroring the folder-children Asset Listing pattern, rejected by the user: "no need rootid and asset listing") or a client-side DOM-bridge pairing a raw-code block with a second script (viable, but adds a two-block-per-page setup burden the user chose not to take on for this component).
    alternatives: [Resolve each ancestor's real page title via a parameterised Matrix Asset Listing or client-side DOM-bridge to the `%globals_asset_linking_lineage%` keyword (rejected by explicit user decision, in favour of the simpler, zero-setup URL-based approach); Show an ellipsis for dropped middle levels when the real path is deeper than 3 (not requested; the screenshot and every example given were exactly 3 levels, so this wasn't specified either way -- left as a candidate follow-up, not implemented)]
    reason: Direct, explicit user decision after exploring and ruling out two other mechanisms this session: "ok let's do with url then" / "let's build with pure URL based, without page short name."
    impact: Breadcrumb labels are derived from URL slugs, not each page's real, Matrix-configured display name (see assumption 2) -- correct whenever a page's slug matches its title (confirmed true for every example the user gave), but could read differently from the real page title in edge cases (abbreviated slugs, punctuation stripped from the slug that the real title keeps, etc.). No live-backend call is made at all, so there's nothing that can fail at request time the way `info.fns`-based resolution could -- the trail is always derivable from whatever URL Squiz gives the component.
  - ref: 2
    subject: functions.main (humanizeSlug() -- slug-to-label conversion)
    assumed: |
      Each path segment is converted to a label by: (1) decoding any URL-encoding: `decodeURIComponent()`; (2) stripping stray leading/trailing hyphens (`^-+|-+$`) -- handles the user's own example, a slug with a leading hyphen; (3) splitting on hyphens/underscores; (4) joining with spaces and lower-casing; (5) capitalising only the first character (sentence case, not title case). Examples confirmed directly against the user's own inputs (illustrative names below, not the real site content the user's screenshot showed): `example-section` -> `Example section`; `-example-page` -> `Example page`; `about` -> `About`.
    alternatives: [Title case every word (e.g. "Example Section") instead of sentence case (rejected -- the user's own screenshot showed a lowercase second word in a multi-word label, confirming sentence case, not title case); Leave stray leading/trailing hyphens in place rather than stripping them (rejected -- would produce "-example-page" or " Example page" with a leading space/hyphen artefact once split-and-joined, not the clean "Example page" the user explicitly asked for)]
    reason: Direct user example: "in the url it might look like for example domain.com/services/-our-services so it should be home > Services > Our services." (the user's own placeholder domain and slug names; not this component's actual fixtures, which use fully generic names -- see assumption 3).
    impact: Multi-hyphen slugs (three or more words) humanize consistently the same way (e.g. `example-section-name` -> `Example section name`) -- acronym-like first segments won't be capitalised specially, since sentence case only capitalises the first letter of the whole label, not each word. Not yet tested against a slug containing digits or non-ASCII characters.
  - ref: 3
    subject: main.js comments, breadcrumb.stories.js, breadcrumb.spec.md (real site content replaced with generic fixtures, this revision)
    assumed: |
      The initial build used the real domain (`nt.gov.au`) and the real page names visible in the user's screenshot ("Government records", "About") as illustrative examples throughout the code comments, Storybook stories, and this spec. All of that is now replaced with fully generic, obviously-fictional names -- `example.com` as the domain, `example-section`/`example-page`/`level-one` etc. as path segments -- while keeping every test case's underlying shape identical (same depths, same leading-hyphen edge case, same truncation behaviour). This follows the same standing instruction already established earlier this session for `featured-content` ("don't use real text.. use some dummy text and image"), applied here to a URL/domain context rather than card content.
    alternatives: [Keep the real nt.gov.au examples since they're publicly-visible government website content, not sensitive data (considered, but rejected -- the user's instruction was explicit and unconditional: "don't use real names in the component," not scoped to only sensitive names)]
    reason: Direct user instruction: "don't use real names in the component. and also I saw included an nt.gov path in examples."
    impact: No functional change whatsoever -- `main.js`'s actual logic never referenced any real domain or page name to begin with (it only ever reads `info.ctx.url` at runtime); this was purely a fixture/documentation-content fix across `breadcrumb.stories.js`'s mock URLs, this spec's illustrative examples, and `main.js`'s own explanatory comments.
  - ref: 4
    subject: functions.main (Squiz cache-buster tokens filtered out of the path, this revision 0.1.2)
    assumed: |
      Squiz appends cache-control tokens -- `_nocache`, `_recache`, optionally with an `=<value>` suffix -- to the end of a page's URL. `CACHE_BUSTER_PATTERN` (`/^_?(no|re)cache(=.*)?$/i`) matches any path segment that is entirely one of these tokens (case-insensitive, with or without a leading underscore, with or without a trailing `=value`), and such segments are filtered out of `segments` *before* any trail-building or truncation logic runs -- so they never count as a level, never get humanized into a bogus crumb label, and never appear in a generated `href`. This is deliberately conservative: it only matches a segment that is *entirely* a cache-buster token, so a legitimate segment that merely contains "cache" as a substring (e.g. a hypothetical `recache-info` or `notacache` page) is left untouched -- verified directly against both those near-miss cases. Query-string cache-busters (e.g. `?_nocache=1`) were already unaffected before this fix too, since `buildBreadcrumbTrail()` only ever reads `url.pathname`/`url.origin`, never `url.search` -- this fix specifically covers the case where Squiz emits the token as a literal trailing path segment instead of (or in addition to) a query parameter.
    alternatives: [Strip a cache-buster suffix from within a segment rather than requiring the whole segment to match (rejected -- riskier: a legitimate segment ending in something cache-buster-adjacent could get silently corrupted; the observed behaviour is a dedicated trailing segment, not a suffix glued onto a real one, so an exact-segment match is both simpler and safer); Filter after truncating to the visible 2 segments instead of before (rejected -- if the cache-buster token were the literal last path segment, filtering after truncation could either leave it visible as a bogus crumb or silently drop a real segment in its place, depending on exact position; filtering the full `segments` array first avoids both failure modes)]
    reason: Direct user report: "in squiz there will be _nocache _recache at the end of URLs.. need to get rid of them."
    impact: Breadcrumb trails no longer show a stray "Nocache"/"Recache" crumb (or shift the visible 2 levels by one, incorrectly dropping a real level to make room for the bogus token) on any page where Squiz appends one of these tokens to the URL. No change to any page whose URL never carries one.
  - ref: 5
    subject: breadcrumb.css (top border removed, background changed to the alt/ash token, this revision 0.1.3)
    assumed: |
      The dark top border (`border-top: var(--border-width-xl) solid var(--clr-border-strong-01)`) is removed entirely -- the user confirmed the dark bar visible in the original screenshot belonged to the surrounding page (a header or nav bar above the breadcrumb), not the breadcrumb component itself, so it was a misread of the reference image rather than an intentional design element. The container's background changed from `var(--clr-bg-default)` (plain white) to `var(--clr-bg-shade)` -- the same light ash-gray token this project's own shared `[data-cc*="background: alt"]` layout modifier already uses for exactly this "alt background" concept, applied here directly and unconditionally (not via the `containerModifiers` toggle), since the user wants this component to always render on the alt background, not sometimes.
    alternatives: [Keep the border but recolour it (not considered -- the user's correction was that the border shouldn't exist at all, not that it was the wrong colour); Use `--clr-bg-shade-alt` (a second, slightly different shade token used elsewhere in this project's form inputs) instead of `--clr-bg-shade` (rejected -- `--clr-bg-shade` is the token this project's own established "alt background" layout modifier already uses, so matching it keeps "alt background" meaning the same shade everywhere in this project, rather than introducing a second distinct "alt" shade)]
    reason: Direct user correction: "I noticed there is a border-top in breadcrumb.. it was a mistake from screenshot.. remove the border.. and breadcrumb container should be alt colour ash colour as I remember."
    impact: Visual only -- no markup or logic change. The forced-colors override that only existed to recolour the now-removed border (`border-top-color: CanvasText`) was deleted as dead code along with it.
---

# Breadcrumb

## 1. Purpose
An automatic breadcrumb trail -- `Home > ... > {current page}` -- rendered above the page content, with no editor input at all. Built entirely from the current page's own URL at render time: every visit gets a trail matching wherever that page actually sits in the URL structure, truncated to the 3 levels closest to the current page. See assumption 1.

## 2. Inputs
Single function (`main`), **zero editor-facing inputs** -- the manifest's `input.properties` only carries the shared `containerModifiers` group (layout modifiers common to every component in this project, not specific to breadcrumb). Everything the component needs comes from `info.ctx.url`, supplied automatically by the DXP runtime for every render, not selected by an editor.

## 3. Structure and markup
```
buildBreadcrumbTrail(ctx.url)
  -> parse ctx.url (accepts either a URL instance or a string -- info.ctx.url's exact type isn't guaranteed, so both are handled)
  -> "Home" = the URL's origin + "/"
  -> split the URL's pathname into segments
  -> 0 segments (homepage itself) -> trail is just [Home], marked current
  -> 1+ segments -> keep only the last (MAX_LEVELS - 1) = 2 segments (closest to the current page)
       -> for each kept segment: humanizeSlug(segment) for the label, a cumulative path for the href
       -> the last kept segment is marked current (no href, rendered as plain text)
  -> render:
       nav.breadcrumb[aria-label=Breadcrumb]
         ol.breadcrumb__list
           -- repeated once per trail entry --
           li.breadcrumb__item
             span.breadcrumb__separator [aria-hidden=true]   (omitted on the first item; inline chevron SVG, matching card's own ARROW_RIGHT_SVG convention)
             a.breadcrumb__link[href]                         non-current entries
             -- or --
             span.breadcrumb__current[aria-current=page]      the current page only, no href
```

## 4. States and variants
- **Default (3 levels):** a page 2+ segments deep -- `Home > {parent} > {current page}`. See `default` preview.
- **Shallow (2 levels):** a page directly under Home (1 URL segment) -- `Home > {current page}`, not padded to 3.
- **Homepage (1 level):** 0 URL segments -- just `Home`, rendered as the current (non-linked) item, no separator.
- **Deep path (still 3 levels):** a page 3+ segments deep -- only the 2 segments closest to the current page show; everything nearer Home is dropped silently (no ellipsis). See assumption 1.
- **Hyphenated/leading-hyphen slugs:** humanized per assumption 2 -- e.g. `-example-page` renders as "Example page".

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | builds the trail from `info.ctx.url` alone (`buildBreadcrumbTrail()`/`humanizeSlug()`), no `info.fns` call, then renders via `renderBreadcrumb()` |
| static CSS | breadcrumb.css | imported via project entry.js, not referenced in manifest |
| preview default | inline in this spec's frontmatter (empty input -- this component takes no input, so preview data is just `{}`; the rendered trail always depends on the (mocked) `ctx.url`, not on `input`) | |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **The exact type/shape of `info.ctx.url` on a real, published (non-Page-Builder-preview) page.** Handled defensively (accepts a `URL` instance or a string), based on `dxp-inspector`'s own `serialiseUrl()` helper doing the same `instanceof URL` check -- but not independently confirmed against a real content page's `ctx.url` this session (only `dxp-inspector`'s own generic ctx dump has been checked previously, for a different purpose). If `ctx.url` is ever `undefined`/unparsable, the component falls back to `Home` only (href `/`), rendered as a non-current, non-linked-anywhere-else item -- degrades gracefully rather than throwing, but hasn't been exercised against a real broken/missing `ctx.url` case.
2. **Whether Squiz Page Builder's own in-editor preview (`ctx.editor` true, per `dxp-inspector`'s own note: "In Page Builder, ctx.url is usually the DXP preview URL, not the public site URL") produces a sensible-looking trail.** The component doesn't special-case editor mode at all -- it'll build a trail from whatever URL Page Builder's preview actually supplies, which may not visually match the eventual published page's real breadcrumb until viewed live.

## 7. Design tokens
- Container background: `var(--clr-bg-shade)` -- the same light "alt background" ash-gray token this project's own shared `[data-cc*="background: alt"]` layout modifier already uses (`src/css-components/layout/layout.css`), applied here directly rather than conditionally, since the user wants the breadcrumb to always render on this alt background, not toggle it via `containerModifiers`. No top border any more -- see assumption 5.
- Links: `var(--clr-link-default)` / `var(--clr-link-hover)` (hover/focus), `var(--type-body-default-*)` typography, no underline until hover.
- Current page (last item): `var(--clr-text-default)`, same typography, no link styling at all (plain text).
- Separator: inline SVG chevron (`currentColor`), coloured via `var(--clr-link-hover)` -- reuses this project's existing orange/red accent token rather than inventing a new colour, since no dedicated "breadcrumb separator" token exists.
- Spacing: `var(--sp-md)`/`var(--sp-xl)` (container padding), `var(--sp-xs)` (gaps between items/separator).
- Focus: `var(--outline-focus)` on links, same convention as every other component in this project.

## 8. Accessibility
- Wrapped in `<nav aria-label="Breadcrumb">` -- a landmark, identifiable independent of visual position on the page.
- `<ol>` for the trail itself -- an ordered list is semantically correct for a sequence with a defined hierarchy.
- The current page is a `<span aria-current="page">`, not a link -- matches the standard breadcrumb accessibility pattern (the current page shouldn't link to itself).
- Separators are `aria-hidden="true"` -- purely decorative, the list's own DOM order already conveys sequence to assistive tech.
- Every link has a visible focus outline (`var(--outline-focus)`).

## 9. Source evidence
- **User-provided screenshot:** a 3-level breadcrumb trail (Home, one intermediate page, current page) over a real NT Government page -- navy link text, orange chevron separators, plain (non-link) styling for the current page. Directly informed the CSS token choices in §7 and the 3-level example in §4. Fixtures/examples in this spec, `main.js`, and `breadcrumb.stories.js` use fully generic placeholder names, not the screenshot's real page names -- see assumption 3. The dark top border originally read from this screenshot was later confirmed by the user to be a misread -- that bar belonged to the surrounding page, not the breadcrumb itself -- and removed; see assumption 5.
- **Direct user requirement:** "there is nothing for user to select. It should automatically pick the current page and previous pages links.. only up to 3 levels" -- the core zero-input, URL-derived, 3-level-cap design.
- **Direct user example (slug humanization):** "in the url it might look like for example domain.com/services/-our-services so it should be home > Services > Our services" -- the exact `humanizeSlug()` behaviour in assumption 2, including the leading-hyphen edge case (the user's own quote already used a generic placeholder domain/slug, not the real site).
- **This session's own prior investigation** (see assumption 1): two mechanisms were seriously explored and rejected before URL-based derivation was chosen -- `info.fns`-based ancestor resolution (ruled out via real evidence: two live-resolved assets this session had no lineage field anywhere) and a Squiz keyword (`%globals_asset_linking_lineage%`, a real SSJS snippet the user supplied) bridged via either a parameterised Asset Listing or a client-side DOM pairing (both explicitly declined by the user in favour of the simpler URL-only approach).
- **This project's `card`/`image-gallery`/`document` components:** `componentAttrs()`/`containerModifiers` usage, the inline-SVG-icon convention (`ARROW_RIGHT_SVG` in `card`), and the general function-file structure (main export near the top, helpers below in call order, per `docs/component-styleguide.md`) are all reused verbatim.
