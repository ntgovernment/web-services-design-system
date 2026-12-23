---
name: image-gallery
displayName: Image Gallery
namespace: ntg
description: A responsive image grid with a lightbox viewer (previous/next, zoom, thumbnails), populated from selected images and/or a folder of images.
_specVersion: 1
version: 0.4.7
type: edge
mainFunction: main
icon:
  id: photo_library
  color: { type: enum, value: teal }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: imageSources
        type: array
        format: null
        required: false
        default: null
        title: Images
        description: Select one or more images.
        confidence: evidenced
        evidence: user
        notes: Multi-select array of matrix-asset-uri strings. No longer required alone -- imageFolder can populate the gallery instead. Each entry resolves independently at render time via info.fns.resolveUri.
      - key: imageFolder
        type: string
        format: matrix-asset-uri
        required: false
        default: null
        title: Folder of images
        description: Or select a folder to include every image inside it.
        confidence: evidenced
        evidence: user
        notes: |
          Single matrix-asset-uri, matrixAssetTypes restricted to ["folder"] (confirmed to work reliably on single, non-array fields, unlike imageSources). Its children are fetched via CONTENT_API_URL (a plain fetch(), not info.fns) -- see assumption 4 and assumption 6. No `default` key in the manifest itself (revision 0.4.6) -- an empty-string default on an optional matrix-asset-uri field fails Page Builder's own format validation, same bug/fix as `card.spec.md` assumption 13. `main.js` still defaults it to `''` at the JS level via destructuring, unaffected.
previews:
  single-image:
    functionData:
      main:
        inputData:
          type: json
          data:
            imageSources: ['matrix-asset://ntg/9001']
