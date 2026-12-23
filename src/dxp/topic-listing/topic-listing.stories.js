import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfoMock from '../../_shared/plugins/squizInfo.mock.js';
import comp from './main.js';



/**
 * Shaped to match the real MatrixAssetSchema.json (per this project's card/
 * image-gallery components' own confirmed inspection): `name` (not `title`),
 * `url`, `metadata` as a key-value map of string arrays. The document mocks'
 * top-level `file_type`/`file_size` fields are unconfirmed against a real
 * backend -- see topic-listing.spec.md assumption 2.
 */
function fakePage({ id, name, description }) {
  return {
    id: String(id),
    type: 'pageStandard',
    name,
    url: `https://example.com/pages/${id}`,
    metadata: description ? { 'page-description': [description] } : {},
    child_count: 0,
  };
}

function fakeDocument({ id, name, fileType, fileSize }) {
  return {
    id: String(id),
    type: 'file',
    name,
    url: `https://example.com/assets/${id}.${fileType}`,
    file_type: fileType,
    file_size: fileSize,
  };
}

const FAKE_ASSETS = {
  'matrix-asset://ntg/5001': fakePage({
    id: 5001,
    name: 'Topic title',
    description: 'A short description about the topic and what the user expect to find here.',
  }),
  'matrix-asset://ntg/5101': fakePage({ id: 5101, name: 'Link sample text' }),
  'matrix-asset://ntg/5102': fakePage({ id: 5102, name: 'Link sample text' }),
  'matrix-asset://ntg/5201': fakeDocument({ id: 5201, name: 'This is the document title', fileType: 'pdf', fileSize: 186368 }),
  'matrix-asset://ntg/5202': fakeDocument({ id: 5202, name: 'This is the document title', fileType: 'docx', fileSize: 186368 }),
  'matrix-asset://ntg/5203': fakeDocument({ id: 5203, name: 'This is the document title', fileType: 'pptx', fileSize: 186368 }),
  'matrix-asset://ntg/5204': fakeDocument({ id: 5204, name: 'This is the document title', fileType: 'xlsx', fileSize: 186368 }),
  'matrix-asset://ntg/5301': fakePage({ id: 5301, name: 'Child care subsidies', description: 'Find eligibility criteria, payment schedules, and how to apply.' }),
  'matrix-asset://ntg/5302': fakePage({ id: 5302, name: 'Support for carers', description: 'Access respite programs, allowances, and local support groups.' }),
  'matrix-asset://ntg/5303': fakePage({ id: 5303, name: 'Community grants', description: 'Explore funding rounds for local projects and community initiatives.' }),
  'matrix-asset://ntg/5304': fakePage({ id: 5304, name: 'Parenting resources', description: 'Guidance for early years, school readiness, and family wellbeing.' }),
};

/**
 * main.js accepts both a bare asset and a { ok, data } envelope (see
 * topic-listing.spec.md assumption 6) -- this mock returns the bare
 * shape, matching the believed-real live-page behaviour.
 */
function resolveUriMock(uri) {
  return FAKE_ASSETS[uri] ?? null;
}

/**
 * squizStoryRenderer's installed signature only takes `main` -- the mock
 * `info`/`fns` is supplied at each render call site instead of baked into
 * the constructor (see card.stories.js / image-gallery.stories.js for the
 * same correction, and their comments for exactly why the old
 * constructor-argument pattern silently did nothing).
 */
const squiz = squizStoryRenderer(comp.main);
const mockInfo = squizInfoMock({ mock: { resolveUri: resolveUriMock } });

export default {
  title: 'dxp components/Topic Listing',
  parameters: {
    layout: 'padded',
  },
};

const topicsArgs = {
  listMode: 'Topics',
  topicSource: 'matrix-asset://ntg/5001',
  linkSources: [
    'matrix-asset://ntg/5301',
    'matrix-asset://ntg/5302',
    'matrix-asset://ntg/5303',
    'matrix-asset://ntg/5304',
  ],
};
const topicsHtml = await squiz.markup(topicsArgs, mockInfo);

export const Topics = {
  render: (args) => squiz(args, mockInfo),
  args: topicsArgs,
  argTypes: {
    listMode: { control: 'select', options: ['Topics', 'Links', 'Document'] },
    topicSource: {
      control: 'text',
      description: 'Optional matrix-asset-uri for the main topic page. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/5001 (topic), matrix-asset://ntg/5101, matrix-asset://ntg/5102 (plain-link pages), matrix-asset://ntg/5201-5204 (documents), matrix-asset://ntg/5301-5304 (child-topic pages, each with its own description).',
    },
    topicName: { control: 'text', description: 'Overrides the heading. Blank falls back to the resolved topicSource asset\'s name.' },
    linkSources: { control: 'object' },
    parentAsset: { control: 'text', description: 'Optional matrix-asset-uri for a folder/parent asset whose children are unioned into linkSources.' },
    visibilityOptions: { control: 'object' },
  },
  parameters: {
    docs: {
      description: { story: '`listMode: "Topics"` renders every `linkSources` item as title + description (from metadata.page-description), no bullet -- distinct from the plain bulleted links in the Links story.' },
      source: { code: topicsHtml, language: 'html', type: 'code' },
    },
  },
};

