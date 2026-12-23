import { within } from 'storybook/test';
import { html } from 'lit';
import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfo from '../../_shared/plugins/squizInfo.mock.js';
import comp from './main.js';
import defaultArgs from './previews/default.data.json';
import withWhatIsThisLinkArgs from './previews/with-what-is-this-link.data.json';

const squiz = squizStoryRenderer(comp.main);

/**
 * The component is position:fixed, so it contributes no height to normal
 * document flow on its own -- quick-exit.js measures the bar's rendered
 * height at runtime and applies it as document.body padding-top instead
 * (see quick-exit.spec.md _specAssumptions ref 7), which is why this
 * wrapper no longer hardcodes its own top padding: doing so would double
 * up with the offset quick-exit.js applies. min-height is kept only so
 * the docs canvas has some height to render into before that JS runs.
 */
function withPageContent(input) {
  return html`
    <div style="min-height: 260px;">
      ${squiz(input, squizInfo({env:{QUICK_EXIT_INSERT_TARGET: '#root-inner'}}))}
      <div class="content-area">
        <p>Any elements after Quick Exit should naturally push down.</p>
      </div>
    </div>
  `;
}

function supressClickEvent(event) {
  event.preventDefault();
  event.stopPropagation();
  alert('This is a preview only: activating the banner in this Storybook will not navigate the browser to the exit URL.');
}
async function suppressClick() {
  const qes = [...document.querySelectorAll('.quick-exit')];
  qes.forEach(qe => {
    qe.removeEventListener('click', supressClickEvent);
    qe.addEventListener('click', supressClickEvent);
  });
}

function customSetup() {
  suppressClick();
  setTimeout(window?.__ntgds__?.run('quick-exit'), 1000);
}

export default {
  title: 'dxp components/Quick Exit',
   parameters: {
    noContentArea: true,
    controls: {
      expanded: true,
      sort: "requiredFirst",
    },
  },
};

/**
 * "Show code" can't dynamically capture our output: the shared
 * squizStoryRenderer wraps it in lit's until() because main() is async
 * (per the DXP edge contract), but Storybook's web-components source
 * decorator reads the rendered container's innerHTML synchronously, before
 * that promise resolves -- so dynamic capture always sees an empty result.
 * Precomputing the real HTML here and handing it to Storybook explicitly
 * is the only reliable way to show it, at the cost of not live-updating
 * when Controls are tweaked. Computed via comp.main() directly (not the
 * withPageContent wrapper), so the source panel shows the real component
 * markup, not the docs-only page-simulation div around it.
 */
const defaultHtml = await squiz.markup(defaultArgs);

export const Default = {
  render: (args) => {
    requestAnimationFrame(customSetup);
    return withPageContent(args);
  }     ,
  args: defaultArgs,
  argTypes: {
    label: { control: 'text' },
    message: { control: 'text' },
    exitUrl: { control: 'object', description: 'SquizLink object: { text, url, target? }. Note: activating the banner in this preview will really navigate the browser there.' },
    whatIsThisHref: { control: 'object', description: 'SquizLink object: { text, url, target? }.' },
    ariaLabel: { control: 'text' },
  },
  parameters: {
    docs: { source: { code: defaultHtml, language: 'html', type: 'code' } },
  },
};

const withWhatIsThisLinkHtml = await squiz.markup(withWhatIsThisLinkArgs);

export const WithWhatIsThisLink = {
  render: () => {
    requestAnimationFrame(customSetup);
    return withPageContent(withWhatIsThisLinkArgs);
  },
  parameters: {
    docs: { source: { code: withWhatIsThisLinkHtml, language: 'html', type: 'code' } },
  },
};
