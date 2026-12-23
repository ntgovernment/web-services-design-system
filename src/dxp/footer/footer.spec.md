---
name: footer
displayName: Footer
namespace: ntg
description: Footer component with grouped navigation menus, ancillary links, NTG branding, and acknowledgement or copyright text.
_specVersion: 1
version: 0.1.5
type: edge
mainFunction: main
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: menus
        type: array
        format: null
        required: true
        default: []
        title: Menus
        description: Distinct footer menu groups.
        confidence: evidenced
        evidence: existing-component
        notes: Derived from manifest.jsonc and previews/default.data.json. Each group has a title, a menuType of bullet, icon, or none, and an array of items with a single link field authored as either a page link or a freeform rich-text object.
      - key: ancillary
        type: array
        format: null
        required: false
        default: []
        title: Ancillary
        description: Footer links shown beside the NTG brand block.
        confidence: evidenced
        evidence: existing-component
        notes: Supports SquizLink-like objects and plain object links with url, title, and icon fields, matching manifest.jsonc and main.js normalization.
      - key: finalText
        type: string
        format: null
        required: false
        default: ''
        title: Final Text
        description: Closing acknowledgement text shown above the copyright line.
        confidence: evidenced
        evidence: existing-component
        notes: Falls back to a built-in acknowledgement string when blank.
previews:
  default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/default.data.json
_specAssumptions:
  - ref: 1
    subject: fixed NTG brand assets
    assumed: The NTG home URL, monochrome logo URL, and copyright owner text are fixed implementation constants rather than editor-facing inputs.
    alternatives: [Expose home URL or logo as inputs, expose copyright owner as editable text]
    reason: main.js hardcodes these values and manifest.jsonc exposes no corresponding fields.
    impact: If branding needs to vary by site or department, the contract will need new inputs rather than a spec-only change.
  - ref: 2
    subject: icon menu handling
    assumed: menuType icon renders an icon when one can be normalized from an explicit icon value or detected from the link URL or title.
    alternatives: [Require explicit icon values for every icon menu item, treat icon menu items as plain text links]
    reason: main.js implements DETECTABLE_BRANDS heuristics and allows DETECT_BRAND_ICON placeholders in preview data.
    impact: If the heuristic list changes, rendered icon output can change without the author input shape changing.
---

# Footer

Retrospective note: This spec was created after the component already existed. It is derived from the current manifest.jsonc, main.js, footer.css, footer.stories.js, and previews/default.data.json.

## 1. Purpose
Render the NTG footer with grouped navigation links, ancillary policy links, fixed government branding, and closing acknowledgement or copyright text.

## 2. Inputs
Single function (`main`), flat input model.

Required:
- Menus (array of menu-group objects)

Optional:
- Ancillary (array of link objects)
- Final Text (string)

Per menu group:
- Menu Title (string)
- Menu Type (`bullet` | `icon` | `none`, default `bullet`)
- Menu Items (array of objects with Link and optional icon; Link accepts either a page link or a freeform rich-text object)

## 3. Structure and markup
Expected semantic skeleton:

- `footer.footer.ntg-footer[role=contentinfo]`
- `.footer__top` containing repeated `.footer__group` sections when menus exist
- `.footer__middle` containing the fixed NTG home link/logo and optional ancillary nav
- `.footer__bottom` containing acknowledgement text and the current year copyright line

Menu groups use a section heading plus a list of links or rich text list items. Ancillary items render as a horizontal link list when present.

## 4. States and variants
- Default: full footer with grouped menus, ancillary links, and the default acknowledgement text. See `default` preview.
- Icon menu group: items render with icon markup when `menuType` is `icon` and an icon class can be normalized.
- Empty ancillary: brand block still renders even when no ancillary links exist.
- Empty final text: component falls back to the built-in acknowledgement paragraph.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | render logic for HTML output |
| static CSS | footer.css | component styles, including responsive footer layout |
| story file | footer.stories.js | Storybook story importing the default preview data |
| preview default | previews/default.data.json | realistic government footer content |

## 6. Design tokens
Current implementation uses NTG tokens for background, text, borders, spacing, and typography throughout `footer.css`, including `var(--clr-bg-shade)`, `var(--clr-text-default)`, `var(--clr-border-subtle)`, `var(--sp-*)`, and `var(--type-h4-size)`. Responsive layout now uses the configured custom media names for the footer's breakpoint-based enhancements.

## 7. Accessibility
- Uses a native `footer` landmark with `role="contentinfo"`.
- Group headings provide visible structure for footer link clusters.
- Ancillary links render inside a `nav` with `aria-label="Footer links"` when present.
- The NTG brand image has descriptive alt text and links to the NTG home URL.
- Icon spans are marked `aria-hidden="true"`; accessible link text remains present.

## 8. Assumptions and unconfirmed items

### UNCONFIRMED
1. The fixed logo URL and copyright owner string are treated as intentional implementation constants because no editor-facing fields exist for them.
2. Freeform menu items are assumed to be trusted formatted-text content nested under the item's `link` field and rendered as supplied by the component contract.

## 9. Source evidence
- `manifest.jsonc` defines the editor-facing field structure for menus, ancillary links, and finalText.
- `main.js` shows the fixed NTG brand assets, icon-detection heuristics, and fallback final text behaviour.
- `footer.stories.js` and `previews/default.data.json` demonstrate the intended default content shape.