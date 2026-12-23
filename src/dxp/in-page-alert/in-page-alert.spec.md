---
name: in-page-alert
displayName: In-page Alert
namespace: ntg
description: A colour-coded in-page alert for surfacing information, success confirmations, warnings, or errors inline in page content, each variant with a matching icon and left accent border.
_specVersion: 1
version: 0.1.3
type: edge
mainFunction: main
icon:
  id: notification_important
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: alertType
        type: string
        format: null
        required: true
        default: Info
        title: Alert type
        description: Visual style of the alert -- selects the accent colour, outline colour, and icon. One of 'Info', 'Success', 'Warning', 'Danger'.
        confidence: evidenced
        evidence: user
        notes: Recovered from the reference implementation's Notification.tsx `variant` prop (`"info" | "success" | "warning" | "danger"`, default `"info"`), fetched directly from ntgovernment/ntg-design-system. Enum values capitalised this revision (0.1.3) so the DXP content editor's dropdown reads "Info"/"Success"/"Warning"/"Danger" rather than lowercase -- the manifest schema has no separate label/enumNames field, so the displayed dropdown text is the literal enum value. main.js lowercases the incoming value before using it as a CSS class suffix/icon lookup key, so the rendered markup's class names (`in-page-alert--info` etc.) are unchanged.
      - key: title
        type: string
        format: null
        required: true
        default: Information alert
        title: Title
        description: Alert heading text.
        confidence: evidenced
        evidence: user
        notes: Inline-editable in the manifest (`ui:metadata.inlineEditable`), matching the Callout component's `title` field convention in this project. Reference implementation's equivalent prop is `title` (plain string).
      - key: message
        type: string
        format: multi-line
        required: true
        default: 'Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.'
        title: Message
        description: Alert body text.
        confidence: evidenced
        evidence: user
        notes: Inline-editable in the manifest (`ui:metadata.inlineEditable`). Reference implementation's equivalent prop is `message`, typed as a plain string (not a rich-text/ReactNode field like Callout's `body`) -- confirmed directly from Notification.tsx's `NotificationProps` interface, so `FormattedText` was not used here.
previews:
  info:
    functionData:
      main:
        inputData:
          type: json
          data:
            alertType: Info
            title: Information alert
            message: 'Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.'
  success:
    functionData:
      main:
        inputData:
          type: json
          data:
            alertType: Success
            title: Success alert
            message: 'Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.'
  warning:
    functionData:
      main:
        inputData:
          type: json
          data:
            alertType: Warning
            title: Warning alert
            message: 'Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.'
  danger:
    functionData:
      main:
        inputData:
          type: json
          data:
            alertType: Danger
            title: Danger alert
            message: 'Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.'
