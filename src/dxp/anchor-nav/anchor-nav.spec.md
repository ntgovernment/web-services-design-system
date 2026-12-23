---
name: anchor-nav
displayName: Anchor Navigation
namespace: ntg
description: In-page "On this page" navigation generated from headings in the current content area and rendered only when the current page opts in via sidebar_items metadata.
_specVersion: 1
version: 0.1.0
type: edge
mainFunction: main
icon:
  id: list_alt
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input: []
previews:
  default:
    functionData:
      main:
        inputData:
          type: json
          data:
            title: On this page
            hn: h2
            area: .content-area
_specAssumptions:
  - ref: 1
    subject: functions.main (metadata opt-in gate)
    assumed: |
      The component only emits its marker element when the current page's `sidebar_items` metadata includes the literal value `anchor_nav`. This follows the same metadata convention already documented for `side-navigation`, where `sidebar_items` can hold values like `sidebar_nav` and `anchor_nav`. If the value is absent, the function returns only a debug/disabled comment rather than any visible navigation shell.
    alternatives: [Always render the marker regardless of page metadata (rejected -- current main.js explicitly gates on sidebar_items membership before returning the marker element)]
    reason: Observed directly in main.js (`key = "anchor_nav"` and `result?.data?.metadata?.sidebar_items?.includes(key)`).
    impact: Pages can place this component in a shared template without automatically showing an in-page heading list everywhere.
  - ref: 2
    subject: client enhancement behaviour (heading scan and anchor generation)
    assumed: |
      The client-side enhancement reads `data-anchor-nav` configuration with three optional settings: `title` (default `On this page`), `hn` (default `h2`), and `area` (default `.content-area`). It finds the nearest matching content container, scans that container for matching headings, assigns each heading an `id` derived from its text content, and builds a list of links back to those headings.
    alternatives: [Render the full navigation markup server-side in main.js (rejected -- the current source splits responsibilities between the edge function marker and a browser-side enhancement)]
    reason: Observed directly in anchor-nav.js.
    impact: The component's visible output depends on the enhancement script executing in the page, not just on the edge function returning a marker span.
---

# Anchor Navigation

## 1. Purpose
An automatic in-page navigation block for long-form content. It produces an "On this page" list from headings inside the current content area, but only on pages whose `sidebar_items` metadata explicitly includes `anchor_nav`.

## 2. Inputs
Single function (`main`) with three editor-facing inputs:

- `title`: heading shown above the generated list. Defaults to `On this page`.
- `hn`: heading selector to scan inside the target area. Defaults to `h2`.
- `area`: CSS selector used to find the surrounding content container. Defaults to `.content-area`.

## 3. Structure and markup
```
main({ title, hn, area }, info)
  -> resolve current asset metadata via info.fns.resolveMatrixAssetById(info.ctx.assetId, ["metadata"])
  -> if metadata.sidebar_items includes "anchor_nav":
       return <span data-anchor-nav="{json-config}" />
     else:
       return a disabled/debug comment

client enhancement
  -> find all [data-anchor-nav] markers
  -> locate the nearest matching content area
  -> query headings matching hn inside that area
  -> generate ids from heading text
  -> build a linked list headed by title
```

## 4. States and variants
- Default: page opted in, matching headings found in the target area.
- Disabled: page metadata does not include `anchor_nav`; no navigation marker is rendered.
- No headings: page is opted in but the selected area has no matching headings; nothing visible is produced.
- Custom selector: editors can change the heading selector or target area when the defaults do not match the page structure.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | reads page metadata and conditionally outputs the marker element |
| client enhancement | anchor-nav.js | scans headings and builds the in-page links |
| preview data | previews/default.data.json | default editor input values for local previewing |
| Storybook story | anchor-nav.stories.js | renders sample page content and runs the client enhancement |
| source manifest | manifest.jsonc | declares the component metadata and editor input schema |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. Whether `resolveMatrixAssetById()` is reliable on this tenant for this component at runtime. Other nearby components have moved toward `resolveUri()` because of tenant-specific resolution limits, but `anchor-nav` still uses `resolveMatrixAssetById()` today.
2. Whether `anchor-nav.js` is already imported into the project bundle path that runs `enhancements`. A local text search only confirmed the enhancement definition itself, not its registration/import site.
3. Whether the production page bundle already loads `anchor-nav.js` everywhere this component is used. The story imports it explicitly, but the live bundle wiring was not rechecked here.

## 7. Accessibility
- The generated list should link to real heading ids inside the page content.
- The section title defaults to human-readable copy (`On this page`).
- Heading-based navigation should only appear when there are headings to navigate to, avoiding empty landmark-like shells.

## 8. Source evidence
- `main.js` in this component directory establishes the input names, defaults, and `sidebar_items` opt-in gate.
- `anchor-nav.js` in this component directory establishes the client-side heading scan and id/link generation pattern.
- `side-navigation.spec.md` in this project documents the shared `sidebar_items` metadata shape that includes `anchor_nav` as one of the opt-in values.