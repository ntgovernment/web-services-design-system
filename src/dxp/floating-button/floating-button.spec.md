---
name: floating-button
displayName: Floating Button
namespace: ntg
description: A call-to-action button in a full-width white bar pinned to the bottom of the viewport, button aligned to the left -- a link when a destination is set, otherwise a plain button.
_specVersion: 1
version: 0.2.3
type: edge
mainFunction: main
icon:
  id: arrow-right
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: label
        type: string
        format: null
        required: true
        default: Label
        title: Label
        description: Text shown inside the button.
        confidence: evidenced
        evidence: screenshot
        notes: Screenshot shows placeholder text "Label"; sample HTML shows "Submit Application" as an example value, captured in the submit-application preview. Help text shortened this revision (0.1.2) per direct user request.
      - key: link
        type: SquizLink
        format: null
        required: false
        default: null
        title: Link (optional)
        description: Destination link. Renders as a link when set, otherwise a plain button.
        confidence: evidenced
        evidence: user
        notes: Confirmed with requester -- optional href renders an anchor when present, otherwise a button, per the sample HTML's button-only markup. Help text shortened this revision (0.1.2) per direct user request.
      - key: ariaLabel
        type: string
        format: null
        required: false
        default: null
        title: Accessible label override
        description: Accessible name override. Defaults to the visible label.
        confidence: unconfirmed
        evidence: inference
        notes: Sample HTML included a redundant aria-label equal to the visible text. This input only emits aria-label when it differs from the visible label, avoiding duplicate announcement by default. See assumption 1. Help text shortened this revision (0.1.2) per direct user request.
      - key: landmarkLabel
        type: string
        format: null
        required: false
        default: Floating action button
        title: Landmark label
        description: Accessible label for the button's landmark region.
        confidence: evidenced
        evidence: user
        notes: Sample HTML has role="complementary" aria-label="Floating action button" on the wrapper; exposed as an editable field so multiple floating buttons on one page can be distinguished. Help text shortened this revision (0.1.2) per direct user request.
previews:
  default:
    functionData:
      main:
        inputData:
          type: json
          data:
            label: Label
