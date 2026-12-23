---
name: search-field
displayName: Search Field
namespace: ntg
description: Search input with primary and secondary visual variants, explicit interaction states, leading search icon, and optional clear control.
_specVersion: 1
version: 0.1.0
type: edge
mainFunction: main
icon:
  id: search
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
        default: Search
        title: Label
        description: Visible label rendered above the input control.
        confidence: inferred
        evidence: screenshot
        notes: Label is shown above each column in the reference image.
      - key: placeholder
        type: string
        format: null
        required: true
        default: Search
        title: Placeholder
        description: Placeholder prompt shown when no value exists. Should be concise and at least 4 characters where possible.
        confidence: inferred
        evidence: screenshot
        notes: Reference annotation notes a minimum of 4 characters.
      - key: value
        type: string
        format: null
        required: false
        default: ''
        title: Value
        description: Current input value. When present, populated styling and clear affordance can be shown.
        confidence: inferred
        evidence: screenshot
        notes: Populated row shows text value and clear icon.
      - key: variant
        type: string
        format: null
        required: false
        default: primary
        title: Variant
        description: Visual style variant. Allowed values are primary and secondary.
        confidence: inferred
        evidence: screenshot
        notes: Matrix has Primary and Secondary columns.
      - key: state
        type: string
        format: null
        required: false
        default: default
        title: State
        description: Visual state for preview and testing. Allowed values are default, hover, focus, and populated.
        confidence: inferred
        evidence: screenshot
        notes: Matrix rows list these states explicitly.
      - key: showClear
        type: boolean
        format: null
        required: false
        default: true
        title: Show clear control
        description: Whether to render a clear button when value is populated.
        confidence: inferred
        evidence: screenshot
        notes: Populated examples show an inline clear control.
      - key: searchIconLabel
        type: string
        format: null
        required: false
        default: Search
        title: Search icon accessible label
        description: Accessible text for the search icon action for assistive technologies.
        confidence: inferred
        evidence: screenshot
        notes: Annotation requires visible search icon text for screen readers.
previews:
  primary-default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/primary-default.data.json
  primary-hover:
    functionData:
      main:
        inputData:
          type: file
          path: previews/primary-hover.data.json
  primary-focus:
    functionData:
      main:
        inputData:
          type: file
          path: previews/primary-focus.data.json
  primary-populated:
    functionData:
      main:
        inputData:
          type: file
          path: previews/primary-populated.data.json
  secondary-default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/secondary-default.data.json
  secondary-hover:
    functionData:
      main:
        inputData:
          type: file
          path: previews/secondary-hover.data.json
  secondary-focus:
    functionData:
      main:
        inputData:
          type: file
          path: previews/secondary-focus.data.json
  secondary-populated:
    functionData:
      main:
        inputData:
          type: file
          path: previews/secondary-populated.data.json
_specAssumptions:
  - Search icon remains visible in all states and variants.
  - Component supports single-line text search entry only.
  - Hover and focus states are deterministic style states and can be represented in preview data.
---

# Search Field

## 1. Purpose
Provide a reusable search input field with NTG styling for two visual variants and clear, testable interaction states.

## 2. Inputs
Single function (main), flat input model.

Required:
- Label (string)
- Placeholder (string)

Optional:
- Value (string)
- Variant (primary | secondary)
- State (default | hover | focus | populated)
- Show clear control (boolean)
- Search icon accessible label (string)

## 3. Structure and markup
Recommended structure:
- Wrapper element with variant and state modifiers.
- Label element associated to input via for and id.
- Input container with optional clear button and persistent trailing search icon action.
- Text input type=search or type=text with search semantics.

Expected semantic skeleton:
- label
- div role=group for composited control
- input
- button for clear when populated
- button for search icon action

## 4. States and variants
Variants:
- Primary: stronger action treatment on search icon segment.
- Secondary: lighter action treatment on search icon segment.

States:
- Default: neutral border and placeholder.
- Hover: emphasized control background and border contrast.
- Focus: clear focus indicator with high-visibility border/ring.
- Populated: value visible, clear control available, search icon remains present.

Behavioral expectations from source image annotations:
- Search field should never consume full content width on larger devices.
- Cursor/focus entry starts at placeholder text area, before helper controls.
- Search icon is always present.
- Search icon action includes accessible text for screen readers.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | render logic for HTML output |
| preview primary default | previews/primary-default.data.json | aligned with `PrimaryDefault` story |
| preview primary hover | previews/primary-hover.data.json | aligned with `PrimaryHover` story |
| preview primary focus | previews/primary-focus.data.json | aligned with `PrimaryFocus` story |
| preview primary populated | previews/primary-populated.data.json | aligned with `PrimaryPopulated` story |
| preview secondary default | previews/secondary-default.data.json | aligned with `SecondaryDefault` story |
| preview secondary hover | previews/secondary-hover.data.json | aligned with `SecondaryHover` story |
| preview secondary focus | previews/secondary-focus.data.json | aligned with `SecondaryFocus` story |
| preview secondary populated | previews/secondary-populated.data.json | aligned with `SecondaryPopulated` story |

## 6. Design tokens
Use NTG tokens from the generated token bundle.

Core colors:
- Control background default: var(--clr-bg-default)
- Hover/fill background: var(--clr-bg-shade)
- Border default: var(--clr-border-subtle)
- Border emphasis/focus support: var(--clr-border-strong-01)
- Focus indicator: var(--clr-focus-focus)
- Body text: var(--clr-text-default)
- Placeholder text: var(--clr-text-muted)
- Search icon foreground (light segment): var(--clr-link-default)
- Search icon foreground (dark/accent segment): var(--clr-text-inverse)
- Primary action background: var(--clr-bg-accent)
- Primary action hover/pressed: var(--clr-bg-accent-alt)

Sizing and spacing:
- Border width: var(--border-width-md)
- Focus ring/border thickness: var(--border-width-lg)
- Inner paddings and gaps: var(--sp-xxs), var(--sp-xs), var(--sp-sm)
- Optional corner radius: var(--radii-none) or var(--radii-sm) per implementation decision

Typography:
- Font family: var(--type-font-family-default)
- Input text size and rhythm: var(--type-desktop-body-default-size), var(--type-desktop-body-default-lh)
- Placeholder text can align to body-sm sizing where needed: var(--type-desktop-body-sm-size)

## 7. Accessibility
- Ensure label is programmatically associated to input.
- Search icon control must expose accessible name via aria-label or visually hidden text.
- Clear button must have explicit accessible name, for example Clear search text.
- Focus-visible indication must meet non-text contrast requirements.
- Preserve keyboard operability for input, clear action, and search action.

## 8. Source evidence
- Screenshot matrix provided by requester:
  - Two variants (Primary, Secondary)
  - Four visual rows (Default, Hover, Focus/active, Populated)
  - Notes indicating minimum placeholder guidance, icon persistence, and accessibility expectations

## 9. Open questions
- Should pressing Enter trigger submit event only, or submit plus callback payload?
- Is clear control shown only on hover/focus when populated, or always visible when value exists?
- Should secondary variant use a dedicated tokenized background different from default control fill?
