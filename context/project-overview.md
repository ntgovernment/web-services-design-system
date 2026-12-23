# Project overview

## Purpose and scope

Web Design System Light is a standalone home for the NT Government design
system components. Its initial source was copied from
`design-system/ntg/src` on the `dev` branch of
`web-design-system-monorepo`, including the CSS components and Squiz DXP
components.

The requested scope is the components, not a copy of the full monorepo or
its other workspace packages. Keep the project independently usable; add
only dependencies needed for its build, components, or development tools.
The small set of required former Squiz Factory utilities lives in
[`src/_shared`](../src/_shared).

## Decisions

- Figma design tokens are supplied manually as
  [`src/figma.tokens.json`](../src/figma.tokens.json), rather than injected
  from another repository. Compile them into `dist/css/ds-tokens.css`.
- Deliver the component styles and browser JavaScript as the minified
  `dist/css/index.css` and `dist/js/index.js`, not as per-component folders
  in `dist`. Keep `dist` trackable by Git.
- Retain a Squiz DXP CLI workflow for component development and deployment.
  DXP deployment packages are built separately from the public asset bundles.
- Provide Storybook based on the original project's component stories and
  development experience. Its static build goes in `docs`, separate from
  the component bundles.

## Context documents

- [Architecture](architecture.md): source layout and build boundaries.
- [Code standards](code-standards.md): conventions for changes.
- [Project workflow](project-workflow.md): commands and verification.

These are shared project context for people and AI tools, not a substitute
for an explicit new request. Update them when project decisions change.