_specAssumptions:
  - ref: 1
    subject: functions.main.input.ariaLabel
    assumed: Omit aria-label unless it differs from the visible label
    alternatives: [Always emit aria-label mirroring the visible text, as in the sample HTML]
    reason: The sample HTML's aria-label duplicated the visible button text, which is unnecessary and can cause double-announcement in some screen readers.
    impact: If wrong, some consumers may expect the redundant aria-label behaviour from the legacy sample to be preserved exactly.
  - ref: 3
    subject: markup (trailing icon)
    assumed: |
      SUPERSEDED this revision (0.1.2) -- was an inline self-contained SVG arrow; now `<i class="fa-thin fa-arrow-right" aria-hidden="true">`, per this project's icon-sourcing convention (Font Awesome classic/thin for generic icons). The shared `.button` primitive (`css-components/buttons/buttons.css`) already special-cases an empty `<i>` as a Font Awesome icon (`i:empty` rule, auto-sized/laid-out via a token-driven `--size`) -- component-specific icon CSS was removed since it's now redundant.
      Original reasoning (now stale, kept for history): requester revisited the earlier "no icon" decision after noticing the rendered button had no icon; at the time, the project's buttons.css icon convention (empty `<i>`) had no glyph source wired up, so an inline SVG was used to avoid that dependency. Font Awesome is now proven working project-wide (`card`, `topic-listing`, etc. all use `fa-thin fa-*`), so that blocker no longer applies.
    alternatives: [Keep the inline SVG (rejected -- the blocker that motivated it no longer exists, and this project has since standardised on Font Awesome for generic icons), Text-only, no icon (the original, pre-SVG decision)]
    reason: Direct user request, following an explicit "check this component against current project standards" audit that found the inline-SVG icon decision was based on a since-resolved limitation.
    impact: Visual glyph is now a real Font Awesome arrow-right rather than a hand-drawn approximation; sizing/layout comes from the shared `.button` primitive automatically rather than component-specific CSS.
  - ref: 2
    subject: functions.main.input.link
    assumed: SquizLink target/rel handling -- default target is _self; when target is _blank, rel="noopener noreferrer" is added automatically
    alternatives: [Never add rel/target handling, always same-tab navigation]
    reason: Standard DXP SquizLink convention documented in squiz-dxp-schemas; not shown in the sample HTML (which had no link at all).
    impact: If wrong, external links opened in a new tab would be missing recommended rel attributes.
  - ref: 4
    subject: floating-button.css (.floating-button position/z-index bug, this revision 0.1.2)
    assumed: |
      `.floating-button` previously set its offset/stacking twice, with the second value silently winning: `inset-block-end`/`inset-inline-start: var(--sp-lg)` (correct, tokenized, matching this spec's own §7) followed later in the same rule by `bottom: 0; left: 0;` (physical properties targeting the same edges, overriding the intended offset to zero) and `z-index: 40` followed by `z-index: 9999`. The rule also carried `width: 100%; background-color: #ffffff; border-top: 1px solid #e0e0e0;` -- a hardcoded-hex, full-width bar treatment with no relationship to a small pinned floating button, and no mention anywhere in this spec. Removed all of it, keeping only the tokenized offset + z-index: 40 this spec has always documented.
    alternatives: [Keep the wider/full-width/hardcoded-hex rules on the theory they were intentional -- rejected: they directly contradict this spec's own §4 "fixed to the bottom-left" and §7 token documentation, use hardcoded hex this project's own no-hex-values convention forbids, and were never mentioned in any assumption or source-evidence entry]
    reason: Found during a direct "check this component against current project standards" audit request -- the conflicting properties and stray full-width-bar styles read as leftover/copy-pasted CSS from an unrelated pattern, never cleaned up.
    impact: Before this fix, the button rendered flush against the viewport corner (not offset by `--sp-lg` as documented) with an unintended full-width white bar/border artifact. Now matches the spec's always-documented behaviour.
  - ref: 5
    subject: manifest.json version (this revision, 0.2.1 -- jumped from 0.1.3)
    assumed: |
      The live Squiz component service had a deployed version `0.2.0` that does not correspond to any commit, branch, stash, or dangling/unreachable object anywhere in this repo's local git history (confirmed via `git log --all`, `git stash list`, `git fsck --unreachable --dangling`) -- its source is unrecoverable from this repository. That deployed `0.2.0` rendered its own client-side script as literal visible page text (a raw, un-executed `(function () { var root = document.querySelector('[data-fab]'); ... })()` block with `data-fab`/`data-fab-target` attributes, an `IntersectionObserver`, and a `floating-button--hidden` class toggle) instead of running it -- none of which exists anywhere in this repo's current or historical `main.js`. Confirmed live (via user testing): removing the component from the page removed the broken text, proving it was this component instance; redeploying the clean, script-free `0.1.3` build did not fix it, because `0.1.3 < 0.2.0` and Squiz kept serving the higher-numbered existing version. Version bumped to `0.2.1` (a patch increment within the `0.2.x` line the mystery deploy already started) specifically so this repo's known-clean source becomes the highest available version and Squiz serves it instead.
    alternatives: [Investigate further to find/fix the actual 0.2.0 source (rejected -- exhausted every local git recovery avenue with nothing found; the deploy did not originate from this local repository at all, so there's nothing here to fix); jump to a new minor/major version instead of a same-line patch (rejected -- 0.2.x already exists on the server, a patch bump within it is the smallest change that still supersedes it, consistent with this project's patch-only versioning convention)]
    reason: Direct user report (raw script rendering as visible page text on a live page) plus live testing that isolated it to this component, followed by exhaustive local git search that found no trace of the deployed 0.2.0 version's source anywhere in this repository.
    impact: Once redeployed at 0.2.1, the live page should serve this repo's actual, clean `main.js` (no script tag at all, so the "broken script as visible text" symptom cannot recur from this codebase). If the same or a similar symptom appears again in the future, it strongly suggests a component is being deployed to this org's Squiz component service from outside this repo (a different local checkout, or a different contributor's machine) -- worth confirming who/what deployed the original 0.2.0 before assuming this codebase is the cause again.
  - ref: 6
    subject: floating-button.css (white card backdrop, this revision 0.2.2 -- superseded by ref 7)
    assumed: |
      SUPERSEDED this revision (0.2.3) -- see ref 7. This first attempt gave `.floating-button__container` a small white card backdrop (`background: var(--clr-bg-default)`, `border-radius: var(--radii-lg)`, `box-shadow: var(--shadow-lg)`) snug around the button. Checked in Storybook by the requester and found insufficient: the white area needs to span the full viewport width (left-to-right), not just hug the button. Kept below for history; do not re-apply this fix as-is.

      Original reasoning (now superseded, kept for history): `.floating-button__container` now has a white card backdrop instead of being a plain transparent flex wrapper around the button. The elevation shadow (`var(--shadow-lg)`) was moved here from `.floating-button__action` (the button itself), since a shadow on the button alone would look wrong/doubled now that the button sits inside its own shadowed card; the card is the thing that should read as "floating," not the button within it.
    alternatives: [Keep the shadow on the button only, add background/radius to the container without moving the shadow (rejected -- would produce a visibly doubled/conflicting shadow, one from the card and one from the button inside it); apply the card treatment to `.floating-button` (the fixed-position root) instead of `.floating-button__container` (this is in fact what ref 7 does next, once "snug card" turned out to be the wrong shape entirely)]
    reason: Explicit user request, with a reference screenshot showing the floating button expected to sit within a white background area rather than floating directly over page content with no backdrop.
    impact: Fixed the "no backdrop at all" problem, but not correctly -- the backdrop was the wrong shape (a small card, not a full-width bar). See ref 7 for the corrected version.
  - ref: 7
    subject: floating-button.css (.floating-button full-width bar, this revision 0.2.3)
    assumed: |
      Moved the white backdrop from `.floating-button__container` (ref 6, a small card snug around the button) to `.floating-button` itself (the fixed-position root), and changed its inset from `inset-block-end: var(--sp-lg); inset-inline-start: var(--sp-lg)` (a small gap on two sides, sized to content) to `inset-block-end/-inline-start/-inline-end: 0` (flush to the bottom, left, *and* right viewport edges) -- so the white background now spans the full width of the viewport, not just the width of the button. `border-radius` was dropped (a bar flush against the viewport edges has no corners to round). `.floating-button__container` keeps its `max-width: 1200px` (uncentred, so it still hugs the left edge) and padding, so the button itself stays visually in the same left-aligned position it always has -- only the backdrop's shape changed, not the button's position.
    alternatives: [Keep the container-level card (ref 6) and just widen it to 100% (rejected -- widening a `max-width: 1200px`, non-centred container to 100% would also stretch/reposition the button's flex layout in ways that aren't needed; moving the backdrop to the already-fixed, already-full-viewport-capable `.floating-button` root is the more direct fix); centre the bar's content instead of left-aligning it now that it spans full width (rejected -- not requested; the button's own position wasn't reported as wrong, only the backdrop's width, and the spec's original "bottom-left" requirement for the button's own position is unaffected)]
    reason: Direct user report after checking ref 6's fix in Storybook -- the white space should "go across the whole area... from left to right," i.e. full viewport width, not just around the button.
    impact: The floating button now sits inside a genuine full-width bottom bar (matching the visual pattern this project's own `quick-exit` component already uses at the top of the viewport -- full-width, flush, shadow-separated from page content, no border-radius), rather than a small floating card. Note this effectively re-introduces the visual outcome of the full-width white bar that an earlier, unrelated revision (`_specAssumptions` ref 4) removed as leftover/unexplained CSS -- that removal was reasonable at the time (the rule was undocumented, hardcoded-hex, and contradicted the spec's then-current "small snug button" description), but the real requirement, now confirmed directly by the requester, turns out to have been closer to that original full-width treatment all along -- just rebuilt here with tokens (`var(--clr-bg-default)`/`var(--shadow-lg)`) instead of the earlier hardcoded hex/border.
---

# Floating Button

## 1. Purpose
A call-to-action button that floats above page content, in a full-width white bar pinned flush to the bottom of the viewport (left-to-right), with the button itself aligned to the left within that bar. Renders as a link when a destination is supplied, or a plain action button otherwise. See `_specAssumptions` ref 7 for why the bar is full-width rather than a snug card around the button.

## 2. Inputs
Single function (`main`), flat input model.

Required:
- Label (string)

Optional:
- Link (SquizLink) -- when present, renders as an anchor
- Accessible label override (string)
- Landmark label (string)

## 3. Structure and markup
```
div.floating-button [role=complementary, aria-label={landmarkLabel}]
  div.floating-button__container
    div.floating-button__button-wrapper
      a.floating-button__action.button
        [href, target, rel -- only when link is provided]
        {label}
        i.floating-button__icon.fa-thin.fa-arrow-right [aria-hidden=true]
      -- OR, when no link is provided --
      button.floating-button__action.button[type=button]
        {label}
        i.floating-button__icon.fa-thin.fa-arrow-right [aria-hidden=true]
```
`aria-label` on the action element is only emitted when `ariaLabel` is provided and differs from `label`. Only one default visual treatment is supported -- no variant or size options. The trailing icon is a Font Awesome classic/thin `<i>` (empty, styled automatically by the shared `.button` primitive's own `i:empty` rule) -- see assumption 3.

## 4. States and variants
- **Default (button, no link):** plain action button, no navigation. See `default` preview.
- **Linked (renders as anchor):** `link` supplied, element becomes an `<a>`. Supported by the component but not exercised by a dedicated preview.
- **Position:** the bar is always fixed full-width to the bottom of the viewport, with the button left-aligned inside it; not configurable (confirmed with requester). See `_specAssumptions` ref 7.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | render logic for HTML output |
| static CSS | floating-button.css | imported via project entry.js, not referenced in manifest |
| preview default | previews/default.data.json | only preview; plain button, no link |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **`ariaLabel` default behaviour** -- assumed the accessible name comes from visible text unless an explicit override is given (no redundant aria-label emitted by default).
   _Evidence:_ sample HTML's aria-label duplicated the visible button text.
   _Default chosen:_ omit aria-label unless it differs from label. _Impact if wrong:_ some consumers may expect the exact redundant-attribute behaviour from the legacy sample.
2. **SquizLink target/rel handling** -- assumed standard DXP convention (rel="noopener noreferrer" added when target is _blank).
   _Evidence:_ sample HTML had no link at all; based on squiz-dxp-schemas SquizLink documentation.
   _Default chosen:_ standard convention. _Impact if wrong:_ external links opened in a new tab could be missing recommended rel attributes.
3. **Trailing icon** -- now a Font Awesome classic/thin `<i>`, matching this project's now-proven-working icon convention (superseded the earlier inline-SVG decision, made when Font Awesome wasn't yet wired up). See `_specAssumptions` ref 3.

## 7. Design tokens
Uses NTG tokens from the generated token bundle. Button visual treatment (colours, border, radius, typography, hover/active/disabled states) is entirely inherited from the project's existing `.button` class in `css-components/buttons.css` -- not redefined here, including the trailing icon's sizing/layout (the primitive's own `i:empty` rule). Only the default visual treatment is used; no variant or size modifier classes are applied.

Floating positioning and elevation, specific to this component:
- Bar (`.floating-button`, see `_specAssumptions` ref 7): fixed flush to all three of the bottom/left/right viewport edges (`inset-block-end`/`inset-inline-start`/`inset-inline-end: 0`), full-width white backdrop `var(--clr-bg-default)`, elevation shadow `var(--shadow-lg)`. No border-radius -- a bar flush against the viewport edges has no corners to round.
- Inner container (`.floating-button__container`): `max-width: 1200px`, not centred (no `margin: auto`), so it hugs the left edge like the button always has -- the padded box the button visually sits inside, capping how far right the button could ever sit on very wide viewports.
- Stacking: no z-index token exists in the token set; a literal value (`40`) is used with a comment explaining why (per design-tokens.md enforcement rule).

## 8. Accessibility
- Outer wrapper is a `role="complementary"` landmark with an accessible name from `landmarkLabel`, so assistive technology can identify and skip to/past the floating region.
- The action element is a native `<button>` or `<a>`, so it is keyboard-operable and receives a default accessible name from its visible text content.
- `aria-label` is only added when `ariaLabel` differs from `label`, avoiding redundant announcement.
- External links (`target="_blank"`) get `rel="noopener noreferrer"`.
- Relies on the existing button component's focus and hover styling for visible focus indication.

## 9. Source evidence
- **Sample HTML** (user-provided): `<div class="floating-button" role="complementary" aria-label="Floating action button">...<button class="btn btn-primary" aria-label="Submit Application">Submit Application<i class="fa-light fa-arrow-right ms-2"></i></button>` -- confirmed the wrapper structure (floating-button / __container / __button-wrapper), the landmark role and label, and the button-only (no href) default. Bootstrap/Font Awesome classes and the icon were not carried over per requester decision (see below).
- **Screenshot** (user-provided): dark navy floating button reading "Label" with a diamond icon placeholder, pinned to the bottom-left of the viewport over page content. Confirmed default label text and bottom-left fixed position; the diamond icon was treated as a generic placeholder, not a literal icon requirement.
- **Reference URL** (user-provided, not fetched): `https://nt.gov.au/design-system/dev/cp/content-page-with-step-list/_nocache` -- noted by requester as a loose look-and-feel example; the screenshot was treated as authoritative for visual details.
- **User decisions (asked directly, see assumptions/`evidence: user` inputs above):**
  1. Reuse the project's existing `.button` system instead of Bootstrap + Font Awesome.
  2. ~~No icon support for now (icon system is work-in-progress in this repo).~~ Revisited: an inline SVG arrow icon was added afterward (see assumption 3) once the requester noticed the rendered button had no icon.
  3. Fixed bottom-left position, not configurable.
  4. Optional `link` input renders an anchor when provided, otherwise a plain button.
- **Direct user audit request (this revision, 0.1.2):** "check floating-button... if they are in good standards and reduce large helping text in manifest" -- surfaced and, on confirmation, fixed three issues: (1) manifest help text shortened throughout; (2) `.floating-button`'s position/z-index rule had conflicting duplicate properties (a real rendering bug, not just style) plus stray hardcoded-hex full-width-bar CSS unrelated to this component, both removed -- see `_specAssumptions` ref 4; (3) the trailing icon swapped from inline SVG to Font Awesome classic/thin, now that FA is proven working project-wide -- see `_specAssumptions` ref 3. Notably, the very first sample HTML (see above) already used `<i class="fa-light fa-arrow-right ms-2">` -- this revision's `fa-thin fa-arrow-right` returns to that original intent (thin instead of light, per this project's classic/thin convention) rather than introducing something new. Spec version synced to the manifest's own version, which had drifted ahead (0.1.1) without a corresponding spec update before this revision.
