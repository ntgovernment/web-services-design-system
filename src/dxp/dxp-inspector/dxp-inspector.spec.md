---
name: dxp-inspector
displayName: DXP Inspector
namespace: ntg
description: Debug component that exposes the current DXP runtime context, environment, and core resolver function results.
_specVersion: 1
version: 0.1.20
type: edge
mainFunction: main
icon:
  id: developer_mode
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: resolveUriArg
        type: string
        format: matrix-asset-uri
        required: false
        default: ''
        title: resolveUri argument
        description: Matrix asset URI passed to resolveUri.
        confidence: evidenced
        evidence: existing-component
        notes: Skips the call when blank.
      - key: rawUriArg
        type: string
        format: null
        required: false
        default: ''
        title: Raw resolveUri argument
        description: Free-text string passed directly to resolveUri for non-standard URI testing.
        confidence: evidenced
        evidence: existing-component
        notes: Intended to bypass the asset picker when testing URI suffix variations.
      - key: assetIdOverride
        type: string
        format: null
        required: false
        default: ''
        title: Asset ID override
        description: Asset ID used for resolveMatrixAssetById instead of ctx.assetId.
        confidence: evidenced
        evidence: existing-component
        notes: Falls back to ctx.assetId when blank.
      - key: urlOverride
        type: string
        format: null
        required: false
        default: ''
        title: URL override
        description: Public URL used for resolveMatrixAssetByUrl instead of ctx.url.
        confidence: evidenced
        evidence: existing-component
        notes: Falls back to ctx.url when blank.
      - key: attributes
        type: array
        format: null
        required: false
        default: []
        title: Attribute names
        description: Optional attribute names requested for resolveMatrixAssetById and resolveMatrixAssetByUrl.
        confidence: evidenced
        evidence: existing-component
        notes: Passed through unchanged after falsy values are filtered.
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
    assumed: This remains an internal debug component rather than end-user page content.
    alternatives: [Treat it as a supported public component]
    reason: README.md and the rendered output both frame it as a runtime inspection tool.
    impact: If it becomes a public component, the raw context dump and resolver output would need stronger security and UX review.
  - ref: 2
    subject: default ctx fallbacks
    assumed: Falling back to `ctx.assetId` and `ctx.url` is part of the intended contract when override fields are left blank.
    alternatives: [Require explicit overrides for every resolver call]
    reason: main.js normalizes these defaults and annotates Page Builder URL behaviour in the rendered result.
    impact: Resolver behaviour in Storybook and Page Builder will differ if those context defaults are changed.
---

# DXP Inspector

Retrospective note: This spec was created after the component already existed. It is derived from the current manifest.jsonc, main.js, dxp-inspector.css, README.md, Storybook story, and preview source.

## 1. Purpose
Expose the current DXP runtime context and the results of the core resolver functions so developers can inspect what Page Builder or the runtime is actually providing.

## 2. Inputs
Single function (`main`), flat input model.

Optional:
- resolveUri argument (matrix-asset URI)
- Raw resolveUri argument (free text)
- Asset ID override (string)
- URL override (string)
- Attribute names (array of strings)

Environment:
- `INSPECTOR_ENV` (optional) for environment-level inspection during runtime testing

## 3. Structure and markup
Expected semantic skeleton:

- `div.dxp-inspector`
- outer `details[open]` labelled `DXP Inspector`
- nested `details[open]` sections for `ctx`, `fns`, and `env`
- `pre > code` blocks containing serialized runtime data

The component is intentionally diagnostic. It displays the serialized runtime context, the normalized resolver call arguments, and the settled results from each resolver.

## 4. States and variants
- Default: no override fields, so `ctx.assetId` and `ctx.url` are used when present and `resolveUri` calls are skipped unless explicit URI inputs are supplied. See `default` preview.
- Explicit resolveUri: `resolveUriArg` probes the normal asset-picker route.
- Raw resolveUri: `rawUriArg` probes free-text URI variants.
- Override state: `assetIdOverride`, `urlOverride`, and `attributes` replace the default context-derived resolver inputs.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | runtime inspection logic and HTML output |
| static CSS | dxp-inspector.css | minimal diagnostic panel styling |
| story file | dxp-inspector.stories.js | Storybook harness with mocked runtime context |
| preview default | previews/default.jsonc | empty-input debug state |
| README | README.md | describes the component as a debug inspector |

## 6. Design tokens
The local inspector CSS is minimal. The main details panel now uses shared token values for background and spacing via `var(--clr-bg-default)` and `var(--sp-md)` instead of raw literals.

## 7. Accessibility
- Uses native `details` and `summary` disclosure elements throughout.
- Renders all inspected values as plain text inside `pre > code` blocks.
- Avoids hidden or pointer-only controls; the component is fully keyboard-openable.

## 8. Assumptions and unconfirmed items

### UNCONFIRMED
1. The serialized `ctx.url` note about Page Builder preview URLs is inferred from the current implementation and local runtime usage, not from an embedded formal API schema.
2. The optional `INSPECTOR_ENV` environment variable is treated as diagnostic-only because the component does not branch on it in the current implementation.

## 9. Source evidence
- `manifest.jsonc` defines the five editor-facing inputs and optional `INSPECTOR_ENV` environment variable.
- `main.js` shows the argument normalization, fallback-to-context behaviour, and rendered inspection output.
- `dxp-inspector.stories.js` demonstrates the mocked runtime pattern used during Storybook inspection.
- `README.md` explicitly identifies the component as a debug inspector.