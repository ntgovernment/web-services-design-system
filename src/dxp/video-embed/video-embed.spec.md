---
name: video-embed
displayName: Video Embed
namespace: ntg
description: A YouTube or Vimeo video, with an optional heading and rich text positioned beside it.
_specVersion: 1
version: 0.1.2
type: edge
mainFunction: main
icon:
  id: smart_display
  color: { type: enum, value: orange }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: videoUrl
        type: string
        format: uri
        required: true
        default: null
        title: Video URL
        description: YouTube or Vimeo link.
        confidence: evidenced
        evidence: screenshot
        notes: Field label/placeholder/help text originally transcribed directly from the provided screenshot; shortened this revision to match the terser help-text convention adopted across this project (card/accordion/banner/document/image-gallery). Not inline-editable -- it's a URL/config field, not visible text content, matching the pattern used for exitUrl in quick-exit.
      - key: includeText
        type: string
        format: null
        required: false
        default: 'No'
        title: Include text
        description: Shows the heading and body text alongside the video.
        confidence: evidenced
        evidence: screenshot
        notes: Yes/No enum matches the screenshot's dropdown exactly (also consistent with accordion's publishItem convention for Yes/No fields elsewhere in this project). Default "No" was inferred (not visible in the screenshot which shows "Yes" already selected) -- chosen so a freshly-added instance renders as a plain video, the simpler of the two states.
      - key: textPosition
        type: string
        format: null
        required: false
        default: Right
        title: Text position
        description: Where the text appears relative to the video.
        confidence: evidenced
        evidence: screenshot
        notes: Top/Bottom/Left/Right options and the "Right" default transcribed directly from the screenshot's dropdown (Right is shown selected/highlighted).
      - key: heading
        type: string
        format: null
        required: false
        default: null
        title: Heading
        description: Short heading shown above the body text.
        confidence: evidenced
        evidence: user
        notes: Not in the requester's original three-field list; added after confirming directly that the bold heading shown in the screenshot's preview ("Text right") needs a source field. See assumption 1.
      - key: body
        type: FormattedText
        format: null
        required: false
        default: null
        title: Body
        description: Rich text content shown alongside the video.
        confidence: evidenced
        evidence: user
        notes: Companion to heading, confirmed as a rich-text (FormattedText) field rather than plain text, matching the paragraph shown in the screenshot and this project's established pattern for body content (callout, accordion item content).
previews:
  text-top:
    functionData:
      main:
        inputData:
          type: json
          data:
            videoUrl: https://www.youtube.com/watch?v=I0UdJDZnMhs
            includeText: 'Yes'
            textPosition: Top
            heading: Text top
            body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>'
  text-right:
    functionData:
      main:
        inputData:
          type: json
          data:
            videoUrl: https://www.youtube.com/watch?v=I0UdJDZnMhs
            includeText: 'Yes'
            textPosition: Right
            heading: Text right
            body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>'
  text-left:
    functionData:
      main:
        inputData:
          type: json
          data:
            videoUrl: https://www.youtube.com/watch?v=I0UdJDZnMhs
            includeText: 'Yes'
            textPosition: Left
            heading: Text left
            body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>'
  text-bottom:
    functionData:
      main:
        inputData:
          type: json
          data:
            videoUrl: https://www.youtube.com/watch?v=I0UdJDZnMhs
            includeText: 'Yes'
            textPosition: Bottom
            heading: Text bottom
            body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>'
  video-only:
    functionData:
      main:
        inputData:
          type: json
          data:
            videoUrl: https://www.youtube.com/watch?v=I0UdJDZnMhs
            includeText: 'No'
  vimeo:
    functionData:
      main:
        inputData:
          type: json
          data:
            videoUrl: https://vimeo.com/106097009
            includeText: 'Yes'
            textPosition: Right
            heading: Vimeo example
            body: '<p>This example uses a Vimeo link instead of YouTube.</p>'
  unavailable:
    functionData:
      main:
        inputData:
          type: json
          data:
            videoUrl: https://example.com/not-a-video
            includeText: 'Yes'
            textPosition: Right
            heading: Text right
            body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>'
