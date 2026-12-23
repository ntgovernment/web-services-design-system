import { expect, userEvent, within } from "storybook/test";
import squizStoryRenderer from "../../_shared/plugins/squizStoryRenderer.js";
import comp from "./main.js";

const squiz = squizStoryRenderer(comp.main);

export default {
  title: "dxp components/Accordion",
  loaders: [
    async () => {
      window.__ntgds__?.run?.('accordion');
      return {};
    },
  ],
};



const basicArgs = {
  items: [
    {
      title: "What is the NTG Design System?",
      content:
        "<p>The NTG Design System is a comprehensive collection of reusable components, design tokens, and guidelines that help teams build consistent and accessible user interfaces.</p>",
      publishItem: "Yes",
    },
    {
      title: "How do I get started?",
      content:
        "<p>To get started, install the design system package using npm or yarn, then import the components you need into your application.</p>",
      publishItem: "Yes",
    },
    {
      title: "Is it accessible?",
      content:
        "<p>Yes! All components are built with accessibility in mind, following WCAG 2.1 AA guidelines. This includes proper ARIA attributes, keyboard navigation, and focus management.</p>",
      publishItem: "Yes",
    },
  ],
};

const basicHtml = await squiz.markup(basicArgs);

export const Basic = {
  render: (args) => squiz(args),
  args: basicArgs,
  argTypes: {
    items: {
      control: "object",
      description: "Accordion items: { title, content, publishItem }.",
    },
    showToggleAll: {
      control: "boolean",
      description: 'Shows "Open all" / "Close all" button when true.',
    },
  },
  parameters: {
    docs: { source: { code: basicHtml, language: "html", type: "code" } },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByText("What is the NTG Design System?");
    const button = trigger.closest("button");

    await expect(button).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(trigger);
    await expect(button).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(trigger);
    await expect(button).toHaveAttribute("aria-expanded", "false");
  },
};

const withToggleAllArgs = {
  items: [
    {
      title: "Design Principles",
      content:
        "<p>Our design principles emphasize clarity, consistency, and accessibility. Every decision we make is guided by these core values.</p>",
      publishItem: "Yes",
    },
    {
      title: "Component Library",
      content:
        "<p>The component library includes buttons, forms, navigation elements, and more. All components are fully customizable through design tokens.</p>",
      publishItem: "Yes",
    },
    {
      title: "Design Tokens",
      content:
        "<p>Design tokens are the design decisions that define the visual characteristics of your design system, such as colors, spacing, and typography.</p>",
      publishItem: "Yes",
    },
    {
      title: "Documentation",
      content:
        "<p>Comprehensive documentation is available for each component, including usage examples, API references, and accessibility guidelines.</p>",
      publishItem: "Yes",
    },
  ],
  showToggleAll: true,
};
const withToggleAllHtml = await squiz.markup(withToggleAllArgs);

export const WithToggleAll = {
  render: () => squiz(withToggleAllArgs),
  parameters: {
    docs: {
      source: { code: withToggleAllHtml, language: "html", type: "code" },
    },
  },
};

const withUnpublishedItemArgs = {
  items: [
    {
      title: "Installation",
      content:
        "<p>Install the design system using npm:<br><code>npm install @ntg/design-system</code></p>",
      publishItem: "Yes",
    },
    {
      title: "Configuration (draft, not yet published)",
      content:
        "<p>Import the CSS and components in your application entry point.</p>",
      publishItem: "No",
    },
    {
      title: "Usage",
      content:
        "<p>Start using components by importing them from the package:<br><code>import { Button } from '@ntg/design-system'</code></p>",
      publishItem: "Yes",
    },
  ],
};
const withUnpublishedItemHtml = await squiz.markup(withUnpublishedItemArgs);

export const WithUnpublishedItem = {
  render: () => squiz(withUnpublishedItemArgs),
  parameters: {
    docs: {
      description: {
        story:
          'The "Configuration" item has publishItem set to "No", so it is left out of the rendered accordion entirely (only "Installation" and "Usage" appear) -- letting an item be authored ahead of time without being deleted or shown.',
      },
      source: { code: withUnpublishedItemHtml, language: "html", type: "code" },
    },
  },
};

const richContentArgs = {
  items: [
    {
      title: "Product Features",
      content:
        "<h4>Key Features:</h4><ul><li>Responsive design out of the box</li><li>Themeable with design tokens</li><li>TypeScript support included</li><li>Comprehensive documentation</li></ul>",
      publishItem: "Yes",
    },
    {
      title: "Technical Specifications",
      content:
        "<p><strong>Framework:</strong> React 19+</p><p><strong>Styling:</strong> CSS Custom Properties</p><p><strong>Build:</strong> Vite + PostCSS</p>",
      publishItem: "Yes",
    },
    {
      title: "Browser Support",
      content:
        "<table><thead><tr><th>Browser</th><th>Minimum Version</th></tr></thead><tbody><tr><td>Chrome</td><td>90+</td></tr><tr><td>Firefox</td><td>88+</td></tr><tr><td>Safari</td><td>14+</td></tr><tr><td>Edge</td><td>90+</td></tr></tbody></table>",
      publishItem: "Yes",
    },
  ],
  showToggleAll: true,
};
const richContentHtml = await squiz.markup(richContentArgs);

export const RichContent = {
  render: () => squiz(richContentArgs),
  parameters: {
    docs: { source: { code: richContentHtml, language: "html", type: "code" } },
  },
};