_specAssumptions:
  - ref: 1
    subject: functions.main (icon rendering mechanism)
    assumed: Each alertType's icon is rendered as an inline SVG authored to approximate the reference's Font Awesome glyph (circle-info / circle-check / triangle-exclamation / circle-xmark), rather than a Font Awesome icon font/glyph reference.
    alternatives: [Pull in Font Awesome as a dependency and reference its glyph names directly, matching the reference implementation's `Icon` component exactly]
    reason: This project has no icon-font/Font Awesome dependency; every existing component in this project (accordion's chevron, quick-exit's icon, image-gallery's zoom controls) renders icons as hand-authored inline SVG using `currentColor`, so the same established pattern was followed here for consistency rather than introducing a new external dependency.
    impact: The four icon shapes visually approximate but do not pixel-match the reference's Font Awesome originals. If a literal Font Awesome match is required, the SVGs would need to be swapped for traced/exported Font Awesome paths or the project would need to add Font Awesome as a dependency.
  - ref: 2
    subject: icon.id (component picker icon, manifest root)
    assumed: 'notification_important' (Material Icons name), colour 'blue'. Originally 'info', changed after the requester noticed both this component and callout used the same 'info' icon and asked for the two to be visually distinct in the picker.
    alternatives: [notifications (plainer bell, same alert concept); warning / report_problem (skew toward implying only the warning/danger variants, not info/success too); info (rejected -- now reserved for callout, and this component covers 4 variants, not just "informational")]
    reason: 'notification_important' reads as a general "alert/notice" without implying only one of the 4 alertType variants (info/success/warning/danger), and no longer collides with callout's own picker icon.
    impact: Low -- this only affects which icon shows in the DXP content editor's component picker/list, not the rendered output (the per-variant icons inside the alert itself are unaffected). Cosmetic only.
  - ref: 3
    subject: rendered markup (ARIA live-region role)
    assumed: No `role="alert"` / `role="status"` / `aria-live` is added -- the component renders as static, always-visible page content with a plain `<h3>`/`<p>` structure, no live-region semantics.
    alternatives: ['role="alert"' on danger/warning variants only (assertive announcement); 'role="status"' on info/success variants (polite announcement); a single 'role="status"' on all variants]
    reason: The reference's own documentation only claims generic "WCAG 2.1 AA compliant" semantic HTML, without specifying ARIA live-region behaviour. Since this component is authored directly into page content via the DXP CMS (not dynamically injected by JS in response to a user action, unlike a toast), adding an assertive/polite live region by default risks unwanted screen-reader interruption every time the page loads. This mirrors the Callout component in this project, which also has no live-region role.
    impact: If a real usage pattern needs this alert to be dynamically inserted/removed by client-side JS (e.g. after a form submission), the consuming page/template is responsible for adding the appropriate `role`/`aria-live` attribute at that point -- this component does not add one itself.
  - ref: 4
    subject: functions.main.input.alertType (enum casing, 0.1.3)
    assumed: alertType's manifest enum values changed from lowercase (`info`/`success`/`warning`/`danger`) to capitalised (`Info`/`Success`/`Warning`/`Danger`), default changed to `Info` to match. main.js lowercases the incoming value before using it as a CSS class suffix/icon-lookup key, so `.in-page-alert--info` etc. and `ICONS_BY_TYPE`'s lowercase keys are unchanged.
    alternatives: [Add a separate label/enumNames field so the stored value stays lowercase while the dropdown displays Title Case -- not available in this project's manifest schema (component-input.schema.json), Leave the enum lowercase and accept a lowercase dropdown]
    reason: User explicitly asked for the DXP content editor's alertType dropdown to read "Success" rather than "success" (Title Case for every option). Inspecting component-input.schema.json confirmed there is no separate display-label mechanism for enum options -- the dropdown renders the literal enum value -- so the only way to change what the editor displays is to change the enum values themselves.
    impact: Breaking change to the stored input contract -- any existing page content already authored with a lowercase alertType value (e.g. `"success"`) would need re-saving to pick up the new capitalised value in the editor UI, though main.js's case-insensitive normalisation means old lowercase values still render correctly (no visual break), just won't match the new dropdown option's exact casing until re-selected.
previewsRemoved: []
---

# In-page Alert

## 1. Purpose
A colour-coded in-page alert for surfacing information, success confirmations, warnings, or errors inline in page content. Four variants -- info, success, warning, danger -- each with a matching icon, coloured left accent border, and matching outline, sharing one neutral background and title/message text structure.

## 2. Inputs
Single function (`main`), so inputs are listed flat.

Required:
- **Alert type** (string, enum `Info` / `Success` / `Warning` / `Danger`, default `Info`) -- selects the icon and accent/outline colour. Capitalised enum values (0.1.3) so the DXP editor's dropdown reads Title Case; the render function lowercases the value internally before using it as a CSS class suffix/icon-lookup key.
- **Title** (string) -- the alert heading, rendered as an `<h3>`. Inline-editable in the manifest.
- **Message** (string, `multi-line` format) -- the alert body text, rendered as a `<p>`. Inline-editable in the manifest.

Full structured form in frontmatter `functions[0].input`.

## 3. Structure and markup
```
div.in-page-alert.in-page-alert--{alertType.toLowerCase()}
  div.in-page-alert__border        (empty; the accent colour is the element's own background)
  div.in-page-alert__content
    div.in-page-alert__header
      span.in-page-alert__icon      (inline SVG, aria-hidden, one of four per alertType)
      div.in-page-alert__text
        h3.in-page-alert__title     {title}
        p.in-page-alert__message    {message}
```
`{alertType.toLowerCase()}` -- the manifest's enum values are capitalised for the editor dropdown (`Info`/`Success`/`Warning`/`Danger`), but the rendered CSS class/icon-lookup key stays lowercase (`in-page-alert--info` etc.), unchanged from before 0.1.3.

## 4. States and variants
- **Info (default):** blue accent/outline, `circle-info`-style icon. See `info` preview / `Info` story.
- **Success:** green accent/outline, `circle-check`-style icon. See `success` preview / `Success` story.
- **Warning:** orange accent/outline, `triangle-exclamation`-style icon. See `warning` preview / `Warning` story.
- **Danger:** red/magenta accent/outline, `circle-xmark`-style icon. See `danger` preview / `Danger` story.
- All four variants share the same markup, background, and typography -- only the accent colour (border + outline + icon colour) and icon shape change per `alertType`. An unrecognised `alertType` value falls back to `Info` (matched case-insensitively).

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | selects the per-`alertType` icon/colour and renders the alert markup |
| static CSS | in-page-alert.css | imported via project `entry.js`, not referenced in manifest |
| preview info | previews/info.data.json | `alertType: Info` |
| preview success | previews/success.data.json | `alertType: Success` |
| preview warning | previews/warning.data.json | `alertType: Warning` |
| preview danger | previews/danger.data.json | `alertType: Danger` |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **Icon rendering mechanism** -- each alert type's icon is a hand-authored inline SVG approximating the reference's Font Awesome glyph, not a Font Awesome icon reference. See `_specAssumptions` ref 1.
2. **Component picker icon** (`icon.id: notification_important`, root of the manifest) -- changed from `info` to avoid colliding with callout's picker icon. See `_specAssumptions` ref 2.
3. **No ARIA live-region role** -- the component renders as static page content with no `role="alert"`/`role="status"`/`aria-live`. See `_specAssumptions` ref 3.
4. **`alertType` enum casing (0.1.3)** -- capitalised to `Info`/`Success`/`Warning`/`Danger` so the DXP editor dropdown displays Title Case, since the manifest schema has no separate enum-label field. See `_specAssumptions` ref 4.

## 7. Design tokens
- Background: `var(--clr-bg-default)` for all variants (substituting the reference's `--clr-surface-primary`, which does not exist in this project's token set -- same substitution already established by the Callout component).
- Accent colour (left border block, 1px outline, and icon colour), one custom property per variant, set via each `.in-page-alert--{type}` modifier class and consumed by `.in-page-alert__border`, the outline, and `.in-page-alert__icon`:
  - `info` → `var(--clr-status-info)`
  - `success` → `var(--clr-status-success)`
  - `warning` → `var(--clr-status-warning)`
  - `danger` → `var(--clr-status-danger)`
  - These four tokens were confirmed to resolve to the exact same hex values as the reference's own fallback colours (`#107cc0` / `#107810` / `#d6410a` / `#a60f37` respectively) -- an exact match, not an approximation.
- Left accent block width: `var(--border-width-xxl)` (8px, matching the reference's fixed 8px border block).
- Outline: `var(--border-width-md)` (1px, matching the reference's 1px outline) rendered as a regular `border` rather than the reference's `outline` + `outline-offset: -1px` technique -- visually equivalent for this component's purposes, simpler to express without an extra offset property.
- Content padding: `var(--sp-xl)`; header icon/text gap: `var(--sp-md)`; title/message gap: `var(--sp-xs)`; icon box: `var(--sp-2xl)`.
- Title and message text colour: `var(--clr-text-default)` (substituting the reference's `--clr-text-default` / `--clr-text-body` respectively -- this project has no separate `--clr-text-body` token, so both use `--clr-text-default`, matching the Callout component's precedent).
- Title typography: `var(--type-desktop-h5-size)`, `var(--type-desktop-h5-weight)`, `var(--type-desktop-h5-lh)`, `var(--type-desktop-h5-ls)`; body typography: `var(--type-desktop-body-default-size)`, `var(--type-desktop-body-default-weight)`, `var(--type-desktop-body-default-lh)`, `var(--type-desktop-body-default-ls)`; font family: `var(--type-font-family-default)`. All matching Callout's equivalent fields.
- No hardcoded hex/rgb/px values remain, except the `forced-colors` high-contrast override, which intentionally uses the system's default border rendering (no design token applies in forced-colors mode).

## 8. Accessibility
- Title renders as an `<h3>` (assumes the alert is embedded under an `<h2>` section -- confirm heading level in context of use), matching Callout's precedent.
- The icon is `aria-hidden="true"` and purely decorative; the alert's meaning (info/success/warning/danger) is conveyed through the title/message text, not colour or icon shape alone.
- No ARIA live-region role is added by default -- see `_specAssumptions` ref 3. A consuming page/template that dynamically inserts this alert in response to a user action is responsible for adding `role`/`aria-live` at that point.
- `@media (forced-colors: active)` adds a `2px solid` border so the alert remains visible in Windows High Contrast Mode, matching Callout's approach.

## 9. Source evidence
- **User-provided screenshot:** four stacked alert examples -- "Information alert" (blue), "Success alert" (green), "Warning alert" (orange), "Danger alert" (red/magenta) -- each showing an icon, bold title, body copy, coloured left border, and matching thin outline. Confirmed the four variants, their icons' general shape, the left-border + outline treatment, and the exact title/body copy used in the `previews`.
- **Reference Storybook docs** (user-provided URL): `https://ntgovernment.github.io/ntg-design-system/?path=/docs/components-notification--docs` -- confirmed the component exists, documented as "Components/Notification"; the page itself is a JS-rendered Storybook shell so its content couldn't be scraped directly, but its existence and title were confirmed.
- **Reference source repository** (`ntgovernment/ntg-design-system`, fetched directly): `src/components/notification/Notification.tsx`, `notification.css`, `Notification.stories.tsx`, `NOTIFICATION.md` -- authoritative and complete; recovered the `title` / `message` / `variant` / `className` prop contract, the exact icon-per-variant mapping (`circle-info` / `circle-check` / `triangle-exclamation` / `circle-xmark`, via Font Awesome), the BEM CSS class structure (`ntgds-notification`, `--{variant}`, `__border`, `__content`, `__header`, `__icon`, `__text`, `__title`, `__message`), the exact status colour hex values (confirmed to match this project's `--clr-status-*` tokens exactly), and the four Storybook story variants (Info/Success/Warning/Danger). Where the reference's React/Font-Awesome specifics didn't carry over 1:1 to this project's edge runtime/inline-SVG convention, see §6 (not because data was absent, but because a direct port wasn't possible).
