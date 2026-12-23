# Code standards

## General

- Keep changes focused on the request. Preserve existing behavior and
  component contracts unless a change is intentional.
- Follow the conventions already present in the affected files; the
  extracted source has mixed historical formatting. Prefer existing shared
  helpers to duplicate implementations.
- Keep the repository independent of the original monorepo and its workspace
  packages. Do not add a remote token injection step.
- Handle invalid input and build failures explicitly. Do not silently hide
  errors or replace missing token values with invented defaults.

## Components and styles

- Keep each DXP component's render function, manifest, styles, browser
  behavior, previews, and stories together under `src/dxp/<component>`,
  following the existing component's structure.
- Preserve Squiz manifest inputs, preview data, editor attributes, and
  accessibility semantics. Use existing escaping helpers for text and URLs;
  preserve intentionally formatted HTML fields according to their contract.
- Use the supplied design tokens and existing semantic CSS variables where
  appropriate. Avoid renaming token variables or changing theme behavior
  without a migration.
- Use the existing custom media definitions in
  [`custom-media.css`](../src/css-components/custom-media.css). Add new
  browser-facing component assets to the relevant entry point so they are
  included in the shared build.
- Preserve existing component initialization behavior and make interactive
  stories exercise the real browser enhancement where practical.

## Generated files and testing

- Edit source files, not generated bundles or DXP deployment packages.
  Rebuild `dist` when an asset or token change affects it; keep the requested
  three-file output shape under `dist/css` and `dist/js`, and do not ignore
  `dist` in Git.
- Add focused tests for introduced or fixed behavior. Check both theme
  variants, responsive tokens, component interaction, or DXP packaging when
  relevant to the change.
- Keep Storybook stories and documentation in step with component behavior.
  Update the context documents when an architectural or workflow decision
  changes.