_specAssumptions:
  - ref: 1
    subject: functions.main.input.heading / functions.main.input.body
    assumed: Two fields (plain-text heading + FormattedText body) beyond the three the requester listed, since the screenshot's preview shows a bold heading and a paragraph next to the video and neither Include text nor Text position can supply that content themselves.
    alternatives: [A single combined text field instead of separate heading/body; omit text content fields entirely and treat Include text/Text position as configuring layout for content supplied some other way]
    reason: Confirmed directly with requester -- asked whether the missing content source should be heading+body or a single field; heading+body (matching the screenshot's bold-title-plus-paragraph layout) was confirmed.
    impact: If wrong, the two-field split would need to collapse into one, or content would need to come from elsewhere entirely.
  - ref: 2
    subject: functions.main.input.videoUrl (platform support)
    assumed: URL parsing recognizes both YouTube (youtube.com/watch?v=, youtu.be/, youtube.com/embed/) and Vimeo (vimeo.com/ID, player.vimeo.com/video/ID) links, converting either into the correct embeddable iframe src. Any other URL falls back to a graceful "Video unavailable" message instead of a broken iframe.
    alternatives: [YouTube only, matching the screenshot's help text literally; generic passthrough -- drop whatever URL is given straight into an iframe src with no platform-specific parsing/validation]
    reason: Confirmed directly with requester. The screenshot's help text only mentions YouTube, but the field label says "YouTube or another platform" -- asked directly which platforms to actually support; YouTube + Vimeo (the two most common) was confirmed, each with real regex-based ID extraction rather than a generic passthrough.
    impact: A URL from a third platform (e.g. Wistia, Dailymotion) would render the "Video unavailable" fallback rather than embedding, since there is no generic passthrough mode.
  - ref: 3
    subject: markup (text position layout mechanism)
    assumed: A single flex container with the DOM order fixed (media, then text) and text-position values mapped to flex-direction (Right -> row, Left -> row-reverse, Bottom -> column, Top -> column-reverse), rather than reordering the DOM per position.
    alternatives: [Reorder the actual DOM/markup per position instead of using flex-direction reversal]
    reason: Standard, low-risk CSS technique for this exact "same content, different visual order" requirement -- avoids four different HTML branches for what is fundamentally one layout with a direction switch. Keyboard/screen-reader reading order stays as DOM order (media before text) regardless of visual position, which is a reasonable, common trade-off for this kind of layout control (matches how most design systems implement "image position" toggles).
    impact: Screen reader/keyboard tab order always encounters the video before the text, even when text is visually positioned above/left of it. If reading order needs to match visual order exactly per position, this would need actual DOM reordering instead.
  - ref: 4
    subject: markup (responsive behaviour on narrow viewports)
    assumed: All four text-position values collapse to a simple vertical stack (video then text) below 640px, regardless of the configured position.
    alternatives: [Preserve the configured position's relative order on narrow viewports too (e.g. Left/Top keep text visually first even when stacked)]
    reason: Not specified in the screenshot (which shows only a desktop-width preview) or by the requester; a straightforward, common responsive fallback -- side-by-side layouts rarely make sense on narrow screens regardless of which side was requested, so collapsing to one consistent stacked order was judged lower-risk than guessing whether directional intent should carry over to mobile.
    impact: If a specific mobile behaviour is expected (e.g. Left/Top should still show text before video when stacked), this would need a per-position mobile override instead of one blanket rule.
---

# Video Embed

## 1. Purpose
Embeds a YouTube or Vimeo video. Optionally shows a heading and rich text positioned to one side of, above, or below the video.

## 2. Inputs
Single function (`main`), flat input model.

Required:
- Video URL (string, format uri) -- a YouTube watch/share link or a Vimeo link

Optional:
- Include text ("Yes" | "No", default "No")
- Text position ("Top" | "Bottom" | "Left" | "Right", default "Right") -- only meaningful when Include text is "Yes"
- Heading (string, inline-editable)
- Body (FormattedText, inline-editable)

## 3. Structure and markup
```
div.video-embed [data-text-position={Top|Bottom|Left|Right}]
  div.video-embed__media
    -- when videoUrl parses as YouTube or Vimeo --
    iframe.video-embed__iframe [src, title, allow, allowfullscreen]
    -- otherwise --
    div.video-embed__unavailable
      p.video-embed__unavailable-title    "Video unavailable"
      p.video-embed__unavailable-message  "Enter a valid YouTube or Vimeo link."
  -- only when includeText is "Yes" and heading or body is set --
  div.video-embed__text
    h3.video-embed__heading    {heading}
    div.video-embed__body      {body, rendered as raw HTML}
```
DOM order is always media-then-text; `data-text-position` drives `flex-direction` in CSS to achieve the visual ordering per position -- see assumption 3.

## 4. States and variants
- **Text top (canonical/first story):** text above, video below. See `text-top` preview.
- **Text right (manifest default position):** video left, text right. See `text-right` preview -- matches the screenshot's primary example exactly.
- **Text left:** text left, video right. See `text-left` preview.
- **Text bottom:** video above, text below. See `text-bottom` preview.
- **Video only (Include text = No):** just the video, no text block at all. See `video-only` preview -- matches the screenshot's "Casuarina" example.
- **Vimeo:** demonstrates the second supported platform. See `vimeo` preview.
- **Unavailable:** an unrecognized URL renders the graceful fallback message instead of a broken iframe -- matches the "Video unavailable / This video is private" placeholder shown in the screenshot's own preview pane. See `unavailable` preview. Uses an intentionally-unparseable URL, not the two example videos below.
- Below 640px, all positions collapse to a simple vertical stack -- see assumption 4.

All example previews/stories other than `unavailable` use two real videos supplied directly by the requester: `https://www.youtube.com/watch?v=I0UdJDZnMhs` (YouTube) and `https://vimeo.com/106097009` (Vimeo), replacing the placeholder video IDs used during initial development.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | render logic; parses videoUrl into a YouTube/Vimeo embed src; escapes output via the shared `@ntgovernment/squiz-factory/utils/xss` helpers (`escURL` for the iframe `src`, `escHTML` elsewhere) -- migrated this revision from a local `esc()` helper, matching every other component in this project |
| static CSS | video-embed.css | imported via project entry.js, not referenced in manifest |
| preview text-right | previews/text-right.data.json | matches the screenshot's primary example |
| preview text-left | previews/text-left.data.json | |
| preview text-top | previews/text-top.data.json | |
| preview text-bottom | previews/text-bottom.data.json | |
| preview video-only | previews/video-only.data.json | matches the screenshot's "Casuarina" example |
| preview vimeo | previews/vimeo.data.json | |
| preview unavailable | previews/unavailable.data.json | matches the screenshot's "Video unavailable" placeholder |

No client-side JS file -- unlike accordion/quick-exit/image-gallery, this component has no interactivity beyond what the embedded YouTube/Vimeo iframe provides natively.

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
_None flagged as unconfirmed -- the two genuine gaps in the screenshot (what supplies the text content; how many platforms to support) were both confirmed directly with the requester before building. See the `_specAssumptions` entries in the frontmatter for the full record of each decision, including two lower-stakes layout-mechanism decisions (assumptions 3 and 4) made without a further question since they were reasonable, low-risk, and common-pattern choices rather than ambiguous requirements._

## 7. Design tokens
- Spacing: `var(--sp-lg)` (gap between media and text), `var(--sp-sm)` (internal text-block gap), `var(--sp-md)` (unavailable-message padding), `var(--sp-xs)` (body paragraph spacing)
- Radius: `var(--radii-md)` on the media container
- Colours: `var(--clr-bg-shade)` (media placeholder background), `var(--clr-text-muted)` (unavailable-state text), `var(--clr-text-default)` (heading/body text)
- Typography: `var(--type-font-family-default)`; heading uses `var(--type-h4-*)`; body uses the regular body variant `var(--type-body-default-*)`; the unavailable-state title uses the bold body variant `var(--type-body-default-bold-*)`; the unavailable-state message uses the small body variant `var(--type-body-sm-*)`
- Video aspect ratio (`16 / 9`) is a literal value -- standard widescreen video ratio, not a design-token concern
- The `640px` mobile breakpoint is a literal value inside `@media`, since CSS custom properties cannot be referenced inside a media feature condition (same constraint noted in quick-exit's spec)

## 8. Accessibility
- The embedded `<iframe>` has a descriptive `title` ("YouTube video player" / "Vimeo video player") so assistive technology can identify it.
- `allowfullscreen` is set so keyboard/AT users can access the platform's own fullscreen control inside the iframe.
- The unavailable-video fallback is plain text, not an empty/broken iframe, so screen reader users get an explicit, readable explanation rather than nothing.
- Heading is a semantic `<h3>` (assumes the component is embedded under an `<h2>` section -- confirm heading level in context of use, same caveat noted for callout).
- Reading/tab order is always media-then-text regardless of visual `text-position` -- see assumption 3 for the trade-off.

## 9. Source evidence
- **Screenshot** (user-provided, no external reference URL available): showed a content-editor field panel (Video URL text input with placeholder/help text, Include text dropdown, Text position dropdown with all four options visible) and two live preview examples -- a "Text right" example (video + bold heading + paragraph) and a "Casuarina" example (heading followed by a bare video embed, no text). The field labels, placeholder, help text, dropdown options, and the "Video unavailable / This video is private" placeholder state were all transcribed directly from this screenshot.
- **User decisions (asked directly, confirmed before building):**
  1. Text content comes from two new fields -- Heading (plain text) and Body (FormattedText) -- not present in the original three-field request but required for the screenshot's preview to make sense.
  2. Platform support is YouTube + Vimeo, each with real URL parsing, rather than YouTube-only (per the help text) or a generic no-parsing passthrough (per the field label's "YouTube or another platform" wording).
- **Icon research:** `smart_display` verified present in the archived-but-authoritative 2,238-entry Material Icons enum (`z_old/vite-squiz-dxp/src/vite-squiz-dxp/schemas/component-icons.schema.json`), the same source used to verify icons for every other component in this project.
