import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfoMock from '../../_shared/plugins/squizInfo.mock.js';
import comp from './main.js';

const FAKE_ASSETS_By_ID = {
  // populated by fakeFile() calls
};

/**
 * A "File" asset -- title/url come from the asset itself (the same `name`/
 * `url` fields confirmed working for `card`'s own resolveUri usage), file
 * size is read from a nested `attributes` object (matching the real
 * MatrixAssetSchema shape confirmed via `card`'s own resolved-asset mocks),
 * and description is read from the `page-description` metadata field
 * (per explicit user correction -- see document.spec.md assumption 3).
 * File type/icon is derived from the url's own extension, not a separate
 * field.
 */
function fakeFile({ id, name, url, fileSizeReadable, description }) {
  const asset = {
    id: String(id),
    type: 'file',
    name,
    url,
    attributes: {
      file_size_readable: fileSizeReadable,
    },
    metadata: description ? { 'page-description': [description] } : {},
  };
  FAKE_ASSETS_By_ID[String(id)] = asset;
  return asset;
}

fakeFile({
  id: 4001,
  name: 'Annual Report 2025',
  url: 'https://example.com/files/annual-report-2025.docx',
  fileSizeReadable: '182 KB',
  description: 'The full annual report, covering performance, budget, and community outcomes for the year.',
});
fakeFile({
  id: 4002,
  name: 'Budget Summary',
  url: 'https://example.com/files/budget-summary.xlsx',
  fileSizeReadable: '2.4 MB',
});
fakeFile({
  id: 4003,
  name: 'Community Consultation Guidelines',
  url: 'https://example.com/files/consultation-guidelines.pdf',
  fileSizeReadable: '946 KB',
  description: 'Guidelines for participating in the community consultation process.',
});
fakeFile({
  id: 4004,
  name: 'Stakeholder Presentation',
  url: 'https://example.com/files/stakeholder-presentation.pptx',
  fileSizeReadable: '4.8 MB',
});

/**
 * This component resolves every selected asset at render time via
 * info.fns.resolveUri(uri) -- which may return a { ok, data } envelope or the
 * bare asset (see card.spec.md assumption 4); most stories mock the
 * envelope, PDF mocks the bare asset. This Storybook fake is a separate,
 * project-controlled mock that exists purely so the resolution *logic* in
 * main.js can be verified here without a real Matrix backend.
 */
const mockInfo = squizInfoMock({
  mock: {
    resolveUri(uri) {
      const assetId = /^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(uri ?? ''))?.[1];
      return { ok: true, data: FAKE_ASSETS_By_ID[assetId] ?? null };
    },
  },
});

/**
 * "Show code" can't dynamically capture our output: the shared
 * squizStoryRenderer wraps it in lit's until() because main() is async
 * (per the DXP edge contract), but Storybook's web-components source
 * decorator reads the rendered container's innerHTML synchronously, before
 * that promise resolves -- so dynamic capture always sees an empty result.
 * Precomputing the real HTML here and handing it to Storybook explicitly
 * is the only reliable way to show it.
 */
const squiz = squizStoryRenderer(comp.main);

export default {
  title: 'dxp components/Document',
  parameters: {
    layout: 'padded',
  },
};

const defaultArgs = {
  assets: [
    'matrix-asset://ntg/4001',
    'matrix-asset://ntg/4003',
    'matrix-asset://ntg/4002',
    'matrix-asset://ntg/4004',
  ],
};
// Same fakes, but resolveUri returns the bare asset (no { ok, data } envelope)
const mockInfoBare = squizInfoMock({
  mock: {
    resolveUri(uri) {
      const assetId = /^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(uri ?? ''))?.[1];
      return FAKE_ASSETS_By_ID[assetId] ?? null;
    },
  },
});

const defaultHtml = await squiz.markup(defaultArgs, mockInfo);

export const Default = {
  render: (args) => squiz(args, mockInfo),
  args: defaultArgs,
  argTypes: {
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/4001 through /4004.',
    },
    download: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: { story: 'Multiple selected documents -- one card per asset, in the order selected.' },
      source: { code: defaultHtml, language: 'html', type: 'code' },
    },
  },
};

const singleArgs = {
  assets: ['matrix-asset://ntg/4001'],
};
const singleHtml = await squiz.markup(singleArgs, mockInfo);

export const Single = {
  render: () => squiz(singleArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'One selected document, with a description (read from the asset\'s own attributes -- see document.spec.md assumption 3).' },
      source: { code: singleHtml, language: 'html', type: 'code' },
    },
  },
};

const withoutDescriptionArgs = {
  assets: ['matrix-asset://ntg/4002'],
};
const withoutDescriptionHtml = await squiz.markup(withoutDescriptionArgs, mockInfo);

export const WithoutDescription = {
  render: () => squiz(withoutDescriptionArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'The selected asset has no description attribute set -- the description paragraph is not rendered at all.' },
      source: { code: withoutDescriptionHtml, language: 'html', type: 'code' },
    },
  },
};

const pdfArgs = {
  assets: ['matrix-asset://ntg/4003'],
};
const pdfHtml = await squiz.markup(pdfArgs, mockInfoBare);

export const PDF = {
  render: () => squiz(pdfArgs, mockInfoBare),
  parameters: {
    docs: { source: { code: pdfHtml, language: 'html', type: 'code' } },
  },
};

const xlsxArgs = {
  assets: ['matrix-asset://ntg/4002'],
};
const xlsxHtml = await squiz.markup(xlsxArgs, mockInfo);

export const XLSX = {
  render: () => squiz(xlsxArgs, mockInfo),
  parameters: {
    docs: { source: { code: xlsxHtml, language: 'html', type: 'code' } },
  },
};

const pptxArgs = {
  assets: ['matrix-asset://ntg/4004'],
};
const pptxHtml = await squiz.markup(pptxArgs, mockInfo);

export const PPTX = {
  render: () => squiz(pptxArgs, mockInfo),
  parameters: {
    docs: { source: { code: pptxHtml, language: 'html', type: 'code' } },
  },
};

const unresolvableArgs = {
  assets: ['matrix-asset://ntg/9999999'],
};
const unresolvableHtml = await squiz.markup(unresolvableArgs, mockInfo);

export const Unresolvable = {
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'An asset that fails to resolve contributes nothing, rendering an empty list rather than throwing.' },
      source: { code: unresolvableHtml, language: 'html', type: 'code' },
    },
  },
};
