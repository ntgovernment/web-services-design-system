---
name: callout
displayName: Callout
namespace: ntg
description: A callout box with a left accent border, for highlighting tips, notes, and important content.
_specVersion: 1
version: 0.1.5
type: edge
mainFunction: main
icon:
  id: info
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: body
        type: FormattedText
        format: null
        required: false
        default: 'Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.'
        title: Body
        description: Callout body content.
        confidence: evidenced
        evidence: user
        notes: |
          Reference implementation accepts a React.ReactNode `children` prop; the edge runtime has no ReactNode equivalent, so this is mapped to the DXP FormattedText type (raw rich-text HTML), which supports the same paragraph/list markup shown in the reference's "Rich Content" story. See assumption 1.

          Revision 0.1.13: `title` removed entirely (was a required string, rendered as an `<h3>`), per direct user request -- "callout component behaviour should be changed. no need a title.. just keep FormattedText body area." `body` also moved from required to optional in the same revision -- "no need to make it mandatory." See assumption 3.
previews:
  default:
    functionData:
      main:
        inputData:
          type: json
          data:
            body: 'Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.'
  rich-content:
    functionData:
      main:
        inputData:
          type: json
          data:
            body: '<p>Follow these steps to get started with the NTG Design System:</p><ol><li>Install the package using npm or yarn</li><li>Import the theme CSS in your application</li><li>Import components as needed</li><li>Refer to the documentation for component APIs</li></ol><p><strong>Note:</strong> Callout is a text-only component and does not support icons.</p>'
  long-content:
    functionData:
      main:
        inputData:
          type: json
          data:
            body: 'The NTG Design System is committed to providing accessible components that meet WCAG 2.1 AA standards. All components include proper ARIA attributes, keyboard navigation support, and semantic HTML. We test with screen readers and ensure high contrast mode compatibility. When using callouts, ensure that the information is also conveyed through text and not color alone. This helps users with visual impairments or color blindness understand the content.'
  short-content:
    functionData:
      main:
        inputData:
          type: json
          data:
            body: This is a brief callout with minimal content.
