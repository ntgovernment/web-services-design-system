---
name: quick-exit
displayName: Quick Exit
namespace: ntg
description: A persistent safety banner that redirects to a neutral site when activated, and on Back/Forward afterward. Use only one instance per page.
_specVersion: 1
version: 0.2.6
type: edge
mainFunction: main
icon:
  id: logout
  color: { type: enum, value: red }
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
        default: Quick exit
        title: Label
        description: Heading shown inside the banner button.
        confidence: evidenced
        evidence: url
        notes: Recovered from the reference implementation's QuickExit.tsx/QuickExit.stories.tsx (ntgovernment/ntg-design-system). Help text shortened this revision (0.2.4) per direct user request.
      - key: message
        type: string
        format: null
        required: true
        default: Click anywhere in this banner to exit. Call 000 if you're in immediate danger.
        title: Message
        description: Text shown below the label.
        confidence: evidenced
        evidence: url
        notes: Recovered from the reference implementation's default prop value. Help text shortened this revision (0.2.4) per direct user request.
      - key: exitUrl
        type: SquizLink
        format: null
        required: true
        default: https://www.google.com
        title: Exit destination
        description: Neutral site visitors are sent to, including on Back/Forward navigation.
        confidence: evidenced
        evidence: user
        notes: The reference component has no built-in redirect (it delegates to an onClick callback the host app supplies); the edge runtime has no callback wiring, so this input was added per the requester's explicit functional requirement. Default confirmed with requester. Help text shortened this revision (0.2.4) per direct user request.
      - key: whatIsThisHref
        type: SquizLink
        format: null
        required: false
        default: null
        title: '"What is this?" link (optional)'
        description: Explanation-page link. Blank hides it.
        confidence: unconfirmed
        evidence: inference
        notes: Reference falls back to an inert button (calls an optional onWhatIsThis callback) when no href is supplied. The edge runtime has no callback wiring, so an inert dead control was replaced with omitting the element entirely when no href is given. See assumption 1. Help text shortened this revision (0.2.4) per direct user request.
      - key: ariaLabel
        type: string
        format: null
        required: false
        default: null
        title: Accessible label override
        description: Accessible name override for the region. Defaults to the label.
        confidence: evidenced
        evidence: url
        notes: 'Matches reference: aria-label={ariaLabel || label}. Help text shortened this revision (0.2.4) per direct user request.'
previews:
  default:
    functionData:
      main:
        inputData:
          type: json
          data:
            label: Quick exit
            message: Click anywhere in this banner to exit. Call 000 if you're in immediate danger.
            exitUrl: https://www.google.com
  with-what-is-this-link:
    functionData:
      main:
        inputData:
          type: json
          data:
            label: Quick exit
            message: Click anywhere in this banner to exit. Call 000 if you're in immediate danger.
            exitUrl: https://www.google.com
            whatIsThisHref: https://example.com/safety
