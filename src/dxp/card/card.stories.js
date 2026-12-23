import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfoMock from '../../_shared/plugins/squizInfo.mock.js';
import './card.css';
import comp from './main.js';


const FAKE_ASSETS_By_ID = {
  // populated by `fakePage`/`fakeMiniCardAsset` calls
};
/**
 * Shaped to match the real MatrixAssetSchema.json (confirmed by inspecting
 * the installed @squiz/dxp-cli-next's compiled source -- see the spec's §8):
 * `name` (not `title`), `metadata` as a key-value map of string ARRAYS (not
 * flat values). The card image is resolved via the `content-cardImagePhoto`
 * Related Asset metadata field (a bare asset ID, confirmed via a real
 * Matrix screenshot) -- so `mockImage` registers a separate fake image
 * asset here and references its ID, exercising the same second-resolveUri
 * path `resolveCardImage()` uses in production, rather than a `thumbnail`
 * shortcut.
 */
function fakePage({ id, name, category, date, description, mockImage }) {
  let imagePhotoId = '';
  if (mockImage) {
    imagePhotoId = `${id}9`;
    FAKE_ASSETS_By_ID[imagePhotoId] = {
      id: imagePhotoId,
      type: 'image',
      name: `${name} photo`,
      url: `https://picsum.photos/id/${id}/640/480`,
      urls: [`https://picsum.photos/id/${id}/640/480`],
    };
  }
  const page = {
    id: String(id),
    type: 'pageStandard',
    name,
    url: `https://example.com/pages/${id}`,
    metadata: {
      Category: [category],
      Date: [date],
      'content-cardDescription': [description],
      ...(imagePhotoId ? { 'content-cardImagePhoto': [imagePhotoId] } : {}),
    },
    child_count: 0,
  };
  FAKE_ASSETS_By_ID[String(id)] = page;
  return page;
}

/** A "Mini Cards" asset -- icon comes from its own 'content-cardIcon' metadata field. */
function fakeMiniCardAsset({ id, name, icon, href }) {
  const asset = {
    id: String(id),
    type: 'dataRecord',
    name,
    url: href,
    metadata: { 'content-cardIcon': [icon] },
    child_count: 0,
  };
  FAKE_ASSETS_By_ID[String(id)] = asset;
  return asset;
}

/**
 * A "Homepage Cards" asset -- icon/title/description read from the same
 * metadata fields as the other two modes (content-cardIcon,
 * content-cardTitle falling back to name, content-cardDescription).
 */
function fakeHomepageCardAsset({ id, name, icon, description, href }) {
  const asset = {
    id: String(id),
    type: 'pageStandard',
    name,
    url: href,
    metadata: {
      'content-cardIcon': [icon],
      'content-cardDescription': [description],
    },
    child_count: 0,
  };
  FAKE_ASSETS_By_ID[String(id)] = asset;
  return asset;
}

/**
 * A "News Cards" asset -- title/description/image reuse the same fields as
 * Display Cards mode; date reads 'news-datePublished', a distinct field
 * from Display Cards' Date. The "News" tag is fixed/standard for every card
 * in this mode, not sourced from metadata -- see main.js's NEWS_TAG_LABEL
 * constant.
 */
function fakeNewsCardAsset({ id, name, date, description, href }) {
  const imagePhotoId = `${id}9`;
  FAKE_ASSETS_By_ID[imagePhotoId] = {
    id: imagePhotoId,
    type: 'image',
    name: `${name} photo`,
    url: `https://picsum.photos/id/${id}/640/480`,
    urls: [`https://picsum.photos/id/${id}/640/480`],
  };
  const asset = {
    id: String(id),
    type: 'pageStandard',
    name,
    url: href,
    metadata: {
      'content-cardDescription': [description],
      'content-cardImagePhoto': [imagePhotoId],
      'news-datePublished': [date],
    },
    child_count: 0,
  };
  FAKE_ASSETS_By_ID[String(id)] = asset;
  return asset;
}

/**
 * This component resolves every selected asset at render time via
 * info.fns.resolveUri(uri) -- which may return a { ok, data } envelope or the
 * bare asset (see card.spec.md assumption 4); most stories mock the
 * envelope, HomepageCards mocks the bare asset. These Storybook fakes are a separate,
 * project-controlled mock that exists purely so the resolution *logic* in
 * main.js can be verified here without a real Matrix backend.
 */
