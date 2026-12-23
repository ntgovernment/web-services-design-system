import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfoMock from '../../_shared/plugins/squizInfo.mock.js';
import previewData from './previews/content-page.data.json';
import previewDataWithFullWidth from './previews/content-page-fullwidth-compat.data.json';
import _9001 from './previews/mocks/bodycopy-9001.json';
import _9002 from './previews/mocks/bodycopy-fullwidth-compat-9002.json';
import comp from './main.js';

console.log({_9001, _9002})

const squiz = squizStoryRenderer(comp.main);
const mockInfo = squizInfoMock({ mock: { resolveUri: (uri) => {
  if (uri.includes('9001')) return _9001;
  if (uri.includes('9002')) return _9002;
  return null;
} } });

export default {
  title: 'dxp components/Content Nester',
};

export const Default = {
  render() {
     return squiz(previewData, mockInfo); 
  }
}

export const WithFullWidthContent = {
  render() {
     return squiz(previewDataWithFullWidth, mockInfo); 
  }
}