_specAssumptions:
  - ref: 1
    subject: functions.main.input.whatIsThisHref
    assumed: Omit the "What is this?" control entirely when whatIsThisHref is not provided
    alternatives: [Always render an inert button with no action, matching the reference's default (no href, no callback) state]
    reason: The reference's fallback state only does something because a host React app can wire a callback onto it; the edge runtime has no equivalent, so an always-present dead control would be a functionless (and confusing) element in the DOM.
    impact: If wrong, a consumer expecting the "What is this?" text to always be visible (even non-interactive) would need to always supply whatIsThisHref.
  - ref: 2
    subject: markup (heading icon)
    assumed: |
      SUPERSEDED this revision (0.2.4) -- was an inline self-contained SVG "exit" glyph; now `<i class="fa-thin fa-right-from-bracket" aria-hidden="true">` inside `.quick-exit__icon`, matching the reference implementation's own icon exactly (`<Icon name="right-from-bracket" ... />`), which wasn't achievable before because no Font Awesome kit was wired up in this project. `.quick-exit__icon`'s box footprint (`--sp-2xl` square) is unchanged; a `font-size: 1.25rem` was added to size the glyph within that box (no exact token, close to the previous SVG's 20px).
      Original reasoning (now stale, kept for history): requester revisited the earlier "no icon" decision after checking the reference Storybook, which shows an icon just before the "Quick exit" heading (Font Awesome `right-from-bracket`); at the time this project had no Font Awesome kit wired up, so an inline SVG was used instead, matching the precedent set by `floating-button`'s own trailing icon (which has since been fixed the same way -- see that component's spec ref 3).
    alternatives: [Keep the inline SVG (rejected -- the blocker that motivated it no longer exists), Text-only, no icon (the original, pre-SVG decision)]
    reason: Direct user request, following an explicit "check this component against current project standards" audit.
    impact: Now pixel-matches the reference's Font Awesome glyph rather than a hand-drawn approximation.
  - ref: 3
    subject: functions.main.input (client-side safety behaviour)
    assumed: 'Client-side JS cannot delete or restrict access to browser history that already exists (no such API is exposed to websites). The achievable mechanism is: (a) location.replace() on activation, so the exit itself does not become a "back"-able entry, and (b) a pushState decoy plus a popstate listener that redirects to exitUrl whenever Back/Forward is used afterward.'
    alternatives: [None -- this is the standard, widely-used pattern for this feature (used by real domestic-violence-support and government "quick exit" implementations); there is no client-side alternative that achieves literal history deletion]
    reason: Confirmed directly with requester after explaining the browser API limitation.
    impact: 'Users must be told (site-level, outside this component) not to rely on this for erasing evidence of the visit from a shared computer''s full history (accessible via the browser''s History UI); it only defeats casual same-tab Back/Forward re-entry.'
  - ref: 4
    subject: quick-exit.js click handling
    assumed: Click handling is delegated on `document` (matched by selector at click-time via `closest()`), not bound to `.quick-exit__action` found via querySelector at DOMContentLoaded.
    alternatives: [Bind the click listener directly to the element found via querySelector at DOMContentLoaded]
    reason: This component's HTML can be injected into the page well after DOMContentLoaded fires -- e.g. Storybook's async story rendering via squizStoryRenderer -- so a DOMContentLoaded-time querySelector found no element and silently attached no listener at all in that context. Fixed proactively after the identical bug was found and fixed in accordion.js following a user report that toggling did nothing there.
    impact: If wrong, direct-binding would keep failing silently in any context where the markup isn't present at DOMContentLoaded time (e.g. Storybook, or any future client-side injection path).
  - ref: 5
    subject: quick-exit.css (leftover debug line, this revision 0.2.4)
    assumed: The `.quick-exit` rule carried `outline: 0px solid transparent; /* just testing cache in cdn */` -- a leftover CDN-cache debug artifact, not real component styling (no visible effect, and the comment itself says as much). Removed.
    alternatives: [Keep it on the theory it was intentional -- rejected; the comment is explicit about it being a leftover test, and a 0px transparent outline has no visual effect either way]
    reason: Found during a direct "check this component against current project standards" audit request.
    impact: None -- purely a dead-code removal, no visual or behavioural change.
  - ref: 6
    subject: quick-exit.css (.quick-exit position, this revision 0.2.5)
    assumed: |
      SUPERSEDED this revision (0.2.6) -- see ref 7. `sticky` fixed the reported overlap, but exposed a more fundamental problem: `sticky`'s "pinned to top" behaviour only takes effect once the element reaches its natural position in document/component order, so on any page where another component is placed *above* quick-exit in Squiz Page Builder's component order (confirmed to happen on a real page -- Squiz has no mechanism to force a component to render first regardless of its position in that order, see ref 7), quick-exit rendered *below* that component instead of pinned above all page content, defeating its purpose as an always-visible safety banner. Kept below for history; do not re-apply this fix as-is.

      Original reasoning (now superseded, kept for history): `.quick-exit` changed from `position: fixed` to `position: sticky` (still `top: 0`, same z-index). `fixed` pins the bar to the viewport but removes it from the normal document flow entirely, reserving no space for it -- so whatever else is placed on the page (e.g. `banner`, immediately below it) starts at the very top of the document and gets visually covered by the fixed bar sitting on top of it. `sticky` keeps the same "pinned to top, always visible, even before scrolling" behaviour for the component's intended usage (one instance, placed first on the page) -- since its natural position is already at the top, it satisfies its own `top: 0` threshold immediately -- but unlike `fixed`, it still occupies real space in the flow, so the next element on the page (banner or anything else) is naturally pushed down instead of overlapped.
    alternatives: [Keep position:fixed and instead have every consuming page/layout add top padding/margin equal to quick-exit's height (rejected -- fragile, requires every other component or the page layout itself to know quick-exit's height and presence, which none of this project's independent edge components do); render a separate in-flow spacer element alongside the fixed bar (rejected -- more markup/CSS for the same net effect `position: sticky` gives for free, and only necessary if the component could ever be placed somewhere other than the very top of a page, which its own "Intended for one instance per page" contract rules out)]
    reason: Direct user report -- banner and quick-exit visually overlap at the top of the page when both are added. Confirmed via the CSS: `.quick-exit` was `position: fixed; top: 0`, `.banner` is a plain `position: relative` block with no reserved top offset.
    impact: Fixed the reported overlap for quick-exit combined with any other component, but at the cost of making quick-exit's own top-pinning depend on Squiz Page Builder's component order -- see ref 7 for why that turned out to be unacceptable, and the real fix.
  - ref: 7
    subject: quick-exit.css (.quick-exit position) and quick-exit.js (body offset), this revision 0.2.6
    assumed: |
      Reverted `.quick-exit` from `position: sticky` (ref 6) back to `position: fixed` (`top: 0`, same `z-index: 1100`), and added client-side logic to quick-exit.js that measures the bar's own rendered height (via ResizeObserver, re-measuring whenever it changes -- e.g. the 768px responsive padding breakpoint, or the inline-editable label/message text wrapping differently at different widths) and applies that height as additional top padding on document.body, so the rest of the page's content is pushed down by exactly that amount instead of rendered underneath the fixed bar.

      This project has no visibility into or control over how Squiz Page Builder assembles multiple components' HTML onto one real page (confirmed: no region/slot/placement/z-index concept exists anywhere in the component manifest schema or in packages/squiz-factory), and Squiz's own docs confirm components render in exactly the order shown in the Page Builder "Page Outline" panel, with no special-casing to force a particular component first. `sticky` (ref 6) depends on the element's natural place in that order to satisfy its own `top: 0` threshold; on a real page where another component (e.g. `banner`) is placed *above* quick-exit in that order, `sticky` rendered quick-exit below it instead of pinned above it -- unacceptable for a safety-critical banner that must always be immediately visible, and relying on editor discipline to always place it first is not an acceptable substitute. `fixed` is pinned to the true viewport top regardless of DOM/component order, which is the actual requirement; the body-padding logic replicates, entirely within this component's own files, the "reserves its own space" property that `fixed` alone does not provide.
    alternatives: [Keep position:sticky (ref 6) and instead document/require that quick-exit always be placed first in Squiz Page Builder's component order (rejected -- not acceptable for a safety-critical component; there is no enforcement mechanism, and a content editor placing it anywhere else silently breaks the "always visible above everything" guarantee with no warning); A hardcoded body padding-top constant matching the bar's default single-line height (rejected -- the bar's height is not constant: it changes at the 768px breakpoint, and its label/message are inline-editable fields of variable length that can wrap differently at different viewport widths; a hardcoded constant would under- or over-reserve space depending on content and viewport)]
    reason: Direct user report from live testing against their real Squiz Page Builder page -- confirmed banner is placed above quick-exit in that page's actual component order, and with ref 6's `sticky` fix, quick-exit rendered below banner instead of pinned above all page content.
    impact: quick-exit now always renders visually pinned to the true top of the viewport regardless of its position in a page's Squiz component order, matching its safety-critical "always immediately visible" requirement; other page content is still not overlapped, via the new JS-driven body padding rather than CSS document-flow positioning. Known, documented limitation -- if some other page-level script or stylesheet also sets document.body's padding-top (especially via `!important`, which always wins over this script's inline style), this component cannot detect or coordinate with it; the JS captures whatever padding-top exists at the moment it first runs and adds its own bar height to that, but has no visibility into changes made by other code after that point.
---

# Quick Exit

## 1. Purpose
A persistent, full-width safety banner pinned to the top of the page. When activated (click or keyboard), it immediately redirects the browser to a neutral destination, and continues redirecting there if the visitor later presses Back or Forward. Intended for one instance per page.

## 2. Inputs
Single function (`main`), flat input model.

Required:
- Label (string)
- Message (string)
- Exit destination (SquizLink)

Optional:
- "What is this?" link (SquizLink) -- shown only when provided
- Accessible label override (string)

## 3. Structure and markup
```
div.quick-exit [role=region, aria-label={ariaLabel || label}]
  button.quick-exit__action [type=button, data-quick-exit-url={exitUrl}]
    div.quick-exit__heading
      span.quick-exit__icon [aria-hidden=true]
        i.fa-thin.fa-right-from-bracket
      span.quick-exit__title    {label}
    p.quick-exit__message       {message}
  -- only when whatIsThisHref is provided --
  a.quick-exit__link [href, target, rel]  "What is this?"
```
The heading icon is a Font Awesome classic/thin `<i>`, matching the reference implementation's own icon exactly; see assumption 2.

The activation URL is carried on the button via `data-quick-exit-url` rather than an inline `onclick`, and wired up by the separate `quick-exit.js` client script (see §4/§8).

## 4. States and variants
- **Default:** banner with label, message, and exit action only. See `default` preview.
- **With "What is this?" link:** adds the optional explanation link. See `with-what-is-this-link` preview.
- **Mobile:** same data, narrower layout via a `max-width: 768px` media query (tighter padding/gap). Not a separate preview -- it's a CSS-only responsive change, exercised by resizing the viewport on either preview.
- No colour/severity variants -- one fixed, high-visibility treatment (this is a safety-critical, non-decorative component).

### Runtime behaviour (client-side, `quick-exit.js`)
1. **On activation** (click, or Enter/Space via native `<button>` semantics): `window.location.replace(exitUrl)`. Using `replace()` instead of a normal navigation means the exit does not itself become a new "Back"-able history entry.
2. **On page load:** a decoy history entry is pushed via `history.pushState`.
3. **On any `popstate`** (the visitor presses Back or Forward, including after leaving via step 1): redirect to the same `exitUrl` again, rather than letting the browser complete the back/forward navigation.
4. **Continuously (on mount, and whenever its rendered size changes):** measures its own height and applies it as extra top padding on `document.body`, since the bar is `position: fixed` and therefore reserves no space in the page's normal document flow on its own. See `_specAssumptions` ref 7.

**What this does and does not achieve -- read before relying on it for user safety:**
- It **does** prevent a single Back-button press from casually returning to the page that hosted this banner.
- It does **not** delete, hide, or restrict access to the entries already recorded in the browser's full History (e.g. `Ctrl+H` / the browser's History screen, or address-bar autocomplete). No website-facing API grants that capability -- it is a deliberate browser security boundary. If literal history erasure is a requirement, it has to be communicated to end users as a manual step (e.g. "clear your browsing history" instructions), not implemented by this component.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | render logic for HTML output |
| static CSS | quick-exit.css | imported via project entry.js, not referenced in manifest |
| static JS | quick-exit.js | imported via project entry.js, not referenced in manifest; implements redirect + Back/Forward guard + body top-padding offset (keeps `position: fixed` from covering other page content; see ref 7) |
| preview default | previews/default.data.json | label, message, exit URL only |
| preview with-what-is-this-link | previews/with-what-is-this-link.data.json | adds whatIsThisHref |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **`whatIsThisHref` omission behaviour** -- assumed the "What is this?" control is left out of the markup entirely when no href is supplied, rather than rendered as an inert, functionless button.
   _Evidence:_ the reference implementation's inert-button fallback only does something when a host React app wires a callback onto it; the edge runtime has no such wiring mechanism.
   _Default chosen:_ omit the element. _Impact if wrong:_ a consumer expecting the text to always be present (even non-interactive) would need to always populate `whatIsThisHref`.
2. **Heading icon** -- now a Font Awesome classic/thin `<i>`, matching the reference's own `right-from-bracket` icon exactly (superseded the earlier inline-SVG decision, made when Font Awesome wasn't yet wired up). See `_specAssumptions` ref 2.

_(The client-side safety-behaviour mechanism itself is not flagged here as unconfirmed -- it was explicitly discussed and confirmed with the requester; see the `assumptions` entry `ref: 3` in the frontmatter for the full record.)_

## 7. Design tokens
- Background: `var(--clr-status-danger)` (this project's danger/critical-status colour, the closest equivalent to the reference's hardcoded red)
- Text: `var(--clr-text-inverse)` (white, matches reference)
- Focus outline: `var(--border-width-xl)` solid `var(--clr-focus-focus)`, offset `var(--border-width-lg)` -- direct token equivalents of the reference's `4px solid var(--clr-focus-focus, #f7c346)` / `2px` offset
- Elevation: `var(--shadow-sm)` (downward shadow, matches this banner being pinned to the *top* of the viewport -- not one of the `*-top` shadow tokens, which are for elements pinned to the bottom, as used by floating-button)
- Spacing: `var(--sp-xl)` / `var(--sp-2xl)` (banner padding), `var(--sp-md)` (mobile padding/gap), `var(--sp-sm)` (internal gap), `var(--sp-xs)` (heading icon-to-title gap, matches the reference's 8px), `var(--sp-2xl)` (heading icon box, matches the reference's 32px)
- Icon colour: inherits `currentColor` (i.e. `var(--clr-text-inverse)` from the surrounding banner text), matching the reference's `color="inverse"` icon prop. Glyph size (`font-size: 1.25rem`, within the unchanged `--sp-2xl` box) has no exact token; a rem literal close to the previous SVG's 20px -- see `_specAssumptions` ref 2.
- Typography: `var(--type-font-family-default)`; title uses `var(--type-desktop-h5-*)`; message uses the bold body variant `var(--type-desktop-body-default-bold-*)` (matches the reference's `font-weight: 700` message); the "What is this?" link uses the regular body variant `var(--type-desktop-body-default-*)`
- No token exists for hover-state darkening of a danger-status background, so `filter: brightness(0.9)` is used instead of a literal colour (no hardcoded hex introduced).
- No `z-index` token exists in the token set; `z-index: 1100` is a literal value, matching the reference's own value, with a comment explaining why.
- The `768px` mobile breakpoint is a literal value inside `@media`, because CSS custom properties cannot be referenced inside a media feature condition; it matches this project's `--breakpoints-md` token value, noted in a CSS comment.
- The `forced-colors: active` / high-contrast consideration from callout does not apply here in the same way (this banner already uses a solid, non-decorative background), so no separate override was added.

## 8. Accessibility
- The banner is a `role="region"` landmark with an accessible name from `ariaLabel` or `label`, so it can be located and understood out of context by assistive technology.
- The primary action is a native `<button>`, so it is keyboard-operable (Enter/Space) without any custom key handling.
- `:focus-within` gets a highly visible outline using the project's focus token.
- The "What is this?" control is a native `<a>` (only rendered when a destination exists), so it never presents as an interactive-but-non-functional element to screen reader or keyboard users.
- The heading icon is purely decorative (the label text already conveys its meaning), so the SVG carries `aria-hidden="true"` and `focusable="false"` and is not exposed to assistive technology.
- See §4 "Runtime behaviour" for the precise, honestly-scoped description of what the Back/Forward guard does and does not achieve -- this is safety-relevant text and should not be summarised away.

## 9. Source evidence
- **Reference Storybook docs** (user-provided URL): `https://ntgovernment.github.io/ntg-design-system/?path=/docs/components-quickexit--docs` -- confirmed the component exists, documented as "Components/QuickExit".
- **Reference source repository** (`ntgovernment/ntg-design-system`, fetched directly): `src/components/quick-exit/QuickExit.tsx`, `quick-exit.css`, and `QuickExit.stories.tsx` -- authoritative; markup structure, default copy, and the three example states (Default, With What Is This Link, Mobile Viewport) were recovered directly from source. The reference component itself has no redirect/history logic -- it delegates entirely to `onClick`/`onWhatIsThis` callbacks supplied by a host React app, which is why the exit/history-guard behaviour in §4 is new logic, not ported from the reference.
- **User-provided functional requirements (confirmed directly, see `evidence: user` entries above):**
  1. Redirect to a neutral site (e.g. Google) immediately on click -- implemented via `exitUrl` + `location.replace()`.
  2. "Clear or prevent access to browsing history related to the previous session" -- clarified with requester that literal history clearing is not possible client-side; implemented as the achievable equivalent (Back/Forward redirect guard), documented plainly in §4 so this limitation is never misrepresented as full history erasure.
  3. Back-button presses after exit redirect to a neutral/safe page instead of the original content -- implemented via the `popstate` listener.
- **Icon research:** confirmed against this repo's own already-deployed manifests (`banner` → `wallpaper`, `dxp-inspector` → `developer_mode`, `my-component` → `agriculture`, `floating-button` → `architecture`, `callout` → `blind`, `search-field` → `search`) and cross-checked against the archived-but-authoritative 2,238-entry Material Icons enum at `z_old/vite-squiz-dxp/src/vite-squiz-dxp/schemas/component-icons.schema.json` that this project's live DXP platform actually accepts Material Icons names (snake_case), not the Font Awesome names described in the active package's README/skill docs. `logout` is present in that enum (line 1171) and was chosen as a directly on-theme match. (This refers only to the component-picker icon, `icon.id: logout` in the manifest root -- unrelated to the in-banner heading glyph discussed below.)
- **Direct user audit request (this revision, 0.2.4):** "check... quick-exit if they are in good standards and reduce large helping text in manifest" -- surfaced and, on confirmation, fixed three issues: (1) manifest help text shortened throughout; (2) the heading icon swapped from inline SVG to Font Awesome classic/thin (`fa-right-from-bracket`), now pixel-matching the reference implementation's own icon exactly, which wasn't achievable when this was first built -- see `_specAssumptions` ref 2; (3) a leftover CDN-cache-testing debug line removed from `.quick-exit`'s CSS -- see `_specAssumptions` ref 5. Spec version synced to the manifest's own version, which had drifted ahead (0.2.3) without a corresponding spec update before this revision. Also flagged, but deliberately not changed (breaking input-contract change): the top-level input field is named `Quick_Exit` (PascalCase with an underscore), inconsistent with camelCase used everywhere else in this project (`cardMode`, `pageSources`, `listMode`, etc.) -- left as-is pending a separate, explicit decision to rename it.