const linksArgs = {
  listMode: 'Links',
  topicSource: 'matrix-asset://ntg/5001',
  linkSources: [
    'matrix-asset://ntg/5101', 'matrix-asset://ntg/5102', 'matrix-asset://ntg/5101', 'matrix-asset://ntg/5102',
    'matrix-asset://ntg/5101', 'matrix-asset://ntg/5102', 'matrix-asset://ntg/5101', 'matrix-asset://ntg/5102',
    'matrix-asset://ntg/5101', 'matrix-asset://ntg/5102',
  ],
};
const linksHtml = await squiz.markup(linksArgs, mockInfo);

export const Links = {
  render: () => squiz(linksArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: '`listMode: "Links"` (the default) renders every `linkSources` item as a plain bulleted link, in a two-column grid at the `md` breakpoint and up, one column on mobile.' },
      source: { code: linksHtml, language: 'html', type: 'code' },
    },
  },
};

const documentsArgs = {
  listMode: 'Document',
  topicSource: 'matrix-asset://ntg/5001',
  linkSources: [
    'matrix-asset://ntg/5201', 'matrix-asset://ntg/5202', 'matrix-asset://ntg/5203', 'matrix-asset://ntg/5204',
    'matrix-asset://ntg/5201', 'matrix-asset://ntg/5202', 'matrix-asset://ntg/5203', 'matrix-asset://ntg/5204',
    'matrix-asset://ntg/5201', 'matrix-asset://ntg/5202',
  ],
};
const documentsHtml = await squiz.markup(documentsArgs, mockInfo);

export const Documents = {
  render: () => squiz(documentsArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: '`listMode: "Document"` renders every `linkSources` item as a document item (file-type icon, bold title, format + size), in a two-column grid at the `md` breakpoint and up, one column on mobile.' },
      source: { code: documentsHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * `topicSource` is optional -- with none set, the topic block is omitted
 * entirely (no title/description/button) and only the items list renders,
 * spanning the full width via the `:only-child` CSS rule.
 */
const noTopicArgs = {
  listMode: 'Links',
  linkSources: [
    'matrix-asset://ntg/5101',
    'matrix-asset://ntg/5102',
  ],
};
const noTopicHtml = await squiz.markup(noTopicArgs, mockInfo);

export const NoTopic = {
  render: () => squiz(noTopicArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: 'No `topicSource` and no `topicName` -- the topic block is omitted entirely, and the items list spans the full width instead of sitting in the narrow left column.' },
      source: { code: noTopicHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * `topicName` overrides the heading text even though `topicSource` is also
 * set and resolves -- description/button still come from the resolved
 * topic asset, only the title text changes.
 */
const customTopicNameArgs = {
  listMode: 'Links',
  topicSource: 'matrix-asset://ntg/5001',
  topicName: 'A Custom Heading, Not the Page Name',
  linkSources: [
    'matrix-asset://ntg/5101',
    'matrix-asset://ntg/5102',
  ],
};
const customTopicNameHtml = await squiz.markup(customTopicNameArgs, mockInfo);

export const CustomTopicName = {
  render: () => squiz(customTopicNameArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: '`topicName` overrides the heading text even though `topicSource` (matrix-asset://ntg/5001, named "Topic title") also resolves -- description and button still come from the resolved asset, only the title text changes.' },
      source: { code: customTopicNameHtml, language: 'html', type: 'code' },
    },
  },
};

/**
 * `visibilityOptions` hides the topic description and "Find out more"
 * button, and hides item descriptions in Topics mode -- same collapsible
 * boolean-group pattern as `card`'s own `visibilityOptions`.
 */
const hiddenElementsArgs = {
  listMode: 'Topics',
  topicSource: 'matrix-asset://ntg/5001',
  linkSources: [
    'matrix-asset://ntg/5301',
    'matrix-asset://ntg/5302',
  ],
  visibilityOptions: {
    showDescription: false,
    showActionLink: false,
    showItemDescription: false,
  },
};
const hiddenElementsHtml = await squiz.markup(hiddenElementsArgs, mockInfo);

export const HiddenElements = {
  render: () => squiz(hiddenElementsArgs, mockInfo),
  parameters: {
    docs: {
      description: { story: '`visibilityOptions.showDescription`/`showActionLink`/`showItemDescription` all set to `false` -- the topic renders as a bare heading, and each Topics-mode item renders as title only, no description.' },
      source: { code: hiddenElementsHtml, language: 'html', type: 'code' },
    },
  },
};
