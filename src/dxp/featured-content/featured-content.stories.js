import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfoMock from '../../_shared/plugins/squizInfo.mock.js';
import comp from './main.js';

const FAKE_ASSETS_By_ID = {
  // populated by fakeImage() calls
};

function fakeImage({ id, name, url, alt }) {
  const asset = {
    id: String(id),
    type: 'image',
    name,
    alt,
    url,
    urls: [url],
    imageVariations: {
      original: { url, width: 900, height: 700 },
    },
  };
  FAKE_ASSETS_By_ID[String(id)] = asset;
  return asset;
}

fakeImage({
  id: 5001,
  name: 'Placeholder image',
  url: 'https://picsum.photos/id/1039/900/700',
  alt: 'Placeholder image',
});

/**
 * `image` resolves at render time via info.fns.resolveUri(uri) -- which may
 * return a { ok, data } envelope or the bare asset (see card.spec.md
 * assumption 4); most stories mock the envelope, ImageLeft mocks the bare
 * asset. `primaryButton`/
 * `secondaryButton`'s own `link` fields are SquizLink-typed, so they arrive
 * already-resolved as plain { text, url } objects -- no resolveUri() mock
 * needed for those at all, see main.js's renderButton().
 */
const mockInfo = squizInfoMock({
  mock: {
    resolveUri(uri) {
      const assetId = /^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(uri ?? ''))?.[1];
      return { ok: true, data: FAKE_ASSETS_By_ID[assetId] ?? null };
    },
  },
});

// Same fakes, but resolveUri returns the bare asset (no { ok, data } envelope)
const mockInfoBare = squizInfoMock({
  mock: {
    resolveUri(uri) {
      const assetId = /^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(uri ?? ''))?.[1];
      return FAKE_ASSETS_By_ID[assetId] ?? null;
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

const BODY_HTML = '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.</p><p>Nulla facilisi. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>';

export default {
  title: 'dxp components/Featured Content',
  parameters: {
    layout: 'padded',
  },
};

const defaultArgs = {
  image: 'matrix-asset://ntg/5001',
  imagePosition: 'Right',
  background: 'White',
  border: true,
  title: 'Example event title',
  body: BODY_HTML,
  primaryButton: { text: 'Read more', link: { url: 'https://example.com/example-event' } },
  secondaryButton: { text: 'Register for this event', link: { url: 'https://example.com/example-event/register' } },
};
const defaultHtml = await squiz.markup(defaultArgs, mockInfo);

export const Default = {
  render: (args) => squiz(args, mockInfo),
  args: defaultArgs,
  argTypes: {
    image: {
      control: 'text',
      description: 'matrix-asset-uri. Only matrix-asset://ntg/5001 resolves in this Storybook preview (mocked).',
    },
    imagePosition: { control: 'radio', options: ['Left', 'Right'] },
    background: { control: 'radio', options: ['White', 'Gray'] },
    border: { control: 'boolean' },
    title: { control: 'text' },
    body: { control: 'text', description: 'Raw HTML (FormattedText).' },
    primaryButton: { control: 'object', description: 'SquizLink object under `link`: { text, url, target? }. Button only renders once both `text` and `link` are set.' },
    secondaryButton: { control: 'object', description: 'Same shape as primaryButton. Blank by default -- only renders once an editor fills it in.' },
  },
  parameters: {
    docs: { source: { code: defaultHtml, language: 'html', type: 'code' } },
  },
};

const imageLeftArgs = { ...defaultArgs, imagePosition: 'Left' };
const imageLeftHtml = await squiz.markup(imageLeftArgs, mockInfoBare);

export const ImageLeft = {
  render: () => squiz(imageLeftArgs, mockInfoBare),
  parameters: {
    docs: {
      description: { story: 'imagePosition is "Left" -- image and text swap sides.' },
      source: { code: imageLeftHtml, language: 'html', type: 'code' },
    },
  },
};

const grayBackgroundArgs = { ...defaultArgs, background: 'Gray' };
const grayBackgroundHtml = await squiz.markup(grayBackgroundArgs, mockInfo);

export const GrayBackground = {
  render: () => squiz(grayBackgroundArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'background is "Gray".' },
      source: { code: grayBackgroundHtml, language: 'html', type: 'code' },
    },
  },
};

const noBorderArgs = { ...defaultArgs, border: false };
const noBorderHtml = await squiz.markup(noBorderArgs, mockInfo);

export const NoBorder = {
  render: () => squiz(noBorderArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'border is false -- no border around the card.' },
      source: { code: noBorderHtml, language: 'html', type: 'code' },
    },
  },
};

const primaryOnlyArgs = { ...defaultArgs, secondaryButton: { text: '', link: null } };
const primaryOnlyHtml = await squiz.markup(primaryOnlyArgs, mockInfo);

export const PrimaryButtonOnly = {
  render: () => squiz(primaryOnlyArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'secondaryButton is left blank (the default) -- only the primary button renders.' },
      source: { code: primaryOnlyHtml, language: 'html', type: 'code' },
    },
  },
};

const unresolvableArgs = {
  image: 'matrix-asset://ntg/9999999',
  title: 'Example event title',
  body: BODY_HTML,
  primaryButton: { text: '', link: null },
  secondaryButton: { text: '', link: null },
};
const unresolvableHtml = await squiz.markup(unresolvableArgs, mockInfo);

export const Unresolvable = {
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'image doesn\'t resolve and both buttons are blank -- no image, no buttons, but title/body text still render.' },
      source: { code: unresolvableHtml, language: 'html', type: 'code' },
    },
  },
};