fakePage({
  mockImage: true,
  id: 1001,
  name: 'Community Consultation Opens for Major Project',
  category: 'News',
  date: '17 Feb 2025',
  description: 'Residents invited to provide feedback on proposed infrastructure improvements in the greater Darwin area.',
});

fakePage({
  mockImage: true,
  id: 1003,
  name: 'Grants Information Session',
  category: 'Event',
  date: '2 Mar 2025',
  description: 'Join a free information session on the upcoming community grants round.',
});

fakeMiniCardAsset({ id: 3101, name: 'Grant applicants', icon: 'briefcase', href: '#' });
fakeMiniCardAsset({ id: 3102, name: 'Service providers', icon: 'earth-americas', href: '#' });
fakeMiniCardAsset({ id: 3103, name: 'Get in touch', icon: 'circle-info', href: '#' });
fakeMiniCardAsset({ id: 3104, name: 'No icon, no link', icon: '', href: '' });

fakeHomepageCardAsset({
  id: 2101,
  name: 'Card title 1',
  icon: 'circle',
  description: 'Placeholder description text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  href: '#',
});
fakeHomepageCardAsset({
  id: 2102,
  name: 'Card title 2',
  icon: 'square',
  description: 'Placeholder description text. Nam ac nunc neque, praesent posuere lobortis purus.',
  href: '#',
});
fakeHomepageCardAsset({
  id: 2103,
  name: 'Card title 3',
  icon: 'star',
  description: 'Placeholder description text. Ac laoreet est volutpat in, vestibulum ante ipsum primis.',
  href: '#',
});
fakeHomepageCardAsset({
  id: 2104,
  name: 'Card title 4',
  icon: 'bell',
  description: 'Placeholder description text. Sed do eiusmod tempor incididunt ut labore et dolore.',
  href: '#',
});
fakeHomepageCardAsset({
  id: 2105,
  name: 'Card title 5',
  icon: 'gear',
  description: 'Placeholder description text. Ut enim ad minim veniam, quis nostrud exercitation.',
  href: '#',
});

/**
 * Dates deliberately out of order relative to id -- this exercises
 * resolveNewsCards()'s newest-first sort rather than coincidentally
 * matching insertion order.
 */
fakeNewsCardAsset({
  id: 4101,
  name: 'News card title 1',
  date: '10 Jun 2026',
  description: 'Placeholder description text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  href: '#',
});
fakeNewsCardAsset({
  id: 4102,
  name: 'News card title 2',
  date: '26 Jun 2026',
  description: 'Placeholder description text. Nam ac nunc neque, praesent posuere lobortis purus.',
  href: '#',
});
fakeNewsCardAsset({
  id: 4103,
  name: 'News card title 3',
  date: '1 Jun 2026',
  description: 'Placeholder description text. Ac laoreet est volutpat in, vestibulum ante ipsum primis.',
  href: '#',
});

/**
 * "Display Cards Icons" assets -- same {icon, title, description, href}
 * shape as Homepage Cards, so fakeHomepageCardAsset() is reused directly
 * rather than duplicating an identical fixture helper.
 */
fakeHomepageCardAsset({
  id: 6101,
  name: 'Icon card title 1',
  icon: 'briefcase',
  description: 'Placeholder description text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  href: '#',
});
fakeHomepageCardAsset({
  id: 6102,
  name: 'Icon card title 2',
  icon: 'book-open',
  description: 'Placeholder description text. Nam ac nunc neque, praesent posuere lobortis purus.',
  href: '#',
});
fakeHomepageCardAsset({
  id: 6103,
  name: 'Icon card title 3',
  icon: 'books',
  description: 'Placeholder description text. Ac laoreet est volutpat in, vestibulum ante ipsum primis.',
  href: '#',
});

/**
 * squizStoryRenderer's installed signature only takes `main` -- it does not
 * accept a second (resolveUri-mock) constructor argument, so that argument
 * was previously silently ignored. The returned render function's own
 * `info` parameter must be supplied at each call site instead; without it,
 * every story rendered an empty grid (`resolveCards` bails out as soon as
 * `typeof fns?.resolveUri !== 'function'`) even though the separately
 * precomputed "Show code" HTML (built via a direct `comp.main(args,
 * mockInfo)` call below) looked correct.
 */
const squiz = squizStoryRenderer(comp.main);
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

export default {
  title: 'dxp components/Card',
};

const singlePageArgs = { cardMode: 'Display Cards', assets: ['matrix-asset://ntg/1001'] };
const singlePageHtml = await squiz.markup(singlePageArgs, mockInfo);

