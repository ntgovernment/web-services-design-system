---
name: banner
displayName: Banner
namespace: ntg
description: Large page-header banner for home and landing pages, with title, description, CTA, breadcrumbs, and a links panel.
_specVersion: 1
version: 0.6.12
type: edge
mainFunction: main
icon:
  id: wallpaper
  color: { type: enum, value: blue }
_specStatus: reviewed
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: variant
        type: string
        format: null
        required: false
        default: primary
        enum: [primary, secondary]
        title: Variant
        description: "'Primary' is dark; 'secondary' is light with a divider."
        confidence: evidenced
        evidence: legacy-export
        notes: Maps to the legacy `intro-background` select field (Homepage -> bg-ntg-background-purple-light/home = primary; Landing page -> bg-ntg-background-alt = secondary). Invalid values normalise to primary.
      - key: title
        type: string
        format: null
        required: true
        default: Page title
        title: Title
        description: Main heading.
        confidence: evidenced
        evidence: legacy-export
        notes: Maps to legacy `intro-title` (which itself defaulted to the page's own name via %globals_asset_name%; this component takes the value as given rather than re-deriving a page-name default). Inline-editable in the manifest (`ui:metadata.inlineEditable`), matching this project's `callout`/`in-page-alert`/`accordion` convention for plain visible-text fields.
      - key: description
        type: string
        format: null
        required: false
        default: Optional short description of the page goal
        title: Description
        description: Short text below the title.
        confidence: evidenced
        evidence: legacy-export
        notes: Maps to legacy `intro-text` (a multi-line field). Rendered only when non-empty. Inline-editable in the manifest (`ui:metadata.inlineEditable`).
      - key: descriptionLink
        type: SquizLink
        format: null
        required: false
        default: null
        title: Description link
        description: Inline link at the end of the description. Blank hides it.
        confidence: evidenced
        evidence: user
        notes: |
          Maps to legacy `intro-textLinkWording`/`intro-textLink`. Distinct from the CTA button below -- this renders as an underlined inline link inside the description text itself, not a separate button. Revision 0.6.18: replaced the previous `descriptionLinkText`/`descriptionLinkHref` plain-string pair with a single `SquizLink` field, resolved via `resolveLink()` (same shape/handling as `global-alert`/`card`'s own `resolveLink()`) -- an editor can now pick a link from the Asset Tree or type a URL manually, in one field, rather than a separate free-text label plus plain-URL pair with no asset-resolution step. See assumption 13.
      - key: cta
        type: SquizLink
        format: null
        required: false
        default: null
        title: Call to action button
        description: Blank hides the button.
        confidence: evidenced
        evidence: user
        notes: |
          Maps to legacy `intro-btnText`/`intro-btnLinkInternal`/`intro-btnLinkExternal`. Available on both variants -- see assumption 2 for why this does not follow the legacy field's own "only for landing pages" label. Revision 0.6.18: replaced the previous `ctaText`/`ctaHref` plain-string pair with a single `SquizLink` field (same mechanism as `descriptionLink` above and `card`'s own `viewAllButton`) -- an editor can pick the destination from the Asset Tree or type a URL manually, with the link's own text used as the button label. The previous text-but-no-href "renders as a non-navigating `<button>`" fallback state no longer exists -- a `SquizLink` with no resolvable `url` is treated as entirely unset, so the button is simply omitted rather than rendered as a `<button type="button">`. See assumption 13.

          Revision 0.6.21: the literal `default: {text: "Call to action", url: "#"}` was removed entirely, matching `card`'s own default-less `viewAllButton` exactly -- a manifest default on a `SquizLink` field was found to collide with the real Matrix asset picker's saved value, causing an ambiguous oneOf match on save. See assumption 16.
      - key: ctaVariant
        type: string
        format: null
        required: false
        default: secondary
        enum: [primary, secondary, tertiary]
        title: CTA style
        description: Button style.
        confidence: evidenced
        evidence: inference
        notes: Not present in the legacy export (the legacy button had one fixed style). Kept as an existing, already-shipped input; values now map to this project's real `.button`/`.button-secondary`/`.button-tertiary` CSS primitive (see assumption 3), not the previous implementation's non-existent Bootstrap `.btn-*` classes.
      - key: secondaryCta
        type: SquizLink
        format: null
        required: false
        default: null
        title: Second call to action button
        description: Blank hides it. Only shown alongside the first CTA when there's no links panel.
        confidence: evidenced
        evidence: user
        notes: New this revision (0.6.22), direct user request with a reference screenshot (a "Digital Futures Strategy" page: a solid "Download the strategy (PDF)" button above an outlined "Download the summary (PDF)" button, both stacked full-width in the aside column, no links panel). Same `SquizLink` mechanism as `cta` -- Asset Tree pick or manual `{text, url}` entry -- resolved via the same `resolveLink()`. No manifest `default`, matching `cta`'s own no-default fix (assumption 16) -- a default here would risk the same real Matrix asset-picker collision. Only rendered in the CTA-aside slot (`renderCtaAside`), alongside `cta`; has no inline-under-description slot the way `cta` does when a links panel is present. See assumption 17.
      - key: secondaryCtaVariant
        type: string
        format: null
        required: false
        default: secondary
        enum: [primary, secondary, tertiary]
        title: Second CTA style
        description: Button style.
        confidence: evidenced
        evidence: user
        notes: New this revision (0.6.22), independent style selection for `secondaryCta`, mirroring `ctaVariant` exactly (same enum, same default, same `.button`/`.button-secondary`/`.button-tertiary` mapping). The reference screenshot's two buttons are `primary` (solid) then `secondary` (outlined) -- editors set `ctaVariant: primary` explicitly to match that combination, since `ctaVariant`'s own default (`secondary`) is unchanged from before this revision, to avoid altering the appearance of any existing single-CTA banner. See assumption 17.
      - key: linksHeading
        type: string
        format: null
        required: false
        default: Popular
        enum: [Popular, Featured, Related]
        title: Links heading
        description: Heading for the links panel. Omit to hide it.
        confidence: evidenced
        evidence: legacy-export
        notes: Maps exactly to legacy `intro-popularTitle`'s select options (Popular/Featured/Related), including its documented "Rules of use" wording.
      - key: links
        type: array
        format: null
        required: false
        default: []
        title: Links
        description: Links panel items (up to 10). Boxed pills on primary, a list on secondary.
        confidence: evidenced
        evidence: user
        notes: |
          Maps to legacy `intro-popularLinks` (a related-asset field, max_selections 10). The legacy template rendered these identically on both variants (a plain `<ul>` list); the pill-vs-vertical-link visual split is a later redesign -- see assumption 4.

          Revision 0.6.18: each item's previous `label`/`href` plain-string pair (no asset-resolution step) replaced with a single `link` field of `type: SquizLink` -- same mechanism as `cta`/`descriptionLink` above, giving each link an Asset Tree pick or a manual URL in one field. Items whose `link` doesn't resolve (unset, or an object with no `url`) are skipped entirely via `resolveLink()` + `.filter(Boolean)`, rather than rendering an empty/broken link -- see assumption 13.

          Revision 0.6.20: `links.items` flattened from `{type: object, properties: {link: {type: SquizLink}}}` to `{type: SquizLink}` directly -- an array of SquizLink values, not `{link: SquizLink}` wrapper objects -- matching `footer`'s own proven array-of-SquizLink pattern. See assumption 15 (this alone did not fix the real issue).

          Revision 0.6.21: the literal `default` array (4 placeholder `{text, url}` items) was removed entirely, matching `card`'s own default-less `viewAllButton` exactly -- a manifest default on a `SquizLink`-typed field was found to collide with the real Matrix asset picker's saved value, causing an ambiguous oneOf match on save. See assumption 16.
      - key: breadcrumbs
        type: array
        format: null
        required: false
        default: []
        title: Breadcrumbs
        description: Full breadcrumb trail. Mark the last item isCurrent. Overrides the label/href shortcut.
        confidence: unconfirmed
        evidence: screenshot
        notes: Visible in every provided screenshot, but no corresponding metadata field exists anywhere in the legacy Hero Banner export -- see assumption 5. Takes precedence over label/href shortcut fields below. Each item's `label` is inline-editable in the manifest (`ui:metadata.inlineEditable`); `href`/`isCurrent` are not.
      - key: label
        type: string
        format: null
        required: false
        default: ""
        title: Breadcrumb label
        description: Shortcut for a simple 2-crumb trail (e.g. 'Home'). Ignored if breadcrumbs is set.
        confidence: unconfirmed
        evidence: inference
        notes: Same unconfirmed status as `breadcrumbs` -- see assumption 5. Used only when the breadcrumbs array is empty and href is also provided. Inline-editable in the manifest (`ui:metadata.inlineEditable`) -- the `href` shortcut field is not.
      - key: href
        type: string
        format: null
        required: false
        default: ""
        title: Breadcrumb URL
        description: URL for the breadcrumb label shortcut.
        confidence: unconfirmed
        evidence: inference
        notes: Same unconfirmed status as `breadcrumbs` -- see assumption 5. Used with label to auto-add a second "Current page" item.
      - key: visibilityOptions
        type: object
        format: null
        required: false
        default: null
        title: Visibility options
        description: Show or hide the call to action button and the decorative SVG logo.
        confidence: evidenced
        evidence: user
        notes: |
          A collapsed-by-default group (`ui:metadata.collapsedByDefault: true`), matching the pattern established by `card`'s `visibilityOptions` -- object type, group-level description, no per-field help text on the booleans inside. Contains `showCta` (default `true`, this revision) and `showDecorative` (default `true`, maps to legacy `intro-watermark`; was previously a flat top-level field, moved into this group this revision -- see assumption 12). `main.js` destructures both out of `input.visibilityOptions` (defaulting to `{}` if the group itself is absent) rather than flat top-level fields. `showDecorative` remains a fully independent toggle on both variants, NOT auto-tied to popular-links presence -- see assumption 6. `showCta` is likewise independent of the links panel: when there's no links panel, hiding the CTA leaves the aside column empty entirely rather than falling back to any other content.
previews:
  primary:
    functionData:
      main:
        inputData:
          type: file
          path: previews/primary.data.json
  secondary:
    functionData:
      main:
        inputData:
          type: file
          path: previews/secondary.data.json
  complete:
    functionData:
      main:
        inputData:
          type: file
          path: previews/complete.data.json
  primary-featured:
    functionData:
      main:
        inputData:
          type: file
          path: previews/primary-featured.data.json
  primary-related:
    functionData:
      main:
        inputData:
          type: file
          path: previews/primary-related.data.json
  secondary-featured:
    functionData:
      main:
        inputData:
          type: file
          path: previews/secondary-featured.data.json
  without-decorative:
    functionData:
      main:
        inputData:
          type: file
          path: previews/without-decorative.data.json
  with-description-link:
    functionData:
      main:
        inputData:
          type: file
          path: previews/with-description-link.data.json
  minimal:
    functionData:
      main:
        inputData:
          type: file
          path: previews/minimal.data.json
  with-cta:
    functionData:
      main:
        inputData:
          type: file
          path: previews/with-cta.data.json
  without-cta:
    functionData:
      main:
        inputData:
          type: file
          path: previews/without-cta.data.json
  with-manual-links:
    functionData:
      main:
        inputData:
          type: file
          path: previews/with-manual-links.data.json
  two-cta-buttons:
    functionData:
      main:
        inputData:
          type: file
          path: previews/two-cta-buttons.data.json
_specAssumptions:
  - ref: 1
    subject: functions.main.input.descriptionLinkHref / ctaHref (asset-link fields collapsed to plain strings)
    assumed: The legacy `intro-textLink`, `intro-btnLinkInternal`, and `intro-popularLinks` fields are all Matrix related-asset pickers (resolving to an internal asset's URL); this edge component has no asset-resolution step (unlike e.g. this project's `card`/`image-gallery` components, which call `info.fns.resolveUri`), so all three are modelled as plain URL strings supplied directly by the content author or an upstream integration.
    alternatives: [Add an edge resolution step using info.fns.resolveUri/resolveMatrixAssetById for these fields, matching the card/image-gallery components' pattern]
    reason: The existing (pre-rebuild) banner component already took plain URL strings for ctaHref and breadcrumb hrefs with no resolution step, and the user's brief did not ask for asset-picker resolution to be added.
    impact: If these should actually resolve Matrix asset references rather than accept raw URLs, links will break when given an asset ID/URI instead of a URL -- a contained, well-understood change (mirroring card's resolveUri pattern) if confirmed needed later.
  - ref: 2
    subject: functions.main.input.ctaText (availability on the primary variant)
    assumed: The CTA button is available on both variant values (primary and secondary) with no visibility restriction.
    alternatives: [Hide the CTA entirely when variant is primary, matching the legacy metadata section's literal label "Button link - only for landing pages (optional)"]
    reason: Every provided screenshot shows a CTA button on the primary (dark/homepage) variant. Explicitly confirmed with the user, who chose to keep current behaviour (CTA available on both variants) over the legacy label's implication.
    impact: None if the screenshots are the current authority (they are, per user confirmation); if the legacy label was in fact the deliberate rule for the destination site, homepage banners with a CTA configured would show one where the legacy site would have suppressed it.
  - ref: 3
    subject: functions.main.input.ctaVariant (button CSS primitive)
    assumed: ctaVariant values (primary/secondary/tertiary) map to this project's real shared button primitive -- `.button` (bare, default/primary), `.button.button-secondary`, `.button.button-tertiary` -- defined in `src/css-components/buttons.css` and loaded project-wide via `entry.js`.
    alternatives: [Keep the previous implementation's Bootstrap-style `.btn`/`.btn-primary`/`.btn-secondary`/`.btn-tertiary` classes]
    reason: Directly inspecting `src/css-components/buttons.css` (imported first in `entry.js`) shows this project ships its own `.button`/`.button-secondary`/`.button-tertiary` primitive built on this project's design tokens. No `.btn`/`.btn-*` Bootstrap classes exist anywhere in this project's CSS -- the previous banner implementation referenced classes that were never actually defined, so its buttons were unstyled in practice.
    impact: This is a bug fix, not a behaviour change from the user's perspective -- CTA and pill-link buttons now actually render with the project's real button styling instead of silently falling back to unstyled anchors/buttons.
  - ref: 4
    subject: functions.main.input.links (visual treatment: pill vs. vertical list)
    assumed: Popular/Featured/Related links render as boxed pill-style links (built on the `.button-secondary` primitive) on the primary variant, and as a plain vertical text-link list on the secondary variant.
    alternatives: [Render an unstyled `<ul><li><a>` list identically on both variants, matching the legacy Hero Banner template's actual (pre-redesign) markup]
    reason: The legacy template's `<ul class="list-unstyled">` markup renders links identically on both variants -- there is no variant-conditional styling for this list anywhere in the legacy export. Every provided screenshot, however, clearly shows two distinct treatments (boxed pills on the dark banner, plain links on the light banner), and this was already the existing (pre-rebuild) component's behaviour. Screenshots and existing shipped behaviour take precedence over the legacy export's markup here, since the legacy export predates this visual redesign.
    impact: None expected -- this preserves the already-correct, already-shipped visual behaviour; flagged here only because the legacy export's own markup would suggest otherwise if read in isolation.
  - ref: 5
    subject: functions.main.input.breadcrumbs / label / href
    assumed: Breadcrumbs are a component input (either a full `breadcrumbs` array or a `label`/`href` shortcut), rendered as a `<nav aria-label="Breadcrumb">` trail above the title.
    alternatives: [Breadcrumbs are rendered by a separate, site-wide global component/keyword outside the Hero Banner container template entirely, and this component should not accept breadcrumb input at all]
    reason: No breadcrumb metadata field or markup appears anywhere in the legacy Hero Banner container template export -- the entire breadcrumb trail visible in every screenshot must come from something outside this particular export (a shared layout element, most likely). This was already the existing (pre-rebuild) component's behaviour, and every screenshot shows breadcrumbs directly inside the banner region, so it is kept as-is rather than removed.
    impact: If breadcrumbs are genuinely rendered by a separate global component in the real site, this input is redundant (harmless -- simply unused) rather than wrong; if a real page actually needs the banner itself to own breadcrumb rendering (e.g. for pages outside that global layout), the current behaviour is correct as evidenced by the screenshots.
  - ref: 6
    subject: functions.main.input.showDecorative (independence from links)
    assumed: showDecorative is a fully independent toggle, on both variants, unrelated to whether links/linksHeading are populated.
    alternatives: [Only show the decorative graphic when links are also present, matching the legacy template's actual keyword logic for `intro-watermark`]
    reason: The legacy `intro-watermark` field's own friendly-name text says the watermark "will remain hidden" when popular links are present, but the legacy template's actual keyword logic does the opposite -- it only ever shows the watermark when `intro-watermark = yes` AND popular links ARE present, contradicting the field's own documentation. Explicitly confirmed with the user, who chose to keep the existing independent-toggle behaviour over adopting either reading of the legacy logic.
    impact: None -- explicit user decision. Noted for the record in case the destination site's actual behaviour turns out to matter later.
  - ref: 7
    subject: (component-wide) decorative graphic's exact visual form
    assumed: "PARTIALLY RESOLVED, one open question -- the decorative graphic is the real NTG logo mono mark (an inline SVG, group id `logo-ntg-mono`, group `opacity=\"0.5\"`, path `fill=\"#ababab\"`), supplied directly by the user and embedded verbatim in `main.js` (`NTG_LOGO_SVG`), sized/positioned via `.banner__decorative-logo` in `banner.css`. Sized by *height* (340px, width:auto) rather than the reference's own *width*-based 468px -- logo-ntg-mono's viewBox is nearly square (284.757x287.367), unlike the reference's much wider/shorter Desert Rose asset (468x298), so matching the reference's width literal would have rendered logo-ntg-mono far taller than intended and visually dominated the banner. Positioned `top: -20px; right: 20px` -- bled off the top edge (per user screenshot feedback: should read as a large, partially-cropped background texture, not a small self-contained icon) but NOT off the right edge, since more-negative right offsets/larger sizes tried first (468px height, then 380px) visibly overlapped the rightmost pill-link. An additional `opacity: 0.4` was added on top of the SVG's own baked-in 0.5 (effective ~0.2) after the user shared a screenshot of the real production site (corrections.nt.gov.au) showing this graphic far fainter than a flat 0.5 renders. Same asset on both variants."
    alternatives: [Use the "Desert Rose" SVG shape found in the reference Banner.css instead -- a different, non-square path (468x298 primary / 468x346 secondary) using the identical fill/opacity convention (#ABABAB, 0.5) but visually a different flower/petal shape than logo-ntg-mono]
    reason: An earlier draft approximated the decorative treatment with CSS-only gradients, since the legacy Squiz export only referenced the watermark as an opaque, unresolvable include. The user then directly supplied the logo-ntg-mono SVG with an explicit instruction ("in banner it should have ntg logo svg"). Later, the user supplied the actual reference Banner.css from the live design-system site, which uses a *different* SVG ("Desert Rose") for this exact decorative slot, sharing the same fill/opacity convention but a different shape. This spec keeps logo-ntg-mono per the explicit direct instruction rather than silently swapping assets, but the discrepancy is real and unresolved. Separately, a screenshot of corrections.nt.gov.au (a real, live production page using this component) directly confirmed the `descriptionLinkText`/`descriptionLinkHref` inline-link feature is genuinely used in production ("Find out more about us"), and evidenced the opacity correction above.
    impact: Low visual risk either way on the shape question -- both are grey/50%-opacity brand-style watermarks in the same position/role. If "Desert Rose" is in fact the correct/intended asset for Banner specifically, swapping `NTG_LOGO_SVG` for it in `main.js` is a contained, single-constant change once confirmed. The opacity correction is evidence-based (real production page), not a guess.
  - ref: 8
    subject: functions.main / banner.css (.banner__container max-width and padding; .banner__links width)
    assumed: "`.banner__container` uses `max-width: 1168px` (a literal, no matching design token) and `--sp-md` (16px) horizontal padding, matching the reference React implementation's `Banner.css` exactly. `.banner__links` uses `width: 465px` -- the reference's own literal is `449px`, but measuring actual rendered pill widths in this project's Storybook (Lato loaded, confirmed via `document.fonts.check`) showed \"Find a Motor Vehicle Registry (MVR)\" + gap + \"Government priorities\" at 450.6px against a 449px column -- 1.6px over, enough sub-pixel/font-rendering variance to tip the intended 2-per-row pill wrap into 3 rows. Bumped to 465px for headroom; still visually identical to the reference's proportions."
    alternatives: [Use this project's --content-max-width-xl token (1472px) as originally implemented, before the reference CSS was available, Keep .banner__links at the reference's literal 449px and accept that this exact label combination may wrap to 3 rows depending on font-rendering environment]
    reason: The user supplied the actual `Banner.css` from the live reference site, then flagged (via screenshot comparison) that pills were wrapping 3-per-column instead of 2. Direct in-browser measurement (not guesswork) showed the 449px value was correct in intent but too tight by ~2px for this preview's actual label lengths.
    impact: None -- corrected to match the reference's intent (2-per-row wrapping) reliably, at the cost of the container/links-width literals no longer being byte-identical to the reference's own numbers.
  - ref: 9
    subject: functions.main / banner.css (divider placement and pill-link styling)
    assumed: Two corrections from the reference `Banner.css`: (1) the main/links divider is a `border-right` on `.banner__main`, present ONLY on the secondary variant (primary has no divider at all) -- not a `border-left` on `.banner__links` present on both variants, as first implemented; (2) `.banner__pill-link` (primary-variant Popular/Featured/Related links) is flat -- solid `--clr-bg-default` background, no border, `border-radius: var(--radii-none)` -- not built on the shared `.button`/`.button-secondary` primitive (which carries a visible border this treatment doesn't have).
    alternatives: [Keep the first draft's border-left-on-links-both-variants and button-secondary-based pill styling]
    reason: Directly evidenced in the reference `Banner.css` (`.banner--secondary .banner__main { border-right: ...}`, `.banner__pill-link { background: var(--clr-bg-default); ...no border property... }`), supplied by the user from the live design-system site.
    impact: None -- corrected to match the authoritative reference exactly.
  - ref: 10
    subject: functions.main / banner.css (.banner__title font-size/line-height literal)
    assumed: "`.banner__title` uses literal `font-size: 40px; line-height: 44px;` rather than a token reference. The token this component actually wants (the `--type-heading-h1-size` chain, ultimately `--type-desktop-h1-size`) is referenced but never given a value anywhere in this project's vendored `packages/web-design-system-tokens` (checked both `ntg.tokens.css` and `central.tokens.css` directly -- `--type-desktop-h1-size` has zero definitions, only references). 40px/44px is not invented: it's the exact value this same package already uses for `--type-h1-size`/`-lh` inside its own `@media (max-width: 768px)` block, which -- per the file's own `--type-heading-h1-font-size: var(--type-desktop-h1-size)` chain -- is clearly intended as the \"desktop hero heading\" scale, just placed under the wrong media condition."
    alternatives: [Leave --type-h1-size (32px/36px) as originally implemented -- correct token usage, but visibly smaller than the reference site's title, Fix the missing --type-desktop-h1-size token value directly in packages/web-design-system-tokens instead of patching around it in banner.css]
    reason: User-directed, after being shown the missing-token-value finding directly and asked how to proceed -- chose the literal-value stand-in over leaving it small or fixing the shared token package as a separate task.
    impact: Title now visually matches the reference's larger scale, but `banner.css` has one non-tokenised value pending a real upstream fix. Trivial one-line revert (`font-size: var(--type-h1-size); line-height: var(--type-h1-lh);`) once `--type-desktop-h1-size` is actually defined in the tokens package.
  - ref: 11
    subject: functions.main (CTA placement -- inline under description vs. the links column)
    assumed: The CTA renders inline in `.banner__main` under the description ONLY when the links panel is also present. When there's no links panel, a present CTA renders in the links column's position instead (`renderCtaAside` in `main.js`) -- top-aligned with the title, never pushed down by however long the description text is.
    alternatives: [Always render the CTA inline under the description regardless of whether the links panel is present, as originally implemented]
    reason: Two independent pieces of evidence. First, the legacy Squiz export's raw HTML (`export.xml`, from the very start of this rebuild) wraps the CTA button in the exact same `col-md-5` column as the popular-links block, gated by `%begin_asset_metadata_intro-popularLinks...%...%else_begin_asset_metadata_intro-btnText%` -- i.e. that column shows the links block OR the button block, never both, and the button was never in the main/left column at all. Second, a screenshot of a real production page (a publications/document landing page) showed exactly this: no links panel, and the CTA button sitting in the links column's position, top-aligned with the title, unaffected by a 3-paragraph description. The user then explicitly asked for the button to stop rendering under the description ("should not go down the text").
    impact: When both a CTA and links are configured (the common case -- e.g. the `primary`/`secondary`/`complete` previews, matching the original Figma-style reference screenshots), behaviour is unchanged: CTA stays inline under the description, links stay in the right column. The change only affects the CTA-present-but-no-links case.
  - ref: 12
    subject: functions.main.input.visibilityOptions (new showCta toggle; showDecorative moved into the group, this revision 0.6.6)
    assumed: |
      Direct user request for "visibility options show/hide call to action button, svg logo," matching the collapsible `visibilityOptions` group pattern already established by `card` (see that component's assumption 17). `showDecorative` (previously a flat top-level boolean, assumption 6) moved into this new group unchanged in name/default/behaviour; a new `showCta` boolean (default `true`) was added alongside it. `main.js` now destructures `{ showCta, showDecorative }` from `input.visibilityOptions` (defaulting to `{}`) instead of a flat `showDecorative` param. `showCta: false` suppresses the CTA everywhere it could render -- inline under the description (when a links panel is present) and in the aside/links-column position (`renderCtaAside`, when it isn't) -- treating it the same as if `ctaText` had been blank.
    alternatives: [Add showCta as a second flat top-level field alongside the pre-existing flat showDecorative, leaving the two inconsistent; Keep showDecorative flat and only add showCta as a new grouped field (rejected -- would split visibility toggles across two different UI locations for no reason)]
    reason: Direct user request ("Banner component should have visibility options show/hide call to action button, svg logo"), naming both toggles together and using the "visibility options" phrasing that matches `card`'s existing grouped pattern.
    impact: Breaking change to the `showDecorative` field's location for any existing content already setting it as a flat top-level input -- it must move under `visibilityOptions.showDecorative`. No stories/previews in this project used the flat form outside this component's own fixtures (all updated in this revision); no known live Squiz page content for `banner` exists yet at time of writing. Default behaviour (both toggles on) is unchanged for anyone using defaults.
  - ref: 13
    subject: functions.main.input.cta / descriptionLink / links[].link (asset-picker-or-manual links, this revision 0.6.18; bare-string manual-entry claim corrected by ref 14)
    assumed: |
      Direct user request: "need to update banner component to pick up links from asset picker or manual." A follow-up clarifying question (which link-bearing fields should change: Links panel items, CTA URL, description inline link, and/or breadcrumb URL) got back "all except breadcrumb URL" -- so breadcrumbs (`breadcrumbs[].href`, `href` shortcut) are explicitly OUT of scope and remain plain strings, unchanged.

      Three fields converted from plain-string (no asset-resolution step, per assumption 1) to `type: SquizLink`, resolved via a new `resolveLink()` helper in `main.js` (copied near-verbatim from `global-alert`/`card`'s own `resolveLink()` -- same `{url, text, target}` shape, same bare-string-as-manual-URL handling):
      - `ctaText` + `ctaHref` (two fields) collapsed into one `cta` field. The link's own `text` becomes the button label -- there is no longer a separate free-text label field, matching `global-alert`'s `actionButton`/`card`'s `viewAllButton` precedent (a SquizLink field with no companion label field).
      - `descriptionLinkText` + `descriptionLinkHref` (two fields) collapsed into one `descriptionLink` field, same pattern.
      - `links[].label` + `links[].href` (two sub-fields per item) collapsed into one `links[].link` field, same pattern. Resolution now happens once in `main()` (`resolvedLinksItems = links.map(item => resolveLink(item?.link)).filter(Boolean)`), and `hasLinks` is computed from that resolved count, not the raw array length -- `renderLinks()` itself just renders the already-resolved list it's given. This matters for the CTA-aside fallback (assumption 11): if `links` has entries but none of them resolve to a real url, `hasLinks` is now correctly `false`, so a present CTA takes over the aside slot instead of that slot silently rendering empty (the bug an earlier draft of this revision had, when resolution/filtering lived inside `renderLinks()` while `hasLinks` still checked the raw pre-resolution array length).

      `resolveLink()` in `main.js` accepts either a bare string (treated as both the url and the display text) or a `{text, url, target}`-shaped object -- kept as a defensive runtime fallback (see ref 14 for why manual entry in practice always means the object form, not a bare string, at least for manifest defaults/preview data).
    alternatives: [Keep the separate label + plain-URL field pairs and add a second, parallel asset-picker field per link location (rejected -- doubles the field count for no benefit; SquizLink already gives one field that covers both the manual and picker cases, exactly the mechanism named in the request and already proven in this project); Restrict the new SquizLink fields' `matrixAssetTypes` to a specific asset-type allowlist, mirroring `footer`'s own SquizLink fields (rejected -- footer's restriction is a footer-specific decision; card's `viewAllButton` and global-alert's `link`/`actionButton` -- the closer precedents for a generic outbound link -- leave `matrixAssetTypes` unrestricted, so banner's links do too)]
    reason: Direct user request naming the general capability ("asset picker or manual"), narrowed to a specific field scope via a direct clarifying question rather than assumed.
    impact: Breaking change to `ctaText`/`ctaHref`, `descriptionLinkText`/`descriptionLinkHref`, and `links[].label`/`links[].href` -- none of those six field names exist any more; content must move to `cta`, `descriptionLink`, and `links[].link` respectively (each a `{text, url}`-shaped object -- see ref 14, a bare string is not deployable). One behavioural change alongside the field consolidation: the CTA's previous "text but no href renders a non-navigating `<button>`" fallback state is gone -- a `cta` with no resolvable `url` is now treated as entirely unset (button omitted), since SquizLink has no "label-only, no link" state to represent it. `banner.stories.js` and every `previews/*.data.json` file updated to the new field shapes.
  - ref: 14
    subject: functions.main.input.cta / links[].link (bare-string manual-entry value rejected by real deploy validation, this revision 0.6.18)
    assumed: |
      Ref 13's `WithManualLinks` story/preview originally used bare strings (e.g. `cta: "/manual-cta-url"`, `links: [{ link: "/manual-link-one" }]`) to demonstrate SquizLink's manual-entry path, based on the same bare-string handling already established in `global-alert`/`card`'s own `resolveLink()`. A real deploy of this component failed validation on exactly those three values: `Value "/manual-cta-url" in #/cta does not match any given oneof schema` (and the same for both `links[].link` entries) -- the live Squiz DXP backend's actual `SquizLink` schema rejects a bare string, at least a relative path, even though this project's local `packages/squiz-dxp-schemas/content-meta.schema.json` copy documents an unrestricted `{"type": "string"}` branch that should accept one.

      Critically, the *object*-shaped `cta`/`descriptionLink`/`links[].link` defaults used everywhere else in this component (all `{text, url}`, no `assetId`) were NOT flagged by the same deploy -- confirming the object form without `assetId` is valid against the real backend, even though `content-meta.schema.json`'s copy of the schema marks `assetId` as `required` on that branch (also apparently inaccurate, or stricter than what's actually enforced). `packages/squiz-factory/utils/squiz-links.ts`'s own `SquizLinkData` interface has `assetId` as optional (`assetId?: string`), consistent with the deploy's behaviour, not with the schema copy's `required: ["assetId"]`.

      Fixed by changing the `WithManualLinks` story/preview to use `{text, url}` objects with no `assetId` (absolute `https://example.com/...` URLs) instead of bare strings -- "manual entry" is represented as the object form filled in without an asset pick, not as a raw string value. `resolveLink()`'s bare-string handling in `main.js` is left in place as a defensive runtime fallback (harmless, matches `footer`'s own even-more-defensive `normalizeLink()` precedent for whatever shape the platform might actually deliver at render time) -- but no default/preview/story value in this component should ever rely on it again, since it doesn't survive real deploy validation.
    alternatives: [Use an absolute-URL bare string instead of a relative path, on the theory that the rejection was a `format: uri` check rather than a blanket rejection of the string branch (rejected -- unverifiable without another real deploy attempt, which is not something to spend on a preview-only fixture when the object form is already confirmed working); Remove the `WithManualLinks` story entirely rather than fix it (rejected -- the underlying capability, manual entry without an asset pick, is real and worth demonstrating; only the specific bare-string representation was wrong)]
    reason: A real deploy failure is the most authoritative signal available for what the live platform actually validates -- more authoritative than this project's own local schema copy or the pre-existing `resolveLink()` precedent in `global-alert`/`card` (neither of which had been deploy-tested with a bare-string value before now).
    impact: `with-manual-links` preview/story now deploys cleanly (object-shaped, no `assetId`, matching every other link default in this component). No other component in this project has yet deploy-tested a bare-string SquizLink default -- `global-alert`'s `link`/`actionButton` and `card`'s `viewAllButton` have no default value at all (so this never surfaces for them at rest), but if either is ever given a bare-string default/preview value, expect the same deploy failure.
  - ref: 15
    subject: functions.main.input.links[].link (wrapped SquizLink field shape broke the real Matrix asset picker, this revision 0.6.20; hypothesis disproven, real root cause and fix in ref 16)
    assumed: |
      After ref 13/14 shipped, the user added `banner` to a real Squiz Matrix page, used the real Asset Tree picker on a Links panel item, and saving failed with a *different* error than ref 14's: "1f807ca9-...'s content doesn't match schema ntg-web-design-system/banner/0.6.19/main. failed validation: Value `[object Object]` should not match multiple schemas in oneOf `[object Object],[object Object]`" (repeated 4 times). This is an *ambiguous match* error -- the picker's own saved value satisfied more than one branch of the live `SquizLink` oneOf schema -- not the "matches no branch" error ref 14 fixed.

      Two direct clarifying questions to the user narrowed this down conclusively: (1) it happened on a Links panel item specifically, not the CTA or description link; (2) the same asset picker works without error on every OTHER SquizLink field already shipped in this project (`footer`, `quick-exit`, `global-alert`) -- ruling out a platform-wide SquizLink bug and pointing at something specific to how `banner`'s `links[]` field was structured.

      Comparing `banner`'s `links` field against `footer`'s own working `menuItems`/`ancillary` array fields found the structural difference: `footer`'s array `items` are `{"type": "SquizLink", ...}` *directly* -- the array entry itself is the SquizLink. `banner`'s `links.items` was instead `{"type": "object", "properties": {"link": {"type": "SquizLink"}}, "required": ["link"]}` -- a SquizLink *nested one level inside* an object property, unique to this component; no other SquizLink-array field in this project wraps it this way. The real Matrix content-editor's asset-picker widget evidently doesn't serialise a nested-inside-an-object SquizLink correctly, producing a value that ambiguously satisfies multiple schema branches on save.

      Fixed by flattening `links.items` to `{"type": "SquizLink", "title": "Link"}` directly, matching `footer`'s exact, already-proven pattern -- removing the wrapping object and its `link` sub-property entirely. `links[]` is now an array of SquizLink values, not `{link: SquizLink}` objects. `main.js`'s `resolvedLinksItems` now calls `resolveLink(item)` directly (was `resolveLink(item?.link)`); `renderLinks()` itself needed no change, since it already took a pre-resolved list. All defaults/previews/stories updated to the flat shape (e.g. `links: [{text: "...", url: "#"}, ...]`, not `links: [{link: {text: "...", url: "#"}}, ...]`).
    alternatives: [Keep the wrapped `{link: SquizLink}` shape and try to work around the picker's serialisation quirk some other way -- e.g. a different property name, or explicit `additionalProperties: false` on the wrapper (rejected -- no evidence any wrapper-object variant works; every other proven SquizLink-array field in this project uses the flat shape, so matching that exactly is the lowest-risk fix, not another guess); Revert `links[]` to plain label/href strings, abandoning the asset-picker capability for this field only (rejected -- contradicts the original request, and the flat SquizLink shape is a confirmed-working pattern already, not an open question)]
    reason: Two direct clarifying questions narrowed the failure to a specific field and ruled out a platform-wide cause, then direct comparison against this project's own already-working `footer` component identified the exact structural difference -- not a further guess at the live schema's internals.
    impact: Breaking change to `links[]`'s item shape -- any content already saved against the wrapped `{link: SquizLink}` form (unlikely to exist yet, since the wrapped form never successfully saved via the real asset picker) would need to move to the flat form. Default rendered output is unchanged for the primary manual-entry (object, no `assetId`) case; only the asset-picker path is fixed. Not yet re-deployed/re-tested against a real Squiz Matrix save at the time of writing -- `pnpm sf check-component`/`pnpm sf build dxp banner` both pass, but neither validates against the live platform's own SquizLink schema, so this fix should be confirmed with a real deploy + asset-pick-and-save before considering it fully closed.

      **This hypothesis was disproven**: the user re-tested against the flattened 0.6.20 build and got the *exact same* "should not match multiple schemas in oneOf" error, confirming the wrapping-object shape was never the actual cause. See ref 16 for the real root cause and fix, found by reading Squiz's own installed validation library source directly rather than guessing again.
  - ref: 16
    subject: functions.main.input.cta / links (real root cause: a manifest `default` value collides with the real Matrix asset-picker's saved shape, this revision 0.6.21)
    assumed: |
      With ref 15's flattening fix disproven, the user asked to compare directly against `card`'s `viewAllButton` (confirmed working with the real asset picker) rather than guess a fourth time. Rather than compare manifests alone, the installed `@squiz/dxp-cli-next` package (`node_modules/@squiz/dx-json-schema-lib`, v1.86.1 -- the actual live validation library, not this project's own possibly-stale local schema copy) was read directly for ground truth:

      - `primitiveTypes/SquizLink.js`: the real "resolved" `SquizLink` schema is `{type: object, properties: {text, url, target}, required: [text, url]}` -- no `assetId`, and NOT itself a oneOf.
      - `resolvableTypes/MatrixAsset.js`: `MatrixAssetLinkType`, the real "unresolved asset-tree-reference" shape, is `{type: object, properties: {matrixAssetId, matrixIdentifier, matrixDomain, text, target}, required: [matrixAssetId, matrixIdentifier]}`.
      - `JsonSchemaService.js`'s `doResolveRef()`: every field typed as a primitive (`SquizLink`) is actually validated against `{oneOf: [SquizLink, MatrixAssetLink]}` -- the *platform* constructs this oneOf, not the component's own manifest.
      - `primitiveTypes/mapMatrixAssetToSquizPrimitive.js`'s `mapMatrixAssetToSquizLink()`: confirms the real asset-resolution output is exactly `{text, url, target}` -- again, no `assetId`, consistent with the schema above.

      Neither `SquizLink` nor `MatrixAssetLink` declares `additionalProperties: false`, so an object containing *both* sets of required fields at once (`text`+`url` AND `matrixAssetId`+`matrixIdentifier`) satisfies both branches simultaneously -- exactly the "should not match multiple schemas" failure. The real Matrix asset-tree-picker widget appears to produce exactly such a combined object when picking a link.

      Comparing `banner`'s failing fields against `card`'s confirmed-working `viewAllButton` (`{type: "SquizLink", title: "..."}`, no `default`) found the one remaining structural difference: `banner`'s `cta` had a literal `default: {text: "Call to action", url: "#"}`, and `links` had a literal `default` array of 4 `{text, url}` objects -- `descriptionLink` (no default) was never reported as failing. The most plausible mechanism: when the Matrix content editor seeds a field from its manifest default, then an editor uses the asset picker on it, the platform appears to merge the picker's `MatrixAssetLink`-shaped output into the pre-existing default-seeded `SquizLink`-shaped value rather than replacing it outright -- producing exactly the combined, both-branches-satisfied object described above. A field with no default has nothing to merge into, so the picker's own clean output (matching only `MatrixAssetLink`) validates unambiguously.

      Fixed by removing the `default` from both `cta` and `links`, matching `card.viewAllButton`'s confirmed-working, default-less pattern exactly. No change to `main.js` -- `links = []` already defaults safely at the JS level, and `resolveLink(undefined)` already returns `null` for `cta`, so an unset field still degrades gracefully (CTA/links panel simply don't render until an editor configures them, same as `card`'s `viewAllButton` today).
    alternatives: [Keep looking for a manifest-side `additionalProperties`/`matrixAssetTypes` restriction to force a single unambiguous branch (rejected -- these are properties of Squiz's own internal `SquizLink`/`MatrixAssetLink` type registrations, not something this component's manifest can influence at all); Leave the defaults in place and only document the bug for Squiz to fix (rejected per direct user instruction -- "can you compare and fix the banner component" was an explicit request to find and apply a fix, not just report the platform issue)]
    reason: Direct user instruction to compare against `card` (a component they had just confirmed works correctly with the real asset picker) and fix `banner` to match, after ref 15's guess was disproven by a second real-world failure.
    impact: Breaking change in behaviour, not schema: `cta`/`links` no longer pre-populate with placeholder content out of the box -- a fresh `banner` instance now renders with no CTA button and no links panel until an editor explicitly configures them (matching `card`'s own `viewAllButton` precedent). `banner.stories.js`/every preview already sets its own explicit `cta`/`links` values regardless of the manifest default, so Storybook output is unaffected. This is the third fix attempt for this general issue (refs 14, 15, 16) -- like the previous two, it is informed by direct evidence (this time, the actual installed validation library's source, the deepest evidence available short of the raw saved Matrix content itself) but has not yet been confirmed by a real deploy + asset-pick-and-save.
  - ref: 17
    subject: functions.main.input.secondaryCta / secondaryCtaVariant (new second CTA button, this revision 0.6.22)
    assumed: |
      User-provided screenshot of a "Digital Futures Strategy 2026-2028" page: a solid dark "Download the strategy (PDF)" button stacked directly above an outlined "Download the summary (PDF)" button, both full-width, in the same aside column position `cta` already occupies when there's no links panel (a divider separates this column from the title/description, no breadcrumbs, no links panel visible). Direct user request: "banner component should have 2 CTA buttons on the right hand side as per the attached screenshot... should have option to select button styles as primary, secondary, tertiary. separately for each CTA."

      Implemented as a new `secondaryCta` (`type: SquizLink`, same `resolveLink()` mechanism as `cta`, no manifest `default` -- see assumption 16, the same collision risk applies) and `secondaryCtaVariant` (string enum `primary`/`secondary`/`tertiary`, default `secondary`, mirroring `ctaVariant` exactly). `renderCtaAside()` (previously named for, and taking, a single CTA) now takes an array of already-rendered `.banner__cta` blocks, filters out empty ones, and -- when *both* resolve -- adds a `banner__links--cta-stack` modifier class that stretches each button to the column's full width (`align-items: stretch` + `width: 100%` on the button itself), matching the screenshot's two equal-width buttons; a lone CTA (the pre-existing single-button case) is completely unaffected, keeping its original inline-sized look. `renderCta()` gained a third `fieldName` parameter (default `"cta"`) so the second button's `data-sq-field` reads `"secondaryCta"` instead of colliding with the first button's `"cta"`.

      `secondaryCta` only ever renders in this aside-stack slot -- there is no inline-under-description slot for it the way `cta` gets when a links panel is present (assumption 11). This scope decision is deliberate: the only real-world evidence for a second CTA (this screenshot, and the earlier-flagged production page in `_specNotes` showing two stacked download buttons where the links panel would go) shows exclusively the no-links-panel, aside-stack case -- extending `secondaryCta` to also appear inline under the description, or alongside a links panel, was neither requested nor evidenced, so wasn't built. `ctaVariant`'s own existing default (`secondary`) was deliberately left unchanged -- the screenshot's first button is visually `primary` (solid), but changing the default would alter the appearance of every existing single-CTA banner already relying on that default; an editor wanting the exact screenshot combination sets `ctaVariant: primary` explicitly.
    alternatives: [Give secondaryCta its own inline-under-description slot too, matching cta's full behaviour range (rejected -- no screenshot or production evidence shows a second CTA anywhere but the aside stack; adding an unevidenced slot risks a shape nobody asked for); Change ctaVariant's default to "primary" to match the screenshot's first button out of the box (rejected -- would silently restyle every existing single-CTA banner instance; the user asked to add the second button and independent style options, not to change the first button's existing default); Merge cta/secondaryCta into a single array field (like links) rather than two named fields (rejected -- the reference and production evidence both show exactly two fixed button slots, not an open-ended list, and two named fields keep each button's own variant control simple and explicit)]
    reason: Direct user request with a reference screenshot naming both the visual layout (two stacked buttons) and the specific new capability (independent style selection per button).
    impact: Additive -- no existing field, default, or rendered output changes for any banner that doesn't set `secondaryCta`. `renderCtaAside()`'s signature changed (single html string -> array), `renderCta()` gained a third optional parameter -- both are internal to `main.js`, not part of the manifest contract, so this is not a breaking change to the component's inputs. New `TwoCtaButtons` story/`two-cta-buttons` preview added; not yet confirmed against a real Squiz Matrix deploy + asset-pick-and-save (see ref 16's own still-open confirmation note, which applies equally to this new field).
_specNotes:
  - Two things from the reference `Banner.css`/`Banner.stories.tsx` were deliberately NOT copied: (1) its `--type-heading-h1/-h2/-h3-*` token family, which in this project's actually-loaded token file (`ntg.tokens.css`, the only one wired into `squiz-factory.config.jsonc`'s `cssExtraBundles`) is defined *only* inside its own `@media (max-width: 768px)` block -- using those names outside that exact breakpoint would leave font-size undefined at desktop widths (see assumption 10 for the specific case this caused for the title). This component continues using the bare `--type-h1/-h2/-h3-*` / `--type-body-default-*` families, which are defined at `:root` unconditionally. The one exception is the mobile-only title-shrink rule, which matches the token's own media context and uses `--type-h2-size`/`-lh` (the bare family) rather than `--type-heading-h2-*`, for internal consistency. (2) its `outline: none` on link/pill `:focus`/`:focus-visible` (relying on underline-only as the focus indicator) -- this component keeps a real visible `outline: var(--outline-focus)` on every interactive text element, per this component's own §8 accessibility contract; removing it would be a focus-visibility regression, not a style choice worth adopting. Its `--shadow-focus-ntg` and `--ntg-radii-none`/`--central-radii-none` fallback tokens also aren't present in this project's loaded token file (they appear to belong to a multi-theme `[data-theme]` system this project doesn't have); substituted with `--outline-focus` and `--radii-none` respectively, which are.
  - The legacy export's "Sticky navigation" block (`content-layoutOptions` contains `display-sticky-nav`, including raw asset 1459374) is out of scope for this component's own contract -- it is driven by a metadata schema on the page/content type, not by the Hero Banner container template's own `Details` schema, and includes an unrelated external content asset.
  - ~~A real production page... shows a "with CTA" banner state with *two* stacked download-style buttons... This component's input contract has no second-CTA field... flagged in case a `secondaryCtaText`/`secondaryCtaHref` pair (or similar) is wanted later.~~ -- RESOLVED 0.6.22: this is exactly the "Digital Futures Strategy" page later provided as a direct screenshot request; `secondaryCta`/`secondaryCtaVariant` now support this two-button state natively. See assumption 17, `two-cta-buttons` preview.
  - `banner.stories.js`'s default export now sets `parameters: { layout: 'fullscreen' }`, matching the reference `Banner.stories.tsx`'s `meta.parameters.layout`. Without it, Storybook's default `"padded"` layout adds canvas padding around every story -- the visible whitespace around the banner the user flagged when comparing the live reference site (which sets `fullscreen`) against this project's Storybook (which didn't). Verified directly against the Storybook manager UI (not just the raw preview iframe, which `layout` doesn't affect) -- the canvas now spans edge-to-edge.
  - **Secondary-variant divider height fix (this revision, 0.6.7):** direct user report that `.banner--secondary .banner__main`'s `border-right` divider stopped short instead of spanning the full row height of `.banner__content`. Root cause: `.banner__content`'s row-layout rule (`@media (--mq-desktop-lg)`, `flex-direction: row`) never set `align-items`, so it inherited the base rule's `align-items: flex-start` -- each flex item (`.banner__main`, `.banner__links`) sized to its own content height instead of stretching to the tallest sibling, so the divider (drawn via `border-right` on `.banner__main` itself) only ever spanned whichever column was shorter. Fixed by adding `align-items: stretch` to that same row-layout media rule, so both columns stretch to the row's full height and the divider now runs edge-to-edge regardless of which column (main or links) has more content. Scoped to the row-layout breakpoint only -- the stacked mobile layout's `align-items: flex-start` (governing cross-axis width there, not height) is untouched. Verified with a headless-Chrome screenshot using an intentionally longer description than the links panel content, confirming the divider now reaches the bottom of the taller column.
---

# Banner

## 1. Purpose
Banner is a large page-header component for home and landing-style pages. It introduces page context with a required H1 title, an optional description (with an optional inline link at the end of it), then supports one or two CTA buttons, a breadcrumb trail, a decorative background treatment, and a links panel (Popular / Featured / Related).

## 2. Inputs
Single function (`main`), so inputs are flat. Contract details are captured in frontmatter `functions[0].input`.

Behavioural rules:
- Invalid `variant` values normalise to `primary`.
- Invalid `ctaVariant`/`secondaryCtaVariant` values normalise to `secondary`, independently of each other.
- The description's inline link renders only when `descriptionLink` resolves to a real url (`resolveLink()`, assumption 13).
- The CTA button renders only when `cta` resolves to a real url AND `visibilityOptions.showCta` is not explicitly `false` (default `true`); available on both variants (assumption 2).
- `secondaryCta` renders under the same `visibilityOptions.showCta` gate as `cta`, but ONLY in the aside-stack slot (no links panel) -- it has no inline-under-description slot the way `cta` does. See assumption 17.
- `breadcrumbs` array takes precedence over the `label` + `href` shortcut fields. If no breadcrumb item is marked `isCurrent`, the last item is treated as current. Breadcrumb URLs remain plain strings, deliberately excluded from the asset-picker-or-manual change below -- see assumption 13.
- Links panel renders only when `linksHeading` (a valid enum value) is set AND `links` resolves to at least one item with a real url (`item.link` via `resolveLink()`, unresolved items filtered out -- assumption 13).
- The CTA renders inline under the description **only when the links panel is also present**. When there's no links panel, `cta` (and `secondaryCta`, if it also resolves) take over the links column's position instead (top-aligned with the title, unaffected by description length) rather than sitting under the description -- see assumption 11/17.
- `visibilityOptions.showDecorative` and `visibilityOptions.showCta` are each independent of every other input and of each other (assumptions 6 and 12).

## 3. Structure and markup
Top-level wrapper:
- `<div class="banner banner--{variant}" data-variant="{variant}">`

Regions, in order:
- Optional decorative region (`.banner__decorative`, `aria-hidden="true"`) controlled by `visibilityOptions.showDecorative` -- the real NTG logo mono mark (inline SVG, `.banner__decorative-logo`, pinned top-right, 468px wide), identical on both variants (see assumption 7), hidden entirely below the 767px breakpoint regardless of `visibilityOptions.showDecorative`.
- `.banner__container` (`max-width: 1168px`, centred, `--sp-md` horizontal padding -- see assumption 8 for why this doesn't use `--content-max-width-*`), containing:
  - Optional breadcrumbs (`.banner__breadcrumbs > nav.content-breadcrumbs[aria-label="Breadcrumb"] > ol.breadcrumb`)
  - `.banner__content` (flex row, wraps to a single stacked column at/below 991px):
    - `.banner__main` (`flex: 1 1 0`, `min-width: 320px`; secondary variant only gets a `border-right` divider + `padding-right`, not primary -- see assumption 9):
      - `<h1 class="banner__title">`
      - Optional `<p class="banner__description">` -- description text, with the optional inline link (`<a class="banner__description-link">`) appended inside the same paragraph
      - `.banner__cta` (`<a>` rendered from the resolved `cta` SquizLink) -- **only rendered here when the links panel is also present** (assumption 11) and `visibilityOptions.showCta` is not `false` (assumption 12)
    - The links-column slot renders one of, never both:
      - Links panel, when `linksHeading` is set and at least one `links[]` entry resolves to a real url (assumption 13/15) -- `.banner__links` (`width: 449px`, `max-width: 100%`) containing `<h2 class="banner__links-heading">` then: primary -- `.banner__links-list` of `.banner__pill-link` (dedicated CSS, flat/no border -- not the shared `.button` primitive); secondary -- `.banner__links-vertical` of plain `.banner__link` anchors.
      - CTA aside, when there's no resolved links panel and `visibilityOptions.showCta` is not `false` -- `.banner__links` wrapping one or two `.banner__cta` blocks (`cta` then `secondaryCta`, either or both, whichever resolve), no heading (`renderCtaAside` in `main.js`). When both resolve, a `banner__links--cta-stack` modifier class stretches each button to the column's full width; a lone CTA keeps its original inline-sized look. See assumption 17.
      - Nothing, when none of the above apply.

All dynamic text and attributes are HTML-escaped in the renderer.

## 4. States and variants
- `variant: primary` -- dark background (`--clr-bg-dark`); links render as flat pill-style links (`.banner__pill-link`), no divider between the two columns. See `primary` preview.
- `variant: secondary` -- light background (`--clr-bg-shade`) with a `border-right` divider on `.banner__main`; links render as a vertical plain-text link list. See `secondary` preview.

Independent state controls, each demonstrated by a preview:
- Decorative background on/off via `visibilityOptions.showDecorative` -- see `without-decorative`.
- CTA shown/hidden via `cta` (omitted entirely in `minimal`) or via `visibilityOptions.showCta: false` while `cta` stays populated -- see `without-cta`.
- Breadcrumbs shown/hidden via `breadcrumbs` or (`label` + `href`) -- omitted in `primary`/`minimal`, shown via the shortcut fields in `secondary`/`primary-featured`/`primary-related`, and via the full array in `complete`/`secondary-featured`.
- Links panel shown/hidden and heading choice (`Popular`/`Featured`/`Related`) -- see `primary-featured`, `primary-related`, `secondary-featured`; omitted in `minimal`.
- Inline description link shown/hidden via `descriptionLink` -- see `with-description-link`.
- **Asset picker or manual link:** `cta`, `descriptionLink`, and every `links[]` entry each accept either an Asset Tree pick or a manually-typed `{text, url}` object (no `assetId`) -- see `with-manual-links` preview, assumption 13/14/15/16.
- **No manifest default for `cta`/`links`:** unlike most other fields, a fresh `banner` instance renders with no CTA button and no links panel until an editor explicitly sets them -- removed as part of fixing the real asset-picker save failure (assumption 16), matching `card`'s own default-less `viewAllButton`.
- **Minimal:** only `title` and `description` -- no breadcrumbs, no decorative background, no CTA, no links. See `minimal` preview; mirrors screenshot 2's fifth (bottom) row.
- **With CTA:** secondary variant, full breadcrumb trail, a CTA button, no links panel (`linksHeading`/`links` entirely omitted, not just emptied). Demonstrates the CTA-only-aside behaviour (assumption 11) -- the button renders in the links column's position, top-aligned with the title, not pushed down under the description. See `with-cta` preview (generic placeholder content -- pattern modelled on a real production publications/document landing page, not that page's actual copy).
- **Two CTA buttons:** `secondaryCta`/`secondaryCtaVariant` add a second, independently-styled CTA button, stacked below the first and stretched to the column's full width -- this is the two-stacked-download-buttons pattern the `with-cta`/production-page evidence above originally flagged as unsupported, now resolved. See `two-cta-buttons` preview, assumption 17.

## 5. Files and manifest declarations
| role | file | notes |
| --- | --- | --- |
| function entry (`main`) | main.js | server-rendered HTML output |
| static CSS | banner.css | imported via project `entry.js`, not referenced in manifest |
| preview `primary` | previews/primary.data.json | dark variant, CTA + Popular links, no breadcrumbs |
| preview `secondary` | previews/secondary.data.json | light variant, CTA + Popular links, breadcrumb shortcut fields |
| preview `complete` | previews/complete.data.json | dark variant, full breadcrumb array, Popular links, decorative on |
| preview `primary-featured` | previews/primary-featured.data.json | dark variant, Featured links |
| preview `primary-related` | previews/primary-related.data.json | dark variant, Related links |
| preview `secondary-featured` | previews/secondary-featured.data.json | light variant, Featured links, full breadcrumb array |
| preview `without-decorative` | previews/without-decorative.data.json | decorative background off |
| preview `with-description-link` | previews/with-description-link.data.json | inline description link present |
| preview `minimal` | previews/minimal.data.json | title + description only |
| preview `with-cta` | previews/with-cta.data.json | light variant, full breadcrumb array, CTA, no links panel -- modelled on a real production page |
| preview `without-cta` | previews/without-cta.data.json | dark variant, `cta` populated but `visibilityOptions.showCta: false` -- button hidden |
| preview `with-manual-links` | previews/with-manual-links.data.json | `cta` and every `links[]` entry as manually-typed `{text, url}` objects (no `assetId`), not Asset Tree picks -- see assumption 14 for why a bare string isn't used here |
| preview `two-cta-buttons` | previews/two-cta-buttons.data.json | `cta` (primary style) + `secondaryCta` (secondary style), no links panel -- modelled on the "Digital Futures Strategy" production page |

## 6. Assumptions and unconfirmed items

### ⚠ UNCONFIRMED
1. ~~Asset-link fields collapsed to plain URL strings~~ -- RESOLVED 0.6.18/0.6.20/0.6.21: `cta`, `descriptionLink`, and every `links[]` entry are now `type: SquizLink`, giving editors an Asset Tree pick or a manual `{text, url}` entry in one field (`resolveLink()`, same mechanism as `global-alert`/`card`). `links[]` entries are SquizLink values directly, not wrapped in an object (`_specAssumptions` ref 15, alone insufficient); `cta`/`links` also have no manifest `default` any more, matching `card.viewAllButton` exactly -- a default value was found to collide with the real Matrix asset picker's saved value (`_specAssumptions` ref 16, root-caused via the installed `@squiz/dx-json-schema-lib` source). `breadcrumbs`/`label`/`href` remain plain strings, by explicit user decision, not because asset-resolution is unavailable -- see `_specAssumptions` ref 13 and item 4 below.
2. **CTA availability on the primary variant** -- kept available on both variants per screenshots and explicit user confirmation, even though the legacy field's own label says "only for landing pages". See `_specAssumptions` ref 2.
3. **`links` visual treatment** (pill vs. vertical list, by variant) -- kept per screenshots/existing shipped behaviour, even though the legacy template itself rendered one unstyled list on both variants. See `_specAssumptions` ref 4.
4. **`breadcrumbs`/`label`/`href` inputs** -- visible in every screenshot but absent from the legacy Hero Banner export's own metadata schema; kept as component input per existing shipped behaviour. See `_specAssumptions` ref 5.
5. **`showDecorative` independence from links** -- kept fully independent per explicit user decision, though the legacy template's actual logic ties the two together. See `_specAssumptions` ref 6.
6. **Decorative graphic's exact shape** -- this component uses the logo-ntg-mono SVG the user explicitly supplied, but the reference React implementation's own `Banner.css` uses a *different* SVG ("Desert Rose") in the same role. Not silently resolved either way -- see `_specAssumptions` ref 7.
7. **`.banner__title` font-size/line-height** -- literal `40px`/`44px`, not a token reference, because the token this component actually wants (`--type-desktop-h1-size`, via the `--type-heading-h1-*` chain) has no defined value anywhere in this project's vendored tokens package. See `_specAssumptions` ref 10.

## 7. Design tokens
- Backgrounds: `--clr-bg-dark-alt` (primary), `--clr-bg-shade` (secondary).
- Text: `--clr-text-inverse` (primary variant text/links), `--clr-text-default` / `--clr-text-alt` (secondary variant), `--clr-link-inverse` / `--clr-link-inverse-hover` (primary breadcrumbs/description-link), `--clr-link-default` / `--clr-link-hover` (secondary).
- Typography: `--type-h1-weight`/`-ls` (title -- `-size`/`-lh` are a literal, see assumption 7/`_specAssumptions` ref 10), `--type-h2-*` (title on mobile below 767px), `--type-h3-*` (links-heading), `--type-body-default-*` (description, links, pill-links), `--type-body-sm-*` (breadcrumbs). Deliberately the *bare* token family, not `--type-heading-h*-*` -- see `_specNotes`.
- Layout: `.banner__container` `max-width: 1168px` (literal, matches the reference implementation -- see `_specAssumptions` ref 8); `.banner__links` `width: 449px` (literal, matches the reference).
- Spacing: `--sp-md` (container horizontal padding, mobile vertical rhythm), `--sp-xl` / `--sp-2xl` / `--sp-3xl` elsewhere; `--breakpoints-md`/`-lg` conceptually correspond to this component's own literal `991px`/`767px` `@media` conditions (custom properties cannot be referenced inside a media-query condition -- same constraint documented in this project's `card` component; the exact breakpoint values here match the reference implementation rather than this project's `768`/`992` token values).
- Borders/focus: `--border-width-md` (secondary-only main/links divider -- see `_specAssumptions` ref 9), `--outline-focus` (focus ring, applied directly to every interactive text element -- kept even where the reference drops it; see `_specNotes`).
- Buttons: CTA uses the shared `.button` / `.button-secondary` / `.button-tertiary` primitive from `src/css-components/buttons.css`. Pill-links do NOT -- they're `.banner__pill-link`'s own flat, borderless CSS (`--clr-bg-default`/`--clr-bg-shade` hover/`--radii-none`), matching the reference -- see `_specAssumptions` ref 9.
- Decorative logo: the NTG logo mono mark SVG carries its own fixed `fill="#ababab"`/`opacity="0.5"`, unmodified rather than tokenised (a brand asset, not a themeable UI colour). Its size/position (`.banner__decorative-logo`, 468px, pinned top-right) has no corresponding design token; commented in the CSS explaining why.
- No hardcoded hex/rgb values remain in `banner.css`. The container/links-panel pixel widths (1168px/449px) and decorative logo geometry are literals with no matching token, matching the reference implementation's own literals; each is commented in the CSS.

## 8. Accessibility
- Title renders as an `<h1>`.
- Breadcrumbs use `<nav aria-label="Breadcrumb">` with an ordered list; the current item gets `aria-current="page"` and is not a link.
- The decorative region is `aria-hidden="true"`, contains no text or interactive content, and is hidden entirely below 767px (not just visually de-emphasised).
- Links-panel heading is an `<h2>` (banner is expected to be a page's leading landmark, so this is the first heading after the `<h1>`).
- Every interactive text element (CTA, pill-links, vertical links, breadcrumb links, description link) gets a visible `:focus-visible` outline (`--outline-focus`) -- CTA inherits it from the shared `.button` primitive; the rest get an explicit rule in `banner.css`. This is a deliberate departure from the reference implementation, which relies on underline-only focus indication for links/pills -- see `_specNotes`.
- All dynamic text/attributes are HTML-escaped.

## 9. Source evidence
- **Legacy Squiz export** (`export.xml`, provided by the user): a `Content_Container_Template` ("NTGDS - Hero banner") with its `Metadata_Schema` ("Details" -- sections "Settings", "Introduction", "Popular links (optional)", "Button link - only for landing pages (optional)") and its Paint Layout's raw HTML component. Authoritative and import-complete for the component's real field names, defaults, and legacy conditional logic -- `intro-background`, `intro-watermark`, `intro-title`, `intro-subtitle`, `intro-text`, `intro-textLink`/`intro-textLinkWording`, `intro-popularTitle`/`intro-popularLinks`, `intro-btnText`/`intro-btnLinkInternal`/`intro-btnLinkExternal`. Where this export conflicts with the screenshots or the existing shipped component, see `_specAssumptions` refs 2, 4, and 6 for how each conflict was resolved.
- **Screenshots** (3, provided by the user, first revision): a Figma-style primary/secondary comparison at two breakpoints (confirms the two-column desktop layout collapsing to one column on mobile, and the breadcrumb trail's presence); a 5-row states grid toggling Breadcrumb/Graphic/CTA/Popular-link independently (confirms each is an independent on/off control, and supplied the `minimal` state); a light/secondary-focused states grid.
- **Reference `Banner.css` and `Banner.stories.tsx`** (provided directly by the user, downloaded from the live reference site, this conversation): the actual source of the reference React implementation. Authoritative for exact layout values (container max-width, links-panel width, breakpoints, divider placement, pill-link styling) -- see `_specAssumptions` refs 8-9. Re-implemented idiomatically for this project's static-HTML edge runtime and *this* project's actually-loaded token set, not copied verbatim -- see `_specNotes` for what was deliberately not adopted (React-specific CSS-custom-property theming indirection, a token family this project doesn't safely have, and one accessibility-weakening rule).
- **Existing (pre-rebuild) component** (`src/dxp/banner/main.js`, `manifest.json`, `previews/*.data.json`, `banner.stories.js`): the direct basis for every input this spec keeps unchanged. Its CTA/pill-link CSS classes (`.btn`, `.btn-primary`, etc.) were found, on inspection of this project's actual CSS (`src/css-components/buttons.css`), to reference classes that do not exist anywhere in this project -- corrected to the real `.button`/`.button-secondary`/`.button-tertiary` primitive for the CTA. Its `namespace` (`ntg-web-design-system`) was also found to be the only one of this project's ten components not using `ntg`, matching this project's `squiz-factory.config.jsonc` manifest-namespace override rather than the per-component spec convention -- corrected to `ntg` for consistency with every sibling spec.
- **This project's shared CSS** (`src/css-components/buttons.css`, `index.css`; `packages/web-design-system-tokens/dist/tokens/0.0.1/ntg.tokens.css`; sibling component `card.css`): directly informed the button-primitive correction and all design-token references in §7, including which token families are actually safe to use (see `_specNotes`).
- **NTG logo mono mark SVG** (provided directly by the user, this conversation): embedded verbatim in `main.js` as `NTG_LOGO_SVG`. Per this project's icon convention (Font Awesome classic/thin for generic icons; the real source SVG, unmodified, for brand-specific marks), this is the decorative asset used -- though see `_specAssumptions` ref 7 for the still-open question against the reference's "Desert Rose" asset.
- **corrections.nt.gov.au** (screenshot of the real, live production site, this conversation): confirmed the `descriptionLinkText`/`descriptionLinkHref` inline-link feature is genuinely used in production ("Find out more about us"), and evidenced the decorative-graphic opacity correction (`_specAssumptions` ref 7) -- the real site's graphic is far fainter than this component's earlier flat-0.5 rendering.
- **A real production publications/document landing page** (screenshot, this conversation): secondary variant, breadcrumb trail, description, and a CTA-button-only state with no links panel -- directly informed the `with-cta` preview/story. Also surfaced the two-stacked-download-buttons pattern noted in `_specNotes` as a schema gap, not fixed here.
- **`visibilityOptions` group (this revision, 0.6.6):** direct user request ("Banner component should have visibility options show/hide call to action button, svg logo"), following the exact grouped-toggle pattern already established and evidenced for `card`'s own `visibilityOptions` field. See assumption 12.
- **Direct user answers (this conversation):** confirmed full rebuild (spec + manifest + main.js + CSS + previews + stories, not spec-only); confirmed keeping the existing camelCase field names rather than renaming to the legacy `intro-*` field names; confirmed adding the inline description link as a new field pair; confirmed declining to restrict CTA to the secondary variant; confirmed declining to tie `showDecorative` to links presence; confirmed the NTG logo mono mark SVG belongs in the banner's decorative region.
- **Asset-picker-or-manual links (this revision, 0.6.18):** direct user request ("need to update banner component to pick up links from asset picker or manual"), scope narrowed via a direct clarifying question to `cta`/`descriptionLink`/`links[]` -- explicitly excluding `breadcrumbs`/`label`/`href` ("all except breadcrumb URL"). See assumption 13.
- **Real Squiz Matrix deploy/content-save failures (this revision, 0.6.19/0.6.20/0.6.21):** three separate real-world failures, each reported directly by the user and fixed from that evidence rather than further guessing: (1) a failed deploy citing a bare-string `cta`/`links[]` value not matching the live `SquizLink` schema (assumption 14); (2) a failed *content save* in the real Matrix editor citing an ambiguous oneOf match on a Links panel item, first (wrongly) attributed to `links[].link`'s wrapped shape after comparing against `footer`'s array-of-SquizLink structure (assumption 15); (3) the same ambiguous-match error recurring against the flattened build, this time root-caused by reading `@squiz/dxp-cli-next`'s installed `@squiz/dx-json-schema-lib` source directly (`primitiveTypes/SquizLink.js`, `resolvableTypes/MatrixAsset.js`, `JsonSchemaService.js`, `primitiveTypes/mapMatrixAssetToSquizPrimitive.js`) after the user asked to compare specifically against `card`'s confirmed-working `viewAllButton` -- the real fix (assumption 16) was removing `cta`/`links`' manifest `default` values, the one remaining structural difference from `card`'s working field.
- **"Digital Futures Strategy 2026-2028" screenshot, second CTA (this revision, 0.6.22):** direct user request with a screenshot of two stacked download buttons (solid "Download the strategy (PDF)" above outlined "Download the summary (PDF)"), asking for a second CTA with an independently-selectable style per button. This is the same production page already referenced in `_specNotes` as an unsupported schema gap since an earlier revision -- now resolved by `secondaryCta`/`secondaryCtaVariant`. See assumption 17.
