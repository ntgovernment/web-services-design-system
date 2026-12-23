# Architecture

## Source layout

- [`src/css-components`](../src/css-components): shared styles, browser
  enhancements, and CSS component stories.
- [`src/dxp`](../src/dxp): Squiz component directories, manifests,
  render functions, previews, styles, browser scripts, and stories.
  [`entry.js`](../src/dxp/entry.js) collects browser-facing assets.
- [`src/_shared`](../src/_shared): local utilities needed by the extracted
  components and stories. Do not reintroduce a dependency on the monorepo's
  workspace-only Squiz Factory package.
- [`src/figma.tokens.json`](../src/figma.tokens.json): manually supplied
  token source.

## Browser assets and tokens

`npm run build` uses [`build-assets.mjs`](../scripts/build-assets.mjs) and
[`build-tokens.mjs`](../scripts/build-tokens.mjs) to produce the minified
`dist/css/index.css`, `dist/js/index.js`, and `dist/css/ds-tokens.css`. SVGs used by the
component CSS are embedded, and shared custom media queries are resolved.
These are the public, Git-trackable asset outputs; do not put DXP deployment
folders or Storybook's static site in `dist`.

The token compiler preserves namespaced variables and provides semantic
variables used by components. It resolves Figma references using normalized
names and reports unsupported types or missing references as errors. It
provides NTG as the default theme and Central via `data-theme="central"`.
Responsive typography uses mobile values below 768px and desktop values
from 768px. Preserve compatibility aliases, including the source token's
`pirmary` spelling, unless a deliberate migration is requested.

Consumers load token CSS before component CSS, then load the JavaScript.
After content is available, `window.__ntgds__.run()` initializes registered
enhancements; consumers can call it again after inserting content.

## Squiz DXP

[`build-dxp.mjs`](../scripts/build-dxp.mjs) prepares individual deployment
packages in the ignored `.dxp-build` directory. It bundles function entries,
resolves local manifest `$include` references, converts JSONC, and prepares
previews. The compiled namespace is `ntg-web-design-system`, inherited from
the original project configuration.

The standalone implementation uses the official `@squiz/dxp-cli-next` CLI
for DXP development and deployment. The preparation step is needed because
the source uses monorepo-style includes and JSONC; it is not the original
workspace-only Squiz Factory build.

## Storybook

[`.storybook`](../.storybook) uses the Web Components/Vite framework,
component stories, Docs, Accessibility, and an NTG/Central theme toolbar.
Previews use the generated token CSS and source component assets. Static
Storybook output goes to the ignored `docs` directory, separately
from `dist`.
