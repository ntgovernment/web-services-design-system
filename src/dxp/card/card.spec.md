---
name: card
displayName: Card
namespace: ntg
description: A responsive grid of cards generated from one shared list of selected Squiz assets, and/or every child of a picked parent/folder asset. Card mode (Display Cards / Homepage Cards / Mini Cards / News Cards) controls how those same assets are displayed. Asset selection is Asset-Tree-only, restricted to a configurable set of asset types. No card field is manually editable; everything is derived from the selected assets.
_specVersion: 1
version: 0.5.30
type: edge
mainFunction: main
icon:
  id: web_stories
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: cardMode
        type: string
        format: null
        required: false
        default: Display Cards
        title: Card mode
        description: How the selected assets are displayed.
        confidence: evidenced
        evidence: user
        notes: |
          Plain `enum` (not `oneOf`/`const`/`title`) -- a friendly-label attempt via `oneOf` was tried and reverted after a real deploy rejected it: `ui:metadata.quickOption` is only valid on "boolean or enum based properties," and `oneOf` doesn't count as enum-based even with equivalent `const` values. Since `quickOption` (the capsule quick-switch) was already a confirmed-working feature before that attempt, plain `enum` + `quickOption` was kept and the friendly-label idea dropped. See assumption 5. Dropdown shows the raw enum values directly -- `pages`/`miniCards` were renamed to `Display Cards`/`"Mini Cards"` for display clarity (same mechanism, stored value doubles as the label).
          Third value `Homepage Cards` added 0.5.9 at the user's direct request, positioned second in the enum array -- alphabetical order doubling as the user's explicitly requested dropdown order. See assumption 6.
          Fourth value `News Cards` added revision 0.5.10, positioned last -- alphabetical order still holds (Display Cards / Homepage Cards / Mini Cards / News Cards). Unlike the other three values, `News Cards` mode also sorts resolved assets by date and defaults `layoutOptions.showSectionHeading`/`showViewAllButton` on (see assumption 7 and assumption 20/21) -- the section-wrapper heading/button itself is no longer News Cards-specific as of 0.5.36, available to every mode via `layoutOptions`.
      - key: assets
        type: array
        format: null
        required: false
        default: []
        title: Cards
        description: Select the assets to use as cards.
        confidence: evidenced
        evidence: user
        notes: |
          One shared Asset Tree picker for both card modes -- `cardMode` only changes how these same assets render (full card vs. icon+label+link), not which field is read. Each item is `format: matrix-asset-uri`, restricted via `matrixAssetTypes` to `pageStandard`/`pageContent`/`dataRecord` (Standard Page/Content Page/Data Record) -- confirmed against a real deploy, see assumption 3.
      - key: parentAsset
        type: string
        format: matrix-asset-uri
        required: false
        default: null
        title: Parent / folder
        description: Or select a folder or parent asset to include all of its children as cards.
        confidence: evidenced
        evidence: user
        notes: |
          Single field, `matrixAssetTypes: ["folder","pageStandard","pageContent"]` -- confirmed to reliably restrict the picker on a single (non-array) field, unlike `assets`. Its children are resolved via a Squiz Matrix Asset Listing configured as a JSON feed (a plain fetch(), not info.fns -- see assumption 8), then re-resolved through the exact same fns.resolveUri()/per-mode mapping path as an individually-picked asset. Reinstates a feature ("parent-mode auto-expansion") that was fully built and confirmed working in an earlier revision of this project (predating this session), then removed by explicit user decision to keep the component simple -- not because it didn't work. No `default` key in the manifest itself (revision 0.5.22) -- see assumption 13; `main.js` still defaults it to `""` at the JS level via destructuring.
      - key: visibilityOptions
        type: object
        format: null
        required: false
        default: null
        title: Visibility options
        description: Show or hide fields across all cards. Applies to Display Cards and News Cards; no effect in Homepage Cards or Mini Cards.
        confidence: evidenced
        evidence: user
        notes: |
          A collapsed-by-default group (`ui:metadata.collapsedByDefault: true`), matching the exact pattern already established by `componentCustomisation` (`_utils/layout.properties.json`) -- object type, group-level description, no per-field help text on the booleans inside. Contains `showImage`/`showTags`/`showDate`/`showDescription` (all boolean, default `true`). `main.js` destructures them out of `input.visibilityOptions` (defaulting to `{}` if the group itself is absent) rather than flat top-level fields. See assumption 10 and assumption 17.
      - key: layoutOptions
        type: object
        format: null
        required: false
        default: null
        title: Layout options
        description: Heading and "view all" button above the grid.
        confidence: evidenced
        evidence: user
        notes: |
          A collapsed-by-default group, same pattern as `visibilityOptions`. Two independent boolean/value pairs, each title-only (no per-field description, per the user's "keep help text minimal" request -- see assumption 21): `showSectionHeading` + `sectionHeading` (string, default `"What we are doing"`, inline-editable, free text -- replaces the old fixed News Cards-only heading), and `showViewAllButton` + `viewAllButton` (`type: SquizLink`, no default -- same type/resolution as `global-alert`'s `link`/`actionButton` fields, giving editors both a free-text label and an asset-tree link picker in one field, replacing the old auto-derived-from-`info.ctx.url` "/news" href). Neither boolean has a manifest `default` -- deliberately left undefined so `main.js` can apply a per-`cardMode` default (`cardMode === "News Cards"` when unset), since a single static schema default can't vary by mode. See assumption 20 and assumption 21 (the two-toggle split).
previews:
  single-page:
    functionData:
      main:
        inputData:
          type: json
          data:
            cardMode: Display Cards
            assets: ['matrix-asset://ntg/1001']
  mixed:
    functionData:
      main:
        inputData:
          type: json
          data:
            cardMode: Display Cards
            assets: ['matrix-asset://ntg/1001', 'matrix-asset://ntg/1003']
  mini-cards:
    functionData:
      main:
        inputData:
          type: file
          path: previews/mini-cards.data.json
  homepage-cards:
    functionData:
      main:
        inputData:
          type: file
          path: previews/homepage-cards.data.json
  news-cards:
    functionData:
      main:
        inputData:
          type: file
          path: previews/news-cards.data.json
mockedUris:
  matrix-asset://ntg/1001:
    type: file
    path: previews/mocks/page-1001.json
  matrix-asset://ntg/1003:
    type: file
    path: previews/mocks/page-1003.json
  matrix-asset://ntg/3101:
    type: file
    path: previews/mocks/mini-card-3101.json
  matrix-asset://ntg/3102:
    type: file
    path: previews/mocks/mini-card-3102.json
  matrix-asset://ntg/3103:
    type: file
    path: previews/mocks/mini-card-3103.json
  matrix-asset://ntg/2101:
    type: file
    path: previews/mocks/homepage-card-2101.json
  matrix-asset://ntg/2102:
    type: file
    path: previews/mocks/homepage-card-2102.json
  matrix-asset://ntg/2103:
    type: file
    path: previews/mocks/homepage-card-2103.json
  matrix-asset://ntg/2104:
    type: file
    path: previews/mocks/homepage-card-2104.json
  matrix-asset://ntg/2105:
    type: file
    path: previews/mocks/homepage-card-2105.json
  matrix-asset://ntg/4101:
    type: file
    path: previews/mocks/news-card-4101.json
  matrix-asset://ntg/4102:
    type: file
    path: previews/mocks/news-card-4102.json
  matrix-asset://ntg/4103:
    type: file
    path: previews/mocks/news-card-4103.json
