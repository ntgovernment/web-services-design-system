---
name: global-alert
displayName: Global Alert
namespace: ntg
description: A colour-coded, dismissible site-wide alert banner for informational, warning, or critical messages, with an optional inline link or action button. Place one instance per message; multiple instances stack in the order placed.
_specVersion: 1
version: 0.1.2
type: edge
mainFunction: main
icon:
  id: campaign
  color: { type: enum, value: red }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    input:
      - key: alertType
        type: string
        format: null
        required: true
        default: Info
        title: Alert type
        confidence: evidenced
        evidence: user
        notes: Enum Info/Warning/Critical/Info-alt, matching the four labelled variants in the provided design. Quick-switchable (ui:metadata.quickOption), same pattern as card's cardMode. Description dropped -- see assumption 5.
      - key: title
        type: string
        format: null
        required: true
        default: Global alert title
        title: Title
        description: Alert heading text.
        confidence: evidenced
        evidence: user
        notes: Inline-editable, matching in-page-alert's own title field.
      - key: message
        type: string
        format: multi-line
        required: true
        default: This alert provides important information for users. Please read this to understand how this may affect you.
        title: Message
        description: Alert body text.
        confidence: evidenced
        evidence: user
        notes: Inline-editable.
      - key: link
        type: SquizLink
        format: null
        required: false
        default: null
        title: Inline link
        confidence: evidenced
        evidence: user
        notes: Renders appended to the message paragraph, e.g. "...to provide user with More information." Mutually-exclusive-in-practice with actionButton -- see assumption 1. Description dropped -- see assumption 5.
      - key: actionButton
        type: SquizLink
        format: null
        required: false
        default: null
        title: Action button
        confidence: evidenced
        evidence: user
        notes: Renders as a `.button.button-secondary` below the message paragraph. Mutually-exclusive-in-practice with link -- see assumption 1. Description dropped -- see assumption 5.
      - key: dismissible
        type: boolean
        format: null
        required: false
        default: true
        title: Dismissible
        confidence: evidenced
        evidence: user
        notes: Both dismissible and non-dismissible are explicitly shown as valid in the design, depending on context -- see assumption 2 for the persistence mechanism. Description dropped -- see assumption 5.
previews:
  info:
    functionData:
      main:
        inputData:
          type: file
          path: previews/info.data.json
  warning:
    functionData:
      main:
        inputData:
          type: file
          path: previews/warning.data.json
  critical:
    functionData:
      main:
        inputData:
          type: file
          path: previews/critical.data.json
  info-alt:
    functionData:
      main:
        inputData:
          type: file
          path: previews/info-alt.data.json
  non-dismissible:
    functionData:
      main:
        inputData:
          type: file
          path: previews/non-dismissible.data.json
  with-action-button:
    functionData:
      main:
        inputData:
          type: file
          path: previews/with-action-button.data.json
