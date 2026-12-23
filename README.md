# Web Design System Light

The component source comes from `design-system/ntg/src` in the monorepo.
The required Squiz Factory utilities are kept locally in `src/_shared`.

Project decisions and conventions are documented in
[`context/project-overview.md`](./context/project-overview.md). Developers
using an AI tool that does not automatically load project guidance should
include the relevant `context` files in its prompt.

## Build assets

Install Node.js 24.22.1 or later and run:

```sh
npm install
npm run build
```

The build produces three minified files in `dist`:

- `dist/css/ds-tokens.css`: CSS variables compiled from `src/figma.tokens.json`.
- `dist/css/index.css`: shared and component styles, including embedded SVG assets.
- `dist/js/index.js`: component browser-side JavaScript.

Load `ds-tokens.css` before `index.css`, then load `index.js` on the page.
After the page content is present, call `window.__ntgds__.run()` to initialize
the registered component enhancements. Call it again after inserting new
component content, as needed.

The token source can be replaced with a new Figma export before rebuilding.
NTG is the default theme; set `data-theme="central"` on an element to use
Central tokens within it. Typography uses mobile values below 768px and
desktop values from 768px. The generated tokens include the original
namespaced values as well as the semantic names used by the components.

## Squiz DXP components

The asset build does not produce DXP deployment packages. Build them separately
outside `dist` with `npm run build:dxp`, or build one with
`npm run build:dxp -- accordion`. The namespace is `ntg-web-design-system`.
The official Squiz DXP CLI is available through `npm run dxp`, for example:

```sh
npm run dxp -- cmp deploy .dxp-build/accordion --dry-run
npm run dxp -- cmp dev-ui .dxp-build/accordion
```

Authenticate with `npm run dxp -- auth login` before deploying without
`--dry-run`. Consult `npm run dxp -- cmp deploy --help` for tenant options.
DXP preview wrappers need your hosted asset URLs added to load the bundles.

## Storybook

Run `npm run storybook` and open <http://localhost:6006> to browse the CSS
and DXP component stories. Use the toolbar to switch between NTG and Central
themes. `npm run storybook:build` produces a static site in the ignored
`docs` directory, separate from `dist`. Both commands rebuild the token
CSS first; restart Storybook after changing the Figma token source.
Run `npm run test:storybook` to build and check the story index and styles.
The preview uses Google Fonts and the original Font Awesome kit. The kit
returned HTTP 403 on localhost during testing, so some icons may require an
authorized kit URL in `.storybook/main.js`.