_specAssumptions:
  - ref: 1
    subject: functions.main (metadata key names)
    assumed: |
      Cards read href<-url (confirmed generic MatrixAssetSchema field), title<-metadata.content-cardTitle (falling back to name), description<-metadata.content-cardDescription, actionText<-metadata.content-cardButtonText (falling back to a fixed constant), and icon<-metadata.content-cardIcon (Mini Cards mode) -- all four confirmed against the real "Content - 04 Card support" Matrix metadata schema (an asset export XML the user provided directly), not guessed.
      `tagLabel`/`date` (read from metadata.Category/.Date) have NO confirmed match in that schema and remain a best-effort guess. `image` is resolved via the schema's `content-cardImagePhoto` field -- see ref 2 for how.
    alternatives: [Different metadata key names entirely for tagLabel/date, e.g. a schema not covered by the provided export]
    reason: The user provided a real Matrix asset export (`export.xml`, a "Content - 04 Card support" Metadata_Schema) defining the actual field names in use -- title/description/icon/actionText all had exact matches; tagLabel/date did not appear anywhere in that schema.
    impact: If the real tagLabel/date key names differ (or don't exist), those two card fields render blank (graceful degradation, never a crash). Since content-cardTitle/-cardDescription/-cardIcon/-cardButtonText/-cardImagePhoto are now confirmed, cards should populate real content correctly once live-tested.
  - ref: 2
    subject: functions.main (content-cardImagePhoto Related Asset resolution)
    assumed: |
      `content-cardImagePhoto` is a **Metadata_Field_Related_Asset** field storing the referenced image asset's bare numeric ID (confirmed via a real Matrix screenshot showing "content-cardImagePhoto #1626148" next to the selected image's own "#1625449") -- not a full `matrix-asset://` URI. `resolveCardImage()` reads the first value of `metadata.content-cardImagePhoto`, builds a `matrix-asset://<domain>/<id>` URI by reusing the domain segment already present in the page's own selected-asset URI (no hardcoded domain), and resolves it via a second `fns.resolveUri()` call -- same confirmed-working function as everything else, no new resolution mechanism. Falls back to the generic `thumbnail` attribute if the metadata field is empty or fails to resolve.
      `content-cardTopic` (the closest match to tagLabel/category) is also a Related Asset field but is NOT yet implemented -- `tagLabel` still reads the unconfirmed `metadata.Category`.
    alternatives: [Resolve content-cardTopic the same way, once/if tagLabel needs it, Treat a bare ID differently if a live test later shows the value isn't actually a plain numeric ID]
    reason: Confirmed directly from a Matrix screenshot (not guessed) that the field stores a bare ID; reusing the domain from the already-resolving page URI avoids hardcoding a tenant-specific domain string, keeping this portable across environments.
    impact: Cards now show the author-picked photo when `content-cardImagePhoto` is set, falling back gracefully to the generic `thumbnail` (then to no image) otherwise. `tagLabel`/`content-cardTopic` remains unimplemented -- cards still show no tag/category.
  - ref: 3
    subject: functions.main.input (matrixAssetTypes type codes)
    assumed: The Asset Tree picker is restricted to `pageStandard`/`pageContent`/`dataRecord`.
    alternatives: [A broader or narrower type list, if more asset types should be selectable later]
    reason: User explicitly required restricting selection to these three asset types.
    impact: Confirmed correct via a real deploy (an initial guess, `contentPage`, was rejected by the live Squiz validator; the real code is `pageContent`, cross-referenced against the installed `@squiz/dxp-cli-next` package's own schema). Source of truth for adding more types later is that package's `DxContentMetaSchema.json` (`matrixAssetEnum`), not a guess.
  - ref: 4
    subject: functions.main (resolveUri response shape)
    assumed: "`fns.resolveUri(uri)` may return either a `{ ok, data }` envelope (Storybook mocks) or the bare asset (believed to be the real live-page shape -- dxp-inspector wraps every result in `{ ok, data }` itself for display, so its output doesn't distinguish the two)."
    alternatives: [always-wrapped (the earlier assumption), always-bare]
    reason: Assuming a single shape broke `content-nester` live when it read `result.data.contents` against a bare asset, so every asset-picker read must tolerate both.
    impact: main.js's `resolveAsset()` reads `res && "data" in res ? res.data : res`, checking for the `data` key's presence (not truthiness) so a legitimate `{ data: null }` "not found" envelope isn't misread as the raw asset. Storybook keeps mocks in both shapes (`{ ok, data }` by default, one story bare) so both stay covered.
  - ref: 5
    subject: functions.main.input (single shared asset picker; dropdown display text)
    assumed: |
      One `assets` field feeds both card modes -- `cardMode` only changes rendering, not which field is read. A separate attempt to label `cardMode`'s dropdown options ("Page"/"Mini Cards" instead of the raw enum values) via `oneOf`/`const`/`title` was reverted after a real deploy failed with "ui:metadata property quickOption is only valid for boolean or enum based properties" -- `oneOf` isn't enum-based per Squiz's validator, so it's incompatible with the `quickOption` capsule feature already in use on this field. Reverted to plain `enum` to keep `quickOption` working.
      Since Squiz displays a plain `enum`'s raw values directly (no separate label mechanism compatible with `quickOption`), the confirmed-safe way to make the dropdown text itself read properly is to make the stored value the human-readable string. Applied to both values: `pages` -> `Display Cards` (naming clarity) and `miniCards` -> `"Mini Cards"` (with a space, chosen explicitly by the user over dropping `quickOption`).
    alternatives: [Keep two separate fields, one per mode (rejected, this revision); drop quickOption instead to use oneOf/title for true label/value separation (not chosen -- quickOption was the already-confirmed-working feature)]
    reason: Explicit user request for a simpler editing experience (one selection area, short field descriptions) -- confirmed working. The friendly-label-via-oneOf part conflicted with an already-working feature and was dropped once that conflict was confirmed via a real deploy error, not guessed. User then explicitly chose the stored-value-rename path for `"Mini Cards"` over dropping `quickOption`.
    impact: |
      `cardMode`'s dropdown now shows `Display Cards`/`"Mini Cards"` -- both properly formatted, no camelCase -- and `quickOption`'s capsule quick-switch still works. The stored value `"Mini Cards"` (with a space) is now the literal used everywhere in code/data (main.js's comparison, manifest enum, all preview/story data) -- not just a display label.
  - ref: 6
    subject: functions.main (Homepage Cards mode -- markup and metadata reuse)
    assumed: |
      A third `cardMode` value, `"Homepage Cards"`, renders each selected asset as icon + title + a dotted horizontal divider + description, with no surrounding card border/background (unlike `Display Cards`' bordered card or `"Mini Cards"`' bordered icon box) -- matching a user-provided screenshot of 5 items ("Our services", "Cyber security", "Digital Futures", "Government records", "Publications"). No new metadata fields: icon reuses `content-cardIcon` (same field as Mini Cards mode), title reuses `content-cardTitle` falling back to `name` (same as Display Cards mode), description reuses `content-cardDescription` (same as Display Cards mode). Whole item is one `<a>` when the asset has a `url`, matching both other modes' link-or-non-interactive-element pattern.
    alternatives: [A dedicated metadata field for Homepage Cards' title/description separate from Display Cards' (rejected -- user explicitly said "Icon and metadata getting from the same fields as already we have defined"), Keep the divider as a solid rule instead of dotted (rejected -- screenshot clearly shows a dotted/dashed line, not solid)]
    reason: User's explicit instruction: "Icon and metadata getting from the same fields as already we have defined... icon can take from same content-cardIcon metadata field" -- directly confirms field reuse, no new metadata contract. The screenshot is the sole source for the visual treatment (icon+title header row, dotted divider, description below, no box).
    impact: Since this mode reuses fields already confirmed against the real "Content - 04 Card support" metadata schema (ref 1), there is no new unconfirmed metadata key here -- only the exact dotted-divider rendering (border-style vs. a repeating-background technique) is a CSS implementation choice with no token to match against, not a data-contract risk.
  - ref: 7
    subject: functions.main (News Cards mode -- section wrapper, fixed icon/tag, date field, sort order)
    assumed: |
      A fourth `cardMode` value, `"News Cards"`, matching a user-provided screenshot of a "What we are doing" section: a heading + "View all" button above a 3-up grid of cards (image, then a header row of a fixed document icon + fixed "News" tag + a date, a thin divider, then title + description, no footer/button). Distinct from the other three modes in three ways, all per explicit user decision:
      1. **Section wrapper is fixed text, not editable inputs** -- heading "What we are doing" and button label "View all" are hardcoded constants (`NEWS_SECTION_TITLE`/`NEWS_VIEW_ALL_LABEL` in main.js), not new manifest fields. The button's href was originally a literal Squiz site-metadata macro (`%globals_site_metadata_site-news^as_asset:asset_url%`) the user supplied directly -- confirmed NOT to work for edge components and replaced with a derived same-domain "/news" link; see ref 16.
      2. **Icon and tag label are fixed/standard for every card**, not per-item metadata -- explicit user correction ("the little icon on this is not same as previous icon coming from content-cardIcon.. this should be standard same icon for every card"). `NEWS_CARD_ICON`/`NEWS_TAG_LABEL` constants, same pattern as the section wrapper's fixed text. (The icon itself, and its constant, were removed in ref 14 -- the tag label remains fixed, just restyled to reuse `.card__tag`.)
      3. **Date reads a new metadata field**, `news-datePublished` -- distinct from Display Cards' unconfirmed `Date` field, given directly by the user ("news data comes from asset_metadata_news-datePublished"; the `asset_metadata_` portion is Squiz's macro-reference prefix, not part of the literal metadata object key, by direct analogy with `content-cardTitle`/`content-cardIcon` already being used as literal keys without any such prefix).
      Everything else reuses already-established mechanisms: title/description/image resolution are identical to Display Cards mode (`content-cardTitle` falling back to `name`, `content-cardDescription`, `content-cardImagePhoto` via the same `resolveCardImage()`). Cards are sorted newest-first by `news-datePublished` (`Date.parse` on the same "D MMM YYYY" display format already used by Display Cards' `Date` field; unparsable/missing dates sort last rather than crashing) -- explicit user requirement, since `assets` selection order isn't guaranteed to be date order.
    alternatives: [Make the heading/button label editable manifest inputs (considered directly with the user, explicitly rejected in favour of fixed text), Cap News Cards at exactly 3 rendered items to match the screenshot literally (considered directly with the user, explicitly rejected -- the shared `assets` field can hold any number, all rendered, sorted), Read the tag label from metadata.Category like Display Cards mode (rejected -- user explicitly said the icon "should be standard... for every card," and the tag text is part of the same fixed visual treatment as the icon)]
    reason: Every deviation from "just add a new visual style, same as Homepage Cards" was an explicit, direct user instruction during this conversation -- not inferred from the screenshot alone (a screenshot cannot show whether text is fixed vs. editable, or where a href macro comes from).
    impact: If a real site's metadata field name differs from `news-datePublished`, date renders blank for every card (graceful, never a crash) and sorting degrades to a stable no-op (all dates parse to the same -Infinity fallback, so cards keep their `assets` selection order) until the real field name is confirmed. The fixed heading/button/icon/tag text carry no data-contract risk since they're hardcoded, not derived.
  - ref: 8
    subject: functions.main (parent/folder auto-expansion reinstated via Asset Listing JSON feed, this revision 0.5.15)
    assumed: |
      Parent-mode auto-expansion is back, requested directly by the user after this project separately confirmed a working mechanism for it. A new `parentAsset` field (single matrix-asset-uri, `matrixAssetTypes: ["folder","pageStandard","pageContent"]`) lets an editor pick one parent/folder asset whose children are unioned into `assets`. Mechanism: `resolveParentChildUris()` parses `parentAsset`'s domain and numeric ID (via `parseAssetUri()`) directly out of its own `matrix-asset-uri` (no `info.fns` call needed for this step), fetches `{ASSET_LISTING_BASE_URL}?rootId={id}` (a Squiz Matrix Asset Listing configured, in Matrix, as a JSON feed with a Dynamic Parameter of type "Replacement Root Node" -- both the base URL and the `rootId` param name are hardcoded constants in main.js, not editor-configurable), and extracts only each returned item's `id`. Those IDs are rebuilt into full `matrix-asset://{domain}/{id}` strings and unioned with `assets` (de-duplicated by uri) *before* any per-mode resolution runs -- so every child asset still resolves through the exact same `fns.resolveUri()` + `toCard()`/`toIconCard()`/etc. path as an individually-picked asset. The Asset Listing feed's own `name`/`url`/`metadata` payload is deliberately never used for card content; only `id` is trusted, since the feed's metadata shape is a hand-built Matrix keyword template outside this codebase's control and isn't guaranteed to carry the exact `content-cardTitle`/`content-cardIcon`/etc. field names `toCard()` and friends expect.
    alternatives: [Map the Asset Listing feed's own {id, name, url, metadata} items directly into card content, skipping the second resolveUri() round-trip (rejected -- the feed's metadata keys observed in testing were inconsistent, e.g. mixing "cardTitle" and "content-cardButtonText" naming, so relying on it directly risked silently blank card fields; re-resolving via the already-proven fns.resolveUri() path guarantees identical, correct metadata handling for parent-derived cards as for individually-picked ones); Expose the Asset Listing base URL/param name as editor-configurable manifest fields (rejected -- same explicit user decision already established for the `asset-children-picker` debug component and `image-gallery`'s `imageFolder` field: hardcode in code, don't surface to the editor)]
    reason: Direct user request ("let's add that parent folder select option to card component as well") after this exact mechanism was independently built and confirmed working this session for `image-gallery` (`imageFolder` field) and validated by the purpose-built `asset-children-picker` debug component. Notably, this project's own history already contains a prior, separately-built "working Matrix Asset Listing JSON-proxy integration for parent-mode" (see §8 Source evidence) that was removed for simplicity, not because it failed -- this revision arrives at a similar mechanism independently, informed by this session's own fresh investigation rather than resurrecting that old code.
    impact: Editors can now populate any of the four card modes by picking individual assets, a parent/folder, or both together (unioned, de-duplicated by uri). If the Asset Listing feed is ever reconfigured in Matrix to change its response shape, only the `id` field is depended on here, so card *content* fields remain governed entirely by the already-confirmed `content-cardTitle`/`content-cardDescription`/etc. metadata contract (ref 1) -- the feed's own shape is not a data-contract risk for this component, only its availability (network/config) is. Not yet tested against a folder containing asset types `assets`' own `matrixAssetTypes` restriction wouldn't otherwise allow (e.g. images or non-page assets) -- such children would still attempt to resolve and render as a (likely mostly-empty) card, degrading gracefully rather than erroring, consistent with every other per-entry failure mode in this component.
  - ref: 9
    subject: functions.main (News Cards capped to 3 items, this revision 0.5.17 -- reverses ref 7's "no cap")
    assumed: |
      `"News Cards"` mode now renders only its 3 most recent cards, regardless of how many resolve from `assets`/`parentAsset` combined -- `NEWS_CARDS_MAX_ITEMS = 3` in main.js, applied via `.slice(0, 3)` *after* the existing newest-first sort (ref 7), so it's always the 3 most recent, never just the first 3 in selection/resolution order. This directly reverses the explicit "no fixed cap at 3, sorted rather than truncated" decision recorded in ref 7 -- the earlier decision was itself an explicit, direct user choice at the time (see ref 7's own history), not a mistake; this revision is a later, separate explicit user decision superseding it. Scoped to News Cards mode only -- `Display Cards`/`"Homepage Cards"`/`"Mini Cards"` are untouched and still render every resolved asset.
      Separately checked, but not changed: the "View all" button's styling. It was reported as possibly rendering as tertiary rather than primary; the button markup (`class="button news-cards__view-all"`, no `button-tertiary`/`button-secondary` modifier) was already correct -- per the shared `src/css-components/buttons/buttons.css` primitive, a bare `.button` with no modifier class *is* the Primary variant (solid `--clr-action-pirmary` background); `.button-tertiary` is what would need adding to get a tertiary look, and that class doesn't appear anywhere in this component. No code change made for this half of the request; if a live deployment still shows tertiary styling, that points to a stale deploy rather than a source defect -- the same class of issue already seen once this project (Homepage Cards' icon markup appearing outside the `<h3>` on a live page despite correct, already-deployed source).
    alternatives: [Cap at the resolve/combine step instead of after sorting (rejected -- would show the first 3 *selected* items, not the 3 most recent, defeating the point of sorting newest-first at all); Apply the same 3-item cap to the other three modes for consistency (not requested -- explicit user instruction was "this is only for news cards mode only")]
    reason: Explicit direct user request ("The output should only show 3 cards only (this is only for news cards mode only)") reversing the earlier explicit decision recorded in ref 7, plus a separate report that the View all button looked tertiary rather than primary.
    impact: A site with more than 3 News-type assets selected (individually or via `parentAsset`) now only ever shows its 3 most recent -- any editor relying on the previous "show everything, sorted" behaviour will see fewer cards after this deploy. No accessibility or markup shape change -- `renderNewsCardsSection`/`renderNewsCard` are unchanged, just given a shorter list.
  - ref: 10
    subject: functions.main (global showImage/showTags/showDate toggles, this revision 0.5.18, grouped into a collapsible visibilityOptions object in 0.5.19)
    assumed: |
      Three new boolean fields (`showImage`, `showTags`, `showDate`, all default `true`) let an editor globally suppress a whole field across every rendered card in one action -- not per-card, a single switch affecting the entire grid at once. Confirmed in scope with the user: applies identically to both `Display Cards` and `"News Cards"` modes (the only two modes with image/tag-like/date elements at all); `"Homepage Cards"`/`"Mini Cards"` have no image/tag/date fields to begin with, so the toggles are a harmless no-op there. Implementation: gated at render time, not resolve time -- `toCard()`/`toNewsCard()`/`resolveCardImage()` are completely unchanged, still resolving image/tag/date data for every card regardless of the toggles; `renderCard(card, visibility)` and `renderNewsCard(card, visibility)` each take a `{showImage, showTags, showDate}` object and simply omit that markup section when the corresponding flag is `false`, treating the field the same as if the underlying data had been absent (empty header omitted entirely if both `showTags` and `showDate` end up false, matching the existing "no tag and no date -> no `.card__header` at all" behaviour). In News Cards mode, `showTags: false` hides the fixed "News" label entirely. (At the time this was written, News Cards also had a fixed icon beside the tag that stayed visible either way -- that icon was removed entirely in ref 14, so this distinction no longer applies; `showTags` now simply hides the one remaining tag element.)

      Revision 0.5.19: moved from three flat top-level fields to one collapsible `visibilityOptions` group (`type: object`, `ui:metadata.collapsedByDefault: true`), and dropped each field's individual help text -- explicit user request, following the exact pattern already established by `componentCustomisation` (`_utils/layout.properties.json`): the group carries the description, the fields inside carry only a `title`. `main.js` now destructures `showImage`/`showTags`/`showDate` out of `input.visibilityOptions` (defaulting to `{}`) instead of directly off `input`.
    alternatives: [Gate at resolve time instead of render time, skipping resolveCardImage()'s second fns.resolveUri() call entirely when showImage is false (rejected for now -- render-time gating is simpler and lower-risk, touching only the two render functions and main()'s destructuring, not the resolve/mapping functions at all; the extra resolve call when an image is toggled off is a minor, not performance-critical, cost); Scope the toggles to Display Cards only, leaving News Cards' image/tag/date always-on (rejected -- explicit user confirmation via a direct clarifying question: toggles should apply to both modes identically)]
    reason: Direct user request for a global per-field visibility switch ("if user created a set of display cards, then user pressed turn off button for images, it won't show images"), with News Cards' scope confirmed via a direct clarifying question rather than assumed.
    impact: No change to default behaviour -- all three flags default `true`, so an existing deployed instance renders identically until an editor explicitly toggles one off. `card__description`/`card__title`/`card__action`(Display Cards' footer)/News Cards' fixed icon are all untouched by these toggles -- only image, tag/label, and date are switchable, matching exactly the three fields named in the request.
  - ref: 11
    subject: card.css (.card__footer bottom-alignment, this revision 0.5.20)
    assumed: |
      `.card__footer` (the "Find out more" action, Display Cards mode only) now aligns flush to the bottom of every card in a row, regardless of how much `.card__description` text precedes it -- previously it sat directly beneath `.card__body` with no mechanism to absorb a grid row's extra height (CSS Grid's default `align-items: stretch` makes every card in a row match the tallest card's height, but nothing inside `.card__content` was claiming that extra space, so the footer's vertical position drifted per-card based on title/description length). Fixed with a single declaration: `.card__body { flex: 1 1 auto; }` -- `.card__body` already sits inside `.card__content` (`display: flex; flex-direction: column`), so growing it to fill all available vertical space pushes whatever comes after it (`.card__footer`) to the very bottom, the standard flexbox "pinned footer" pattern. `.card__header`/`.card__footer` keep their natural (non-growing) size either side of the now-growing body.
    alternatives: [Set a fixed min-height on .card__body instead of flex-grow (rejected -- would either clip long descriptions or leave a same fixed gap even for cards not sharing a row with a taller one, whereas flex-grow adapts exactly to each row's real tallest-card height); Push .card__footer down individually via margin-top: auto on the footer itself instead of growing the body (rejected -- functionally equivalent for Display Cards, but the chosen fix reads more clearly as "the body area fills the space," matches how the same pattern would extend naturally if a future mode added more content between body and footer)]
    reason: Direct user report: "the modes which has Find out more link should be aligned to the bottom... at the moment it is currently aligned based on text length."
    impact: Only affects Display Cards mode (the only mode with `.card__footer`) -- News Cards/Homepage Cards/Mini Cards markup and CSS are untouched. Cards with short descriptions no longer show their "Find out more" link floating above where a neighbouring card's link sits; every card's footer now aligns to the same baseline within a grid row.
  - ref: 12
    subject: card.css (.card__body bottom padding when it's the last element, this revision 0.5.21)
    assumed: |
      `.card__body`'s own bottom padding is `var(--sp-xxs)` (intentionally small), on the assumption that `.card__footer` always follows it and contributes the real bottom spacing via its own padding (`var(--sp-xxs)` top + `var(--sp-xl)` bottom). News Cards mode reuses `.card__body` but has no footer at all (see card.spec.md's News Cards structure -- no `card__footer`/action for this mode), so `.card__body`'s tiny `--sp-xxs` bottom padding became the card's actual bottom spacing, with the description text sitting uncomfortably close to the card's bottom edge. Fixed with `.card__body:last-child { padding-bottom: var(--sp-xl); }` -- a structural selector, not a News-Cards-specific class, so it correctly restores full bottom spacing any time `.card__body` has no `.card__footer` sibling after it, including a hypothetical Display Cards item whose `actionText` happens to be empty (the same underlying "nothing follows the body" case).
    alternatives: [Add a News-Cards-specific class/selector instead of the generic :last-child (rejected -- the underlying problem ("no footer after body means the body's tiny bottom padding is now the card's real spacing") isn't actually News-Cards-specific, it's "whenever there's no footer," and :last-child expresses that directly without needing to know which mode is rendering); Increase .card__body's base bottom padding to var(--sp-xl) unconditionally, then reduce .card__footer's top padding to compensate (rejected -- would touch every mode's spacing including Display Cards' already-correct footer-present case, a much larger blast radius for a fix that's only needed when the footer is absent)]
    reason: Direct user report: "in news card mode... there is not enough padding.. the description text goes close to the bottom of the card."
    impact: News Cards' bottom spacing now matches the same visual weight as every other card edge (top/sides already used var(--sp-xl)). Display Cards mode is unaffected in the normal case (footer present, so .card__body is never :last-child there) -- this is purely additive spacing for the "no footer" case.
  - ref: 13
    subject: functions.main.input (parentAsset's manifest-level "" default removed, this revision 0.5.22 -- Squiz Page Builder validation bug)
    assumed: |
      `parentAsset` no longer carries `"default": ""` in the manifest -- reported bug: opening the newly-added "Visibility options" group in Page Builder surfaced a "Must match format \"matrix-asset-uri\"" error directly under the `parentAsset` field. Root cause: an empty string genuinely fails the `matrix-asset-uri` format validator, and `parentAsset` was the only optional (non-required) matrix-asset-uri field in this component that declared an explicit `"default": ""` -- every required matrix-asset-uri field elsewhere in this project (e.g. `featured-content`'s `image`/`linkAsset`) simply omits `default` entirely, since a required field has no legitimate "empty" state to default to. This was very likely a pre-existing latent validation failure, not something the Visibility options addition itself caused -- adding that adjacent field just triggered whatever re-render/re-validation pass in Page Builder that made the dormant error visible. The same exact pattern (optional matrix-asset-uri field, `default: ""`) was found and fixed identically in `document`'s own `parentAsset` and `image-gallery`'s `imageFolder` in the same pass, since both were copied from this component's field this session and carried the identical latent bug. `main.js` is unaffected -- it already destructures `parentAsset = ""` at the JS level (`const { ..., parentAsset = "" } = input`), which only applies when the property is absent/`undefined`, so removing the manifest's own default doesn't change runtime behaviour, only what Page Builder validates against.
    alternatives: [Use oneOf/anyOf to explicitly allow an empty string alongside the matrix-asset-uri format (rejected -- this project already hit real problems with oneOf on `cardMode`'s own field, reverted for breaking `quickOption`; not worth risking a second, unrelated oneOf-related Page Builder quirk on a field that already works correctly once the default is simply removed); Set default to null explicitly instead of omitting the key (rejected -- every other optional/required matrix-asset-uri field in this project's manifests achieves "no default" by omitting the key entirely, not by setting an explicit null; matching that existing convention rather than inventing a new one)]
    reason: Direct user bug report: "when I click on Visibility options in card component. I get an error just under Parent select folder option saying... Must match format \"matrix-asset-uri\"."
    impact: The false-positive validation error is gone for `parentAsset` (and the same fix applied to `document.parentAsset`/`image-gallery.imageFolder`). No functional change to how the field behaves once an editor actually picks something -- only the spurious error on an untouched/empty field is resolved.
  - ref: 14
    subject: functions.main (News Cards' fixed icon removed, tag restyled to reuse .card__tag, this revision 0.5.23)
    assumed: |
      News Cards' per-card header no longer shows a fixed document icon (`i.fa-thin.fa-file-lines`) beside the "News" label -- just the label itself, now rendered with `class="card__tag"` (the same pill-styled class Display Cards mode uses for its own metadata-driven tag) instead of the bespoke `news-card__tag` class. `NEWS_CARD_ICON` constant and the `.news-card__icon`/`.news-card__tag` CSS rules are removed entirely as dead code. The label's *content* is unchanged -- still the fixed constant `"News"`, never sourced from per-item metadata, exactly as established in ref 7; only the markup/class used to render it changed, from a bespoke plain-text `news-card__tag` style to the shared `.card__tag` pill.
    alternatives: [Keep the icon but restyle just the tag (rejected -- explicit user instruction pasted the exact target markup, `<span class="card__tag">News</span>`, with no icon element at all); Make the tag conditionally metadata-driven like Display Cards' own Category-based tag (rejected -- user explicitly confirmed News Cards' tag stays fixed: "in this case, in news mode, it is always news tag", only the visual style should match Display Cards, not the data source)]
    reason: Direct user request with an explicit target markup snippet: "it should be a tag like below `<span class=\"card__tag\">News</span>` instead of below [icon + news-card__tag]... if there is a tag in other card mode it should pick up tag from metadata.. in this case, in news mode, it is always news tag."
    impact: News Cards' header now visually matches Display Cards' tag pill (background/uppercase/padding from `.card__tag`) instead of its own plain-text treatment. `showTags` (ref 10) still works identically -- it now simply hides the one remaining `.card__tag` element instead of hiding a separate `.news-card__tag` while leaving an icon behind.
  - ref: 15
    subject: functions.main (Asset Listing feed swapped for CONTENT_API_URL, this revision 0.5.30)
    assumed: |
      `resolveParentChildUris()` now fetches `{CONTENT_API_URL}?rootId={id}` (a new optional environment variable, `info.env.CONTENT_API_URL`) instead of the previously-hardcoded `ASSET_LISTING_BASE_URL` Asset Listing feed constant. The mechanism is otherwise unchanged: only each returned item's `id` is trusted (rebuilt into a full `matrix-asset://{domain}/{id}` string, re-resolved via `fns.resolveUri()` exactly as before, per ref 8) -- name/url/metadata from the feed itself are still never used for card content, so this swap carries none of `image-gallery`'s response-shape risk (that component reads `url`/`cardDescription` directly from the feed item; this one only ever reads `id`). CONTENT_API_URL is intended to point at a Matrix REST resource configured as an authenticated Content API proxy -- confirmed live-working via `content-api-picker` and already migrated for `image-gallery`/`document`/`side-navigation` in the same batch. No fallback: if the env var is unset, `resolveParentChildUris()` returns `[]`, same as any other resolution failure -- `parentAsset` then behaves as if it had no children, `assets` (if also set) still renders normally.
    alternatives: [Keep the Asset Listing feed hardcoded as a fallback when CONTENT_API_URL is unset; Leave card on the Asset Listing feed since, unlike image-gallery, it never had a response-shape problem to fix]
    reason: Direct user instruction to migrate every remaining Asset Listing consumer to the same CONTENT_API_URL mechanism, following the same swap already done for `image-gallery` ("let's replace other component which using asset listing into content api environment variable").
    impact: Whoever configures the DXP environment now needs `CONTENT_API_URL` set for `parentAsset` to have any effect at all -- the previously-hardcoded feed is gone, not kept as a fallback. Since only `id` was ever trusted from the feed, no card-content mapping logic changed; this is a lower-risk swap than `image-gallery`'s equivalent (ref 6 there), which did depend on the feed's exact field shape.
  - ref: 16
    subject: News Cards "View all" href -- Squiz keyword macro replaced with a derived same-domain "/news" link (this revision 0.5.31)
    assumed: |
      The literal Squiz site-metadata keyword macro (`%globals_site_metadata_site-news^as_asset:asset_url%`, ref 7) never actually got substituted -- confirmed by the user testing a live deployment. Keyword substitution only happens in classic Matrix print/template rendering, not on a string an edge component's `main()` returns as its own HTML output; this is the exact same limitation this project already confirmed for `%globals_asset_linking_lineage%` during the `breadcrumb` investigation. Replaced with `buildNewsViewAllHref(info.ctx.url)`, which parses `info.ctx.url`'s origin and appends `/news` -- the same URL-derivation mechanism `breadcrumb` already uses for its own "Home" link, confirmed working against a real Squiz backend. Falls back to a bare `/news` (site-root-relative) if `ctx.url` is missing or fails to parse, rather than throwing. Now emitted via `escURL()` like any other href, since it's a real URL, not a macro whose `%`/`^` characters needed protecting from encoding (the previous unescaped-emission rationale in ref 7 no longer applies).
    alternatives: [Hardcode a specific domain's "/news" URL directly in main.js (rejected -- this design system is reused across sites/domains, and a hardcoded domain would be wrong everywhere except one); Add an editor-configurable SquizLink field for this href (rejected -- reverses the explicit "fixed text, not editable manifest inputs" decision in ref 7, and the user's request was specifically "go to a page called news which is in the same root level," i.e. derived automatically, not picked per-instance)]
    reason: Direct user report ("below URL is not working.. I think Squiz keywords cannot render in JS") plus explicit direction: "I want that to go to a page called news which is in the same root level."
    impact: "View all" now resolves to a real, working URL on every deployment without any Matrix-side keyword configuration required. `NEWS_VIEW_ALL_HREF` constant removed entirely from main.js.
  - ref: 17
    subject: functions.main (showDescription added to visibilityOptions, this revision 0.5.33)
    assumed: |
      A fourth boolean, `showDescription` (default `true`), added alongside `showImage`/`showTags`/`showDate` inside the existing `visibilityOptions` group -- same mechanism exactly (ref 10): gated at render time only, `toCard()`/`toNewsCard()` are unchanged and still resolve `content-cardDescription` regardless of the toggle; `renderCard()`/`renderNewsCard()` each now check `visibility.showDescription && card.description` before emitting `.card__description`, so a `false` toggle behaves identically to the underlying asset simply having no description. Applies to `Display Cards` and `"News Cards"` (the only two modes with a description element); `"Homepage Cards"`'s own description (`homepage-card__description`) is intentionally untouched, matching ref 10's existing "no effect in Homepage Cards" scoping for the other three toggles.
    alternatives: [Also gate Homepage Cards' description behind this same flag (rejected -- not requested, and every other visibility toggle in this group is already scoped to Display Cards/News Cards only, so extending only this one flag to a third mode would be an inconsistent, unrequested scope change)]
    reason: Direct user request: "can you add another visibility option for card component to show/hide description?"
    impact: Editors can now globally hide the description text across every Display Card/News Card in the grid, the same one-switch-affects-everything behaviour as the other three toggles. No effect on Homepage Cards/Mini Cards.
  - ref: 18
    subject: functions.main (showActionLink added to visibilityOptions, this revision 0.5.34)
    assumed: |
      A fifth boolean, `showActionLink` (default `true`), added alongside the other four inside `visibilityOptions`. Same render-time-only gating mechanism: `renderCard()`'s `footerHtml` now checks `visibility.showActionLink && card.actionText` before emitting `.card__footer` (the "Find out more"/`content-cardButtonText` action link), unchanged from before except for the added flag check. Unlike `showImage`/`showTags`/`showDate`/`showDescription`, this one applies to **Display Cards only** -- `renderNewsCard()` has no footer/action-link element at all (News Cards' only interactive element is the whole card being a link, per its own established markup), so there was nothing to gate there; the `visibilityOptions` group's own description was updated to call this scoping out explicitly, the same way it already calls out "no effect in Homepage Cards or Mini Cards" for the other four.
    alternatives: [Name it showFindOutMore, tied to the literal default button label (rejected -- the label itself is editable via content-cardButtonText/ACTION_TEXT, "Find out more" is only the fallback text, so a name describing the *element* (the action link) rather than one specific possible label is more accurate long-term)]
    reason: Direct user request: "also need to add options to show/hide find out more linke from cards."
    impact: Editors can now globally hide the Display Cards footer action link across every card in the grid. No effect on News Cards (no such element exists there), Homepage Cards, or Mini Cards.
  - ref: 19
    subject: functions.main (new "Display Cards Icons" cardMode, this revision 0.5.35)
    assumed: |
      A fifth `cardMode` value, `"Display Cards Icons"`, positioned second in the enum (`Display Cards, Display Cards Icons, Homepage Cards, Mini Cards, News Cards`, keeping alphabetical order). Matches a user-provided screenshot: three bordered white cards, each with a thin outlined navy icon at top-left, a bold navy title below it, and a description paragraph below that -- no tag, no date, no footer/action link. Data shape (`{icon, title, description, href}`, sourced from `content-cardIcon`/`content-cardTitle`-falling-back-to-`name`/`content-cardDescription`) is identical to `"Homepage Cards"` -- `toIconCard()` serves both modes, with a different render function only. Markup/styling reuses Display Cards' own bordered-box primitives verbatim (`.card`/`.card__content`/`.card__body`/`.card__title`/`.card__description`, including hover/focus/forced-colors handling) rather than Homepage Cards' plain-link-with-dotted-divider treatment -- only a new `.card__icon` block (Font Awesome, `fa-thin` per this project's default icon-weight convention, `font-size: 2rem` matching `.mini-card__icon`'s own established convention) replaces `.card__image`'s position, and there's no header (tag/date) or footer (action link) at all.
    alternatives: [Reuse Homepage Cards' own plain-link/dotted-divider styling instead of Display Cards' bordered box (rejected -- the screenshot clearly shows a bordered card matching Display Cards' `.card` treatment, not Homepage Cards' borderless list-link style); Add a new field for this mode instead of reusing content-cardIcon/-cardTitle/-cardDescription (rejected -- identical data need to Homepage Cards, and reusing the same confirmed metadata contract avoids inventing a new one for no reason)]
    reason: Direct user request with a reference screenshot: "Can you add another mode to card component called Display Cards Icons? I attached how it looks like in the screenshot."
    impact: A new mode with its own render function and a `CARD_MODES` entry (`toIconCard()`, shared with Homepage Cards, plus `renderDisplayCardIcon()`, registered in the `CARD_MODES` table), fully independent of the other four. `visibilityOptions` (`showImage`/`showTags`/`showDate`/`showDescription`/`showActionLink`) intentionally has no effect on this mode -- not requested, and there's no image/tag/date/action-link element here to toggle in the first place (only the description could theoretically be toggled, but no dedicated request was made for that either). New preview mocks `previews/mocks/display-card-icon-610{1,2,3}.json` and `matrix-asset://ntg/610{1,2,3}` mockedUris entries added; no existing mode's fields/behaviour changed.
  - ref: 20
    subject: functions.main.input.layoutOptions (new group; News Cards' fixed section heading/button generalised to every mode, this revision 0.5.36; single `showSectionHeader` toggle superseded by ref 21's two independent ticks)
    assumed: |
      User-provided screenshot of a "Get help with" section (bold heading, generous spacing, above a grid of bordered icon cards -- a Display Cards Icons-shaped grid, not News Cards) plus a direct request: "I want that to be a free text applicable for all the modes as a heading... also the button View all in the news mode, make that an editable custom button with free text and asset picker for all the other modes. Put those 2 options in a collapsible section called Layout options. by default disable them in all the modes except enable it by default for the news card mode."

      Implemented as a new `layoutOptions` collapsible group (same pattern as `visibilityOptions`): `showSectionHeader` (boolean, deliberately no manifest `default` so it can read as `undefined` and fall back to a per-`cardMode` default in code -- a single static schema default can't vary by mode), `sectionHeading` (string, default `"What we are doing"`, replacing the old `NEWS_SECTION_TITLE` constant), and `viewAllButton` (`type: SquizLink`, replacing both the old `NEWS_VIEW_ALL_LABEL` constant and `buildNewsViewAllHref()`'s auto-derived-from-`info.ctx.url` "/news" href -- see assumption 15, now superseded). `main.js` computes `shouldShowSectionHeader = showSectionHeader !== undefined ? Boolean(showSectionHeader) : cardMode === "News Cards"`, satisfying "disable by default except News Cards" without a second, redundant per-mode field.

      The former News Cards-only `renderNewsCardsSection()` was generalised into `renderCardSection(itemsHtml, attrs, sectionHeading, link)`, called by `main()` for whichever mode is active once its `itemsHtml` is built, rather than being a News Cards-specific branch. CSS classes renamed from `.news-cards__header`/`.news-cards__title` to the generic `.card-section__header`/`.card-section__title` (declarations otherwise unchanged) -- `.news-card__*` (the per-card News styling: tag/date/divider) is untouched, since that's still News Cards-specific and unrelated to the section wrapper. The heading and button render independently of each other: a blank `sectionHeading` omits the `<h2>`, an unresolved `viewAllButton` (no `url`) omits the `<a>`, and the header row itself is omitted entirely when both are empty -- so a mode can show a heading with no button (see the `DisplayCardsIconsWithHeading` story) or vice versa.
    alternatives: [Keep the auto-derived "/news" href as a fallback when viewAllButton is unset (rejected -- News-specific derivation logic doesn't generalise to other modes, and the user's request was explicitly to make the button editor-configured, not to add a smarter fallback); Add a separate boolean toggle per mode instead of one shared showSectionHeader with a computed default (rejected -- one field with a computed default satisfies "disable by default except News Cards" without a redundant second field); Keep News Cards' heading/button fixed and add an entirely separate new field pair for the other modes (rejected -- the user explicitly asked for the News Cards fields themselves to become "free text applicable for all the modes", not a parallel mechanism)]
    reason: Direct user request, with a reference screenshot showing the pattern applied to a non-News mode and explicit default-visibility rules stated in the same message.
    impact: Breaking change to News Cards' out-of-the-box button: previously always showed "View all" linking to "/news" at the current domain with no configuration; now shows no button until an editor sets `layoutOptions.viewAllButton`. The heading still defaults to "What we are doing" via the field default, so News Cards' out-of-the-box heading is visually unchanged. Every other mode is unaffected by default (`showSectionHeader` defaults false there). `card.stories.js`'s `NewsCards` story and `previews/news-cards.data.json` both updated to set `layoutOptions.viewAllButton` explicitly, so the shipped preview/story still demonstrates the button; a new `DisplayCardsIconsWithHeading` story demonstrates the option on a non-News mode.
  - ref: 21
    subject: functions.main.input.layoutOptions (showSectionHeader split into two independent tick options; group/field help text minimised, this revision 0.5.37)
    assumed: |
      Direct user follow-up, immediately after ref 20 shipped: "I want you to take keep show section heading and button as 2 seperate tick options.. also keep help text minimul." Reverses one of ref 20's own explicit alternatives (a single shared toggle was chosen there specifically to avoid "a redundant second field" -- the user's follow-up makes clear a redundant-looking second field is exactly what's wanted, so an editor can show the heading without the button or vice versa without also having to blank out the unwanted one's text/link).

      `showSectionHeader` replaced by two booleans, each independently defaulting the same way ref 20's single toggle did (`cardMode === "News Cards"` when not explicitly set): `showSectionHeading` (paired with `sectionHeading`) and `showViewAllButton` (paired with `viewAllButton`). `main.js` computes `shouldShowSectionHeading`/`shouldShowViewAllButton` the same `!== undefined ? Boolean(...) : cardMode === "News Cards"` way, independently. `renderCardSection()` now takes both flags (`showHeading`, `showButton`) alongside the heading text and resolved link, gating each element on its own flag AND its own content check (blank heading / unresolved link still omits the element even if its tick is on) -- unchanged from ref 20's per-element omission logic, just now doubly gated. The outer wrap decision (`.card-section` wrapper vs. bare `.card-grid`) is now `shouldShowSectionHeading || shouldShowViewAllButton` (either tick is enough to wrap), not a single flag.

      Help text minimised per the second instruction, matching this project's established "keep it simple short" convention (already applied to `visibilityOptions` and every sibling boolean in this file -- title only, no description on individual booleans): `layoutOptions`' own group-level `description` shortened from a two-sentence explanation to "Heading and \"view all\" button above the grid."; `sectionHeading`'s title shortened from "Section heading" to "Heading"; `viewAllButton`'s title shortened from "View all button" to "\"View all\" button"; the two new booleans get title-only entries ("Show heading" / "Show \"View all\" button") with no description, consistent with every other boolean in this group and in `visibilityOptions`.
    alternatives: [Keep one shared toggle and add a second "and button" checkbox only when the first is off (rejected -- more fields and more conditional logic than two plain independent booleans, for no real benefit); Derive show/hide purely from whether sectionHeading/viewAllButton have content, dropping explicit toggles entirely (rejected -- would remove the "off by default except News Cards" behaviour ref 20 was built around, since a non-blank default heading text would always render once any mode had it, undesired)]
    reason: Direct, explicit user request naming both changes (two separate tick options; minimal help text) in the same message.
    impact: `layoutOptions.showSectionHeader` is no longer a valid field name -- any content already saved against it (none known to exist yet outside this component's own fixtures) would need to move to `showSectionHeading`/`showViewAllButton`. Default rendered output is unchanged (News Cards still shows both by default; every other mode still shows neither), since both new booleans compute the same per-mode default the old single one did. `card.stories.js`'s `DisplayCardsIconsWithHeading` story now demonstrates the two ticks working independently (heading on, button off) rather than a single combined toggle.
---

# Card

## 1. Purpose
A responsive grid of cards in one of five modes, selected via `cardMode` -- all driven by the same `assets` selection, one shared Asset Tree picker:
- **Display Cards** (default) -- image, category tag, date, title, description, and a "find out more" action, generated automatically from the selected assets' own metadata.
- **Display Cards Icons** -- the same bordered card box as Display Cards, but an icon in place of an image, and no tag/date/action-link elements -- see assumption 19.
- **Homepage Cards** -- icon + title + a dotted horizontal divider + description, no surrounding card border/background; a lighter-weight navigation-card treatment for a homepage-style quick-links section.
- **Mini Cards** -- a grid of small icon + label link cards; icon and label are read from the same selected assets' metadata/name.
- **News Cards** -- a dated news section: a grid of cards (image, fixed News icon/tag + date, title, description), sorted newest-first and capped to the 3 most recent. Defaults `layoutOptions.showSectionHeading`/`showViewAllButton` on -- see assumption 7 and assumption 9 (the 3-item cap).

No card field is manually editable in any mode -- everything is derived from the selected assets, except the per-card News Cards icon/tag (a hardcoded constant, not per-item metadata -- see assumption 7) and the `layoutOptions` section heading/button, which are editor-supplied free text/link rather than derived from asset metadata (see assumption 20; available to every mode, not just News Cards). `assets` is Asset-Tree-only (`format: matrix-asset-uri`, no free-text entry) and restricted to a configurable set of asset types (`matrixAssetTypes`) -- see assumption 3.

An optional `layoutOptions` group (`showSectionHeading`, `sectionHeading`, `showViewAllButton`, `viewAllButton`) wraps any mode's `.card-grid` in a heading and/or "View all" button -- two independent tick options, each defaulting on for News Cards and off for every other mode unless explicitly toggled -- see assumption 20/21.

A second, optional field, `parentAsset`, lets an editor pick one parent/folder asset instead of (or alongside) individually picking `assets` -- its children are unioned in automatically. This reinstates "parent-mode auto-expansion," explored and implemented in an earlier revision (predating this session) then removed to keep the component simple, now rebuilt via a different, confirmed-working mechanism -- see assumption 8. A temporary Debug mode was also explored in that same earlier revision and remains removed -- see git history if it's wanted again.

## 2. Inputs
Single function (`main`), seven inputs.

- `cardMode` (string, `"Display Cards"` | `"Display Cards Icons"` | `"Homepage Cards"` | `"Mini Cards"` | `"News Cards"`, default `"Display Cards"`) -- selects how the selected assets render. Enum order is alphabetical, doubling as the dropdown's display order. Quick-switchable from the component's capsule control (`ui:metadata.quickOption`) -- see assumption 5 for why this is a plain `enum`, not friendly-labelled, assumption 6 for the Homepage Cards addition, assumption 7 for News Cards, and assumption 19 for Display Cards Icons.
- `assets` (array of strings, each `format: matrix-asset-uri`, `matrixAssetTypes: ["pageStandard","pageContent","dataRecord"]`, default `[]`) -- one or more selected assets; each becomes one card. In News Cards mode, rendered newest-first by date regardless of selection order, capped to the 3 most recent -- see assumption 9.
- `parentAsset` (single string, `format: matrix-asset-uri`, `matrixAssetTypes: ["folder","pageStandard","pageContent"]`, default `""`) -- optionally, one parent/folder asset whose children are all included as cards too, unioned with `assets` and de-duplicated by uri. See assumption 8.
- `visibilityOptions` (object, collapsed by default, matching `componentCustomisation`' own pattern) -- `showImage` / `showTags` / `showDate` / `showDescription` / `showActionLink` (booleans, all default `true`) inside it are global switches, not per-card, that suppress that field across every rendered card at once. `showImage`/`showTags`/`showDate`/`showDescription` apply identically to `Display Cards` and `"News Cards"`; `showActionLink` applies to `Display Cards` only (News Cards has no footer/action-link element). No effect in `"Homepage Cards"`/`"Mini Cards"` for any of the five. See assumption 10, assumption 17, and assumption 18.
- `layoutOptions` (object, collapsed by default, same pattern as `visibilityOptions`) -- two independent boolean/value pairs, each with no manifest default (effective default for both booleans is `cardMode === "News Cards"` unless explicitly set): `showSectionHeading` + `sectionHeading` (string, default `"What we are doing"`, inline-editable), and `showViewAllButton` + `viewAllButton` (`type: SquizLink`, no default). Wraps that mode's `.card-grid` in a `.card-section` whenever either boolean is true, with an optional `<h2>` (from `sectionHeading`, shown only when `showSectionHeading` is true AND the text isn't blank) and an optional "View all" button (from `viewAllButton`, shown only when `showViewAllButton` is true AND the link resolves). Applies identically to every card mode. See assumption 20 and assumption 21.

## 3. Structure and markup

Before any per-mode resolution runs, `resolveCombinedAssets(assets, parentAsset, contentApiUrl)` unions the two input fields into one list, shared by all four modes:
```
resolveCombinedAssets(assets, parentAsset, contentApiUrl)
  -> resolveParentChildUris(parentAsset, contentApiUrl):
       -> parse domain + numeric id out of parentAsset's own matrix-asset-uri (no info.fns call)
       -> fetch(`${contentApiUrl}?rootId=${id}`) -- contentApiUrl is info.env.CONTENT_API_URL, plain fetch(), not info.fns
       -> extract only each returned item's `id`, rebuild as matrix-asset://{domain}/{id}
       -> any failure (no parentAsset, env var unset, bad uri, network error, non-array response) -> zero uris, never throws
  -> concatenate assets + parentChildUris, de-duplicated by uri
```
Every mode's `resolveItems()` call (below) operates on this combined list exactly as before -- parent-derived assets resolve through the identical `fns.resolveUri()` + per-mode mapping path as individually-picked ones, so no mode's markup or metadata handling changed. See assumption 8.

**`Display Cards` mode:**
```
div.card-grid                              (responsive: 3 columns desktop / 2 tablet / 1 mobile)
  a.card[href] (or article.card, per card)  (one per resolved asset)
    div.card__image
      img                                  resolved content-cardImagePhoto asset's url/name, falling back to {asset.thumbnail.url}/.alt -- see assumption 2
    div.card__content
      div.card__header                     (omitted if the asset has neither a category nor a date)
        span.card__tag                     first value of {asset.metadata.Category} -- unconfirmed, see assumption 1
        span.card__date                    first value of {asset.metadata.Date} -- unconfirmed, see assumption 1
      div.card__body
        h3.card__title#{titleId}           first value of {asset.metadata.content-cardTitle}, falling back to {asset.name}
        p.card__description                first value of {asset.metadata.content-cardDescription}
      div.card__footer
        span.card__action                  first value of {asset.metadata.content-cardButtonText}, falling back to "Find out more"; arrow-right icon fixed
```

Resolution runs *before* markup generation:
```
resolveItems(assets, info.fns, map)   (one generic resolver for every mode; `map` chosen from CARD_MODES)
  -> for each uri in assets, in parallel:
       -> resolveAsset(uri, fns)   (fns.resolveUri, wrapped or bare result accepted, failures -> null)
       -> map the resolved asset through toCard(), which itself resolves the image:
            resolveCardImage(page, domain, fns):
              -> read first value of metadata.content-cardImagePhoto (a bare asset ID)
              -> build matrix-asset://<domain>/<id> (domain reused from this same source uri)
              -> resolveAsset(imageUri, fns)
              -> fall back to page.thumbnail if that field is empty or fails to resolve
       -> any failure for this entry -> zero cards for this entry only, never throws
  -> flatten all per-entry results into one combined card list
  -> render each card into the grid
```

**`"Homepage Cards"` mode:**
```
div.card-grid                              (same responsive 3/2/1-column grid as the other two modes)
  a.homepage-card[href] (or div.homepage-card, per item, when href is empty)  (one per resolved assets entry, in array order; no border, hover background only)
    h3.homepage-card__title#{titleId}      icon + title live inside the same heading element (revision 0.5.14, matching the reference's own markup)
      i.fal.fa-lg.fa-{icon} [aria-hidden=true]   first value of {asset.metadata.content-cardIcon}, prefixed "fal fa-lg fa-" -- icon has no colour/size rule of its own, inherits the title's colour (incl. on hover) and its size from the fa-lg class
      {title text}                         first value of {asset.metadata.content-cardTitle}, falling back to {asset.name} -- same field as Display Cards mode
    div.homepage-card__divider [aria-hidden=true]  (dotted horizontal rule, decorative)
    p.homepage-card__description           first value of {asset.metadata.content-cardDescription} -- same field as Display Cards mode; omitted if absent
```
`resolveItems()` with `toIconCard()` (also used by Display Cards Icons) resolves the same `assets` array, building `{ icon, title, description, href }` from the exact same three metadata fields used by the other two modes (`content-cardIcon`, `content-cardTitle`, `content-cardDescription`) -- no new metadata contract, see assumption 6.

**`"Mini Cards"` mode:**
```
div.card-grid                              (same responsive 3/2/1-column grid as Display Cards mode)
  a.mini-card[href] (or div.mini-card, per item, when href is empty)  (one per resolved assets entry, in array order)
    span.mini-card__icon [aria-hidden=true]
      i.fa-thin.fa-{icon}                  first value of {asset.metadata.content-cardIcon}, prefixed "fa-thin fa-"
    span.mini-card__label                  {asset.name}
```
`resolveItems()` with `toMiniCard()` resolves the same `assets` array, building `{ icon, label, href }` from `metadata.content-cardIcon` / `name` / `url` -- only the mapping function differs between modes, chosen by `cardMode`.

**`"News Cards"` mode:**
```
div.card-grid                              (same responsive 3/2/1-column grid as the other three modes)
  a.card[href] (or article.card, per card)  (one per resolved asset, sorted newest-first by date)
    div.card__image                        resolved content-cardImagePhoto asset's url/name, falling back to {asset.thumbnail.url}/.alt -- same mechanism as Display Cards mode
    div.card__content
      div.news-card__header
        span.card__tag                     "News" (fixed constant, NOT per-item metadata) -- reuses Display Cards' own tag pill styling verbatim, no separate news-card__tag class or icon any more -- see assumption 7 and assumption 14
        span.news-card__date               first value of {asset.metadata.news-datePublished}
      div.news-card__divider [aria-hidden=true]  (solid horizontal rule, decorative)
      div.card__body
        h3.card__title#{titleId}           first value of {asset.metadata.content-cardTitle}, falling back to {asset.name} -- same field as Display Cards mode
        p.card__description                first value of {asset.metadata.content-cardDescription} -- same field as Display Cards mode
                                            (no card__footer/action -- News Cards has no per-card button)
```
`resolveItems()` with `toNewsCard()` resolves the same `assets` array, building `{ title, description, image, date, href }` (image resolution identical to Display Cards' `resolveCardImage()`), then sorts the resulting list newest-first via `Date.parse()` on `date` (missing/unparsable dates sort last, never throwing) -- see assumption 7.

**Section wrapper (any mode, `layoutOptions.showSectionHeading` and/or `showViewAllButton`):**
```
div.card-section
  div.card-section__header                  (omitted entirely if both the heading and button below are empty)
    h2.card-section__title                  {layoutOptions.sectionHeading}, trimmed -- shown only if showSectionHeading is true AND non-blank
    a.button.card-section__view-all[href]   {layoutOptions.viewAllButton} read directly from the SquizLink object -- shown only if showViewAllButton is true AND the link resolves
  div.card-grid                             (that mode's own item markup, unchanged, shown above per mode)
```
`renderCardSection()` builds this wrapper for whichever mode is active whenever either `shouldShowSectionHeading` or `shouldShowViewAllButton` is true (each independently `layoutOptions.showSectionHeading`/`showViewAllButton` `!== undefined ? Boolean(...) : cardMode === "News Cards"`); when both are false, `main()` returns the bare `div.card-grid` shown in each mode's own markup above, with no wrapper at all -- identical structure to every mode before this option existed. See assumption 20 and assumption 21.

## 4. States and variants

**`Display Cards` mode:**
- **Single/multiple assets:** one card per selected asset. See `single-page`/`mixed` previews (DXP), `SinglePage`/`MultiplePages` stories (Storybook, mocked).
- **Unresolvable:** an asset that fails to resolve contributes nothing rather than erroring. See `Unresolvable` story.
- **Per-card partial data:** any asset missing image/date/category/description just omits that section of its own card.
- **No link:** an asset with no `url` renders as a non-interactive `<article>` instead of an `<a>`.
- **`showImage`/`showTags`/`showDate`/`showDescription`/`showActionLink` off:** that field is hidden across every card in the grid, regardless of whether the underlying asset actually had that data -- see assumption 10, assumption 17, and assumption 18.

**`"Homepage Cards"` mode:**
- **Default:** selected assets resolve to icon + title + dotted-divider + description items, no card border/background. See `homepage-cards` preview / `HomepageCards` story (5 items, matching the source screenshot).
- **No content-cardDescription:** that item's description paragraph is simply omitted; icon/title/divider still render.
- **No url:** renders as a non-interactive `<div class="homepage-card">` instead of an `<a>`.
- **Empty `assets`, or an unresolvable entry:** contributes nothing -- an empty or partial grid, not an error.

**`"Mini Cards"` mode:**
- **Default:** selected assets resolve to icon + label + link items. See `mini-cards` preview / `MiniCards` story.
- **No url / no content-cardIcon metadata:** degrades gracefully (non-interactive item / icon simply omitted). See `MiniCardsNoLink` story.
- **Empty `assets`, or an unresolvable entry:** contributes nothing -- an empty or partial grid, not an error.

**`"News Cards"` mode:**
- **Default:** selected assets resolve to full cards (image, fixed News icon/tag + date, title, description), sorted newest-first. `layoutOptions.showSectionHeading`/`showViewAllButton` both default on for this mode, wrapping the grid in an editable heading and "View all" button (see assumption 20/21). See `news-cards` preview / `NewsCards` story (3 items, deliberately selected out of date order to demonstrate the sort).
- **`showSectionHeading`/`showViewAllButton` on any other mode:** the same heading/button wrapper is available on every mode, each tick off by default outside News Cards and independent of the other -- a mode can show just the heading, just the button, both, or neither. See `DisplayCardsIconsWithHeading` story (heading only).
- **No news-datePublished:** that card's date is simply omitted; icon/tag/title/description still render. Sorts last (oldest) since a missing date parses to `-Infinity`.
- **No content-cardDescription / no image:** same graceful per-section omission as Display Cards mode.
- **No url:** renders as a non-interactive `<article class="card">` instead of an `<a>`.
- **Empty `assets`, or an unresolvable entry:** the heading + "View all" button still render (they're fixed, not data-dependent); the grid is empty or partial.
- **More than 3 resolved cards:** only the 3 most recent render -- see assumption 9. This is the only mode with a rendered-count cap; the other three render every resolved asset.
- **`showImage`/`showDate`/`showDescription` off:** same per-field hiding as Display Cards mode. **`showTags` off:** hides only the fixed "News" text label -- the fixed icon beside it stays visible. See assumption 10 and assumption 17.

**Parent/folder auto-expansion (all four modes):**
- **`parentAsset` set, `assets` empty:** every child of the picked parent/folder becomes a card, rendered per whichever `cardMode` is active.
- **Both `parentAsset` and `assets` set:** union of both, de-duplicated by uri -- an asset picked both individually and reachable via the parent contributes only one card.
- **`parentAsset` set but the Asset Listing feed fails, or the parent has no children:** contributes zero additional cards, same graceful degradation as an unresolvable `assets` entry -- never an error state.
- **Neither field set:** empty `.card-grid` (or, in News Cards mode, the section wrapper with an empty grid), same as before this field existed.

**Grid layout, hover, and focus:** the grid wrapper (`.card-grid`) is shared, unchanged across all four modes; each `.card`/`.homepage-card`/`.mini-card` has its own hover/focus treatment -- see §6. News Cards reuses `.card`'s hover/focus treatment directly (no separate `.news-card` box class -- only the header/divider portion inside `.card__content` is News-specific).

### Testing this component
All four modes use `resolveUri()` exclusively, and the dev-ui's `mockedUris` map is read by `resolveUri()`'s implementation directly, so the `single-page`/`mixed`/`mini-cards`/`homepage-cards`/`news-cards` previews should render real, populated cards locally. `resolveUri()`'s result, wrapped or bare (assumption 4), is normalised by `resolveAsset()`; Storybook's `resolveUri` mock returns `{ ok, data }` by default, with one story returning the bare asset.

What no local mechanism can confirm: whether the unconfirmed `Category`/`Date` metadata keys exist on a real site (they don't appear in the "Content - 04 Card support" schema provided -- see assumption 1), or whether `content-cardImagePhoto`'s real stored value is exactly a bare numeric ID as assumed (assumption 2) -- both require testing against a real, connected Squiz DXP backend. Homepage Cards mode carries no new unconfirmed field, since it reuses the same three already-confirmed metadata fields as the other two modes. News Cards' only new field, `news-datePublished`, was given directly by the user (not inferred), but whether it exists verbatim on a real site's News content type is still only confirmable against a real, connected backend.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | first combines `assets` with `parentAsset`'s children (via `resolveCombinedAssets()` -- the latter fetched from CONTENT_API_URL, not `info.fns`), then looks up `cardMode` in the `CARD_MODES` table (`{ map, render, arrange? }`, unknown modes fall back to Display Cards) and builds `itemsHtml` via `resolveItems()` -- `Display Cards` maps each onto full card content via `toCard()`/`renderCard()`, `"Display Cards Icons"` via `toIconCard()`/`renderDisplayCardIcon()` (identical map to Homepage Cards, different render function), `"Homepage Cards"` via `toIconCard()`/`renderHomepageCard()`, `"Mini Cards"` via `toMiniCard()`/`renderMiniCard()`, `"News Cards"` via `toNewsCard()`/`renderNewsCard()` with an `arrange` step (sorted, capped to 3); `showImage`/`showTags`/`showDate`/`showDescription`/`showActionLink` (destructured out of the collapsible `visibilityOptions` group) are passed as a `visibility` object into `renderCard()`/`renderNewsCard()` only, gating markup at render time -- resolution is unaffected by these flags, and Display Cards Icons/Homepage Cards/Mini Cards ignore `visibility` entirely (see assumption 10, assumption 17, assumption 18, assumption 19). Finally, `shouldShowSectionHeading`/`shouldShowViewAllButton` (two independent flags from `layoutOptions`, see assumption 20/21) decide whether `itemsHtml` is wrapped via `renderCardSection()` (heading and/or "View all" button, the latter read straight from the SquizLink object) or returned as a bare `.card-grid` -- applies identically to every mode, each flag defaulting on for `"News Cards"` only |
| static CSS | card.css | imported via project entry.js, not referenced in manifest; includes `.card`, `.homepage-card`, `.mini-card`, `.card-section__*` (section wrapper, any mode), and `.news-card__*` (News Cards per-card styling) |
| preview single-page | previews/single-page.data.json | `assets` with one entry |
| preview mixed | previews/mixed.data.json | `assets` with two entries |
| preview mini-cards | previews/mini-cards.data.json | `cardMode: "Mini Cards"`, `assets` with three entries |
| preview homepage-cards | previews/homepage-cards.data.json | `cardMode: "Homepage Cards"`, `assets` with five entries |
| preview news-cards | previews/news-cards.data.json | `cardMode: "News Cards"`, `assets` with three entries (deliberately out of date order), `layoutOptions.sectionHeading`/`viewAllButton` set to demonstrate the section wrapper |
| mocked URI | previews/mocks/page-1001.json, page-1003.json | schema-conformant single-asset mocks, each with a `metadata.content-cardImagePhoto` reference |
| mocked URI | previews/mocks/image-1002.json, image-1004.json | the two referenced photo assets, resolved via a second `resolveUri()` call from `resolveCardImage()` |
| mocked URI | previews/mocks/mini-card-3101.json, -3102.json, -3103.json | schema-conformant Data Record mocks, each with a `metadata.content-cardIcon` value |
| mocked URI | previews/mocks/homepage-card-2101.json .. -2105.json | schema-conformant Standard Page mocks, each with `metadata.content-cardIcon`/`content-cardDescription` (dummy placeholder content, not the source screenshot's real text) |
| mocked URI | previews/mocks/news-card-4101.json .. -4103.json | schema-conformant Standard Page mocks with `metadata.news-datePublished` set to out-of-order dummy dates, plus a `thumbnail` (not `content-cardImagePhoto`, for variety of image-resolution paths already covered elsewhere) |

## 6. Design tokens
Grid layout (shared by all four modes):
- `.card-grid`: `display: grid`, `gap: var(--sp-xl)`, one column by default, `repeat(2, 1fr)` at `768px` (`--breakpoints-md`), `repeat(3, 1fr)` at `992px` (`--breakpoints-lg`) -- literal `px` in `@media` conditions since custom properties can't be referenced inside a media-query condition.

`.homepage-card`:
- No surrounding border -- unlike `.card`/`.mini-card`, this mode has no border, only a dotted divider between the title and the description. Since revision 0.5.12 it does gain a hover background (see below), so it's no longer strictly "no box."
- Icon (revision 0.5.14 -- moved inside the `<h3>` itself, matching the reference's exact markup, replacing the earlier separate `span.homepage-card__icon` sibling): `<i class="fal fa-lg fa-{icon}">`, no colour or size rule of its own -- `fal` (Font Awesome *light*, not this project's usual `fa-thin` default, per explicit user instruction to match the reference) and `fa-lg` for sizing (revision 0.5.13 decision, still in effect) mean the icon inherits its colour from `.homepage-card__title` (including the hover shift) exactly as the reference does. Spacing from the title text: `var(--sp-xs)` `margin-right` on `.homepage-card__title i` (8px, matching the reference's `margin-right:.5rem` using an existing token that happens to equal that value).
- Title: `1.375rem` (22px) explicit value (revision 0.5.13 -- the user confirmed via browser devtools inspection of the reference site that its heading computes to exactly `22px`; superseded the 0.5.11 h4-token guess of 20px now that a precise measured value was available), weight/line-height/letter-spacing still from `var(--type-h4-*)` (700 / 24px / 0, all consistent with a 22px heading and matching the reference's `fw-bold`), colour `var(--clr-link-default)` shifting to `var(--clr-link-hover)` on hover -- the icon rides along with this colour automatically since it's a plain inheriting descendant now, no separate hover rule needed.
- Divider: `var(--border-width-lg)` (2px) dotted `var(--clr-border-subtle)`, `var(--sp-sm)` vertical margin -- no dotted-divider token exists in this project, so `border-style: dotted` is used directly against a confirmed border-width/colour token pair. Since revision 0.5.12 it also shifts to `var(--clr-link-hover)` on hover.
- Description: `var(--type-body-default-*)` typography, colour `var(--clr-text-default)` (same as `.card__description`).
- Padding/hover surface (revision 0.5.12): `var(--sp-md)` padding on all sides, offset by an equal negative margin so the card's visible content doesn't shift position within the grid column; on hover, `background-color: var(--clr-bg-shade)` fills that padded box (`transition: background-color 0.2s ease-in-out`), matching the reference's hover-tint behaviour. No border-radius, consistent with this project's square-corner convention for `.card`/`.mini-card`.
- Focus ring: `var(--outline-focus)` (CSS `outline`) on the whole item, same convention as `.card`/`.mini-card`. Hover moves title colour (icon follows via inheritance) and background/divider colour together -- previously (before 0.5.12) only the title changed colour on hover.
- `@media (forced-colors: active)`: only the divider needs an explicit override (`border-top-color: CanvasText`), since the hover background isn't relied upon for legibility in that mode.

`.mini-card`:
- Surface/border: same as `.card` -- `var(--clr-bg-default)` background, `var(--border-width-md)` solid `var(--clr-border-subtle)` border, no border-radius.
- Icon: colour `var(--clr-text-emphasis)`; size `2rem` (no exact token).
- Label: `var(--type-body-default-*)` typography, colour `var(--clr-link-default)` shifting to `var(--clr-link-hover)` on hover.
- Spacing: `var(--sp-2xl)` `var(--sp-xl)` padding, `var(--sp-md)` gap between icon and label.
- Hover elevation: `var(--shadow-md)`. Focus ring: `var(--outline-focus)` (CSS `outline`).
- `@media (forced-colors: active)` support mirrors `.card`.

`.card`:
- Surface: `var(--clr-bg-default)`; border: `var(--border-width-md)` solid `var(--clr-border-subtle)`.
- Tag pill: background `var(--clr-status-info-bg)`, text `var(--clr-status-info)` (one shared style for any category value). Typography: `var(--type-tag-*)`, uppercase.
- Date: `var(--type-body-sm-*)`. Title: `var(--type-h5-*)`, shifting to `var(--clr-link-hover)` on card hover. Description: `var(--type-body-default-*)`.
- Hover elevation: `var(--shadow-md)`. Focus ring: `var(--outline-focus)`.
- Content padding/gaps: `var(--sp-xl)` (content/footer), `var(--sp-sm)` (header gap), `var(--sp-md)` (body gap).
- Footer alignment: `.card__body` is `flex: 1 1 auto` (revision 0.5.20) so it absorbs any extra height a CSS Grid row stretches onto a card, pushing `.card__footer` flush to the bottom regardless of description length -- see assumption 11.
- Image area height (150px / 200px at `768px`) has no exact token.
- No hardcoded hex/rgb colour values.

`.news-cards` (section wrapper) and `.news-card__*` (per-card header portion; the surrounding box reuses `.card` directly):
- Section header: `display: flex; justify-content: space-between`, `var(--sp-md)` gap, `var(--sp-xl)` margin below before the grid.
- Section title: `var(--type-h3-*)` typography (larger than any per-card title, since this is a page-level section heading), colour `var(--clr-text-default)` (dark, not link-blue, matching the screenshot).
- "View all" button: the shared `.button` primitive (bare, no `-secondary`/`-tertiary` modifier -- the solid/primary variant), same as `banner`'s CTA convention; no component-specific button styling added.
- Per-card header row: `var(--sp-xl) var(--sp-xl) var(--sp-sm)` padding, `var(--sp-xs)` gap between icon/tag/date; icon and tag and date all `var(--clr-link-default)` (unlike `.card__tag`'s pill/`.card__date`'s `--clr-text-default` -- News Cards' header text is plain, not pill-styled, matching the screenshot). Icon size `1rem` (no exact token).
- Divider: `var(--border-width-md)` (1px) solid `var(--clr-border-subtle)`, `0 var(--sp-xl)` horizontal margin -- solid, not dotted (unlike Homepage Cards' divider; screenshot shows a plain thin rule here).
- Title/description/image/hover/focus: identical to `.card`'s own tokens (reused directly, not redefined).
- `@media (forced-colors: active)`: only the divider needs an explicit override (`border-top-color: CanvasText`); the surrounding box's forced-colors handling is inherited from `.card`.

## 7. Accessibility

**`Display Cards` mode:**
- Each card is one `<a>` (when the asset has a `url`) with `aria-labelledby` pointing at its own title `id`.
- No `url` -> renders as a non-interactive `<article>`, no focus ring, for that card only.
- Image `alt` comes from the resolved `content-cardImagePhoto` asset's `name` (falling back to `thumbnail.alt`/`thumbnail.title` if that field isn't set); if absent, `alt=""` (decorative).
- Title renders as `<h3>` per card (assumes the grid sits under an `<h2>` section on the page).
- Zero resolved assets renders an empty `.card-grid` -- valid, not a violation.

**`"Homepage Cards"` mode:**
- Each item is one `<a>` (when the asset has a `url`) with `aria-labelledby` pointing at its own title `id`, same pattern as `Display Cards` mode.
- No `url` -> renders as a non-interactive `<div class="homepage-card">`, no focus ring, for that item only.
- Icon `<i>` is `aria-hidden="true"`, purely decorative -- the accessible name comes from the title alone.
- The dotted divider (`.homepage-card__divider`) is `aria-hidden="true"`, purely decorative.
- Title renders as `<h3>` per item (same heading-level assumption as `Display Cards` mode -- assumes the grid sits under an `<h2>` section on the page).
- Zero resolved assets renders an empty `.card-grid` -- valid, not a violation.

**`"Mini Cards"` mode:**
- Each item is one `<a>` (when `href` is present) whose accessible name is the visible label text.
- No `url` -> non-interactive `<div class="mini-card">`.
- Icon `<i>` is `aria-hidden="true"`, purely decorative.
- No heading element -- each label is plain text.

**`"News Cards"` mode:**
- Section heading renders as `<h2>` ("What we are doing"), so each card's title (`<h3>`) nests correctly beneath it -- this mode is the one place in the component where the heading-level assumption from the other three modes (§7, "assumes the grid sits under an `<h2>` section") is actually satisfied by markup this component itself renders, not left to the embedding page.
- "View all" is a real `<a class="button">`, not decorative -- its accessible name is its own visible text ("View all"), independent of any card content.
- Each card is one `<a>` (when the asset has a `url`) with `aria-labelledby` pointing at its own title `id`, identical pattern to `Display Cards` mode.
- No `url` -> renders as a non-interactive `<article class="card">`, no focus ring, for that card only.
- The fixed News icon (`<i>`) is `aria-hidden="true"`, purely decorative -- the "News" tag text next to it is real visible text, not hidden.
- The divider (`.news-card__divider`) is `aria-hidden="true"`, purely decorative.
- Zero resolved assets renders an empty `.card-grid` inside the (still-rendered) section wrapper -- valid, not a violation; the heading/button remain meaningful even with no cards.

**All four modes:** focus visible via a 4px outline (`var(--outline-focus)`, WCAG 2.4.7). `@media (forced-colors: active)` supported.

## 8. Source evidence
- **Previous revision (0.1.0):** the original single-card design (Figma screenshots, hover/focus states, reference `ntgovernment/ntg-design-system` Card/Tag components) established the per-card markup, CSS, and responsive-width requirement this component still uses.
- **User's core requirement:** "Cards must not be created manually... generated automatically from selected Squiz pages," with all card content (image/tag/date/title/description/action/link) derived from page metadata, not typed in.
- **Mini Cards mode:** added per a screenshot (3-up icon+label+link boxes) and an explicit user decision to extend this component with a `cardMode` switch rather than build a separate sibling component. Icon convention (Font Awesome classic/thin, bare name) follows this project's established icon-sourcing convention.
- **Confirmed real Matrix/DXP facts** (via direct inspection of the installed `@squiz/dxp-cli-next` package's compiled source, and live testing against a real Squiz DXP backend): `name`/`url`/`thumbnail` are real `MatrixAssetSchema` fields (not `title`, not a `SquizImage`/`metadata.image` shape); `metadata` values are arrays of strings; `matrix-asset-uri` format is `matrix-asset://<domain>/<numeric-id>`; `fns.resolveUri()` results may be `{ ok, data }`-wrapped or bare (assumption 4).
- **Single shared asset picker, short descriptions:** explicit user request, this revision. A friendly-label attempt for `cardMode`'s dropdown was tried and reverted after a real deploy confirmed it breaks `quickOption` -- see assumption 5.
- **Parent-mode auto-expansion and Debug mode:** both fully designed/implemented in earlier revisions (including a working Matrix Asset Listing JSON-proxy integration for parent-mode, confirmed against a real Squiz DXP site), then explicitly removed by the user to keep the component simple. Full investigation and implementation are preserved in git history, not repeated here.
- **Real metadata schema (`export.xml`, user-provided):** a Matrix asset export of the actual "Content - 04 Card support" `Metadata_Schema` in use, defining the real field names for card-related metadata (`content-cardTitle`, `content-cardDescription`, `content-cardIcon`, `content-cardButtonText`, plus the Related Asset fields `content-cardImagePhoto`/`content-cardTopic`/`content-cardGroupLinks`, and a `content-cardOptions` select field). This directly replaced four previously-guessed key names (title/description/icon/actionText) with confirmed ones -- see assumptions 1 and 2.
- **`content-cardImagePhoto` resolution (user-provided screenshot):** a screenshot of the real Matrix "Card images and icon" metadata screen, showing the selected image's asset ID directly next to the field ("content-cardImagePhoto #1626148" / selected file "#1625449") -- confirmed the field stores a bare numeric ID, not a URI, informing `resolveCardImage()`'s implementation. See assumption 2.
- **`"Homepage Cards"` mode (user-provided screenshot, revision 0.5.9):** a screenshot of 5 icon+title+description items ("Our services"/"Cyber security"/"Digital Futures"/"Government records"/"Publications"), each with a small navy icon beside a bold navy title, a dotted horizontal divider, and a description paragraph below, arranged 3-up with no card border/background. User's explicit direct instructions: position this as the 3rd `cardMode` value, ordered alphabetically between `Display Cards` and `Mini Cards` (Display Cards / Homepage Cards / Mini Cards); reuse the exact same metadata fields already established for the other two modes (`content-cardIcon` explicitly named by the user as the icon source) rather than any new field. See assumption 6. (The screenshot's real item text was used in the first pass of mock/story data for this mode; the user asked for it to be replaced with dummy placeholder data, which is what `previews/mocks/homepage-card-*.json` and `card.stories.js` now contain.)
- **Homepage Cards icon markup/class conformance (user-provided reference HTML snippet, revision 0.5.14):** the user pasted the reference's exact heading markup (`<h3 class="h4 fw-bold mt-0 mb-2 pb-2"><i class="fal fa-users fa-lg" aria-hidden="true"></i> Our services</h3>`) and asked for two literal changes: (1) use `fal` instead of this project's usual `fa-thin` default for this mode's icon, and (2) put the icon *inside* the `<h3>` rather than in a separate preceding element. Both applied directly: `renderHomepageCard()` in `main.js` now emits `<h3 class="homepage-card__title">{icon}{title}</h3>` with the icon as `<i class="fal fa-lg fa-{icon}" aria-hidden="true">`, and the old `div.homepage-card__header` / `span.homepage-card__icon` wrapper structure was removed entirely (no longer needed once the icon lives inside the title). This also simplified the CSS: since the icon is now a plain inheriting descendant of `.homepage-card__title` with no colour of its own, the separate `.homepage-card:hover .homepage-card__icon` rule (added 0.5.11) was removed as redundant -- the icon now follows the title's hover colour automatically via CSS inheritance, exactly matching the reference's own approach.
- **Homepage Cards heading/icon size precision pass (user-provided browser devtools screenshots of the reference site, revision 0.5.13):** after the 0.5.11/0.5.12 fixes, the user inspected the reference site directly and shared two devtools element-inspector screenshots: one showing the reference heading's computed style (`h3.h4.fw-bold`, `22px Lato, sans-serif`, colour `#1F1F5F`), and one showing the reference icon (`i.fal.fa-users.fa-lg::before`, `34.38 × 29`px). This is more precise evidence than the earlier screenshot-based estimate, so it superseded the 0.5.11 decision to round the heading to the h4 token (20px) -- title `font-size` is now the literal `1.375rem` (22px) matching the measurement exactly, while weight/line-height/letter-spacing stay on the h4 token (already correct: 700 weight matches `fw-bold`). For the icon, the user explicitly asked to use Font Awesome's own `fa-lg` class rather than a hand-set `rem` value, matching the reference's own sizing mechanism -- `renderHomepageCard()` in `main.js` now emits `class="fa-thin fa-lg fa-{icon}"`, and the component's own `font-size: 1.5rem` override on `.homepage-card__icon` was removed so `fa-lg` isn't fought by a competing rule.
- **Broken typography token names fixed repo-wide in `card.css` (revision 0.5.12):** after the 0.5.11 heading-size bump, the user reported the Storybook render still showed a non-bold, undersized heading and no visible hover effect. Investigation found every `font-size`/`font-weight`/`line-height`/`letter-spacing` declaration in `card.css` referenced `var(--type-desktop-h*-*)` / `var(--type-desktop-body-*-*)` custom properties -- and none of those `-desktop-` (or `-mobile-`) prefixed token names are ever actually defined anywhere in `@ntgovernment/web-design-system-tokens` (confirmed by grepping the built `ntg.tokens.css`: only the bare `--type-h3/4/5/6-size|weight|lh|ls` and `--type-body-default-*`/`--type-body-sm-*` names hold real values; the `-desktop-`/`-mobile-` variants exist only as unresolved alias targets). An undefined `var()` makes the declaration invalid, so the browser fell back to inherited body styling -- exactly the "not bold, wrong size" symptom reported, and true of every mode in this file (`.card__title`, `.card__date`, `.mini-card__label`, `.news-cards__title`, not just Homepage Cards), not something introduced by the 0.5.11 change. Confirmed the bare token names are the established working convention by checking sibling components (`footer`, `video-embed`, `image-gallery`, `document`, `topic-listing`, `featured-content` all already use `var(--type-h4-size)` etc. directly). Fixed by replacing every `--type-desktop-*` reference in `card.css` with its bare equivalent across all four card modes. Separately, the "hover effect not yet there" report was addressed for Homepage Cards specifically: added a `var(--clr-bg-shade)` hover background (padded via `var(--sp-md)` with an offsetting negative margin so content position doesn't shift) and a hover colour shift on the divider, alongside the title/icon colour shift already added in 0.5.11 -- matching the reference's combined background+divider+heading hover behaviour rather than a text-colour-only change. Note: the same broken-token pattern still exists in `in-page-alert`, `callout`, `quick-exit`, `search-field`, `header`, and `banner`'s CSS, outside this component's scope -- flagged to the user as a candidate follow-up, not fixed here.
- **Homepage Cards sizing/hover tweak (user-provided reference stylesheet, HTML example, and screenshot of a live "homepage card" section, revision 0.5.11):** user asked to use this reference as inspiration only ("don't replicate the same given below and attached styles.. take these as example and tweek the existing one without changing much"), calling out two specific things to check: heading size (must increase) and icons. The reference's own heading colours (`#1f1f5f` default / `#c84c01` hover) turned out to already numerically match this project's `--clr-link-default`/`--clr-link-hover` tokens, confirming no colour change was needed. Two targeted changes made: (1) `.homepage-card__title` bumped from the h6 token to the h4 token -- a clear, on-scale size increase without adopting the reference's exact off-scale `1.375rem` value; (2) `.homepage-card__icon` now also shifts to the hover colour alongside the title (previously it didn't), matching the reference's behaviour where the icon has no separate colour rule and inherits its parent heading's hover colour. Icon size, divider style/weight, layout, and surrounding structure were left as-is, per the "without changing much" instruction.
- **Parent-mode auto-expansion reinstated (this revision, 0.5.15):** direct user request following a separate, successful investigation earlier this session into reading a Squiz Matrix folder/parent asset's children -- `info.fns` (`resolveUri`/`resolveMatrixAssetById`/`resolveMatrixAssetByUrl`) was conclusively confirmed to have no children-listing capability on this tenant (the same finding that removed `image-gallery`'s own folder support for a time, and matches this component's own prior, separately-implemented parent-mode noted below). A purpose-built debug component, `asset-children-picker`, was created specifically to find a working alternative, and confirmed a Squiz Matrix Asset Listing configured as a JSON feed correctly returns real children for both a folder and a `page_content` parent via a plain `fetch()`. That exact mechanism was applied to `image-gallery` first (its `imageFolder` field), then here. See assumption 8 for the full mechanism and the deliberate choice to only trust the feed's `id` field, re-resolving every child through this component's own already-proven `fns.resolveUri()` path rather than relying on the feed's own metadata shape.
- **`"News Cards"` mode (user-provided screenshot, this revision, 0.5.10):** a screenshot of a "What we are doing" section -- heading + "View all" button above 3 cards (image, News icon + tag + date, title, description). User's explicit direct instructions, given across several follow-up messages: (1) this is a 4th `cardMode` value, "News Cards"; (2) the per-card icon "is not same as previous icon coming from content-cardIcon.. this should be standard same icon for every card" -- i.e. fixed, not per-item metadata; (3) the "View all" button's href is the literal macro `%globals_site_metadata_site-news^as_asset:asset_url%`; (4) the date comes from `asset_metadata_news-datePublished`; (5) "the cards must be sorted in descending order based on dates." A direct follow-up question to the user confirmed two further decisions: the section heading/button text are fixed constants, not editable manifest inputs; and the `assets` field is shared with the other three modes (no fixed cap at 3), sorted rather than truncated. See assumption 7. Mock/story data for this mode used dummy placeholder text from the start, per the user's standing instruction (established during the Homepage Cards revision) not to embed real-looking content in fixtures.
- **`"Display Cards Icons"` mode (user-provided screenshot, this revision, 0.5.28):** a screenshot of 3 bordered box cards, each with a large icon above a bold title and a description paragraph, no image/tag/date/footer link. User's explicit direct instruction: add this as a new `cardMode` value. Positioned alphabetically right after `Display Cards` (Display Cards / Display Cards Icons / Homepage Cards / Mini Cards / News Cards). Reuses the `content-cardIcon`/`content-cardTitle`/`content-cardDescription` metadata fields already established for Homepage Cards and Mini Cards, and reuses Display Cards' existing bordered-box markup/CSS (`.card`, `.card__content`, `.card__body`, `.card__title`, `.card__description`) rather than introducing a parallel set of classes, with a new `.card__icon` block for the large icon in place of the image. See assumption 19.
- **`layoutOptions` group (user-provided screenshot of a "Get help with" section, this revision, 0.5.36):** heading + spacing above a bordered icon-card grid (a Display Cards Icons-shaped section, not News Cards), directly requested as the reference for generalising News Cards' fixed heading and "View all" button into free-text/asset-picker fields available to every card mode, collapsed under a group named "Layout options", off by default except for News Cards. See assumption 20.
- **`showSectionHeading`/`showViewAllButton` split, minimal help text (direct user follow-up, this revision, 0.5.37):** "I want you to take keep show section heading and button as 2 seperate tick options.. also keep help text minimul" -- the single `showSectionHeader` toggle from 0.5.36 was split into two independent booleans, and `layoutOptions`' group description plus the `sectionHeading`/`viewAllButton` field titles were shortened. See assumption 21.
