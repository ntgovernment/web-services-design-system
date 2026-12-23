# Project workflow

Run commands from the repository root. The current toolchain requires
Node.js 24.22.1 or later.

## Setup and browser assets

```sh
npm install
npm run build
```

Replace `src/figma.tokens.json` with the manually supplied Figma export when
tokens change, then rebuild. Inspect `dist/css/ds-tokens.css`, `dist/css/index.css`,
and `dist/js/index.js`; no per-component folders belong in `dist`. The output
is intended to remain visible to Git.

## DXP components

```sh
npm run build:dxp
npm run build:dxp -- accordion
npm run dxp -- cmp deploy .dxp-build/accordion --dry-run
npm run dxp -- cmp dev-ui .dxp-build/accordion
```

The first command prepares all components; the second prepares one.
Authenticate with `npm run dxp -- auth login` before an actual deployment,
and consult `npm run dxp -- cmp deploy --help` for tenant options. Do not
deploy, bump component versions, or change a tenant without an explicit
request. DXP preview wrappers need hosted asset URLs to load the bundles.

## Storybook

```sh
npm run storybook
npm run storybook:build
```

The development server normally runs at `http://localhost:6006`. Both
commands rebuild assets first; restart Storybook after changing the Figma
token source. The static build is written to the ignored `docs` directory,
not `dist`.
Use the theme toolbar to check NTG and Central.

The preview uses Google Fonts and the original Font Awesome kit. The kit
returned HTTP 403 on localhost during testing, so some icons may require an
authorized kit URL in [`.storybook/main.js`](../.storybook/main.js).

## Verification

```sh
npm test
npm run test:storybook
```

`npm test` builds browser assets and DXP packages and runs focused build
tests. `npm run test:storybook` builds Storybook and checks story indexing
and compiled CSS. For changes affecting rendered behavior, also check
representative stories, the theme switcher, and interactions in a browser.
Use a Squiz CLI dry run when changing DXP packaging; a dry run is not an
actual deployment.
