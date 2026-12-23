---
name: topic-listing
displayName: Topic Listing
namespace: ntg
description: A topic summary (title, description, "find out more" button) generated from a selected Squiz page, paired with a list of other selected assets in one of three editor-chosen layouts -- Topics (title + description), Links (plain bulleted list), or Document (file icon, format, size).
_specVersion: 1
version: 0.2.4
type: edge
mainFunction: main
icon:
  id: topic
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: listMode
        type: string
        format: null
        required: false
        default: Links
        title: List mode
        description: "Layout for the items below: Topics (title + description), Links (plain list), or Document (file details)."
        confidence: evidenced
        evidence: user
        notes: Added 0.2.1 at the user's direct request, replacing the previous per-item auto-detection (guessing link-vs-child-vs-document per resolved asset) with an explicit editor choice applied uniformly to every `linkSources` entry. Enum values capitalised (Topics/Links/Document) to match this project's editor-dropdown casing convention established on `in-page-alert`'s `alertType`. Default `Links` chosen as the option with the fewest metadata dependencies (no `metadata.page-description` or `file_type`/`file_size` field-name guesses involved) -- see assumption 2. Moved to the first property this revision (0.2.2) at the user's direct request, so it's the first field editors see/choose.
      - key: topicSource
        type: string
        format: matrix-asset-uri
        required: false
        default: null
        title: Main topic
        description: Optional. Title, description, and button link come from its metadata.
        confidence: evidenced
        evidence: user
        notes: |
          The screenshot shows "Topic title" / description / "Button" with no visible field list -- mirrors this project's `card` component exactly (one asset-picker input, all display content auto-derived from the resolved page). See assumption 1. Help text shortened 0.2.1 per direct user request.

          Revision 0.2.11: moved from `required: true` to optional, per direct user request ("main topic should not be mandatory"). See assumption 3.
      - key: topicName
        type: string
        format: null
        required: false
        default: null
        title: Main topic name
        description: Overrides the heading. Blank uses the main topic's page name.
        confidence: evidenced
        evidence: user
        notes: New this revision (0.2.11). Free-text override for the heading -- when non-blank, wins over the resolved `topicSource` asset's `name` as the title, but the resolved asset's description/button still render normally if `topicSource` also resolves. When blank, falls back to the resolved asset's name exactly as before this revision existed. `inlineEditable`, matching this project's convention for short editor-facing text fields. See assumption 3.
      - key: linkSources
        type: array
        format: null
        required: false
        default: []
        title: Other links
        description: Pages or documents related to the topic (up to 10).
        confidence: unconfirmed
        evidence: screenshot
        notes: |
          The screenshot shows two visually distinct states -- "Links" (bulleted underlined text) and "Documents" (file-type icon + bold title + "FORMAT | SIZE" line). Previously each item's rendering was auto-detected per resolved asset; as of 0.2.1 the new `listMode` field picks one layout applied to every entry instead -- see assumption 2. Help text shortened this revision per direct user request.
      - key: parentAsset
        type: string
        format: matrix-asset-uri
        required: false
        default: null
        title: Parent / folder
        description: Include all of its children as additional links.
        confidence: evidenced
        evidence: user
        notes: New this revision (0.2.11), direct user request ("options to select single assets or parent asset to render its all children"). Same mechanism as `card`/`document`'s own `parentAsset` field -- `matrixAssetTypes: ["folder","pageStandard","pageContent"]`, children resolved via a plain `fetch()` against `CONTENT_API_URL` (not `info.fns`, which has no children-listing capability on this tenant), unioned with `linkSources` and de-duplicated by uri. See assumption 4.
      - key: visibilityOptions
        type: object
        format: null
        required: false
        default: null
        title: Visibility options
        description: Show or hide elements of the topic listing.
        confidence: evidenced
        evidence: user
        notes: New this revision (0.2.11), direct user request ("visibility options like hide/show elements of the topic listing.. use similar mechanism to card"). Collapsed-by-default group (`ui:metadata.collapsedByDefault: true`), same pattern as `card`'s own `visibilityOptions` -- object type, group-level description, title-only booleans inside, no per-field description. Contains `showDescription` (topic description paragraph), `showActionLink` ("Find out more" button), `showItemDescription` (Topics-mode item descriptions only -- no effect in Links/Document mode, same "some flags are mode-specific no-ops" pattern as `card`'s own toggles). All default `true`. `main.js` destructures them out of `input.visibilityOptions` (defaulting to `{}` if the group itself is absent). See assumption 5.
