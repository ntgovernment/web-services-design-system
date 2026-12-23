import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import comp from './main.js';
const squiz = squizStoryRenderer(comp.main);

export default {
  title: 'dxp components/Banner',
  parameters: {
    layout: 'fullscreen',
  },
};

const primaryArgs = {
  variant: 'primary',
  title: 'Page title',
  description: 'Optional short description of the page goal',
  cta: { text: 'Call to action', url: '#' },
  linksHeading: 'Popular',
  links: [
    { text: 'Bus timetables and maps', url: '#' },
    { text: 'Check your rego', url: '#' },
    { text: 'Find a Motor Vehicle Registry (MVR)', url: '#' },
    { text: 'Government priorities', url: '#' },
  ]
};
const primaryHtml = await squiz.markup(primaryArgs);

export const Primary = {
  render: (args) => squiz(args),
  args: primaryArgs,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    title: { control: 'text' },
    description: { control: 'text' },
    descriptionLink: { control: 'object', description: 'SquizLink -- Asset Tree pick or a manual URL. Optional inline link appended to the description text; blank/unset omits it.' },
    cta: { control: 'object', description: 'SquizLink -- Asset Tree pick or a manual URL. Blank/unset hides the button.' },
    ctaVariant: { control: 'select', options: ['primary', 'secondary', 'tertiary'] },
    secondaryCta: { control: 'object', description: 'SquizLink -- second CTA button, stacked below the first. Only shown when there\'s no links panel.' },
    secondaryCtaVariant: { control: 'select', options: ['primary', 'secondary', 'tertiary'] },
    linksHeading: { control: 'select', options: ['Popular', 'Featured', 'Related'] },
    links: { control: 'object', description: 'Array of SquizLink items -- each is an Asset Tree pick or a manual URL.' },
    breadcrumbs: { control: 'object' },
    label: { control: 'text', description: 'Breadcrumb parent label shortcut (e.g. "Home").' },
    href: { control: 'text', description: 'Breadcrumb parent URL shortcut.' },
    visibilityOptions: { control: 'object' },
  },
  parameters: {
    docs: { source: { code: primaryHtml, language: 'html', type: 'code' } },
  },
};

const secondaryArgs = {
  variant: 'secondary',
  title: 'Page title',
  description: 'Optional short description of the page goal',
  cta: { text: 'Call to action', url: '#' },
  linksHeading: 'Popular',
  links: [
    { text: 'Bus timetables and maps', url: '#' },
    { text: 'Check your rego', url: '#' },
    { text: 'Find a Motor Vehicle Registry (MVR)', url: '#' },
    { text: 'Government priorities', url: '#' },
  ],
  label: 'Home',
  href: '/',
};
const secondaryHtml = await squiz.markup(secondaryArgs);

export const Secondary = {
  render: () => squiz(secondaryArgs),
  parameters: {
    docs: { source: { code: secondaryHtml, language: 'html', type: 'code' } },
  },
};

const completeArgs = {
  variant: 'primary',
  title: 'Northern Territory Government Services and Information Portal',
  description:
    'Access comprehensive information about Northern Territory Government services, programs, and initiatives. Whether you\'re a resident, business owner, or visitor, find everything you need to interact with government services online.',
  cta: { text: 'Get started with services', url: '#' },
  ctaVariant: 'secondary',
  linksHeading: 'Popular',
  links: [
    { text: "Driver's license renewal and applications", url: '#' },
    { text: 'Business registration and licensing', url: '#' },
    { text: 'Property and land information services', url: '#' },
    { text: 'Health and community programs', url: '#' },
    { text: 'Education and training resources', url: '#' },
  ],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services portal', isCurrent: true },
  ],
  visibilityOptions: { showDecorative: true },
};
const completeHtml = await squiz.markup(completeArgs);

export const Complete = {
  render: () => squiz(completeArgs),
  parameters: {
    docs: { source: { code: completeHtml, language: 'html', type: 'code' } },
  },
};

const primaryFeaturedArgs = {
  variant: 'primary',
  title: 'Health and Wellbeing',
  description:
    'Access health services, find medical facilities, and learn about public health programs in the Northern Territory.',
  cta: { text: 'Find health services', url: '#' },
  linksHeading: 'Featured',
  links: [
    { text: 'COVID-19 information', url: '#' },
    { text: 'Mental health support', url: '#' },
    { text: 'Hospital locations', url: '#' },
    { text: 'Medicare services', url: '#' },
  ],
  label: 'Home',
  href: '/',
};
const primaryFeaturedHtml = await squiz.markup(primaryFeaturedArgs);

