import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import comp from './main.js';
import primaryDefaultArgs from './previews/primary-default.data.json';
import primaryHoverArgs from './previews/primary-hover.data.json';
import primaryFocusArgs from './previews/primary-focus.data.json';
import primaryPopulatedArgs from './previews/primary-populated.data.json';
import secondaryDefaultArgs from './previews/secondary-default.data.json';
import secondaryHoverArgs from './previews/secondary-hover.data.json';
import secondaryFocusArgs from './previews/secondary-focus.data.json';
import secondaryPopulatedArgs from './previews/secondary-populated.data.json';

const squiz = squizStoryRenderer(comp.main);

export default {
  title: 'Z dev tests/Search Field',
};
const primaryDefaultHtml = await squiz.markup(primaryDefaultArgs);

export const PrimaryDefault = {
  render: (args) => squiz(args),
  args: primaryDefaultArgs,
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
    },
    state: {
      control: 'select',
      options: ['default', 'hover', 'focus', 'populated'],
    },
    showClear: { control: 'boolean' },
    searchIconLabel: { control: 'text' },
  },
  parameters: {
    docs: { source: { code: primaryDefaultHtml, language: 'html', type: 'code' } },
  },
};

const primaryHoverHtml = await squiz.markup(primaryHoverArgs);

export const PrimaryHover = {
  render: () => squiz(primaryHoverArgs),
  parameters: {
    docs: { source: { code: primaryHoverHtml, language: 'html', type: 'code' } },
  },
};

const primaryFocusHtml = await squiz.markup(primaryFocusArgs);

export const PrimaryFocus = {
  render: () => squiz(primaryFocusArgs),
  parameters: {
    docs: { source: { code: primaryFocusHtml, language: 'html', type: 'code' } },
  },
};

const primaryPopulatedHtml = await squiz.markup(primaryPopulatedArgs);

export const PrimaryPopulated = {
  render: () => squiz(primaryPopulatedArgs),
  parameters: {
    docs: { source: { code: primaryPopulatedHtml, language: 'html', type: 'code' } },
  },
};

const secondaryDefaultHtml = await squiz.markup(secondaryDefaultArgs);

export const SecondaryDefault = {
  render: () => squiz(secondaryDefaultArgs),
  parameters: {
    docs: { source: { code: secondaryDefaultHtml, language: 'html', type: 'code' } },
  },
};

const secondaryHoverHtml = await squiz.markup(secondaryHoverArgs);

export const SecondaryHover = {
  render: () => squiz(secondaryHoverArgs),
  parameters: {
    docs: { source: { code: secondaryHoverHtml, language: 'html', type: 'code' } },
  },
};

const secondaryFocusHtml = await squiz.markup(secondaryFocusArgs);

export const SecondaryFocus = {
  render: () => squiz(secondaryFocusArgs),
  parameters: {
    docs: { source: { code: secondaryFocusHtml, language: 'html', type: 'code' } },
  },
};

const secondaryPopulatedHtml = await squiz.markup(secondaryPopulatedArgs);

export const SecondaryPopulated = {
  render: () => squiz(secondaryPopulatedArgs),
  parameters: {
    docs: { source: { code: secondaryPopulatedHtml, language: 'html', type: 'code' } },
  },
};
