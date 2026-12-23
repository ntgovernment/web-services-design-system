---
name: content-api-picker
displayName: Content API Picker
namespace: ntg
description: Debug component for probing whether a Matrix REST resource, acting as an authenticated Content API proxy, can resolve the children of a selected parent asset, as an alternative to the Asset Listing JSON feed.
_specVersion: 1
version: 0.1.2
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
        description: Pick an asset to fetch its children via the Content API.
        confidence: evidenced
        evidence: existing-component
        notes: Passed through to resolveUri and parsed into an asset ID for the Content API call.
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
    assumed: This is an internal debug/investigation component, not a public design-system surface -- duplicated from asset-children-picker to test the Content API instead of the Asset Listing JSON feed.
    alternatives: [Treat it as a supported production component]
    reason: Direct request to "duplicate the same asset-children-picker" for a Content API experiment; README.md marks it as temporary.
    impact: If it becomes production-facing, the current debug-oriented output and styling will need a stricter contract.
  - ref: 2
    subject: CONTENT_API_URL endpoint shape
    assumed: The default (non-templated) shape appends `?rootId=<id>` to CONTENT_API_URL, matching asset-children-picker's Asset Listing convention exactly. This is grounded in Squiz forum threads confirming REST resource assets support global keyword substitution in their own HTTP Request URL field (e.g. `%globals_get_rootId%`) when "Append query string to the request URL" is enabled -- i.e. the REST resource's own URL is expected to read the asset ID back out of the query string this component appends. A literal `{assetId}` placeholder in the env var value is still supported as an escape hatch for any other URL shape. Not yet live-tested against this tenant.
    alternatives: [Hardcode a single assumed URL shape, Wait for Matrix-side setup before writing any code, Use a different param name than rootId]
    reason: User is actively experimenting Matrix-side and asked specifically how to get an asset ID into the REST resource's URL field; forum research (Squiz Forums, see main.js comment) confirmed the %globals_get_X% + "Append query string" mechanism, so `rootId` was chosen to match the already-proven Asset Listing convention.
    impact: Once confirmed via live testing, this assumption ref should be closed; if the real Matrix-side param name differs, only the ROOT_ID_PARAM_NAME constant in main.js needs to change.
  - ref: 3
    subject: no client-side token
    assumed: CONTENT_API_URL points at a Matrix REST resource (or a print exposing one), which is configured Matrix-side to hold the Content API auth and returns JSON directly -- so this component never sends an Authorization header, and there is no CONTENT_API_TOKEN env var.
    alternatives: [Support an optional bearer-token header for calling the Content API directly, bypassing a REST resource]
    reason: Direct user correction -- "no need to use Bearer token inside the component.. I can setup that in the REST resource.. when you have the REST resource URL, it will output results in JSON format" -- an earlier version of this component sent an optional Bearer header; removed per this instruction.
    impact: If a future need arises to call the Content API directly (no REST resource in front of it), a token header would need to be reintroduced.
---

# Content API Picker

Retrospective note: duplicated from `asset-children-picker` to investigate resolving an asset's children via the Squiz Content API instead of an Asset Listing JSON feed.

## 1. Purpose
Help developers test whether a Matrix REST resource, configured as an authenticated Content API proxy, can resolve the children of a selected parent asset, entirely by changing an environment variable rather than redeploying code.

## 2. Inputs
Single function (`main`), flat input model.

Optional:
- Parent / folder asset (matrix-asset URI) -- resolved via `fns.resolveUri` and parsed into a raw asset ID.

Environment:
- `CONTENT_API_URL` (optional) -- a Matrix REST resource URL (or `{assetId}`-templated variant); auth is configured on the REST resource itself, not here.

## 3. Structure and markup
Expected semantic skeleton:

- `div.content-api-picker`
- `details[open]`
- `summary` labelled `Content API Picker`
- short explanatory `small` note naming the `CONTENT_API_URL` environment variable
- `pre > code` containing a JSON dump of the probe inputs and results

The component is intentionally diagnostic rather than editorial: it surfaces raw result objects for manual comparison, matching `asset-children-picker`'s pattern.

## 4. States and variants
- Default: no `parentAsset` and no `CONTENT_API_URL` set -- both probes skipped with explicit reasons. See `default` preview.
- `parentAsset` supplied, `CONTENT_API_URL` unset: `resolveUri` result shown; Content API probe skipped with `"CONTENT_API_URL environment variable is not set."`.
- `parentAsset` and `CONTENT_API_URL` both supplied: performs a plain, unauthenticated `fetch()` against the built URL (see `buildContentApiUrl()` in `main.js`) -- no headers are sent.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | diagnostic probe logic and HTML output |
| static CSS | content-api-picker.css | minimal diagnostic panel styling, copied from asset-children-picker |
| story file | content-api-picker.stories.js | Storybook harness with mocked `ctx` |
| preview default | previews/default.jsonc | empty-input debug state |
| README | README.md | explicitly marks the component as a temporary debug aid |

## 6. Design tokens
The local CSS is intentionally minimal, reusing `var(--sp-md)` for panel padding -- identical to `asset-children-picker.css`.

## 7. Accessibility
- Uses native `details` and `summary`, so the diagnostic panel is keyboard-operable without custom scripting.
- All probe results are rendered as text inside `pre > code`, avoiding hidden interactive controls.
- The component is diagnostic and not intended as polished end-user UI.

## 8. Assumptions and unconfirmed items

### UNCONFIRMED
1. Whether a Matrix REST resource asset itself has a stable, plain-fetchable public URL (Squiz forum threads confirm the URL-substitution mechanism but don't explicitly confirm the resource has its own directly-viewable URL, as opposed to needing to be nested inside a page/print) -- `CONTENT_API_URL` just needs to point at whatever URL the Matrix-side setup ends up exposing.
2. Whether `%globals_get_rootId%` + "Append query string to the request URL" (the mechanism confirmed via Squiz forum threads for injecting a dynamic value into a REST resource's own HTTP Request URL field) behaves identically on this tenant's Matrix version -- not yet live-tested from this component.

## 9. Source evidence
- `manifest.jsonc` defines the `parentAsset` input and the optional `CONTENT_API_URL` environment variable.
- `main.js` implements `buildContentApiUrl()`, the Content API probe, result settling, and JSON output -- structurally mirrors `asset-children-picker/main.js`.
- `asset-children-picker.spec.md`/`README.md` establish the precedent this component follows (debug-only, temporary, JSON-dump UI).
- Squiz Forums, "REST resource asset: Does it support Dynamic variable in Request URL?" and "REST resource asset: dynamic variable within HTTP Request URL?" -- confirm `%globals_get_<param>%` keyword substitution plus an "Append query string to the request URL" option on the REST resource asset, which `ROOT_ID_PARAM_NAME = "rootId"` in main.js is designed to match.