export const PrimaryFeatured = {
  render: () => squiz(primaryFeaturedArgs),
  parameters: {
    docs: { source: { code: primaryFeaturedHtml, language: 'html', type: 'code' } },
  },
};

const primaryRelatedArgs = {
  variant: 'primary',
  title: 'Business and Industry',
  description:
    'Start a business, apply for licenses and permits, and access business support services.',
  cta: { text: 'Register your business', url: '#' },
  linksHeading: 'Related',
  links: [
    { text: 'Business grants', url: '#' },
    { text: 'Trade licenses', url: '#' },
    { text: 'Industry regulations', url: '#' },
    { text: 'Export assistance', url: '#' },
  ],
  label: 'Home',
  href: '/',
};
const primaryRelatedHtml = await squiz.markup(primaryRelatedArgs);

export const PrimaryRelated = {
  render: () => squiz(primaryRelatedArgs),
  parameters: {
    docs: { source: { code: primaryRelatedHtml, language: 'html', type: 'code' } },
  },
};

const secondaryFeaturedArgs = {
  variant: 'secondary',
  title: 'Transport Services',
  description:
    'Access public transport information, vehicle registration, and licensing services.',
  cta: { text: 'View all transport services', url: '#' },
  linksHeading: 'Featured',
  links: [
    { text: "Renew your driver's license", url: '#' },
    { text: 'Register a vehicle', url: '#' },
    { text: 'Road safety information', url: '#' },
    { text: 'Public transport timetables', url: '#' },
    { text: 'Apply for driving permit', url: '#' },
  ],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Transport', isCurrent: true },
  ],
};
const secondaryFeaturedHtml = await squiz.markup(secondaryFeaturedArgs);

export const SecondaryFeatured = {
  render: () => squiz(secondaryFeaturedArgs),
  parameters: {
    docs: { source: { code: secondaryFeaturedHtml, language: 'html', type: 'code' } },
  },
};

const withoutDecorativeArgs = {
  variant: 'primary',
  title: 'Clean Banner Design',
  description:
    'This banner demonstrates the component without decorative background elements.',
  cta: { text: 'Learn more', url: '#' },
  visibilityOptions: { showDecorative: false },
  linksHeading: 'Popular',
  links: [
    { text: 'Service 1', url: '#' },
    { text: 'Service 2', url: '#' },
    { text: 'Service 3', url: '#' },
  ],
};
const withoutDecorativeHtml = await squiz.markup(withoutDecorativeArgs);

export const WithoutDecorative = {
  render: () => squiz(withoutDecorativeArgs),
  parameters: {
    docs: { source: { code: withoutDecorativeHtml, language: 'html', type: 'code' } },
  },
};

const withoutCtaArgs = {
  variant: 'primary',
  title: 'Banner Without a Call to Action',
  description:
    'This banner demonstrates the component with the call to action button hidden.',
  cta: { text: 'Learn more', url: '#' },
  visibilityOptions: { showCta: false },
  linksHeading: 'Popular',
  links: [
    { text: 'Service 1', url: '#' },
    { text: 'Service 2', url: '#' },
    { text: 'Service 3', url: '#' },
  ],
};
const withoutCtaHtml = await squiz.markup(withoutCtaArgs);

export const WithoutCta = {
  render: () => squiz(withoutCtaArgs),
  parameters: {
    docs: { source: { code: withoutCtaHtml, language: 'html', type: 'code' } },
  },
};

const withDescriptionLinkArgs = {
  variant: 'secondary',
  title: 'Community Consultation Opens for Major Project',
  description:
    'Residents are invited to provide feedback on proposed infrastructure improvements in the greater Darwin area.',
  descriptionLink: { text: 'Read the full announcement', url: '#' },
  cta: { text: 'Have your say', url: '#' },
  linksHeading: 'Popular',
  links: [
    { text: 'Bus timetables and maps', url: '#' },
    { text: 'Check your rego', url: '#' },
  ],
  label: 'Home',
  href: '/',
};
const withDescriptionLinkHtml = await squiz.markup(withDescriptionLinkArgs);

export const WithDescriptionLink = {
  render: () => squiz(withDescriptionLinkArgs),
  parameters: {
    docs: { source: { code: withDescriptionLinkHtml, language: 'html', type: 'code' } },
  },
};

const minimalArgs = {
  variant: 'secondary',
  title: 'Page title',
  description: 'Optional short description of the page goal',
  visibilityOptions: { showDecorative: false },
};
const minimalHtml = await squiz.markup(minimalArgs);

