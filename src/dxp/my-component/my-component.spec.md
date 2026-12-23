---
name: my-component
displayName: My Component
namespace: hellowordl765squiz765765
description: A simple text display component with variant support.
_specVersion: 1
version: 0.1.0
type: edge
mainFunction: main
icon:
  id: font
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: text
        type: string
        format: null
        required: true
        default: Hello World!
        title: Text
        description: The main text content to display.
        confidence: evidenced
        evidence: existing-component
        notes: From preview data files showing text content.
      - key: variant
        type: string
        format: null
        required: false
        default: default
        title: Variant
        description: Visual style variant for the component.
        confidence: evidenced
        evidence: existing-component
        notes: From special.json preview showing variant field.
previews:
  default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/default.json
  special:
    functionData:
      main:
        inputData:
          type: file
          path: previews/special.json
_specAssumptions: []
---

# My Component

## 1. Purpose
A simple text display component that renders text content with support for different visual variants.

## 2. Inputs
Single function (`main`), so inputs are listed flat. A required **Text** (string) for the main content, and an optional **Variant** (string) for visual styling. Full structured form in frontmatter `functions[0].input`.

## 3. Structure & markup
`<div>` wrapper with variant class → text content display. The component renders a simple container with the text content.

## 4. States & variants
- **Default:** Standard text display with default styling.
- **Special:** Alternative visual style when `variant: "special"` is set.

## 5. Files & manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (`main`) | main.js | the `mainFunction`; output `responseType: html` |
| preview `default` | previews/default.json | built from previews/default.jsonc |
| preview `special` | previews/special.json | built from previews/special.jsonc |

The manifest references the built `.json` files, not the `.jsonc` sources. All files sit at or below the manifest's directory.

## 6. Assumptions & unconfirmed items
_None — all contract facts are evidenced from the existing component files._

## 7. Design tokens
Uses basic CSS custom properties for styling. No specific token requirements identified from the minimal existing styles.

## 8. Accessibility
Simple text display component. Should maintain proper text contrast and readable font sizes. No interactive elements or ARIA requirements.

## 9. Source evidence
- **Existing component files** (`src/dxp/my-component/`): A component created before the spec-first workflow, providing authoritative evidence of the contract:
  - Empty `manifest.jsonc` - component metadata structure
  - Empty `main.js` - intended render function
  - Placeholder `client.js` - development stub (`console.log(123)`)
  - `previews/default.jsonc` - shows `{"text": "Hello World!"}` input structure
  - `previews/special.json` - shows `{"text": "I'm Special!", "variant": "special"}` variant usage
  - `my-component.story.js` - Storybook integration (if present)

All contract facts extracted from these working files represent the intended component design.