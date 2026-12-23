---
name: asset-children-picker
displayName: Asset Children Picker
namespace: ntg
description: Debug component for probing which Squiz DXP or Content API surface can resolve the children of a selected parent asset.
_specVersion: 1
version: 0.2.0
type: edge
mainFunction: main
icon:
  id: developer_mode
  color: { type: enum, value: purple }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: parentAsset
        type: string
        format: matrix-asset-uri
        required: false
        default: ''
        title: Parent / folder asset
        description: Pick the folder or parent asset whose children should be probed.
        confidence: evidenced
        evidence: existing-component
        notes: Passed through to resolveUri and parsed into an asset ID for resolveMatrixAssetById and direct Content API calls.
      - key: contentApiBaseUrl
        type: string
        format: null
        required: false
        default: ''
        title: Content API site base URL
        description: Base site URL used to call the Squiz Content API children endpoint directly.
        confidence: evidenced
        evidence: existing-component
        notes: Used only when the optional CONTENT_API_TOKEN environment variable is present.
      - key: urlOverride
        type: string
        format: null
        required: false
        default: ''
        title: Public URL override
        description: Public site URL to pass to resolveMatrixAssetByUrl.
        confidence: evidenced
        evidence: existing-component
        notes: Needed because resolveMatrixAssetByUrl expects a public URL, not a matrix-asset URI.
      - key: extraAttributes
        type: array
        format: null
        required: false
        default: []
        title: Attribute names to request
        description: Optional attribute names passed to resolveMatrixAssetById and resolveMatrixAssetByUrl.
        confidence: evidenced
        evidence: existing-component
        notes: Falls back to a default guess list when left empty.
previews:
  default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/default.jsonc
_specAssumptions:
  - ref: 1
    subject: production status
    assumed: This remains an internal debug or investigation component rather than a public design-system surface.
    alternatives: [Treat it as a supported production component]
    reason: README.md explicitly describes it as not a production component and the UI is a raw diagnostic dump.
    impact: If it becomes production-facing, the current debug-oriented output and styling will need a stricter contract.
  - ref: 2
    subject: fallback attribute probing
    assumed: The default attribute guess list is part of the component contract because the probe is intended to work even when editors provide no explicit attribute names.
    alternatives: [Require extraAttributes input to be filled every time]
    reason: main.js ships a DEFAULT_ATTRIBUTE_GUESSES array and uses it automatically.
    impact: Future probe runs may surface different results if that guess list changes.
---

# Asset Children Picker

Retrospective note: This spec was created after the component already existed. It is derived from the current manifest.jsonc, main.js, README.md, Storybook story, and preview source.

## 1. Purpose
Help developers compare every available child-resolution path for a selected Squiz asset or folder, including `resolveUri`, `resolveMatrixAssetById`, `resolveMatrixAssetByUrl`, child-like `info.fns`, and the direct Squiz Content API children endpoint.

## 2. Inputs
Single function (`main`), flat input model.

Optional:
- Parent / folder asset (matrix-asset URI)
- Content API site base URL (string)
- Public URL override (string)
- Attribute names to request (array of strings)

Environment:
- `CONTENT_API_TOKEN` (optional) for the direct Content API probe

## 3. Structure and markup
Expected semantic skeleton:

- `div.asset-children-picker`
- `details[open]`
- `summary` labelled `Asset Children Picker`
- short explanatory paragraph
- `pre > code` containing a JSON dump of the probe inputs and results

The component is intentionally diagnostic rather than editorial: it surfaces raw result objects and array-like keys for manual comparison.

## 4. States and variants
- Default: no args, all probes that require inputs are skipped with explicit reasons. See `default` preview.
- Parent asset supplied: probes `resolveUri` and `resolveMatrixAssetById`, and uses the parsed asset ID for extra child-like function calls.
- Public URL override supplied: probes `resolveMatrixAssetByUrl`.
- Content API enabled: when both `contentApiBaseUrl` and `CONTENT_API_TOKEN` are present, performs a direct `fetch()` to the Squiz Content API children endpoint.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | diagnostic probe logic and HTML output |
| static CSS | asset-children-picker.css | minimal diagnostic panel styling |
| story file | asset-children-picker.stories.js | Storybook harness with mocked `ctx` |
| preview default | previews/default.jsonc | empty-input debug state |
| README | README.md | explicitly marks the component as a temporary debug aid |

## 6. Design tokens
The local CSS is intentionally minimal. The details panel now uses shared token values for background and spacing via `var(--clr-bg-default)` and `var(--sp-md)` instead of raw literals.

## 7. Accessibility
- Uses native `details` and `summary`, so the diagnostic panel is keyboard-operable without custom scripting.
- All probe results are rendered as text inside `pre > code`, avoiding hidden interactive controls.
- The component is diagnostic and not intended as polished end-user UI.

## 8. Assumptions and unconfirmed items

### UNCONFIRMED
1. Candidate child-like `info.fns` are detected by name heuristics and called with a single extra-probe argument. That probe strategy is based on local inference from available function names, not formal API docs.
2. The direct Content API call assumes the `/__api/assets/{id}/children` route and bearer-token flow shown in the current implementation remain valid for the target Matrix environment.

## 9. Source evidence
- `manifest.jsonc` defines the four editor-facing probe inputs and optional `CONTENT_API_TOKEN` environment variable.
- `main.js` implements the child-resolution probes, result settling, and JSON output.
- `asset-children-picker.stories.js` shows the default mocked runtime shape.
- `README.md` states that this is a debug component and not a production component.