previews:
  topics:
    functionData:
      main:
        inputData:
          type: file
          path: previews/topics.data.json
  links:
    functionData:
      main:
        inputData:
          type: file
          path: previews/links.data.json
  documents:
    functionData:
      main:
        inputData:
          type: file
          path: previews/documents.data.json
  no-topic:
    functionData:
      main:
        inputData:
          type: file
          path: previews/no-topic.data.json
  custom-topic-name:
    functionData:
      main:
        inputData:
          type: file
          path: previews/custom-topic-name.data.json
  hidden-elements:
    functionData:
      main:
        inputData:
          type: file
          path: previews/hidden-elements.data.json
mockedUris:
  matrix-asset://ntg/5001:
    type: file
    path: previews/mocks/topic-5001.json
  matrix-asset://ntg/5101:
    type: file
    path: previews/mocks/link-5101.json
  matrix-asset://ntg/5102:
    type: file
    path: previews/mocks/link-5102.json
  matrix-asset://ntg/5201:
    type: file
    path: previews/mocks/document-5201.json
  matrix-asset://ntg/5202:
    type: file
    path: previews/mocks/document-5202.json
_specAssumptions:
  - ref: 1
    subject: functions.main.input.topicSource (page-metadata-to-display mapping)
    assumed: |
      The resolved topic page maps onto display content -- title <- page.name; description <- first value of page.metadata.page-description; the button's href <- page.url. The button's own label is a fixed constant ("Find out more"), not sourced from page metadata, matching `card`'s own `actionText` precedent (assumption 3 in card.spec.md) for exactly the same reason -- no call-to-action-label metadata field is a reasonable assumption for a generic page.
      As of 0.2.3, the metadata key name (`page-description`) is CONFIRMED, evidence: user -- previously this assumption guessed "Description" (Title Case, following `card`'s own guessed convention) with no real evidence, since no metadata field names are ever visible in a screenshot. The user directly corrected it to `page-description` (kebab-case), which is now used consistently for both the main topic's description and every `listMode: Topics` item's description (assumption 2). The button-label-is-a-fixed-constant part of this assumption remains unconfirmed.
    alternatives: [A dedicated button-label metadata field, if one is later confirmed to exist on real topic pages, "Description" (Title Case) -- the previous, now-corrected guess]
    reason: No metadata field names are visible in a screenshot (screenshots only show rendered visual states, never field/key names -- per the spec-from-source skill's own input-handling guidance), so the original "Description" guess followed `card`'s own guessed convention for consistency. The user has since directly confirmed the real key name is `page-description`.
    impact: Now that the key name is confirmed, the topic (and Topics-mode item) description reliably resolves against a real Squiz page using `page-description` metadata -- no more risk of it silently rendering blank due to a wrong guessed key name. The button-label-as-fixed-constant part of this assumption is unaffected and remains open.
  - ref: 2
    subject: functions.main.input.linkSources / listMode (document vs. topic vs. link rendering)
    assumed: |
      As of 0.2.1, rendering is no longer auto-detected per resolved asset -- the new `listMode` input (Topics/Links/Document, default Links) picks one layout applied uniformly to every `linkSources` entry, replacing the previous per-item classification heuristic entirely. This resolves the "which of the three kinds is each item" part of the original assumption (now an explicit editor choice, not a guess), but the field-name guess Document mode still depends on remains open: it reads `file_type`/`file_size` directly off the resolved asset (rendered as a file-type icon, title, and "{FILE_TYPE} | {SIZE}", `file_size` assumed a raw byte count formatted as `Math.round(bytes / 1024)` + " KB", matching the screenshot's "182 KB" convention). "Topics" mode reads `metadata.page-description` (CONFIRMED as of 0.2.3, same field/shape used for the main topic's own description -- assumption 1) and renders title + description; "Links" mode renders title only, bulleted, using no extra fields at all.
    alternatives: [Keep the old per-item auto-detection instead of an explicit mode (rejected -- superseded by direct user request for an explicit 3-way choice), resolveMatrixAssetById with an explicit attributeNames request for file-specific attributes, rather than hoping resolveUri populates them by default (the same open question card.spec.md and image-gallery.spec.md both flag for their own resolution calls), A different field name than file_size for the byte count]
    reason: User directly requested an explicit 3-mode choice (Topics/Links/Document) in place of automatic per-item detection. The real, confirmed MatrixAssetSchema.json (per card.spec.md's own direct inspection of the installed @squiz/dxp-cli-next) documents a `thumbnail.file_type` sub-field on pages, but no top-level file/document asset shape -- `file_type`/`file_size` at the top level remains the most defensible guess for Document mode, unchanged from before this revision.
    impact: If a real file asset's type/size fields are named differently, Document-mode items show a blank format/size line (graceful, never a crash) until the real field names are confirmed. If a real page's description field is named differently, Topics-mode items show no description text, same graceful degradation. Because the mode is now explicit, there is no more risk of an item silently misclassifying into the wrong *kind* -- only of a chosen mode's own fields coming back empty.
  - ref: 3
    subject: functions.main.input.topicSource / topicName (main topic no longer mandatory; free-text heading override, this revision 0.2.11)
    assumed: |
      Direct user request: "main topic should not be mandatory, also have a text field to enter main topic name, if that is empty, pick the heading name from the main topic's asset." `topicSource` moved from `required: true` to optional; a new `topicName` free-text field was added alongside it.

      `buildTopic(resolvedTopic, topicNameOverride)` in `main.js` combines the two: `topicName` (trimmed) wins as the title whenever it's non-blank, regardless of whether `topicSource` also resolves; otherwise the title falls back to the resolved `topicSource` asset's `name`, exactly as before this revision. Description and button `href` always come from the resolved `topicSource` asset only (there's no equivalent free-text override for those, since the request only asked for the heading) -- so a `topicName`-only callout (no `topicSource`) renders a title with no description/button, while a `topicSource` + `topicName` combination renders the custom title alongside that asset's real description/button. If neither `topicName` nor a resolved `topicSource` produces a title, the topic block is omitted entirely (`buildTopic` returns `null`) -- distinct from the pre-0.2.11 behaviour, where an unresolved/absent `topicSource` blanked the *entire component*, items included (see the now-superseded "Unresolvable topic" state in §4). As of this revision, an absent/unresolved topic only removes the topic block; `linkSources`/`parentAsset` items still render on their own, spanning the full grid width via a new `:only-child` CSS rule in `topic-listing.css`.
    alternatives: [Keep the whole-component early return when topicSource fails to resolve, and only add topicName as a display override applied to whatever title resolveTopic() already produced (rejected -- contradicts "main topic should not be mandatory," which implies the component must still be useful with no topic at all, not just an editable label on a still-required one); Give topicName its own description/button-label overrides too (rejected -- not requested; the user asked only for a heading-name field)]
    reason: Direct, explicit user request naming both changes (optional main topic; free-text heading override with an asset-name fallback) in the same message.
    impact: Breaking change in one specific case: existing content with `topicSource` unset would previously fail manifest validation (required field); now it's valid and renders whatever `linkSources`/`parentAsset` produce, with no topic block. Existing content that already sets `topicSource` is unaffected -- `topicName` defaults blank, so the title still comes from the resolved asset's name exactly as before. `topic-listing.css` gained one new rule (`.topic-listing__content > :only-child { grid-column: 1 / -1; }`, desktop breakpoint only) so a topic-less or item-less render doesn't leave a narrow, half-empty grid.
  - ref: 4
    subject: functions.main.input.parentAsset (new field; single-asset-or-parent selection for linkSources, this revision 0.2.11)
    assumed: |
      Direct user request: "options to select single assets or parent asset to render its all children." Implemented via the exact same mechanism already established and confirmed working for `card` and `document`'s own `parentAsset` fields -- not a new investigation. `resolveParentChildUris(parentAsset, contentApiUrl)` (copied near-verbatim from `document/main.js`) resolves `parentAsset`'s children into `matrix-asset://` URIs via a plain, unauthenticated `fetch()` against `CONTENT_API_URL` (read from `info.env`, a Matrix REST resource acting as an authenticated Content API proxy -- `info.fns` has no children-listing capability at all on this tenant, confirmed repeatedly elsewhere in this project). Only each child's `id` is trusted from the listing response; every child is still re-resolved through the exact same `fns.resolveUri()` + `toItem()` path as an individually-picked `linkSources` entry, so metadata field handling (`page-description`, `file_type`/`file_size`, etc.) stays identical either way. `resolveCombinedLinkSources()` unions `linkSources` with the parent's children, de-duplicated by uri.
    alternatives: [Investigate a topic-listing-specific children-resolution mechanism (rejected -- this project already has a confirmed-working, three-times-reused mechanism for exactly this; reinventing it would be pure risk for no benefit); Restrict parentAsset to folder types only, not pageStandard/pageContent (rejected -- card/document's own parentAsset allows all three, and topic-listing's linkSources already accepts pages and documents, so there's no reason to be more restrictive here)]
    reason: Direct user request, satisfied by directly reusing this project's own established `card`/`document` precedent rather than building something new.
    impact: Editors can now populate `linkSources`-equivalent content two ways -- individually via `linkSources`, or in bulk via `parentAsset` -- unioned together. No effect on existing content that only uses `linkSources` (parentAsset defaults blank, contributing zero children). Requires `CONTENT_API_URL` to be configured in the deployed environment for `parentAsset` to do anything; with it unset, `parentAsset` is accepted but silently contributes no children (same graceful degradation as `card`/`document`).
  - ref: 5
    subject: functions.main.input.visibilityOptions (new group, this revision 0.2.11)
    assumed: |
      Direct user request: "add options to show/hide elements of the topic listing.. use similar mechanism to card." Implemented as a collapsed-by-default `visibilityOptions` object, same pattern as `card`'s own field of the same name -- object type, group-level description, title-only booleans inside (no per-field description, per this project's now-established "keep help text minimal" convention). Three booleans, all default `true`: `showDescription` (the main topic's description paragraph), `showActionLink` (the "Find out more" button), and `showItemDescription` (Topics-mode item descriptions only -- a no-op in Links/Document mode, since those item kinds have no description element to begin with, matching `card`'s own precedent of toggles that only affect certain modes). `main.js` destructures all three out of `input.visibilityOptions` (defaulting to `{}`) and passes them as one `visibility` object into `renderTopic()` and, per-item, into `ITEM_RENDERERS[item.kind](item, visibility)` -- `renderLinkItem`/`renderDocumentItem` simply ignore the second argument, only `renderChildItem` reads `showItemDescription`.

      Chose exactly three toggles (topic description, topic button, item description) rather than a larger set (e.g. per-mode toggles for document meta or link bullet) because these three are the only elements with a direct precedent in `card`'s own toggle set (`showDescription`/`showActionLink`) plus the one additional per-item field this component actually has that `card` doesn't map onto 1:1.
    alternatives: [Add further toggles for document-mode meta (format/size line) or the link-item bullet (rejected -- no direct request for those, and they weren't named in the user's message; scope kept to the clearest, card-precedented set), Gate visibility at resolve time instead of render time (rejected -- render-time gating is `card`'s own established approach, simpler and lower-risk, touching only render functions not the resolve/mapping functions)]
    reason: Direct user request naming the mechanism to copy ("use similar mechanism to card") and the general goal ("hide/show elements of the topic listing").
    impact: No change to default behaviour -- all three flags default `true`, so existing deployed content renders identically until an editor explicitly toggles one off.
  - ref: 6
    subject: functions.main (resolveUri response shape)
    assumed: |
      `fns.resolveUri(uri)` may return either a `{ ok, data }` envelope (Storybook mocks) or the bare asset -- believed to be the real live-page shape, per `card.spec.md` assumption 4, the same evidence reused here. Both `resolveTopic()` and `resolveItems()` previously read the raw `resolveUri()` result directly with no unwrapping, which only happened to work because this component's own Storybook mock (unlike every sibling component's) already returned the bare asset -- had a live page returned a wrapped envelope instead, `topicSource`/`linkSources` would have silently resolved to nothing.
    alternatives: [Leave the direct read in place, since this component's own mock never exercised the wrapped shape (rejected -- the mock's shape isn't evidence of the live shape; it was written to match the assumption, not test it)]
    reason: `card`/`document`/`featured-content`'s own equivalent cleanup surfaced this component's only-bare-tested gap while auditing every component that reads `fns.resolveUri()`.
    impact: A single shared `resolveAsset(uri, fns)` (used by both `resolveTopic()` and `resolveItems()`) now accepts both shapes, checking the `data` key's presence (not truthiness) so a legitimate `{ data: null }` "not found" envelope isn't misread as the raw asset. No change to any existing preview/story output (all bare-shaped); the fix only matters if a wrapped envelope is ever returned.
---

# Topic Listing

## 1. Purpose
A topic summary block (title, description, "Find out more" button) generated from one optionally-selected Squiz page, paired with a list of other selected and/or parent-derived pages/documents rendered in one of three editor-chosen layouts (`listMode`): Topics (title + description), Links (plain bulleted list), or Document (file icon, format, size). Nothing is manually typed except an optional heading override -- the topic and the list are Squiz asset picks, and all other display content is derived automatically from what's resolved; only the layout itself and the optional heading text are explicit editor input.

## 2. Inputs
Single function (`main`), so inputs are flat.

- `listMode` (string, enum `Topics` / `Links` / `Document`, optional, default `Links`, first property) -- which layout every `linkSources`/`parentAsset`-derived item renders in. Added 0.2.1, replacing the previous per-item auto-detection; moved to the first field 0.2.2 at the user's direct request. See assumption 2.
- `topicSource` (string, `format: matrix-asset-uri`, optional) -- the topic page. Not required as of 0.2.11 -- see assumption 3 for exactly how its resolved content maps onto title/description/button, and what happens when it's unset or unresolvable.
- `topicName` (string, optional, inline-editable) -- overrides the heading text; blank falls back to the resolved `topicSource` asset's name. New 0.2.11. See assumption 3.
- `linkSources` (array of strings, each `format: matrix-asset-uri`, optional, up to 10) -- other pages/documents, all rendered in the `listMode` layout. See assumption 2.
- `parentAsset` (string, `format: matrix-asset-uri`, `matrixAssetTypes: ["folder","pageStandard","pageContent"]`, optional) -- a folder or parent asset whose children are unioned into `linkSources`, de-duplicated by uri. New 0.2.11, same mechanism as `card`/`document`'s own `parentAsset`. See assumption 4.
- `visibilityOptions` (object, collapsed by default, same pattern as `card`'s own field of the same name) -- `showDescription` / `showActionLink` / `showItemDescription` (booleans, all default `true`) globally suppress the topic description, the "Find out more" button, and Topics-mode item descriptions respectively. New 0.2.11. See assumption 5.

## 3. Structure and markup
```
div.topic-listing
  div.topic-listing__container                          (max-width, centred, responsive padding)
    div.topic-listing__content                           (two-column grid: topic block + items grid; single column below the `md` breakpoint; either half may be entirely absent -- see below)
      div.topic-listing__topic                            (omitted entirely if there's no topicName override AND no resolved topicSource -- assumption 3)
        h2.topic-listing__title                          {topicName, trimmed} or {topic.name} as fallback
        p.topic-listing__description                     first value of {topic.metadata.page-description} -- omitted if absent OR visibilityOptions.showDescription is false
        a.topic-listing__button[href]                     "Find out more" (fixed label) -- omitted if the topic has no url OR visibilityOptions.showActionLink is false
      ul.topic-listing__items                             (two-column grid at `md`+, one column below it; omitted entirely if linkSources+parentAsset resolves to zero items)
        (listMode "Links")
        li.topic-listing__item--link                      (per resolved item)
          span.topic-listing__bullet                      (decorative, aria-hidden)
          a.topic-listing__link[href]                     {item.name}
        (listMode "Topics")
        li.topic-listing__item--child                     (per resolved item)
          a.topic-listing__child-title[href]              {item.name}
          p.topic-listing__child-description               first value of {item.metadata.page-description} -- omitted if absent OR visibilityOptions.showItemDescription is false
        (listMode "Document")
        li.topic-listing__item--document                  (per resolved item)
          i.topic-listing__doc-icon[class~="fa-file-*"]   (Font Awesome classic/thin, aria-hidden; icon choice by file_type)
          div.topic-listing__doc-body
            a.topic-listing__doc-title[href]              {item.name}
            span.topic-listing__doc-meta                  "{FILE_TYPE} | {SIZE} KB"
```
Exactly one of the three `li` shapes above renders, for every item, per instance -- selected by `listMode`, not detected per item. When `.topic-listing__topic` or `.topic-listing__items` is the *only* child of `.topic-listing__content` (the other is absent), it spans the full grid width at the desktop breakpoint via a `:only-child` CSS rule, rather than sitting narrow in the first column track.

Resolution runs *before* markup generation:
```
resolveCombinedLinkSources(linkSources, parentAsset, info.env.CONTENT_API_URL)
  -> resolveParentChildUris(parentAsset, contentApiUrl):
       -> parse domain + numeric id out of parentAsset's own matrix-asset-uri via parseAssetUri() (no info.fns call)
       -> fetch(`${contentApiUrl}?rootId=${id}`) -- plain fetch(), not info.fns -- see assumption 4
       -> extract only each returned item's `id`, rebuild as matrix-asset://{domain}/{id}
       -> any failure (no parentAsset, env var unset, bad uri, network error, non-array response) -> zero uris, never throws
  -> concatenate linkSources + parentChildUris, de-duplicated by uri

resolveTopic(topicSource, info.fns)
  -> resolveAsset(topicSource, info.fns) -- info.fns.resolveUri(), wrapped or bare result accepted (assumption 6), skipped entirely if topicSource is blank
  -> maps name/metadata.page-description/url onto {title, description, href} (assumption 1)
  -> any failure or absence -> null, never throws

buildTopic(resolvedTopic, topicName)
  -> title = topicName.trim() || resolvedTopic?.title || ""
  -> if title is still blank -> null (topic block omitted entirely) -- assumption 3
  -> otherwise -> {title, description: resolvedTopic?.description ?? "", href: resolvedTopic?.href ?? ""}

resolveItems(combinedLinkSources, info.fns, listMode)
  -> for each source, in parallel:
       -> resolveAsset(source, info.fns) -- same resolveUri()/envelope handling as resolveTopic() (assumption 6)
       -> map onto the item shape for the given listMode (assumption 2) -- Document reads
          file_type/file_size, Topics reads metadata.page-description, Links reads only name/url
       -> any single source failing to resolve -> that item omitted, never throws
  -> flatten into one combined item list

if buildTopic() returns null AND items is empty -> whole component renders nothing (empty string)
```

All dynamic text and attributes are HTML-escaped in the renderer.

## 4. States and variants
- **Topics (`listMode: Topics`):** every item renders as title + description (from `metadata.page-description`), no bullets, two-column (one-column on mobile). See `topics` preview.
- **Links (`listMode: Links`, default):** every item renders as a plain bulleted title-only link, two-column (one-column on mobile). See `links` preview.
- **Document (`listMode: Document`):** every item renders as a file item (icon, title, format, size), two-column (one-column on mobile). See `documents` preview.
- **No items:** `linkSources`/`parentAsset` empty or entirely unresolvable -- topic block renders alone (if it renders at all), no items list at all.
- **No topic:** `topicSource` unset/unresolvable AND `topicName` blank -- topic block omitted entirely, items list (if any) spans the full grid width. See `no-topic` preview, assumption 3.
- **Custom heading:** `topicName` set -- overrides the title even when `topicSource` also resolves; description/button still come from the resolved asset. See `custom-topic-name` preview, assumption 3.
- **Parent-derived items:** `parentAsset` set -- every child of that folder/parent asset is unioned into the rendered items, alongside any individually-picked `linkSources`. See assumption 4.
- **Hidden elements:** `visibilityOptions.showDescription`/`showActionLink`/`showItemDescription` set to `false` -- suppresses the topic description, "Find out more" button, and Topics-mode item descriptions respectively. See `hidden-elements` preview, assumption 5.
- **Responsive:** desktop/tablet (`xl`/`lg`/`md`) shows the topic block beside a two-column items grid; mobile (`sm`/`xs`) stacks everything into one column, topic block first, then all items.
- **Unrecognised `listMode` value:** falls back to `Links` (matched case-insensitively), the same graceful-default pattern as `card`'s `cardMode` and `in-page-alert`'s `alertType`.
- **Nothing at all:** no topic (per above) AND zero items -- the whole component renders nothing (empty string), never throwing.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (`main`) | main.js | combines `linkSources` with `parentAsset`'s children (via `resolveCombinedLinkSources()`, fetched from `CONTENT_API_URL`, not `info.fns` -- assumption 4), resolves `topicSource` and every combined item via `info.fns.resolveUri`, builds the topic via `buildTopic()` (`topicName` override + resolved-asset fallback -- assumption 3), renders every item in the `listMode` layout with `visibilityOptions` gating (assumption 5), renders the two-column layout |
| static CSS | topic-listing.css | imported via project `entry.js`, not referenced in manifest; includes the `:only-child` full-width rule for a topic-less or item-less render |
| preview `topics` | previews/topics.data.json | `listMode: Topics` + 4 page sources with descriptions |
| preview `links` | previews/links.data.json | `listMode: Links` + 10 page sources |
| preview `documents` | previews/documents.data.json | `listMode: Document` + 10 file sources |
| preview `no-topic` | previews/no-topic.data.json | no `topicSource`/`topicName`, `linkSources` only -- items span the full width |
| preview `custom-topic-name` | previews/custom-topic-name.data.json | `topicSource` resolves AND `topicName` set -- title comes from the override |
| preview `hidden-elements` | previews/hidden-elements.data.json | `listMode: Topics`, all three `visibilityOptions` booleans set `false` |
| mocked URI | previews/mocks/child-5301.json .. child-5304.json | schema-conformant page mocks, each with a `metadata.page-description`, for the `topics`/`hidden-elements` previews |
| mocked URI | previews/mocks/topic-5001.json | schema-conformant page mock for the topic |
| mocked URI | previews/mocks/link-5101.json, link-5102.json | schema-conformant page mocks for the `links`/`no-topic`/`custom-topic-name` previews |
| mocked URI | previews/mocks/document-5201.json, document-5202.json | file-asset mocks (unconfirmed shape -- assumption 2) for the `documents` preview |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **Topic page-to-display mapping** (`title`/button `href`/the button's fixed "Find out more" label) -- the description field name (`metadata.page-description`) is now CONFIRMED (0.2.3, user-provided); the rest of the mapping and the fixed button label remain inferred. See `_specAssumptions` ref 1.
2. **Document format/size field names** (`file_type`, `file_size`) -- no real file-asset schema was available to confirm against; the best-available guess reuses the one confirmed file-related field name (`thumbnail.file_type`) this project has ever directly seen. The Topics-mode description field name is no longer unconfirmed -- see item 1. Which item *kind* renders is no longer a guess as of 0.2.1 -- `listMode` makes that an explicit editor choice. See `_specAssumptions` ref 2.

## 7. Design tokens
- Backgrounds: `--clr-bg-default` (page background, inherited), `--clr-bg-shade` (document icon chip background).
- Text: `--clr-text-default` (title/description), `--clr-text-alt` (document meta line), `--clr-link-default` / `--clr-link-hover` (links, document titles).
- Bullet: `--clr-bg-accent` (the reddish accent dot on link items, matching this project's existing accent-colour usage elsewhere, e.g. `banner`'s hover states).
- Typography: `--type-h1-weight`/`-ls` style tokens are not used here (this is a secondary content block, not a hero) -- `--type-h3-*` (topic title), `--type-body-default-*` (description, links, document titles/meta), `--type-body-sm-*` (document meta line).
- Spacing: `--sp-md`/`--sp-xl`/`--sp-2xl`/`--sp-3xl` for padding/gaps; literal `768px` in the one `@media` condition (custom properties cannot be referenced inside a media-query condition -- same constraint documented in this project's `card`/`banner` components).
- Buttons: the "Find out more" button uses the shared `.button`/`.button-secondary` primitive from `src/css-components/buttons.css` (this project's real button primitive -- see `banner.spec.md` assumption 3 for why this matters), not an invented style.
- Icons: document-type icons are Font Awesome classic/thin classes (`fa-thin fa-file-pdf` etc.), per this project's icon convention (Font Awesome for generic icons, real brand SVGs only for brand marks) -- not hand-drawn inline SVGs. Relies on the Font Awesome kit script already loaded project-wide (confirmed present in `src/dxp/wrapper.html` and the legacy `banner` export's own page HTML, same kit ID).
- No hardcoded hex/rgb/px values remain in `topic-listing.css` except the one media-query breakpoint (768px, literal for the reason above).

## 8. Accessibility
- Topic title renders as an `<h2>` (this component is expected to sit within a page under an `<h1>`; confirm heading level in context of use).
- The link-item bullet is purely decorative (`aria-hidden="true"`) -- the accessible name of each link item comes from the link text alone.
- Document-type icons are `aria-hidden="true"`; the file format/size is conveyed as visible adjoining text (`.topic-listing__doc-meta`), not solely via the icon.
- The "Find out more" button and every link/document-title anchor get a visible `:focus-visible` outline (`--outline-focus`) -- the button inherits it from the shared `.button` primitive; the rest get an explicit rule in `topic-listing.css`.
- All dynamic text/attributes are HTML-escaped.
- If `topicSource` is unset or fails to resolve AND `topicName` is blank, the topic block is omitted (items still render, if any); if there's also nothing to list, the whole component renders nothing -- a valid, non-broken (if invisible) state, not an accessibility violation.

## 9. Source evidence
- **Screenshot 1** (provided by the user): a Figma-style spec showing four stacked sections -- "Links" at the `xl+lg+md` breakpoint, "Links" at `sm+xs`, "Documents" at `xl+lg+md`, "Documents" at `sm+xs`. Establishes the topic block's content (title/description/button), the two-column desktop / one-column mobile responsive behaviour, the bulleted-link visual treatment, and the file-icon/title/format-size document treatment. No field/metadata key names are visible in a screenshot (screenshots only ever show rendered output), so those are inferred from this project's own `card` component precedent -- see assumptions 1 and 2.
- **Screenshot 2** (provided by the user, follow-up): four stacked title+description pairs ("Child care subsidies" / "Support for carers" / "Community grants" / "Parenting resources", each with a one-sentence description), with the explicit instruction that the `Topics` story "should have children too with children link title and small description." Established the third item kind (child-topic) and its detection via a description field's presence -- see `_specAssumptions` ref 2.
- **User's direct instructions (this conversation):** "select the main topic and other links from Squiz asset selector in manifest... layout generate[s] based on the selected main topic and other links" -- directly established the asset-picker-driven, auto-derived-content approach (mirroring `card`) rather than manually-typed fields; also specified the exact three story names (`Topics`, `Links`, `Documents`).
- **User's direct instructions (follow-up conversation, 0.2.1):** asked for shorter manifest help text, and for an explicit `listMode` input with exactly three choices ("Topics, Links and Document") so editors pick the list layout rather than it being auto-detected -- directly replaced the per-item classification heuristic in `_specAssumptions` ref 2 and shortened `topicSource`/`linkSources` titles and descriptions.
- **User's direct instructions (follow-up conversation, 0.2.3):** corrected the description metadata key name from the previously-guessed "Description" (Title Case) to the real `page-description` (kebab-case) -- directly resolved the key-name portion of `_specAssumptions` ref 1, applied consistently to both the main topic's description and every `listMode: Topics` item's description.
- **This project's own `card` and `image-gallery` components:** directly informed the resolution architecture (`info.fns.resolveUri`, best-effort/never-throws per-source resolution, parallel `Promise.all`), the confirmed parts of the Matrix asset schema (`name`, `url`, `metadata` as string-array maps), and the type-string substring-matching convention (`image-gallery`'s `isFolderAsset`) reused here for document detection.
- **This project's icon convention** ([[feedback_icons]] memory / user's earlier direct instruction in this conversation): Font Awesome classic/thin for generic icons -- directly informed the document-type icon choice (`fa-thin fa-file-*`) over hand-drawn SVGs.
- **User's direct instructions (this revision, 0.2.11):** "topic-listing component should also change.. main topic should not be mandatory, also have a text field to enter main topic name, if that is empty, pick the heading name from the main topic's asset.. also it should have a options to select single assets or parent asset to render its all children.. also add visibility options like hide/show elements of the topic listing.. use similar mechanism to card" -- directly established all four changes in this revision (optional `topicSource` + `topicName` override, `parentAsset`, `visibilityOptions`), each pointed explicitly at this project's own `card`/`document` components as the mechanism to reuse rather than inventing something new. See assumptions 3, 4, and 5.