export const Minimal = {
  render: () => squiz(minimalArgs),
  parameters: {
    docs: { source: { code: minimalHtml, language: 'html', type: 'code' } },
  },
};

/**
 * Modelled on a real production page pattern (a publications/document
 * landing page) using generic placeholder content: secondary variant, full
 * breadcrumb trail, a CTA button, and no links panel -- no linksHeading/
 * links supplied at all, distinct from omitting them via empty strings/
 * arrays. The CTA renders in the links column's position, not inline under
 * the description -- see renderCtaAside in main.js.
 */
const withCtaArgs = {
  variant: 'secondary',
  title: 'Publication title',
  description:
    "Optional short description of the publication or resource, summarising what it covers and who it's for.",
  cta: { text: 'Download the report (PDF)', url: '#' },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Publications', href: '/publications' },
    { label: 'Current page', isCurrent: true },
  ],
  visibilityOptions: { showDecorative: false },
};
const withCtaHtml = await squiz.markup(withCtaArgs);

export const WithCta = {
  name: 'With CTA',
  render: () => squiz(withCtaArgs),
  parameters: {
    docs: { source: { code: withCtaHtml, language: 'html', type: 'code' } },
  },
};

/**
 * Two CTA buttons stacked in the aside column, each with its own
 * independently-selected style -- matches a reference screenshot of a
 * "Digital Futures Strategy" page (a solid primary "Download the strategy"
 * button above an outlined secondary "Download the summary" button). No
 * links panel -- `secondaryCta` only ever renders in this aside-stack slot,
 * never inline under the description. See banner.spec.md assumption 17.
 */
const twoCtaButtonsArgs = {
  variant: 'secondary',
  title: 'Digital Futures Strategy 2026-2028',
  description:
    'Technology plays a key role in many aspects of our lives, and increasing the use of modern technology will empower Territorians and grow our economy. The NT Government can simplify touchpoints and reduce burden for business and the community.',
  cta: { text: 'Download the strategy (PDF)', url: '#' },
  ctaVariant: 'primary',
  secondaryCta: { text: 'Download the summary (PDF)', url: '#' },
  secondaryCtaVariant: 'secondary',
  visibilityOptions: { showDecorative: false },
};
const twoCtaButtonsHtml = await squiz.markup(twoCtaButtonsArgs);

export const TwoCtaButtons = {
  name: 'Two CTA Buttons',
  render: () => squiz(twoCtaButtonsArgs),
  parameters: {
    docs: {
      description: { story: '`secondaryCta`/`secondaryCtaVariant` add a second CTA button, stacked below the first and stretched to full width -- each CTA has its own independently-selected style (primary/secondary/tertiary). Only appears when there\'s no links panel.' },
      source: { code: twoCtaButtonsHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * `cta` and each `links[]` entry as a manually-typed { text, url } object
 * with no `assetId` -- SquizLink's "manual" path, as opposed to an Asset
 * Tree pick (which the platform stamps with an `assetId`). A bare string is
 * NOT used here even though `resolveLink()` in main.js still accepts one
 * defensively -- real deploy validation rejects a bare string against the
 * live SquizLink schema (confirmed by a failed deploy on a relative-path
 * string value), so manual entry is always the object shape without
 * `assetId`, matching every other object-shaped link default/preview in
 * this component. See banner.spec.md assumption 14. `links[]` entries are
 * SquizLink values directly, not wrapped in a `{link: ...}` object -- a
 * wrapped shape broke the real Matrix asset picker (assumption 15).
 */
const withManualLinksArgs = {
  variant: 'primary',
  title: 'Manually-Typed Links',
  description: 'The CTA and every panel link below are manually-typed URLs (no assetId), not Asset Tree picks.',
  cta: { text: 'Manual CTA link', url: 'https://example.com/manual-cta-url' },
  linksHeading: 'Popular',
  links: [
    { text: 'Manual link one', url: 'https://example.com/manual-link-one' },
    { text: 'Manual link two', url: 'https://example.com/manual-link-two' },
  ],
};
const withManualLinksHtml = await squiz.markup(withManualLinksArgs);

export const WithManualLinks = {
  render: () => squiz(withManualLinksArgs),
  parameters: {
    docs: {
      description: { story: '`cta` and each `links[]` entry set as a { text, url } object with no `assetId` -- SquizLink\'s manual-entry path, as opposed to an Asset Tree pick.' },
      source: { code: withManualLinksHtml, language: 'html', type: 'code' },
    },
  },
};
