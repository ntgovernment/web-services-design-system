import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfoMock from '../../_shared/plugins/squizInfo.mock.js';
import comp from './main.js';



function fakeImageAsset({ id, name, alt }) {
  return {
    type: 'type_image',
    name,
    alt,
    caption: name,
    imageVariations: {
      original: {
        url: `https://picsum.photos/id/${id}/640/480`,
        width: 640,
        height: 480,
        mimeType: 'image/jpeg',
        byteSize: 65536,
        sha1Hash: `${id}aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`.slice(0, 40),
        aspectRatio: '4:3',
      },
    },
  };
}

/**
 * This component resolves each entry in `imageSources` at render time via
 * info.fns.resolveUri(source), a real DXP edge capability the local dev-ui's
 * own mock does not exercise meaningfully (it always returns a generic fake
 * "page" asset, regardless of the URI). These fake assets exist purely so
 * the multi-source resolution *logic* in main.js can be verified here in
 * Storybook -- they say nothing about what a real connected Matrix backend
 * actually returns. Folder expansion was tried and removed -- confirmed
 * non-functional against a real Squiz backend, see the spec's assumption 3.
 */
const FAKE_ASSETS = {
  'matrix-asset://demo-single-image': fakeImageAsset({
    id: 1015,
    name: 'Mountain Serenity',
    alt: 'Scenic mountain landscape with gradient sky and green fields',
  }),
  'matrix-asset://demo-single-image-2': fakeImageAsset({
    id: 1016,
    name: 'Urban Exploration',
    alt: 'Urban scene with grey tones and industrial elements',
  }),
};

/**
 * main.js accepts both a bare asset and a { ok, data } envelope (see
 * image-gallery.spec.md assumption 7) -- this mock returns the bare
 * shape, matching the believed-real live-page behaviour.
 */
function resolveUriMock(uri) {
  return FAKE_ASSETS[uri] ?? null;
}

/**
 * squizStoryRenderer's installed signature only takes `main` -- it does not
 * accept a second (resolveUri-mock) constructor argument, so that argument
 * was previously silently ignored. The returned render function's own
 * `info` parameter must be supplied at each call site instead; without it,
 * every story rendered an empty grid (`resolveImages` bails out as soon as
 * `typeof fns?.resolveUri !== 'function'`) even though the separately
 * precomputed "Show code" HTML (built via a direct `comp.main(args,
 * mockInfo)` call below) looked correct.
 */
const squiz = squizStoryRenderer(comp.main);
const mockInfo = squizInfoMock({ mock: { resolveUri: resolveUriMock } });

export default {
  title: 'dxp components/Image Gallery',
};

const singleImageArgs = { imageSources: ['matrix-asset://demo-single-image'] };
const singleImageHtml = await squiz.markup(singleImageArgs, mockInfo);

export const SingleImage = {
  render: (args) => squiz(args, mockInfo),
  args: singleImageArgs,
  argTypes: {
    imageSources: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings, each a single image. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://demo-single-image, matrix-asset://demo-single-image-2.',
    },
  },
  parameters: {
    docs: {
      description: { story: 'imageSources has one entry pointing directly at a single image asset -- the gallery shows just that one image.' },
      source: { code: singleImageHtml, language: 'html', type: 'code' },
    },
  },
};

const multipleImagesArgs = { imageSources: ['matrix-asset://demo-single-image', 'matrix-asset://demo-single-image-2'] };
const multipleImagesHtml = await squiz.markup(multipleImagesArgs, mockInfo);

export const MultipleImages = {
  render: () => squiz(multipleImagesArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'imageSources has two individually-picked image entries. Demonstrates that the field supports selecting several images directly, not just one.' },
      source: { code: multipleImagesHtml, language: 'html', type: 'code' },
    },
  },
};

const unresolvableArgs = { imageSources: ['matrix-asset://does-not-exist'] };
const unresolvableHtml = await squiz.markup(unresolvableArgs, mockInfo);

export const Unresolvable = {
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'A source that fails to resolve at all contributes nothing, rendering an empty gallery rather than throwing.' },
      source: { code: unresolvableHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * `imageFolder` is fetched via a plain fetch() against `info.env.CONTENT_API_URL`
 * (a Matrix REST resource acting as an authenticated Content API proxy), not
 * info.fns -- squizInfoMock only mocks info.fns.resolveUri, so this stubs
 * the global fetch instead, conditional on the URL so it doesn't interfere
 * with anything else that might call fetch(). Installed once at module
 * scope (not scoped/restored per-call) so it's still active whenever
 * Storybook actually invokes the async render internally. Response shape
 * ({id, name, url, cardTitle, cardDescription, cardPhoto, cardIcon, ...} --
 * cardDescription etc. are top-level arrays, NOT nested under a `metadata`
 * key like the old Asset Listing feed) confirmed live against a real folder
 * via the content-api-picker debug component -- see image-gallery.spec.md
 * _specAssumptions ref 6.
 *
 * squizInfoMock's `env` is always overwritten with `import.meta.env`
 * (see squizInfo.mock.ts), so CONTENT_API_URL can't be set through its
 * overload -- `folderInfo` below merges a fake value on top instead.
 */
const FAKE_FOLDER_CHILDREN = [
  {
    id: '2001',
    name: 'coastal-track.jpg',
    url: 'https://picsum.photos/id/1043/1200/800',
    cardTitle: ['coastal-track.jpg'],
    cardDescription: ['Coastal walking track at sunrise.'],
    cardPhoto: [],
    cardIcon: ['briefcase'],
    'content-cardButtonText': [],
    'content-cardTopic': [],
    cardGroupLinks: [],
  },
  {
    id: '2002',
    name: 'lighthouse.jpg',
    url: 'https://picsum.photos/id/1044/1200/800',
    cardTitle: ['lighthouse.jpg'],
    cardDescription: [],
    cardPhoto: [],
    cardIcon: ['briefcase'],
    'content-cardButtonText': [],
    'content-cardTopic': [],
    cardGroupLinks: [],
  },
];

const FAKE_CONTENT_API_URL = 'https://fake-content-api.example/child-list';

const realFetch = globalThis.fetch?.bind(globalThis);
globalThis.fetch = async (url, ...rest) => {
  if (typeof url === 'string' && url.startsWith(FAKE_CONTENT_API_URL)) {
    return { ok: true, json: async () => FAKE_FOLDER_CHILDREN };
  }
  return realFetch(url, ...rest);
};

const folderInfo = { ...mockInfo, env: { ...mockInfo.env, CONTENT_API_URL: FAKE_CONTENT_API_URL } };
const folderArgs = { imageFolder: 'matrix-asset://ntg/2000' };
const folderHtml = await squiz.markup(folderArgs, folderInfo);

export const Folder = {
  render: () => squiz(folderArgs, folderInfo),
  parameters: {
    docs: {
      description: { story: 'imageFolder is set to a folder asset -- the gallery shows every image CONTENT_API_URL returns for it (mocked here via a stubbed global fetch; real shape confirmed against a live Squiz backend via the content-api-picker debug component).' },
      source: { code: folderHtml, language: 'html', type: 'code' },
    },
  },
};
