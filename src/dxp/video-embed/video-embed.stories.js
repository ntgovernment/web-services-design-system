import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import comp from './main.js';

const squiz = squizStoryRenderer(comp.main);

export default {
  title: 'dxp components/Video Embed',
};



const textTopArgs = {
  videoUrl: 'https://www.youtube.com/watch?v=I0UdJDZnMhs',
  includeText: 'Yes',
  textPosition: 'Top',
  heading: 'Text top',
  body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>',
};
const textTopHtml = await squiz.markup(textTopArgs);

export const TextTop = {
  render: (args) => squiz(args),
  args: textTopArgs,
  argTypes: {
    videoUrl: { control: 'text', description: 'YouTube watch link or Vimeo link.' },
    includeText: { control: 'radio', options: ['Yes', 'No'] },
    textPosition: { control: 'radio', options: ['Top', 'Bottom', 'Left', 'Right'] },
    heading: { control: 'text' },
    body: { control: 'text', description: 'Raw HTML (FormattedText).' },
  },
  parameters: {
    docs: { source: { code: textTopHtml, language: 'html', type: 'code' } },
  },
};

const textRightArgs = {
  videoUrl: 'https://www.youtube.com/watch?v=I0UdJDZnMhs',
  includeText: 'Yes',
  textPosition: 'Right',
  heading: 'Text right',
  body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>',
};
const textRightHtml = await squiz.markup(textRightArgs);

export const TextRight = {
  render: () => squiz(textRightArgs),
  parameters: {
    docs: { source: { code: textRightHtml, language: 'html', type: 'code' } },
  },
};

const textLeftArgs = {
  videoUrl: 'https://www.youtube.com/watch?v=I0UdJDZnMhs',
  includeText: 'Yes',
  textPosition: 'Left',
  heading: 'Text left',
  body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>',
};
const textLeftHtml = await squiz.markup(textLeftArgs);

export const TextLeft = {
  render: () => squiz(textLeftArgs),
  parameters: {
    docs: { source: { code: textLeftHtml, language: 'html', type: 'code' } },
  },
};

const textBottomArgs = {
  videoUrl: 'https://www.youtube.com/watch?v=I0UdJDZnMhs',
  includeText: 'Yes',
  textPosition: 'Bottom',
  heading: 'Text bottom',
  body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>',
};
const textBottomHtml = await squiz.markup(textBottomArgs);

export const TextBottom = {
  render: () => squiz(textBottomArgs),
  parameters: {
    docs: { source: { code: textBottomHtml, language: 'html', type: 'code' } },
  },
};

const videoOnlyArgs = {
  videoUrl: 'https://www.youtube.com/watch?v=I0UdJDZnMhs',
  includeText: 'No',
};
const videoOnlyHtml = await squiz.markup(videoOnlyArgs);

export const VideoOnly = {
  render: () => squiz(videoOnlyArgs),
  parameters: {
    docs: {
      description: { story: 'Include text set to No -- just the video, no heading/body.' },
      source: { code: videoOnlyHtml, language: 'html', type: 'code' },
    },
  },
};

const vimeoArgs = {
  videoUrl: 'https://vimeo.com/106097009',
  includeText: 'Yes',
  textPosition: 'Right',
  heading: 'Vimeo example',
  body: '<p>This example uses a Vimeo link instead of YouTube.</p>',
};
const vimeoHtml = await squiz.markup(vimeoArgs);

export const Vimeo = {
  render: () => squiz(vimeoArgs),
  parameters: {
    docs: { source: { code: vimeoHtml, language: 'html', type: 'code' } },
  },
};

const unavailableArgs = {
  videoUrl: 'https://example.com/not-a-video',
  includeText: 'Yes',
  textPosition: 'Right',
  heading: 'Text right',
  body: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at sapien id lectus suscipit scelerisque.</p>',
};
const unavailableHtml = await squiz.markup(unavailableArgs);

export const Unavailable = {
  render: () => squiz(unavailableArgs),
  parameters: {
    docs: {
      description: { story: 'A videoUrl that is not a recognized YouTube or Vimeo link falls back to a graceful "Video unavailable" message instead of a broken iframe.' },
      source: { code: unavailableHtml, language: 'html', type: 'code' },
    },
  },
};
