---
name: featured-content
displayName: Featured Content
namespace: ntg
description: An image beside a heading, body text, and up to two buttons (a primary and an optional secondary), each pointing at an Asset-Tree-picked page or an external URL.
_specVersion: 1
version: 0.2.0
type: edge
mainFunction: main
icon:
  id: article
  color: { type: enum, value: green }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: image
        type: string
        format: matrix-asset-uri
        required: true
        default: null
        title: Image
        description: Select an image.
        confidence: evidenced
        evidence: user
        notes: Single (not array) Asset-Tree picker, restricted via matrixAssetTypes to `["image"]` -- the only confirmed-valid image type code (per this project's authoritative matrixAssetEnum, `_specAssumptions` ref 3 in card/document's own history). Resolved via info.fns.resolveUri and read the same way image-gallery's own resolveImage does. See assumption 1.
      - key: imagePosition
        type: string
        format: null
        required: false
        default: Right
        title: Image position
        description: Which side the image appears on.
        confidence: evidenced
        evidence: user
        notes: Two positions only (Left/Right), unlike video-embed's four (Top/Bottom/Left/Right) -- matches the mockup, which only shows a side-by-side layout. Same flex-direction/row-reverse layout mechanism as video-embed (see video-embed.spec.md assumption 3), simplified to the two positions actually needed here.
      - key: background
        type: string
        format: null
        required: false
        default: White
        title: Background
        description: Card background colour.
        confidence: evidenced
        evidence: user
        notes: Two values, Title Case, matching this project's enum-value convention (e.g. card's cardMode values). White uses `--clr-bg-default`; Gray uses `--clr-bg-shade` -- the same two background tokens `accordion`/`card` already use for default vs. shaded surfaces, not new tokens.
      - key: border
        type: boolean
        format: null
        required: false
        default: true
        title: Border
        description: Shows a border around the card.
        confidence: evidenced
        evidence: user
        notes: Boolean on/off toggle, matching the mockup's visible border by default. Uses the same border treatment as `card`'s own base `.card` rule (`--border-width-md` solid `--clr-border-subtle`).
      - key: title
        type: string
        format: null
        required: true
        default: ""
        title: Title
        description: null
        confidence: evidenced
        evidence: user
        notes: Free-text H2 heading, inline-editable. Replaces the old `linkAsset`-derived heading (ref 5) -- now independent of either button's destination, since a button can point at an external URL with no Matrix asset `name` to read.
      - key: primaryButton
        type: object
        format: null
        required: false
        default: null
        title: Primary button
        description: null
        confidence: evidenced
        evidence: user
        notes: Collapsible group (`ui:metadata.collapsedByDefault`), matching the same pattern `card`'s `visibilityOptions`/`componentCustomisation` already use. `text` (string, default "Read more") is the button label; `link` (`SquizLink`, restricted via matrixAssetTypes to `["pageStandard","pageContent","dataRecord"]`) is its destination -- an editor can either pick a page from the Asset Tree or type an external URL, both through the same SquizLink field (confirmed via `quick-exit`'s own `exitUrl` field, an unrestricted SquizLink used identically for either mode). Renders as the shared `.button` primitive (solid/primary). See ref 5.
      - key: secondaryButton
        type: object
        format: null
        required: false
        default: null
        title: Secondary button
        description: null
        confidence: evidenced
        evidence: user
        notes: Identical shape to `primaryButton`, except `text` defaults to `""` (blank) -- the button only renders once an editor fills in both `text` and `link` (see main.js's `renderButton()`), so it's invisible until deliberately configured. Renders as the shared `.button.button-secondary` primitive (outlined). See ref 5.
      - key: body
        type: FormattedText
        format: null
        required: false
        default: null
        title: Body
        description: Text shown below the heading.
        confidence: evidenced
        evidence: user
        notes: Inline-editable rich text, matching this project's established pattern for freely-authored body copy (accordion item content, callout body, document description) -- unlike title/href, there's no equivalent "asset attribute" for this, so it stays manually authored.
previews:
  default:
    functionData:
      main:
        inputData:
          type: file
          path: previews/default.data.json
_specAssumptions:
  - ref: 1
    subject: functions.main (resolveImage shape)
    assumed: |
      Reused image-gallery's own confirmed image-resolution logic: a resolved image asset's usable URL is read from `imageVariations.original.url` (SquizImage shape) first, falling back to a plain `url`/`urls[0]` (generic asset shape) if that's absent. This has not been independently re-confirmed for this component specifically, but reuses code/logic already exercised (see image-gallery.spec.md).
    alternatives: [Assume only the SquizImage shape, no generic fallback (rejected -- image-gallery's own experience shows a resolved asset isn't always guaranteed to be SquizImage-shaped, and the fallback costs nothing)]
    reason: Direct reuse of an already-built, same-project mechanism rather than inventing a new one for the same underlying problem (resolving a Squiz image asset to a usable `<img src>`).
    impact: If a real resolved image asset has neither shape, the image is simply omitted (graceful degradation, matching every other asset-resolving component in this project) rather than breaking the card.
  - ref: 2
    subject: functions.main.input.linkAsset (H2 heading and href both sourced from one field)
    assumed: There is exactly one link target for the whole card -- `linkAsset` -- and its resolved `name` doubles as the H2 heading text. There is no separate manually-typed heading field and no separate URL field.
    alternatives: [Separate manually-typed heading field, independent of the link target (rejected -- explicit user requirement: "user can select an asset for link, the asset page name display as H2... the same asset selected for the link, will be the read more link")]
    reason: Explicit, direct user requirement, unambiguous in the request.
    impact: If the resolved page's `name` isn't the desired heading wording, there's no way to override it short of renaming the linked page itself or (in a future revision) adding an optional heading-override field.
  - ref: 3
    subject: functions.main.input.image (matrixAssetTypes: ["image"])
    assumed: The Image field's Asset Tree picker is restricted to the single confirmed-valid code `"image"`.
    alternatives: [Add more codes defensively, the way document.spec.md's matrixAssetTypes list needed several document-format codes (rejected here -- "image" is a single, unambiguous Squiz asset type with no equivalent legacy/modern-format split the way Word/Excel/PowerPoint had, so there's no comparable gap to defend against)]
    reason: "image" is directly confirmed present in this project's authoritative matrixAssetEnum (the same source that resolved document's matrixAssetTypes gap this session).
    impact: Low risk of the same "wrong/incomplete type list" problem document hit, since there's no known second code for plain images the way there was for Word/Excel/PowerPoint documents. Still unconfirmed whether matrixAssetTypes enforces anything in Squiz's real Asset Tree UI at all for a *single* (non-array) field -- unlike the array-field case already confirmed non-enforcing for card/document, a single field is the pattern Squiz's own official docs example actually demonstrates, so this one has a real chance of working, just not yet live-tested for this component.
  - ref: 4
    subject: featured-content.css (.featured-content image position, this revision 0.1.1 -- fixes an inverted mapping introduced in 0.1.0)
    assumed: |
      `[data-position='Right']` now triggers `flex-direction: row-reverse`; the base rule (`flex-direction: row`, applying whenever `data-position='Left'`) is unchanged. Fixed a real bug in the initial build: `main.js`'s markup always emits `.featured-content__media` (the image) before `.featured-content__text` in DOM order -- with the base `flex-direction: row`, a DOM-first element renders on the *left*. 0.1.0 copied `video-embed`'s own position-flip CSS mechanism verbatim, including which value triggers `row-reverse` (`'Left'`) -- but `video-embed`'s field is `textPosition` (position of the *text*, with media also DOM-first), where `textPosition: 'Right'` correctly leaving the base `row` direction in place means text (DOM-last) lands on the right and media lands on the left -- consistent for that field's own semantics. This component's field is `imagePosition` (position of the *image*, not the text) with the identical DOM order -- so the same "which value gets row-reverse" mapping was semantically backwards here: `imagePosition: 'Right'` (the default) was rendering the image on the left, and `'Left'` was rendering it on the right, the exact inverse of the field's name.
    alternatives: [Reorder the DOM instead (media-last when imagePosition is "Right") -- rejected, changes reading/tab order per position the same way video-embed deliberately avoids, see video-embed.spec.md assumption 3; keep the field named `imagePosition` but redefine its values' meaning to match the old CSS (rejected -- the field name and its documented meaning are correct and match the mockup/manifest, the CSS was the actual bug]
    reason: Direct user report: "can you check image position when I select right, the image positioned on left."
    impact: `imagePosition: 'Right'` (the default, matching the mockup) now correctly renders the image on the right. The mobile (`max-width: 640px`) stacking override, which also referenced the reversed selector, was updated to match.
  - ref: 5
    subject: linkAsset replaced with title + primaryButton + secondaryButton (this revision 0.2.0)
    assumed: |
      The single `linkAsset` field (ref 2: one Asset-Tree pick supplying both the H2 heading text and the one "Read more" link's href) is removed entirely, replaced by three independent fields: `title` (free text, now the sole heading source), `primaryButton` (`{text, link}`, default text "Read more"), and `secondaryButton` (`{text, link}`, default text `""`, so it's blank/hidden until an editor fills it in). Each button's `link` is `type: SquizLink` rather than `format: matrix-asset-uri` -- SquizLink resolves to a plain `{text, url, target}` object (or bare URL string) directly at the input level, with no `fns.resolveUri()` round-trip needed (unlike `image`, which stays `format: matrix-asset-uri` since it needs the asset's own `imageVariations`, not just a URL) -- and, per this project's established `quick-exit`/`global-alert` SquizLink usage, supports an editor either picking an asset from the Tree or typing an external URL through the same field, satisfying "options to pick an asset from asset tree or provide an external URL" without a `oneOf` trick. Each button's own `link.text` is deliberately ignored in favour of the field's dedicated `text` -- ref 5's whole point is that button labels are independently editable, not derived from whatever the link picker itself carries.

      Both button groups are `ui:metadata.collapsedByDefault: true` objects, per explicit request, to avoid the manifest overwhelming editors with four extra fields (text + link, ×2) in the default expanded view.
    alternatives: [Keep linkAsset's dual role (heading + primary button) and only add a new secondaryButton field (rejected -- explicit user requirement that *both* buttons get independently editable text, and both need the asset-tree-or-external-URL capability, which linkAsset's matrix-asset-uri-only format doesn't support; keeping the heading tied to a link's resolved name would also break the moment that link points at an external URL with no Matrix name to read)]
    reason: Direct user request: "in Featured content component, I need to add another secondary button / also, both primary button and secondary button should a free editable text / in primary button text filed give it as Read more by default.. and secondary one leave it empty / also both should have options to pick an asset from asset tree or provide an external URL / make those options in collapsible way, so it won't take too much spacing and overwhelm user."
    impact: Editors must now type a Title explicitly (previously auto-derived from the linked page's name) -- a required field, replacing `linkAsset`'s own required-ness. Existing content relying on the old `linkAsset`-derived heading/link will need re-authoring once this ships, since the field no longer exists. `mockedUris`' `page-5002` entry and its mock file were removed (no longer exercised, since no field is `matrix-asset-uri`-formatted except `image`).
---

# Featured Content

## 1. Purpose
An image beside a heading, body text, and up to two buttons (primary, and an optional secondary). The heading is freely authored; each button has its own independently editable label and destination (an Asset-Tree-picked page or an external URL). The image comes from a separately selected image asset. Background colour (white/gray) and border (on/off) are independently configurable, and the image can sit on either side of the text.

## 2. Inputs
Single function (`main`), eight inputs.

Required:
- Image (`image`, `format: matrix-asset-uri`, restricted to image assets)
- Title (`title`, string) -- the H2 heading, free text

Optional:
- Image position (`imagePosition`, "Left" | "Right", default "Right")
- Background (`background`, "White" | "Gray", default "White")
- Border (`border`, boolean, default `true`)
- Primary button (`primaryButton`, collapsible `{text, link}`, `text` default "Read more") -- `link` is `SquizLink`, either an Asset-Tree page pick or an external URL
- Secondary button (`secondaryButton`, collapsible `{text, link}`, `text` default `""`) -- same shape as primaryButton; blank by default, so it stays hidden until an editor fills it in
- Body (`body`, FormattedText, inline-editable)

See assumption 5.

## 3. Structure and markup
```
div.featured-content [data-position={Left|Right}, data-background={White|Gray}, data-border={true|false}]
  div.featured-content__media
    img.featured-content__image [src, alt, loading=lazy]     (resolved `image` asset; omitted entirely if unresolvable)
  div.featured-content__text
    h2.featured-content__title            {title}  (omitted if title is blank)
    div.featured-content__body [data-sq-field="body"]   {body, rendered as raw HTML}  (omitted if empty)
    div.featured-content__actions                        (omitted entirely if neither button renders)
      a.button.featured-content__button [href]            primaryButton  (omitted unless both text and link are set)
      a.button.button-secondary.featured-content__button [href]   secondaryButton  (omitted unless both text and link are set)
```
DOM order is always media-then-text; `data-position` drives `flex-direction` in CSS for the visual left/right ordering (same mechanism `video-embed` uses for its own position options -- see `video-embed.spec.md` assumption 3 for the same reading-order trade-off, which applies identically here).

## 4. States and variants
- **Default (image right, white background, border on, both buttons set):** matches the provided screenshot. See `default` preview and `Default` story.
- **Image left:** `imagePosition: "Left"` -- image and text swap sides.
- **Gray background:** `background: "Gray"`.
- **No border:** `border: false`.
- **Primary button only:** `secondaryButton` left at its default blank text -- only the primary button renders. See `PrimaryButtonOnly` story.
- **Missing image:** `image` fails to resolve -- the media column is empty (no broken image), text column renders normally.
- **Neither button configured:** the whole `.featured-content__actions` wrapper is omitted, not an empty `<div>`. See `Unresolvable` story.
- Below 640px, image and text always stack vertically regardless of the configured position, matching `video-embed`'s own responsive behaviour.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | resolves `image` via `info.fns.resolveUri`; `primaryButton`/`secondaryButton`'s `link` fields resolve synchronously (SquizLink, no fns call needed) |
| static CSS | featured-content.css | imported via project `entry.js`, not referenced in manifest |
| preview default | previews/default.data.json + previews/mocks/image-5001.json | matches the provided screenshot |

No client-side JS file -- this component has no interactivity beyond native links.

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **Image resolution shape** (`imageVariations.original.url` vs. generic `url`) is reused from `image-gallery`'s own logic, not independently re-verified for this component. See `_specAssumptions` ref 1.
2. **Whether `matrixAssetTypes` actually restricts a single (non-array) `matrix-asset-uri`/`SquizLink` field in this project's real Squiz instance** has not been live-tested for this component specifically -- unlike the array-field case (confirmed non-enforcing for `card`/`document`), a single field matches Squiz's own official docs example, so it has a real chance of working here. See `_specAssumptions` ref 3.
3. **Whether a SquizLink field's Asset-Tree-pick mode genuinely coexists with free external-URL entry in the real Squiz editor UI**, as opposed to being two entirely separate field types that only look similar in the schema. Inferred from `quick-exit`'s own `exitUrl` field (an unrestricted SquizLink used for an external URL) and this project's SquizLink handling pattern (`resolveLink()`, reused verbatim here) -- not independently live-tested for a *restricted* (matrixAssetTypes-bearing) SquizLink field specifically.

## 7. Design tokens
- Card: `--radii-md` (corner radius), `--border-width-md` solid `--clr-border-subtle` (border, only when `border` is true), `--clr-bg-default`/`--clr-bg-shade` (White/Gray background)
- Text block: `--sp-2xl` padding, `--sp-md` internal gap
- Heading: `--type-h3-*` (an `<h2>` element styled at the h3 scale, matching the screenshot's visual weight -- see the note below)
- Body: `--type-body-default-*`, paragraph spacing `--sp-md`
- Buttons: the shared `.button` (primary)/`.button.button-secondary` (secondary) primitives from `src/css-components/buttons/buttons.css`, unmodified -- no component-local button styling. `.featured-content__actions` is a plain flex row, `--sp-md` gap, wrapping on narrow widths.
- The `640px` mobile breakpoint is a literal value inside `@media`, since CSS custom properties cannot be referenced inside a media feature condition (same constraint noted in `video-embed`/`quick-exit`'s specs)

**Heading tag vs. visual scale:** the heading is a semantic `<h2>` (per explicit user requirement), but styled at this project's `--type-h3-size` scale rather than a full page-level h1/h2 scale -- chosen to match the original mockup's actual visual weight (a modest bold heading, not a giant one). Semantic level and visual size are intentionally decoupled here, the same way `callout`'s heading is a semantic `<h3>` styled smaller than that scale would otherwise read in-page.

## 8. Accessibility
- The image has an `alt` attribute sourced from the resolved asset's own `alt`/`name` field; if the image doesn't resolve, no `<img>` is rendered at all (no broken-image icon or empty alt).
- The heading is a real `<h2>` -- confirm this component's placement in the page's own heading outline before using it (it assumes an `<h1>` exists above it on the page, the standard heading-level caveat already noted for `callout`/`video-embed`'s own headings).
- Each button's accessible name is now its own editor-authored `text` -- unlike the old single "Read more" link, editors are expected to write a clear label per button (e.g. "Register for this event") rather than relying on surrounding heading context, avoiding the ambiguous-link-text trade-off the previous revision noted.
- Focus on each button uses this project's standard `--outline-focus` ring, via the shared `.button` primitive.

## 9. Source evidence
- **Original mockup screenshot** (provided by the user, earlier revision): a white card with a border, image on the right, bold heading, two paragraphs of body text, and a bold "Read more" link with a trailing arrow. Confirmed the overall layout, heading/body stacking order, and default visual state.
- **This revision's screenshot** (provided by the user): a card with heading "Digital Futures 2026", two paragraphs of body text, and two buttons side by side -- a solid navy "Read more" and an outlined "Register for this event" -- confirming the two-button layout, their relative styling (primary/secondary), and that button text is real, varied copy (not a fixed label).
- **Direct user request, this revision:** "in Featured content component, I need to add another secondary button / also, both primary button and secondary button should a free editable text / in primary button text filed give it as Read more by default.. and secondary one leave it empty / also both should have options to pick an asset from asset tree or provide an external URL / make those options in collapsible way, so it won't take too much spacing and overwhelm user" -- drove every field in ref 5.
- **This project's `video-embed` component:** the image-position layout mechanism (flex-direction/row-reverse driven by a `data-*` attribute, DOM order fixed) is reused verbatim, simplified from four positions to two.
- **This project's `image-gallery` component:** the image-resolution logic (`imageVariations.original.url` with a generic-asset fallback) is reused verbatim.
- **This project's `card`/`global-alert`/`quick-exit` components:** the base card border/background tokens are reused from `card`; the shared `.button`/`.button-secondary` primitives (rather than a custom arrow-link) and the SquizLink `resolveLink()`/`targetAttrs()` pattern are reused verbatim from `global-alert`/`quick-exit`.
- **Icon research:** `article` verified present in the archived-but-authoritative 2,238-entry Material Icons enum (`z_old/vite-squiz-dxp/src/vite-squiz-dxp/schemas/component-icons.schema.json`), the same source used to verify icons for every other component in this project. Colour `green` chosen as it's not yet used by any other component's icon in this project (existing components use blue/purple/teal/orange/red).