export const SinglePage = {
  render: (args) => squiz(args, mockInfo),
  args: singlePageArgs,
  argTypes: {
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/1001, matrix-asset://ntg/1003.',
    },
  },
  parameters: {
    docs: {
      description: { story: 'One selected asset -- one card, populated entirely from that asset\'s own metadata (title, description, image, date, category, url). Hover/tab-focus the card to see the hover/focus states.' },
      source: { code: singlePageHtml, language: 'html', type: 'code' },
    },
  },
};

const multiplePagesArgs = { cardMode: 'Display Cards', assets: ['matrix-asset://ntg/1001', 'matrix-asset://ntg/1003'] };
const multiplePagesHtml = await squiz.markup(multiplePagesArgs, mockInfo);

export const MultiplePages = {
  render: () => squiz(multiplePagesArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'Multiple selected assets -- the grid is the union of every asset\'s card.' },
      source: { code: multiplePagesHtml, language: 'html', type: 'code' },
    },
  },
};

const unresolvableArgs = { cardMode: 'Display Cards', assets: ['matrix-asset://ntg/9999999'] };
const unresolvableHtml = await squiz.markup(unresolvableArgs, mockInfo);

export const Unresolvable = {
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'An asset that fails to resolve at all contributes nothing, rendering an empty grid rather than throwing.' },
      source: { code: unresolvableHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * Same `assets` field as Display Cards mode, above -- switching Card mode
 * to "Homepage Cards" changes how the selected assets are rendered (icon +
 * title + dotted divider + description, no surrounding box, unlike Display
 * Cards' bordered card or Mini Cards' bordered icon box). Icon, title, and
 * description are read from the same content-cardIcon/content-cardTitle/
 * content-cardDescription metadata fields as the other two modes.
 */
/**
 * Card mode "Display Cards Icons" -- a bordered box card (same `.card`
 * border/background as Display Cards mode) with an icon in place of an
 * image, no header (tag/date) or footer (action link). Icon/title/
 * description are read from the same content-cardIcon/content-cardTitle/
 * content-cardDescription metadata fields as Homepage Cards mode.
 */
const displayCardsIconsArgs = {
  cardMode: 'Display Cards Icons',
  assets: [
    'matrix-asset://ntg/6101',
    'matrix-asset://ntg/6102',
    'matrix-asset://ntg/6103',
  ]
};
const displayCardsIconsHtml = await squiz.markup(displayCardsIconsArgs, mockInfo);

export const DisplayCardsIcons = {
  render: () => squiz(displayCardsIconsArgs, mockInfo),
  argTypes: {
    cardMode: { control: 'radio', options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards'] },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Homepage Cards mode.',
    },
  },
  parameters: {
    docs: {
      description: { story: 'Card mode "Display Cards Icons" switches the grid to bordered icon + title + description cards -- same box styling as Display Cards mode, but an icon in place of an image and no tag/date/action-link elements at all.' },
      source: { code: displayCardsIconsHtml, language: 'html', type: 'code' },
    },
  },
};

const homepageCardsArgs = {
  cardMode: 'Homepage Cards',
  assets: [
    'matrix-asset://ntg/2101',
    'matrix-asset://ntg/2102',
    'matrix-asset://ntg/2103',
    'matrix-asset://ntg/2104',
    'matrix-asset://ntg/2105',
  ]
};
const homepageCardsHtml = await squiz.markup(homepageCardsArgs, mockInfoBare);

export const HomepageCards = {
  render: () => squiz(homepageCardsArgs, mockInfoBare),
  argTypes: {
    cardMode: { control: 'radio', options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards'] },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Display Cards mode.',
    },
  },
  parameters: {
    docs: {
      description: { story: 'Card mode "Homepage Cards" switches the grid to icon + title + dotted-divider + description items, no card border/background -- same responsive 3/2/1-column layout as the other two modes, same `assets` field.' },
      source: { code: homepageCardsHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * Same `assets` field as Page mode, above -- switching Card mode to "Mini
 * Cards" changes how the selected assets are rendered (icon + label + link
 * instead of a full content card), without a separate field. Icon and
 * label are read from the resolved asset's 'Icon' metadata field and name.
 */
const miniCardsArgs = {
  cardMode: 'Mini Cards',
  assets: [
    'matrix-asset://ntg/3101',
    'matrix-asset://ntg/3102',
    'matrix-asset://ntg/3103',
  ],
};
const miniCardsHtml = await squiz.markup(miniCardsArgs, mockInfo);

export const MiniCards = {
  render: () => squiz(miniCardsArgs, mockInfo),
  argTypes: {
    cardMode: { control: 'radio', options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards'] },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon is read from the asset\'s "Icon" metadata field (a Font Awesome classic/thin name without the "fa-" prefix); label is the asset name; href is the asset url.',
    },
  },
  parameters: {
    docs: {
      description: { story: 'Card mode "Mini Cards" switches the grid to asset-derived icon + label link items, in the same responsive 3/2/1-column layout as "Page" mode -- same `assets` field, different rendering.' },
      source: { code: miniCardsHtml, language: 'html', type: 'code' },
    },
  },
};

const miniCardsNoLinkArgs = {
  cardMode: 'Mini Cards',
  assets: [
    'matrix-asset://ntg/3101',
    'matrix-asset://ntg/3104',
  ],
};
const miniCardsNoLinkHtml = await squiz.markup(miniCardsNoLinkArgs, mockInfo);

export const MiniCardsNoLink = {
  render: () => squiz(miniCardsNoLinkArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'An asset with no url renders as a non-interactive div instead of a link; an asset with no Icon metadata value simply omits the icon markup -- both degrade gracefully rather than erroring.' },
      source: { code: miniCardsNoLinkHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * Card mode "News Cards" -- sorts every resolved asset newest-first by its
 * 'news-datePublished' metadata value before rendering. Icon and "News"
 * tag are fixed/standard for every card, not read from content-cardIcon.
 * `layoutOptions.showSectionHeading`/`showViewAllButton` -- two independent
 * tick options -- both default on for this mode only (see card.spec.md
 * assumption 20/21), wrapping the `.card-grid` in the `sectionHeading` text
 * and a `viewAllButton` SquizLink -- both editable, demonstrated here with
 * placeholder values.
 */
const newsCardsArgs = {
  cardMode: 'News Cards',
  assets: [
    'matrix-asset://ntg/4101',
    'matrix-asset://ntg/4102',
    'matrix-asset://ntg/4103',
  ],
  layoutOptions: {
    sectionHeading: 'What we are doing',
    viewAllButton: { text: 'View all', url: '/news' },
  },
};
const newsCardsHtml = await squiz.markup(newsCardsArgs, mockInfo);

export const NewsCards = {
  render: () => squiz(newsCardsArgs, mockInfo),
  argTypes: {
    cardMode: { control: 'radio', options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards'] },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Rendered newest-first by news-datePublished, regardless of selection order -- try reordering these three demo URIs, the rendered order stays the same.',
    },
    layoutOptions: { control: 'object' },
  },
  parameters: {
    docs: {
      description: { story: 'Card mode "News Cards" defaults both `layoutOptions.showSectionHeading` and `showViewAllButton` on, wrapping the grid in an editable heading and "View all" button (both off by default in every other mode), and sorts the selected assets newest-first by news-datePublished. The three demo assets are deliberately selected out of date order to demonstrate the sort.' },
      source: { code: newsCardsHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * `layoutOptions.showSectionHeading` explicitly opted into on a non-News
 * mode, where it defaults off -- `showViewAllButton` is left off, showing
 * the two tick options work independently: heading only, no button.
 */
const displayCardsIconsWithHeadingArgs = {
  cardMode: 'Display Cards Icons',
  assets: [
    'matrix-asset://ntg/6101',
    'matrix-asset://ntg/6102',
    'matrix-asset://ntg/6103',
  ],
  layoutOptions: {
    showSectionHeading: true,
    sectionHeading: 'Get help with',
  },
};
const displayCardsIconsWithHeadingHtml = await squiz.markup(displayCardsIconsWithHeadingArgs, mockInfo);

export const DisplayCardsIconsWithHeading = {
  render: () => squiz(displayCardsIconsWithHeadingArgs, mockInfo),
  argTypes: {
    cardMode: { control: 'radio', options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards'] },
    layoutOptions: { control: 'object' },
  },
  parameters: {
    docs: {
      description: { story: '`showSectionHeading` and `showViewAllButton` are two independent tick options, both off by default outside News Cards -- here only `showSectionHeading` is turned on, on Display Cards Icons, so no button renders.' },
      source: { code: displayCardsIconsWithHeadingHtml, language: 'html', type: 'code' },
    },
  },
};