_specAssumptions:
  - ref: 1
    subject: functions.main (folder/single-image resolution mechanism, per source)
    assumed: |
      SUPERSEDED this revision (0.4.3) -- see ref 3. Folder expansion (treating a resolved asset as a folder and mapping over a `children` array) is confirmed NOT to work against a real Squiz backend and has been removed entirely. Kept below for history; do not re-implement this mechanism as-is without new evidence.

      Original reasoning (now superseded, kept for history): At render time, main.js called info.fns.resolveUri(source) once per entry in imageSources (in parallel, via Promise.all), and flattened the results into one combined image list. Each entry independently: resolved via info.fns.resolveUri(); was treated as a folder if its type/type_name/type_code field contained "folder" (case-insensitive substring match), in which case its children array (if present) was mapped into gallery images; otherwise the resolved value itself was treated as a single image.
    alternatives: [Keep the single-imageSource (non-array) field from an earlier revision; two separate fields -- one array of individual images, one array of folders]
    reason: Requester clarified directly that "single images" needed to mean multiple individually-selectable images, not one, with folder expansion continuing to work as already built at the time -- see ref 3 for why folder expansion was subsequently removed.
    impact: Superseded -- see ref 3 for the current, confirmed behaviour and its impact.
  - ref: 2
    subject: previews (invalid matrix-asset-uri format, revision 0.4.1)
    assumed: |
      The `single-image`/`folder`/`mixed` previews (declared inline in this spec's frontmatter) used fake, non-numeric URIs (`matrix-asset://demo-single-image`, `matrix-asset://demo-folder`) that were never valid `matrix-asset-uri` values -- the real format is `matrix-asset://<domain>/<numeric-id>`, matching every other asset-resolving component in this project (`card`, `document`). This passed local `check-component` (which doesn't validate URI format) but failed at actual deploy time: "Invalid preview data for preview \"folder\": ... Value matrix-asset-uri (matrix-asset://demo-folder) ... is not a valid matrix asset uri" -- deploy failed outright, 0 successful. Fixed by switching to real-shaped `matrix-asset://ntg/9001` (image) / `matrix-asset://ntg/9002` (folder) URIs, backed by `mockedUris` entries in `manifest.json`. The old standalone `previews/single-image.data.json`/`folder.data.json`/`mixed.data.json` files (also using the same invalid fake URIs) were deleted -- they were never actually consumed by anything (this spec's previews are inline, not file-referenced), just leftover from an earlier revision.
    alternatives: [Investigate whether the invalid URIs were ever previously deployed successfully -- not pursued, since the fix is the same either way and the deploy error itself is unambiguous about the root cause]
    reason: Direct deploy failure reported by the user when attempting to deploy this component for the first time this session.
    impact: Deploy succeeded afterward. The `folder`/`mixed` previews and their `folder-9002.json` mock introduced by this fix were themselves removed one revision later, once folder support was removed entirely -- see ref 3.
  - ref: 3
    subject: functions.main (folder expansion removed, confirmed non-functional, this revision 0.4.3)
    assumed: |
      Folder expansion is removed entirely. `main.js` no longer checks whether a resolved asset is a folder -- every `imageSources` entry is resolved and treated as a single image. Confirmed via a real live-backend test (the user ran the `dxp-inspector` debug component against a real folder asset and shared its output): `info.fns.resolveUri()` on a real folder asset returns `{ id, type: "folder", type_name, name, attributes: { name }, metadata: null, contents: "", additional: {} }` -- no `children` field under that key or any other name. The fallback, `info.fns.resolveMatrixAssetById()`, is also confirmed broken on this tenant (`{"ok": false, "error": "Unable to resolve matrix asset"}`), matching the exact same dead end already documented and accepted for `card`'s abandoned "parent mode" feature (see `card.spec.md`'s history) -- that feature was removed from `card` for the identical reason.
    alternatives: [Keep folder support and document it as a known-broken no-op (rejected -- silently returning zero images for a folder selection is a worse experience than not offering it at all, and there is no current UI-level way to prevent an editor from picking a folder if the underlying matrixAssetTypes restriction doesn't enforce on array fields -- see card/document's own unresolved finding on that); investigate further alternative resolution mechanisms before removing (rejected by explicit user decision -- the evidence was judged conclusive enough given the exact-match precedent already established for card)]
    reason: Direct, conclusive live-backend evidence provided by the user, plus an exact-match precedent already resolved the same way for `card` earlier in this project's history.
    impact: "Images" (multi-select, individual images only) continues to work exactly as before -- this was never in question, only folder expansion was. Editors can no longer select a folder to auto-populate a gallery; they must select every image individually. If Squiz's asset picker still allows selecting a folder in the tree (matrixAssetTypes doesn't appear to restrict array fields at all, a separate finding from this project's `card`/`document` work), a folder selection will now simply resolve to nothing for that entry rather than silently pretending to work -- worth a note to content editors that folders aren't a supported selection here.
  - ref: 4
    subject: functions.main (folder support reinstated via Asset Listing JSON feed, this revision 0.4.4)
    assumed: |
      Folder support is back, via a different, now-confirmed-working mechanism -- not the `info.fns`-based approach ref 3 found dead. A new debug component, `asset-children-picker`, was built specifically to explore alternatives, and confirmed that a Squiz Matrix Asset Listing asset, configured (in Matrix, not this codebase) as a JSON feed with a Dynamic Parameter of type "Replacement Root Node" driven by a `rootId` query param, correctly returns an array of `{id, name, url, metadata}` for a picked parent's direct children -- verified live against both a folder asset (11 real images returned) and a `page_content` asset (2 real child pages returned), via a plain unauthenticated `fetch()`, no token needed. New `imageFolder` field (single matrix-asset-uri, `matrixAssetTypes: ["folder"]`) added alongside the existing `imageSources` array; `main.js`'s `resolveFolderImages()` parses the picked folder's asset ID directly out of its `matrix-asset-uri` (no `info.fns` call needed for this, since the ID is already encoded in the URI string) and fetches `{ASSET_LISTING_BASE_URL}?rootId={id}` (both constants hardcoded in main.js, not editor-configurable -- same convention established for `asset-children-picker`). Results are combined with `imageSources`' resolved images and de-duplicated by URL.
    alternatives: [Expose the Asset Listing base URL and root-id param name as editor-configurable manifest fields instead of hardcoding them (rejected -- explicit user decision when building asset-children-picker: "user just see only parent/folder asset picker only.. rest has to be set in the code"); reuse `info.fns.resolveUri` for the folder field to get its display name/url too (not done -- unnecessary, only the ID is needed to build the Asset Listing request)]
    reason: Direct, conclusive live-backend evidence from `asset-children-picker`, a debug component purpose-built by explicit user request to resolve this exact open question after `info.fns` was conclusively ruled out (ref 3).
    impact: Editors can now populate a gallery by picking individual images, a folder, or both together (unioned, de-duplicated by URL). The Asset Listing JSON feed's exact response shape is admin-configured in Matrix outside this codebase (a hand-built keyword template on the listing's Format screen) -- not schema-guaranteed the way `info.fns.resolveUri`'s SquizImage shape is, so `toGalleryImageFromListing()` only requires `url` and degrades everything else gracefully. See UNCONFIRMED item 3.
  - ref: 5
    subject: functions.main.input (imageFolder's manifest-level "" default removed, this revision 0.4.6 -- Squiz Page Builder validation bug)
    assumed: |
      `imageFolder` no longer carries `"default": ""` in the manifest -- an empty string fails the `matrix-asset-uri` format validator, and this was the only optional matrix-asset-uri field in this component with an explicit `""` default. Same bug and same fix as `card.spec.md` assumption 13, where it was first reported (a "Must match format \"matrix-asset-uri\"" error in Page Builder), and identically fixed in `document.parentAsset` too, since all three fields were copied from the same pattern this session.
    alternatives: [See card.spec.md assumption 13 -- same reasoning applies verbatim]
    reason: Same root cause as `card`'s `parentAsset`, fixed proactively here once diagnosed there, rather than waiting for a separate bug report on this component.
    impact: No functional change to how the field behaves once an editor picks something -- `main.js` already defaults it to `''` at the JS level, unaffected by the manifest-level default's removal.
  - ref: 6
    subject: functions.main (Asset Listing feed swapped for CONTENT_API_URL, this revision 0.4.10)
    assumed: |
      `imageFolder`'s children are now fetched from `CONTENT_API_URL` (a new optional environment variable, mirroring `LISTING_URL`/`CONTENT_API_URL` on the debug components `asset-children-picker`/`content-api-picker`) instead of the previously-hardcoded `ASSET_LISTING_BASE_URL` Asset Listing feed constant. The mechanism is otherwise identical: the folder's asset ID is appended as `?rootId={id}`, and the response is mapped by the same `toGalleryImageFromListing()` (unchanged, still expects `{id, name, url, metadata}` per child). CONTENT_API_URL is intended to point at a Matrix REST resource configured as an authenticated Content API proxy -- confirmed live-working via `content-api-picker` (user: "ok it is working") against `https://nt.gov.au/api/v1/content-api-child-list?rootId=1625990`. No fallback: if the env var is unset, `resolveFolderImages()` returns `[]`, same as any other resolution failure.
    alternatives: [Keep both mechanisms (hardcoded Asset Listing fallback + env-var Content API override); Keep the Asset Listing feed as-is, don't migrate]
    reason: Direct user instruction -- "let's try implementing the same content api mechanism to image-gallery" then "keep the same as original, just swap the environment variable to use content api" -- an explicit, scoped swap, not a broader redesign.
    impact: Editors' experience is unchanged (still pick a folder, still get every image inside it). Whoever configures the DXP environment now needs `CONTENT_API_URL` set for folder support to work at all -- the previously-hardcoded feed is gone, not kept as a fallback, per the "just swap" instruction. The response-shape mapping (`toGalleryImageFromListing()`) has not been re-verified against the Content API proxy's actual output -- it's assumed identical to the Asset Listing feed's shape since the user asked to "keep the same as original." See UNCONFIRMED item 5.
  - ref: 7
    subject: functions.main (resolveUri response shape)
    assumed: |
      `fns.resolveUri(uri)` may return either a `{ ok, data }` envelope (Storybook mocks) or the bare asset -- believed to be the real live-page shape, per `card.spec.md` assumption 4, the same evidence reused here. `resolveImages()` previously read the raw `resolveUri()` result directly with no unwrapping, which only happened to work because this component's own Storybook mock (unlike `card`/`document`/`featured-content`'s) already returned the bare asset -- had a live page returned a wrapped envelope instead, `imageSources` would have silently resolved to no images.
    alternatives: [Leave the direct read in place, since this component's own mock never exercised the wrapped shape (rejected -- the mock's shape isn't evidence of the live shape; it was written to match the assumption, not test it)]
    reason: `card`/`document`/`featured-content`/`topic-listing`'s own equivalent cleanup surfaced this component's only-bare-tested gap while auditing every component that reads `fns.resolveUri()`.
    impact: A new shared `resolveAsset(uri, fns)` now accepts both shapes, checking the `data` key's presence (not truthiness) so a legitimate `{ data: null }` "not found" envelope isn't misread as the raw asset. No change to any existing preview/story output (all bare-shaped); the fix only matters if a wrapped envelope is ever returned.
previewsRemoved:
  - folder (folder expansion removed entirely -- see _specAssumptions ref 3; reinstated via a different mechanism in ref 4, not previews-based since the Asset Listing feed requires live network access previews can't provide)
  - mixed (no longer a distinct case once folders aren't supported -- "multiple images" already covers multi-select)
---

# Image Gallery

## 1. Purpose
A responsive grid of images, each shown over a loading skeleton until it decodes. The images come from individually-picked images and/or every image inside a picked folder -- the gallery is the union of everything resolved, de-duplicated by URL. Selecting an image opens a lightbox overlay showing it full-size with its own caption, previous/next navigation, step-zoom, and a thumbnail strip to jump directly to another image.

## 2. Inputs
Single function (`main`), two inputs, both optional (an empty gallery renders if neither is set):
- `imageSources` (array of strings, each `format: matrix-asset-uri`) -- one or more images selected via Squiz's normal asset picker.
- `imageFolder` (single string, `format: matrix-asset-uri`, `matrixAssetTypes: ["folder"]`) -- a folder whose direct children are all included.

Grid layout (columns, gap, thumbnail aspect ratio) is fixed internally (`GRID_COLUMNS`/`GRID_GAP`/`GRID_ASPECT_RATIO` in main.js), not editor-configurable -- unchanged from prior revisions.

**This is the only component in this project that uses the edge `info` context parameter for anything beyond `dxp-inspector`/`asset-children-picker`/`content-api-picker` (all debug-only).** `main(input, info)` calls `info.fns.resolveUri(source)` once per entry in `imageSources`. `imageFolder`'s children are fetched separately, via a plain `fetch()` against `info.env.CONTENT_API_URL` -- not `info.fns`, which has no children-listing capability (see assumption 4, superseded by assumption 6).

## 3. Structure and markup
The resolution step runs *before* markup generation:
```
resolveAllImages(imageSources, imageFolder, info.fns)
  -> in parallel:
       resolveImages(imageSources, info.fns)
         -> for each source in imageSources, in parallel:
              -> resolveAsset(source, info.fns) -- info.fns.resolveUri(), wrapped or bare result accepted (assumption 7)
              -> treat the resolved asset as one image
              -> accepted as either a full SquizImage or a generic {url, name, alt, caption} shape
              -> any failure for this source -> zero images for this source only, never throws
       resolveFolderImages(imageFolder, contentApiUrl)
         -> parse the folder's asset ID out of its matrix-asset-uri (no info.fns call)
         -> fetch(`${contentApiUrl}?rootId=${id}`) -- contentApiUrl is info.env.CONTENT_API_URL, not editor-configurable
         -> map each returned {id, name, url, metadata} item into a gallery image
         -> any failure (no folder, env var unset, network error, non-array response) -> zero images, never throws
  -> combine both lists, de-duplicated by url
  -> render each image in grid + lightbox markup
```

## 4. States and variants
- **Single image:** `imageSources` has one entry -- gallery shows just that one image. See `single-image` preview (DXP) / `SingleImage` story (Storybook, mocked).
- **Multiple images:** `imageSources` has several entries, each an individually-picked image. See `MultipleImages` story (Storybook only).
- **Folder:** `imageFolder` is set -- gallery shows every image `CONTENT_API_URL` returns for that folder. See `Folder` story (Storybook, with `fetch` mocked -- see assumption 6).
- **Images + folder combined:** both fields set -- gallery is the union, de-duplicated by URL.
- **Unresolvable:** a source (or the folder) that fails to resolve at all contributes nothing rather than erroring, without affecting other entries. See `Unresolvable` story (Storybook only).
- All previously-documented states (loading skeleton, hover caption, focus outline, lightbox zoom, single-vs-multiple-image lightbox chrome) are unchanged -- they operate on whatever combined image list `resolveAllImages()` produces.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | resolves `imageSources` via `info.fns.resolveUri` and `imageFolder` via a direct `fetch()` against `info.env.CONTENT_API_URL`, unions + de-dupes the results, then renders the grid/lightbox markup |
| static CSS | image-gallery.css | imported via project entry.js, not referenced in manifest |
| static JS | image-gallery.js | imported via project entry.js, not referenced in manifest; implements lightbox open/close/navigation/zoom and the loading-skeleton fade-in |
| preview single-image | inline in this spec's frontmatter -- `matrix-asset://ntg/9001` | resolves via `mockedUris` to `previews/mocks/image-9001.json` |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **Whether Squiz's real asset picker renders `array of matrix-asset-uri` as a usable multi-select control at all.** Multi-select itself has not been separately verified against a real backend (only single-image resolution and the folder-expansion dead end have been directly tested so far).
2. **Whether `matrixAssetTypes` would restrict `imageSources` to images-only if added.** Not currently applied to that field; a separate finding on `card`/`document` this project suggests `matrixAssetTypes` may not enforce anything on array-typed fields at all, so adding it here may not be worth the complexity -- not attempted yet. (`imageFolder` is a single field and does carry `matrixAssetTypes: ["folder"]`, which is confirmed to work reliably on single fields.)
3. **The feed's response shape is not schema-guaranteed.** Whether via the old Asset Listing feed or the new `CONTENT_API_URL` REST resource proxy, the shape is admin-configured in Matrix, outside this codebase and outside any Squiz-published schema -- confirmed working with `{id, name, url, metadata: {cardDescription: [...], ...}}` for the Asset Listing feed at the time of writing, but could be reconfigured to something different without this codebase knowing. `toGalleryImageFromListing()` only hard-requires `url`; `name` and `metadata.cardDescription[0]` degrade gracefully if absent or reshaped.
4. **Whether the feed generalizes to folders containing non-image assets.** Confirmed working (Asset Listing feed) for an image-only folder and a page_content parent's child pages, but not yet tested against a folder containing a mix of images and other asset types (PDFs, sub-folders, etc.) -- `toGalleryImageFromListing()` would currently include any item with a `url`, image or not, which could render a broken `<img>` tag for a non-image child.
5. **Whether `CONTENT_API_URL`'s actual response shape matches the old Asset Listing feed's.** The swap from the Asset Listing feed to `CONTENT_API_URL` (assumption 6) was done on the explicit instruction to "keep the same as original, just swap the environment variable" -- `toGalleryImageFromListing()` was left untouched, on the assumption the REST resource proxy returns the same `{id, name, url, metadata}` shape. This has been confirmed live-working for `content-api-picker` (a raw JSON dump), but not specifically confirmed to match this exact mapping function's expectations for `image-gallery`. If images don't render correctly after this swap, checking the REST resource's actual JSON response shape against `toGalleryImageFromListing()`'s expectations is the first thing to verify.

## 7. Design tokens
Unchanged from prior revisions -- see image-gallery.css directly.

## 8. Accessibility
Unchanged from previous revisions. If every source (`imageSources` entries and/or `imageFolder`) fails to resolve, the component renders an empty `.image-gallery` grid with no items and a lightbox containing zero slides -- a valid, non-broken (if visually empty) state, not an accessibility violation, but authors should be aware broken/unresolvable asset references produce silence rather than an error message in the rendered page. A partial failure (some sources resolve, others don't) simply omits the failed sources' contribution -- the gallery still renders correctly for whatever did resolve.

## 9. Source evidence
- **Previous revisions** (see version 0.1.0/0.2.x/0.3.0/0.4.0-0.4.3 of this spec, in version control history): reference Storybook docs, source repository, a Figma design spec, the real `SquizImage`/`SquizLink` schemas extracted from the real `dxp-cli-next` binary, and the original (since-superseded) `info.fns`-based folder-resolution design were all established across earlier revisions.
- **Live backend test, revision 0.4.3 (folder support removed):** the user ran the `dxp-inspector` debug component against a real folder asset on a real Squiz backend and shared the full JSON output directly -- the conclusive evidence behind `_specAssumptions` ref 3's decision to remove folder support via `info.fns`.
- **Live backend test, this revision (0.4.4, folder support reinstated):** the user built and ran a new debug component, `asset-children-picker`, purpose-built to find a working alternative to `info.fns`. It confirmed a Squiz Matrix Asset Listing configured as a JSON feed correctly returns real children for both a folder asset (11 images) and a `page_content` asset (2 child pages), via a plain `fetch()` -- see `asset-children-picker`'s own history for the full investigation (Content API and `info.fns` name-pattern discovery were also tried and abandoned in favour of this mechanism). See `_specAssumptions` ref 4.
- **This project's `card` component:** its "parent mode" feature (auto-expanding a parent asset's children via `info.fns`) was removed for the exact same reason ref 3 found here -- `resolveUri()` doesn't return children data, and `resolveMatrixAssetById()` is broken on this tenant. `card` has not yet been revisited with the Asset Listing mechanism this component now uses.
- **Live backend test, this revision (0.4.10, Asset Listing feed swapped for CONTENT_API_URL):** the user set up a Matrix REST resource acting as an authenticated Content API proxy, tested it via the `content-api-picker` debug component (`https://nt.gov.au/api/v1/content-api-child-list?rootId=1625990`), and confirmed it working ("ok it is working") before requesting the same swap here. See `_specAssumptions` ref 6.
- **Icon research (unchanged from original build):** `photo_library` verified present in the archived-but-authoritative 2,238-entry Material Icons enum (`z_old/vite-squiz-dxp/src/vite-squiz-dxp/schemas/component-icons.schema.json`).
