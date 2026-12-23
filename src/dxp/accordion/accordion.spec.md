---
name: accordion
displayName: Accordion
namespace: ntg
description: A vertically stacked list of expandable/collapsible items with an optional open all/close all control.
_specVersion: 1
version: 0.2.10
type: edge
mainFunction: main
icon:
  id: expand_more
  color: { type: enum, value: purple }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: items
        type: array
        format: null
        required: true
        default: []
        title: Items
        description: Items to show in the accordion.
        confidence: evidenced
        evidence: user
        notes: Field set (per item -- Title, Content, Publish item) and the group-level Show toggle all field were specified directly by the requester, replacing the earlier mode/defaultOpenIndices inputs entirely. content was kept (not requested, but the component cannot function without it) -- see assumption 1. Descriptions were later shortened to match the terser help-text convention adopted for the card component; both title and content are `ui:metadata.inlineEditable`, each with a matching indexed `data-sq-field` attribute in main.js -- see assumption 5. `default` was changed from 3 sample FAQ items to `[]` so a freshly-added component in Page Builder starts blank (just the array's own "Add" control and the Show toggle all field below it), not pre-filled with placeholder copy; the sample FAQ content lives only in accordion.stories.js now, for Storybook.
previews:
  basic:
    functionData:
      main:
        inputData:
          type: json
          data:
            items: '[see previews/basic.data.json]'
  with-toggle-all:
    functionData:
      main:
        inputData:
          type: json
          data:
            items: '[see previews/with-toggle-all.data.json]'
            showToggleAll: true
  with-unpublished-item:
    functionData:
      main:
        inputData:
          type: json
          data:
            items: '[see previews/with-unpublished-item.data.json -- middle item has publishItem: "No"]'
  rich-content:
    functionData:
      main:
        inputData:
          type: json
          data:
            items: '[see previews/rich-content.data.json]'
            showToggleAll: true
_specAssumptions:
  - ref: 1
    subject: functions.main.input.items.items.properties.content
    assumed: type FormattedText (raw rich-text HTML string) for each item's body, kept as a required field even though the requester's field list didn't mention it
    alternatives: [Drop content entirely, matching the field list literally; plain string per item instead of FormattedText]
    reason: Confirmed directly with requester after flagging that none of the three requested fields (Accordion title, Publish item, Show open all/close all buttons?) covers the expandable body -- without it each item would be a title with nothing inside. FormattedText matches the reasoning already used for callout's body input (content editors get a WYSIWYG field, matching the rich content the reference component supports -- headings, lists, bold text, tables).
    impact: If wrong, content editors would only be able to enter plain text per item, or the component would need a different content source entirely.
  - ref: 2
    subject: functions.main.input.items.items.properties.publishItem
    assumed: type string with enum ["Yes", "No"], default "Yes" -- a per-item field. When "No", the item is filtered out of the render entirely (not disabled, not visually hidden -- absent from the output HTML and not counted toward the item total).
    alternatives: [Boolean type instead of a Yes/No string enum; hide the item visually (e.g. display:none) rather than omitting it from the rendered HTML]
    reason: Confirmed directly with requester. "Yes"/"No" string enum matches the field's literal request wording and common Squiz Matrix asset-metadata field conventions (a Yes/No select, not a JSON boolean). Full omission (not just visual hiding) was confirmed as the intended behaviour -- lets an item be authored ahead of time and kept out of publication without deleting it or leaking its markup into the page.
    impact: If wrong (e.g. a boolean was actually wanted, or visual-hide-only was intended), the manifest field type and/or the main.js filter logic would need to change.
  - ref: 3
    subject: functions.main.input.mode / defaultOpenIndices (removed)
    assumed: Both removed entirely -- no editor-facing control for single-vs-multiple-open behaviour or for which items start open. The component now always behaves as "multiple" (independent open/close per item) internally, and every item starts closed -- see assumption 4 for a start-open variant that was tried and reverted.
    alternatives: [Keep mode/defaultOpenIndices alongside the three requested fields, since removal wasn't explicitly required beyond "remove other fields"]
    reason: Confirmed directly with requester ("remove other fields" after listing exactly three fields to keep/add). accordion.js's single-mode auto-close logic was deleted as dead code, since data-accordion-mode is no longer emitted and could never resolve to "single" again.
    impact: If single-open-at-a-time behaviour or default-open items are needed again, this is a reintroduction of previously-existing, previously-working functionality (was implemented and tested before removal), not new design work.
  - ref: 4
    subject: functions.main (items start open by default -- tried, then reverted)
    assumed: |
      Briefly changed every item to render expanded on load (`aria-expanded="true"`, no `hidden` attribute), to work around `content`'s inline-edit target sitting inside a `display: none` panel by default (a `display: none` element has no rendered box, so Page Builder's inline-edit overlay has nothing to draw an outline around or hit-test clicks against -- `title` was reachable because it lives in the always-visible trigger button, `content` was not). Reverted back to closed-by-default after the requester confirmed they need the collapsed-by-default behaviour, accepting the resulting trade-off instead (see impact).
    alternatives: [Stay start-open (rejected -- requester wants closed-by-default as the real site behaviour); CSS-only collapse (e.g. max-height:0) instead of the native `hidden` attribute -- rejected too, since a visually-collapsed (zero-height) element is still not clickable/drawable for the same reason a display:none one isn't, so it wouldn't actually have fixed inline editing while collapsed]
    reason: Requester explicitly asked for accordions collapsed by default, after being told the trade-off (content isn't inline-editable while its item is collapsed, since a hidden element can't be targeted by Page Builder's overlay). This matches Squiz's own official reference accordion component (`squizlabs/dxp-component-library`), which has the identical constraint via native `<details>`/`<summary>` -- so this is accepted, ordinary Squiz accordion behaviour, not a workaround-able bug.
    impact: Items start closed again; `title` remains always inline-editable (visible in the trigger). `content` is only inline-editable once its item is expanded (click the trigger first, in Page Builder's preview canvas, then double-click the body text) -- a fundamental constraint of overlay-based inline editing on a hidden element, not something main.js/manifest.json can route around while keeping the collapsed-by-default requirement.
  - ref: 5
    subject: functions.main (data-sq-field path for array-item fields)
    assumed: |
      For a field nested inside an array (`items[].title`, `items[].content`), `data-sq-field` must encode both the parent array property and the item's index in the *source* `items` array -- `items[${sourceIndex}].title` / `items[${sourceIndex}].content` -- not just the bare field name (`"title"`/`"content"`), which was the previous (broken) implementation. `sourceIndex` is the item's index in the original, unfiltered `items` input, not its position among only the published items -- the rendered list is filtered (`publishItem !== "No"`), so those two indices diverge whenever an unpublished item precedes a published one.
    alternatives: [Bare field name per item (previous implementation, confirmed broken -- indistinguishable across items and never referenced the parent array at all); index within the filtered/rendered list rather than the source array (would misattribute edits to the wrong item whenever an unpublished item exists earlier in the list)]
    reason: Confirmed directly against Squiz's own official reference accordion component (`squizlabs/dxp-component-library`, `dxp/component-service/accordion/main.js`), fetched via `gh api` since `docs.squiz.net` isn't reachable via WebFetch in this environment. Its per-item fields use exactly this pattern -- `data-sq-field="accordion[${idx}].heading"` / `"accordion[${idx}].content"` -- confirming array-item inline-editable fields need an indexed path, unlike flat top-level fields (e.g. callout's `title`/`body`, which aren't nested in an array and so need no index).
    impact: This was the actual root cause of "accordion inline fields not editable" even after fixing the separate display:none/start-open issue (ref 4) -- `title` and `content` previously had no working inline-edit path in a multi-item accordion regardless of visibility, since Page Builder had no way to resolve a bare `"title"`/`"content"` back to a specific array element. Both fields are now real, resolvable paths into the `items` array.
  - ref: 6
    subject: accordion.css (.accordion-item__trigger layout/hover regression, this revision 0.2.7) and accordion.js (focus-ring suppression, restored)
    assumed: |
      Restored `.accordion-item__trigger`'s CSS to the working implementation from before an unrelated commit (`0a71f5a "Refactor button title, enhance footer styles, and add link component"`, another contributor, Aug 7) broke it: that commit commented out almost the entire rule (`display: flex`, `justify-content: space-between`, `width: 100%`, padding, colour, font, transition -- everything except three new unused custom-property declarations), and replaced the working `:hover`/`:focus-visible` styling with a `.accordion-item__trigger.--hover` class plus `@media (hover: hover)` block that set CSS custom properties (`--background-color`, `--hover-background-color`, etc.) that nothing in the file ever reads (no `background-color: var(...)` declaration exists anywhere) -- so the new mechanism was a visual no-op, and the `.--hover` class is never toggled by any JS. The same commit also deleted `accordion.js`'s `suppressRingIfPointerClick` function and its call site, and the CSS's `:focus-visible` outline rule entirely, with no replacement. Both are restored verbatim to their pre-0a71f5a, previously-working state.
    alternatives: [Adopt the new CSS-custom-property/`.--hover`-class pattern properly (i.e. finish it, wiring a `background-color: var(--background-color)` declaration and JS to toggle `.--hover`) instead of reverting to `:hover`/`:focus-visible` (rejected for this fix -- that pattern was left in a non-functional, unfinished state with no explanation or spec update, appears to be unrelated experimental work bleeding into this component from the same commit's footer/links changes, and reverting to the known-working pseudo-class implementation is the safe, minimal fix; adopting the new pattern deliberately would be a separate, deliberate design decision, not a bug fix]
    reason: Direct user report -- "accordion icon came closer to the text" (missing `display:flex`/`justify-content:space-between`/`width:100%` no longer spaces the title and icon apart) and "hover colours are incorrect" (the new custom-property mechanism has no consumer). Confirmed via `git log`/`git show` on `accordion.css`/`accordion.js`, isolating the exact commit and diff responsible.
    impact: Trigger layout (icon pushed to the far end of the row) and hover/focus background colour are restored to their correct, working behaviour. The keyboard-accessible `:focus-visible` outline and pointer-click focus-ring suppression (a real, silently-dropped accessibility regression from the same commit, not just a visual one) are also restored.
  - ref: 7
    subject: main.js (missing `class="accordion"` on the root element, this revision 0.2.8 -- toggle/open-all completely non-functional)
    assumed: |
      The root element lost its `class="accordion"` in commit `99ef2d5` ("Refactor layout components and update utility functions for improved attribute handling", Rhys Burnie, 2026-08-18), which replaced `<div class="accordion">` with `<div data-component="accordion" ${containerModifiers(input)}>` while migrating to the shared `componentAttrs`/layout-modifiers helper -- `componentAttrs()` only ever emits `data-component`/`data-cc` attributes, never a class, so the swap silently dropped the class entirely rather than preserving it alongside the new attributes. `accordion.js`'s click handlers locate the accordion root via `trigger.closest('.accordion')` (a class selector, confirmed unchanged since the component's original commit) -- with no element in the whole document matching `.accordion`, that lookup always returned `null`, so `handleTriggerClick()`/`handleToggleAllClick()` were guarded out and silently did nothing on every click. Fixed by adding `class="accordion"` back onto the root `<div>`, alongside `componentAttrs(...)`, not instead of it.
    alternatives: [Change accordion.js to key off `[data-component="accordion"]` instead of `.accordion` (rejected -- the class is the simpler, lower-risk fix that restores the original, previously-working contract exactly, and matches every other component in this project that needs a JS-addressable root selector distinct from componentAttrs' own data-component/data-cc output)]
    reason: Direct user report -- "I cannot toggle and open items" -- confirmed via `git log -p --follow` on main.js, isolating the exact commit/diff that dropped the class, then confirmed live via a headless-browser click test (before the fix: click did nothing, `trigger.closest('.accordion')` was `null`; after: `aria-expanded` and the panel's `hidden`/computed `display` toggled correctly).
    impact: Toggling individual items and "Open all"/"Close all" both work again. This was a complete, silent functional regression (not a partial/visual one) -- every accordion instance deployed since 99ef2d5 would have been non-interactive.
  - ref: 8
    subject: accordion-item__trigger visual style (larger navy heading-style title, this revision 0.2.10)
    assumed: |
      The trigger's title/icon now use `--type-h4-size`/`-weight`/`-ls`/`-lh` (20px/700, up from `--type-body-default-bold-*`'s 16px) and `--clr-link-default` (navy, up from `--clr-text-default`), and vertical padding changed from `var(--sp-xl)` (24px both axes) to `var(--sp-lg) var(--sp-xl)` (20px vertical, 24px horizontal) -- matching a user-provided reference screenshot showing bold navy, heading-sized accordion titles (e.g. "Commercial services") with a light chevron and thin divider lines between items, a visibly larger/differently-coloured treatment than this component's previous smaller, dark-text style.
    alternatives: [h3 (24px) or h5 (18px) instead of h4 (20px) -- h4 was chosen as the closest visual match by rendering both the reference screenshot and a live screenshot of the Basic story side by side, not from an exact pixel measurement the user provided]
    reason: Direct user request with a reference screenshot: "I need the accordion to be resize as per the attached image."
    impact: Every accordion instance gets visibly larger, navy-coloured, heading-style titles instead of the previous smaller dark-text style -- a global visual change, not scoped to one instance. Confirmed via a live rendered screenshot compared directly against the reference image.
previewsRemoved:
  - single-mode (demonstrated the removed mode input)
  - default-open (demonstrated the removed defaultOpenIndices input)
---

# Accordion

## 1. Purpose
A vertically stacked list of expandable/collapsible items. Each item shows a title trigger and, when opened, its rich HTML content. Items can be individually left out of publication via a per-item toggle. An optional "Open all" / "Close all" control can be shown above the items.

## 2. Inputs
Single function (`main`), flat input model.

Required:
- Items (array of `{ title: string, content: FormattedText, publishItem?: "Yes" | "No" }`)

Optional:
- Show toggle all (boolean, default `false`)

Per item:
- Title (`title`, required, inline-editable)
- Content (`content`, FormattedText, required, inline-editable)
- Publish item (`publishItem`, "Yes" | "No", default "Yes" -- when "No", the item is omitted from the rendered accordion entirely)

## 3. Structure and markup
```
div.accordion
  -- only when showToggleAll is true and there is at least one published item --
  div.accordion__header
    button.accordion__toggle-all.button.button-tertiary [data-accordion-toggle-all]  "Open all" | "Close all"
  div.accordion__items
    -- repeated per item where publishItem !== "No" --
    div.accordion-item
      button.accordion-item__trigger [id, type=button, aria-expanded="false", aria-controls]
        span.accordion-item__title [data-sq-field="items[N].title"]   {item.title} -- N is the item's index in the source `items` array, not its position among only published items
        span.accordion-item__icon [aria-hidden=true]
          svg                          (inline chevron glyph)
      div.accordion-item__panel [id, role=region, aria-labelledby, hidden]
        div.accordion-item__content [data-sq-field="items[N].content"]    {item.content, rendered as raw HTML}
```
Items with `publishItem: "No"` are filtered out before rendering -- they produce no markup at all, and don't count toward the total shown to the toggle-all button's "any items?" check. Trigger/panel ids are namespaced per render with a random instance id to avoid collisions between multiple accordion instances on one page; see assumption in the source-ported behaviour below (unchanged from the original build).

## 4. States and variants
- **Basic (all items open/closed independently, start closed):** See `basic` preview.
- **With toggle-all:** adds the "Open all" / "Close all" control. See `with-toggle-all` preview.
- **With unpublished item:** one item has `publishItem: "No"` and is completely absent from the rendered output. See `with-unpublished-item` preview.
- **Rich content:** item bodies with headings, lists, bold text, and a table. See `rich-content` preview.
- ~~Single mode~~ and ~~Default open~~ states were removed along with the `mode`/`defaultOpenIndices` inputs -- see `_specAssumptions` ref 3.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | render logic for HTML output; filters unpublished items |
| static CSS | accordion.css | imported via project entry.js, not referenced in manifest |
| static JS | accordion.js | imported via project entry.js, not referenced in manifest; implements toggle/toggle-all behaviour |
| preview basic | previews/basic.data.json | 3 FAQ items, all published, all closed |
| preview with-toggle-all | previews/with-toggle-all.data.json | 4 items, toggle-all control |
| preview with-unpublished-item | previews/with-unpublished-item.data.json | 3 items, middle one has publishItem: "No" |
| preview rich-content | previews/rich-content.data.json | 3 items with headings/lists/bold/table |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
_None flagged as unconfirmed -- the three requested fields, the decision to keep `content`, and the decision to fully remove `mode`/`defaultOpenIndices` were all confirmed directly with the requester before implementing. See the `_specAssumptions` entries in the frontmatter for the full record of each decision._

## 7. Design tokens
Unchanged from the original build -- see accordion.css directly. Divider borders (`var(--border-width-md)` / `var(--clr-border-subtle)`), trigger/content text (`var(--clr-text-default)`), trigger hover/focus background (`var(--clr-bg-shade)`), focus outline (`var(--border-width-lg)` / `var(--clr-focus-focus)`), spacing (`var(--sp-xl)` / `var(--sp-md)`), and typography (`var(--type-font-family-default)`, bold body variant for titles, regular body variant for content) were all established when the component was first built and are not affected by this field restructure.

## 8. Accessibility
- Each trigger is a native `<button>` with `aria-expanded` and `aria-controls`, so state and relationship are exposed to assistive technology without extra ARIA wiring.
- Each panel is `role="region"` with `aria-labelledby` pointing back at its trigger, and uses the native `hidden` attribute when closed.
- Unpublished items (`publishItem: "No"`) are absent from the DOM entirely, not merely visually hidden -- they cannot be reached by any assistive technology or found via view-source.
- The chevron icon is `aria-hidden="true"` and purely decorative; state is conveyed via `aria-expanded`, not the icon's rotation.
- `:focus-visible` gets a highly visible inset outline using the project's focus token, explicitly suppressed after a genuine pointer click without touching actual DOM focus (unchanged from the original build).
- `@media (prefers-reduced-motion: reduce)` disables the background/rotation transitions; `@media (forced-colors: active)` reinforces the focus outline in Windows High Contrast Mode.
- All items start closed (no `defaultOpenIndices` any more; a start-open variant was tried and reverted -- see `_specAssumptions` ref 4); only the ability to toggle depends on `accordion.js` loading.

## 9. Source evidence
- **Original build** (see version 0.1.0 of this spec, in version control history): reference Storybook docs and source repository (`ntgovernment/ntg-design-system`, `src/components/accordion/`) were used to build the initial component, including the now-removed `mode`/`defaultOpenIndices` inputs.
- **Field restructure (this revision, user-provided directly, not from any external reference):** requester provided an explicit list of three manifest fields -- "Accordion title", "Publish item - Yes, No", "Show open all/close all buttons?" -- and asked for them to be checked/added and all other fields removed. Three follow-up clarifications were confirmed directly before implementing:
  1. The three fields describe per-item `title`/`publishItem` plus one group-level `showToggleAll`, keeping the existing items-array structure.
  2. `content` (the expandable body) was not in the requested list but is kept, since the component cannot function without it.
  3. `publishItem: "No"` means the item is fully omitted from the rendered accordion, not just visually hidden.
- **Icon research (unchanged from original build):** `expand_more` verified present in the archived-but-authoritative 2,238-entry Material Icons enum (`z_old/vite-squiz-dxp/src/vite-squiz-dxp/schemas/component-icons.schema.json`).