_specAssumptions:
  - ref: 1
    subject: link vs actionButton (not mutually exclusive at the schema level)
    assumed: |
      The design's "Variant with action" usage note reads "Recommended, either use link or button not both to ensure clarity" -- a recommendation, not a hard rule. Both `link` and `actionButton` are implemented as independent optional fields; an editor who sets both will get both rendered (inline link at the end of the message, plus a button below it). No validation prevents this combination.
    alternatives: [Enforce mutual exclusivity in main.js (e.g. ignore actionButton if link is also set), Merge into a single field with an "as link / as button" style toggle]
    reason: The design explicitly frames this as a recommendation ("Recommended..."), not a constraint, and every other optional-field pair in this project's components (e.g. card's assets + parentAsset) is additive rather than enforced-exclusive. Silently dropping an editor-set field could also be more surprising than just rendering both.
    impact: Editors should be guided (via the field descriptions, which mention "avoid setting both") rather than blocked. If real editorial use shows both being set together often by mistake, this could be revisited to warn or enforce exclusivity.
  - ref: 2
    subject: dismissal persistence mechanism (sessionStorage, not localStorage)
    assumed: |
      Dismissing an alert hides it via `sessionStorage`, keyed per-alert by `data-global-alert-id` (a non-cryptographic hash of `title:message`, computed in main.js so it's stable and requires no editor-managed ID field). This means a dismissed alert reappears in a new browser session (new tab/window after the browser fully closes and reopens, or an incognito/private window), rather than staying hidden indefinitely. Chosen because global alerts are typically time-sensitive/passive notices (the design's own examples: a cyclone warning, a website outage, an MFA rollout) where permanently hiding them after one dismissal risks a returning visitor missing a still-relevant message on a later, separate visit.
    alternatives: [localStorage (persists indefinitely across all future sessions, until explicitly cleared), No persistence at all (dismissal only lasts until the next page load)]
    reason: Not specified in the provided design -- inferred from typical passive-notice UX conventions and the specific example content shown (safety/outage/compliance messages, which stay relevant for a limited window, not forever). Flagging as unconfirmed since the design doesn't state a duration explicitly -- see UNCONFIRMED item 1.
    impact: If the intended behaviour is "dismissed forever until the message itself changes," this should switch to localStorage -- a one-line change (`sessionStorage` -> `localStorage` in global-alert.js). Keying by title+message rather than a fixed per-instance ID means editing an alert's text after publish effectively "un-dismisses" it for everyone who'd already dismissed the old wording -- treated as a feature (a materially changed alert should be seen again), not a bug.
  - ref: 3
    subject: no position:fixed / no body-offset script (unlike quick-exit)
    assumed: |
      Unlike `quick-exit` (which is `position: fixed` and needs a body-offset script to avoid covering page content, since it can be placed anywhere but must always pin to the viewport top), `global-alert` renders in normal document flow. The design's "Multiple site wide alerts" example shows several stacked directly above the page header, which this component achieves simply by being placed there in the page's shared/global template region -- each instance is an ordinary block-level element, stacking via normal flow with no special CSS needed for the multi-alert case.
    alternatives: [position: fixed, pinned above the header like quick-exit, with a body-offset script to match]
    reason: The design shows global alerts living inside the page's own layout (above the header, part of the template), not overlaying content edge-to-edge at the very top of the viewport regardless of scroll position -- no scroll-pinning behaviour is shown or requested.
    impact: Simpler implementation (no ResizeObserver/body-padding logic at all). If a future requirement wants alerts to stay pinned while scrolling, this would need quick-exit's fixed-position + body-offset pattern added.
  - ref: 4
    subject: icon (campaign, Material Icons)
    assumed: The manifest icon is `campaign` (MUI Material Icons name, matching this project's icon-id convention) -- a broadcast/announcement icon, distinct from `in-page-alert`'s `notification_important`.
    alternatives: [notification_important (reuse in-page-alert's icon), warning]
    reason: This is purely the Squiz Asset Tree/component-picker icon, not part of the rendered component itself -- "campaign" reads as more distinctly "site-wide announcement" than a generic alert bell, differentiating it from `in-page-alert` in the picker.
    impact: Cosmetic only, in the CMS component picker -- no effect on rendered output.
  - ref: 5
    subject: manifest field descriptions trimmed (this revision 0.1.1)
    assumed: |
      `alertType`/`title`/`message`/`link`/`actionButton`/`dismissible` no longer carry `description` text -- each has only a `title`. This includes dropping the "avoid setting both link and actionButton" guidance and the sessionStorage-duration explanation that previously lived in `link`/`actionButton`/`dismissible`'s descriptions.
    alternatives: [Keep the longer descriptions for editor guidance, especially the link/actionButton "pick one" note]
    reason: Direct, repeated user instruction to keep the editor-facing options simple with minimal help text.
    impact: The "avoid setting both link and actionButton" guidance (assumption 1) is no longer visible to editors in the CMS UI -- it still holds as this component's behaviour (both render if both are set), just undocumented in-product now.
  - ref: 6
    subject: global-alert.css (dismiss button had no visual effect, this revision 0.1.2)
    assumed: |
      Clicking the dismiss button correctly ran global-alert.js's dismiss logic (set sessionStorage, set the `hidden` attribute), but the alert never actually disappeared -- `.global-alert { display: flex; ... }` in global-alert.css always won over the browser's built-in `[hidden] { display: none }` rule, because author stylesheet rules beat user-agent rules regardless of selector specificity. Fixed by adding an explicit `.global-alert[hidden] { display: none; }` rule.
    alternatives: [Toggle a custom class instead of the hidden attribute, and target that class in CSS (rejected -- hidden is the more semantically correct/accessible mechanism, per this component's own accessibility section; the real bug was CSS not respecting it, not the choice of attribute)]
    reason: Direct user report: "close button won't disappear the alert." Confirmed live via a headless browser test -- before the fix, clicking dismiss set `hidden` on the element but `getComputedStyle(el).display` stayed `"flex"`; after the fix, it correctly became `"none"`.
    impact: Dismiss now works as intended in every variant. This is exactly the kind of bug `.global-alert[hidden]` guards against everywhere this component is used, including inside the "Stacked" story/multi-alert placements -- each alert's own dismiss button now independently hides just that one instance.
---

# Global Alert

## 1. Purpose
A colour-coded, optionally-dismissible alert banner intended for site-wide/global placement (e.g. above the page header, in a shared template region) -- informational notices, warnings, or critical/emergency messages, each with an optional inline link or action button. Editors place one instance per message; several instances placed together stack in normal document flow, in the order placed (order most severe first, per the design's own "Multiple site wide alerts" example).

## 2. Inputs
Single function (`main`), flat input model:
- `alertType` (string, `"Info"` | `"Warning"` | `"Critical"` | `"Info-alt"`, default `"Info"`, quick-switchable) -- selects colour treatment.
- `title` (string, required, inline-editable) -- bold heading line.
- `message` (string, `multi-line`, required, inline-editable) -- body text.
- `link` (`SquizLink`, optional) -- `{ text, url, target? }`; rendered inline at the end of the message.
- `actionButton` (`SquizLink`, optional) -- rendered as a secondary-style button below the message.
- `dismissible` (boolean, default `true`) -- shows/hides the close button.

## 3. Structure and markup
```
<div data-component="global-alert" class="global-alert global-alert--{type}" data-global-alert-id="{hash}" role="region" aria-label="{title}">
  <div class="global-alert__content">
    <p class="global-alert__title">{title}</p>
    <p class="global-alert__message">{message} <a class="global-alert__link">{link.text}</a></p>
    <div class="global-alert__action"><a class="button button-secondary">{actionButton.text}</a></div>  -- only when actionButton set
  </div>
  <button class="global-alert__dismiss" aria-label="Dismiss alert">{close icon}</button>  -- only when dismissible
</div>
```
`{type}` is one of `info`/`warning`/`critical`/`info-alt` (lowercased `alertType`). `data-global-alert-id` is a non-cryptographic hash of `title:message` (see assumption 2) -- used by `global-alert.js` to key sessionStorage dismissal, not rendered visibly.

## 4. States and variants
- **Info / Warning / Critical / Info-alt:** the four colour variants. Info/Warning/Critical render white text on a solid colour background (`--clr-status-info`/`-warning`/`-danger`); Info-alt renders dark text on a pale background (`--clr-status-info-bg`). See `info`/`warning`/`critical`/`info-alt` previews.
- **Dismissible / non-dismissible:** `dismissible: true` shows the close button (default); `false` omits it entirely -- both are valid per the design's own annotations ("Global alerts must be dismissible for passive, informational messages" vs. "can be non-dismissible depending on the context, e.g. system outage"). See `non-dismissible` preview.
- **Dismiss button hover/focus:** hover shows a subtle translucent-white background square (translucent black on Info-alt, for contrast); focus shows the shared `--outline-focus` ring -- both purely CSS (`:hover`/`:focus-visible`), no JS state.
- **With inline link / with action button / with neither:** `link` renders inline at the end of the message; `actionButton` renders as a `.button.button-secondary` below it; both are optional and independent (see assumption 1). See `with-action-button` preview; the four colour-variant previews each also set `link` to demonstrate the inline form.
- **Dismissed:** clicking the close button hides that specific alert instance (`hidden` attribute) and remembers the choice in `sessionStorage` for the rest of the browsing session (see assumption 2) -- purely client-side (`global-alert.js`), the server-rendered markup is identical whether or not a visitor has previously dismissed it.
- **Multiple stacked alerts:** not a distinct input/state of this component -- achieved by placing several instances in sequence; each renders as an ordinary block-level element (see assumption 3).

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | builds alert markup, resolves `link`/`actionButton`, computes the per-alert hash id |
| static CSS | global-alert.css | imported via project entry.js |
| static JS | global-alert.js | imported via project entry.js; dismiss click handling + sessionStorage persistence |
| preview info/warning/critical/info-alt | previews/*.data.json | one per colour variant, each with an inline link set |
| preview non-dismissible | previews/non-dismissible.data.json | `dismissible: false`, no link/button |
| preview with-action-button | previews/with-action-button.data.json | `actionButton` set, no inline `link` |

## 6. Design tokens
Colour: `--clr-status-info`/`-warning`/`-danger`/`-info-bg`, `--clr-text-inverse`/`-default`, `--clr-link-inverse`/`-inverse-hover`/`-default`/`-hover`. Spacing: `--sp-md`/`-xl`/`-xxs`/`-xs`. Typography: `--type-h5-*` (title), `--type-body-default-*` (message). Focus: `--outline-focus`. Radius: `--radii-button` (0px in this project's tokens -- matches the design's square, not rounded, dismiss-button hover/focus indicators). Action button reuses the shared `.button.button-secondary` primitive from `src/css-components/buttons/buttons.css` rather than any component-local button styling, per the design's own annotation ("Secondary button style to be used to ensure accessible contrast ratio").

## 7. Accessibility
- `role="region"` with `aria-label` set to the alert's own title, so each stacked alert is independently announced/navigable by assistive tech, not read as one undifferentiated block.
- The dismiss button has an explicit `aria-label="Dismiss alert"` (icon-only, no visible text) and a visible focus ring (`--outline-focus`) matching the design's "Dismissible - focus" state exactly.
- Dismissing removes the element from the accessibility tree (`hidden` attribute), not just visually (`opacity`/`visibility` alone would leave it focusable/announced).
- Colour is never the only signal distinguishing variants -- each has distinct title/message text; forced-colors mode gets an explicit border.

## 8. Assumptions and unconfirmed items

### UNCONFIRMED
1. **Dismissal duration.** The design doesn't state how long a dismissal should last -- assumption 2 chose sessionStorage (reappears next session) over localStorage (persists indefinitely) based on the example content's time-sensitive nature, not an explicit requirement. Worth confirming with the user if editorial expectations differ.
2. **Action button contrast on every variant.** The design's own "Variant with action" example only shows the button against the Info (blue) background. `.button.button-secondary` (white background, dark border/text) is reused as-is for all four variants; contrast against Warning/Critical/Info-alt backgrounds hasn't been separately verified beyond "it's the same shared primitive already used project-wide."
3. **Whether editors are expected to hand-order multiple stacked alerts by severity themselves**, or whether some future mechanism should auto-sort them -- the design's "Multiple site wide alerts" example is ordered Critical/Warning/Info-alt, but this is presented as a placement convention ("order them from the top down in descending severity"), not a feature this component enforces or could enforce (each instance renders independently, with no awareness of sibling instances).

## 9. Source evidence
- User-provided design image (`Global alert` + `Usage variations` reference), showing four colour variants (Info/Warning/Critical/Info-alt), non-dismissible/dismissible/hover/focus states, a "Variant with action" button example, and a "Multiple site wide alerts" stacking example above the site header.
- `in-page-alert` (this project): colour-variant pattern, `data-sq-field` inline-editable convention, forced-colors handling.
- `quick-exit` (this project): companion client-side `.js` file pattern (document-delegated click handling, MutationObserver for late-injected markup), `SquizLink` field type and its `{text, url, target}` resolution shape.
- `src/css-components/buttons/buttons.css`: `.button.button-secondary` reused verbatim for the action button, per the design's own styling note.
- `packages/web-design-system-tokens/dist/tokens/0.0.1/ntg.tokens.css`: `--clr-status-info`/`-warning`/`-danger`/`-info-bg` map directly onto the design's four named variants; `--outline-focus` matches the design's dismiss-button focus ring exactly.