_specAssumptions:
  - ref: 1
    subject: functions.main.input.body
    assumed: type FormattedText (raw rich-text HTML string)
    alternatives: [Plain string with format multi-line]
    reason: The reference component renders arbitrary React children including <p>, <ol>/<li>, and <strong>. FormattedText is the DXP type built for exactly this shape (WYSIWYG-produced HTML), and content editors get a rich text editor rather than a plain textarea.
    impact: If wrong, content editors would only be able to enter plain text (no bold/lists) without hand-writing HTML.
  - ref: 2
    subject: css tokens
    assumed: Reference tokens (--clr-surface-default, --clr-stroke-strong, --clr-text-body, --type-font-default, --type-desktop-h5-*) mapped to this project's equivalent tokens (--clr-bg-default, --clr-border-strong-01, --clr-text-default, --type-font-family-default, --type-desktop-h5-*)
    alternatives: [Leave the reference's literal fallback hex values in place]
    reason: The reference repo is a separate design system with its own token names; this project's token set uses different names for equivalent values. Verified --clr-border-strong-01 resolves to the same navy (#1f1f5f) as the reference's --clr-stroke-strong fallback, and --border-width-xxl resolves to the reference's 8px border width.
    impact: If wrong, colours/spacing would drift slightly from the reference; low risk since values were confirmed to match before substitution.
  - ref: 3
    subject: functions.main.input (title removed; body made optional, this revision 0.1.13)
    assumed: |
      Direct user request: "callout component behaviour should be changed. no need a title.. just keep FormattedText body area. no need to make it mandatory." `title` (string, required, rendered as `<h3 class="callout__title">`) removed from the manifest, `main.js`, and CSS entirely -- not hidden behind a toggle, not made optional, gone. `body` (FormattedText) moved from `required: ["title", "body"]` to `required: []`, so an editor can leave the callout empty; `main.js` defaults it to `''` rather than the old Lorem-ipsum fallback text, so a genuinely empty body renders an empty `.callout__body` div rather than placeholder copy.

      The `.callout__header`/`.callout__text` wrapper divs (which existed only to group the title and body together) were removed as dead markup once title was gone -- `.callout__body` now sits directly inside `.callout__content`. The corresponding `.callout__header`/`.callout__text`/`.callout__title` CSS rules were deleted; this also removes this component's use of the `--type-desktop-h5-*` tokens noted in assumption 2 (broken/undefined token names, per the same finding already fixed in `card.css` -- moot here since the title that used them is gone, not fixed in place).
    alternatives: [Keep title as an optional field rather than removing it outright (rejected -- user said "no need a title", not "make title optional"); Keep the header/text wrapper divs in the markup for structural stability even with only one child (rejected -- dead wrapper markup with no purpose once title is gone)]
    reason: Direct, explicit user request naming both changes (drop title, make body optional) in the same message.
    impact: Breaking change for any existing callout content relying on `title` -- that value is no longer read or rendered. `body`'s default text is unchanged, so existing content that only ever set `body` (never customised `title`) renders identically. An editor can now publish a callout with a blank body, rendering as an empty bordered box with no fallback text -- acceptable per explicit "no need to make it mandatory" instruction, not treated as an error state.
---

# Callout

## 1. Purpose
An informational callout for highlighting tips, notes, and important content, distinguished visually by a prominent left accent border. Text-only -- does not use or require icons, and has no separate heading field (see assumption 3).

## 2. Inputs
Single function (`main`), flat input model, one field.

- Body (FormattedText, optional, default: Lorem-ipsum placeholder text) -- rich HTML content (paragraphs, bold, lists). Not required -- a blank body renders an empty bordered box, not an error. See assumption 3.

## 3. Structure and markup
```
div.callout
  div.callout__border          (empty; the accent is rendered via the parent's border-left)
  div.callout__content
    div.callout__body          {body, rendered as raw HTML}
```

## 4. States and variants
- **Basic:** short plain-text body. See `default` preview.
- **Rich content:** body with paragraphs, an ordered list, and bold text. See `rich-content` preview.
- **Long content:** a long single paragraph, to verify wrapping/readability. See `long-content` preview.
- **Short content:** minimal one-line body. See `short-content` preview.
- **Empty:** `body` omitted or blank -- renders the bordered box with an empty `.callout__body`, no fallback text. Not covered by a dedicated preview.
- No colour/severity variants (info/warning/success/error) exist in the reference component -- only the one visual treatment shown above.
- No icon support, by design (confirmed in the reference component's own documentation).
- No title/heading field -- removed this revision (0.1.13); see assumption 3.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (main) | main.js | render logic for HTML output |
| static CSS | callout.css | imported via project entry.js, not referenced in manifest |
| preview default | previews/default.data.json | basic short callout |
| preview rich-content | previews/rich-content.data.json | paragraphs + ordered list + bold |
| preview long-content | previews/long-content.data.json | long single paragraph |
| preview short-content | previews/short-content.data.json | minimal one-line body |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. **`body` input type** -- assumed `FormattedText` (raw rich-text HTML) rather than a plain string.
   _Evidence:_ reference component renders arbitrary rich children (paragraphs, lists, bold text) in its "Rich Content" story.
   _Default chosen:_ FormattedText. _Impact if wrong:_ content editors would lose the ability to add bold text/lists without hand-authoring HTML.
2. **Design token substitutions** -- assumed this project's nearest-equivalent tokens for colour/spacing/typography, since the reference repo uses a different (though related) token set.
   _Evidence:_ reference CSS fallback hex/px values matched this project's `--clr-border-strong-01` and `--border-width-xxl` exactly on inspection.
   _Default chosen:_ substitute this project's tokens throughout. _Impact if wrong:_ minor visual drift; considered low risk given the confirmed value match.

## 7. Design tokens
- Background: `var(--clr-bg-default)`
- Left accent border: `var(--border-width-xxl)` solid `var(--clr-border-strong-01)`
- Body text colour: `var(--clr-text-default)`
- Font family: `var(--type-font-family-default)`
- Body typography: `var(--type-desktop-body-default-size)`, `var(--type-desktop-body-default-weight)`, `var(--type-desktop-body-default-lh)`, `var(--type-desktop-body-default-ls)`
- Spacing: `var(--sp-xl)` (content padding); list/paragraph internal spacing per §3's markup (`var(--sp-xs)`/`var(--sp-xxs)`/`var(--sp-lg)`)
- No hardcoded hex/rgb/px values remain, except the `forced-colors` high-contrast override below, which intentionally uses the system's `currentColor`-driven default border (no design token applies in forced-colors mode).
- The title's `--type-desktop-h5-*` typography tokens (assumption 2) no longer apply -- removed along with the title field itself, this revision (0.1.13, assumption 3).

## 8. Accessibility
- Body content is inserted as-is from the `FormattedText` input; authors are responsible for producing valid, accessible HTML via the Matrix WYSIWYG editor. With no heading of its own, a callout relies entirely on surrounding page structure/context for its accessible name -- there is nothing this component itself renders as a landmark or heading.
- `@media (forced-colors: active)` adds a full `2px solid` border so the callout remains visible in Windows High Contrast Mode, matching the reference implementation.
- Per the reference component's own accessibility note (used verbatim in the `long-content` preview): information should also be conveyed through text and not colour alone.

## 9. Source evidence
- **Reference Storybook docs** (user-provided URL): `https://ntgovernment.github.io/ntg-design-system/?path=/docs/components-callout--docs` -- confirmed the component exists and is documented as "Components/Callout".
- **Reference source repository** (`ntgovernment/ntg-design-system`, fetched directly): `src/components/callout/Callout.tsx`, `callout.css`, and `Callout.stories.tsx` -- authoritative and complete; the full markup structure, CSS, and four example states (Basic, Rich Content, Long Content, Short Content) were recovered directly from source, not inferred from a screenshot. Where the reference's React/token specifics didn't carry over 1:1 to this project's edge runtime/token set, see §6 (not because data was absent, but because a direct port wasn't possible).
- **Title removal, body made optional (direct user request, this revision, 0.1.13):** "callout component behaviour should be changed. no need a title.. just keep FormattedText body area. no need to make it mandatory." Diverges from the reference `Callout.tsx` (which does render a heading), by explicit instruction rather than further reference-fidelity work. See assumption 3.
