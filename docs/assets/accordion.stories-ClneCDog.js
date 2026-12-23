import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{t as i}from"./xss-V8YS8A9W.js";var a,o;function s(){return(s=e((()=>{a=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,o={async main(e={}){let{items:n=[],showToggleAll:r=!1}=e,o=n.map((e,t)=>({item:e,sourceIndex:t})).filter(({item:e})=>e&&e.publishItem!==`No`),s=Math.random().toString(36).slice(2,8),c=r&&o.length>0?`<div class="accordion__header">
      <button type="button" class="accordion__toggle-all button button-tertiary" data-accordion-toggle-all>Open all</button>
    </div>`:``,l=o.map(({item:e,sourceIndex:t},n)=>{let r=`accordion-${s}-trigger-${n}`,o=`accordion-${s}-panel-${n}`,c=e&&e.title?e.title:``,l=e&&e.content?e.content:``;return`
      <div class="accordion-item">
        <button id="${r}" class="accordion-item__trigger" type="button" aria-expanded="false" aria-controls="${o}">
          <span class="accordion-item__title" data-sq-field="items[${t}].title">${i(c)}</span>
          <span class="accordion-item__icon" aria-hidden="true">${a}</span>
        </button>
        <div id="${o}" class="accordion-item__panel" role="region" aria-labelledby="${r}" hidden>
          <div class="accordion-item__content" data-sq-field="items[${t}].content">${l}</div>
        </div>
      </div>`}).join(``);return`
    <div ${t(`accordion`,e)} class="accordion">
      ${c}
      <div class="accordion__items">
        ${l}
      </div>
    </div>
    `}}})))()}var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((async()=>{r(),s(),{expect:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d=n(o.main),f={title:`dxp components/Accordion`,loaders:[async()=>(window.__ntgds__?.run?.(`accordion`),{})]},p={items:[{title:`What is the NTG Design System?`,content:`<p>The NTG Design System is a comprehensive collection of reusable components, design tokens, and guidelines that help teams build consistent and accessible user interfaces.</p>`,publishItem:`Yes`},{title:`How do I get started?`,content:`<p>To get started, install the design system package using npm or yarn, then import the components you need into your application.</p>`,publishItem:`Yes`},{title:`Is it accessible?`,content:`<p>Yes! All components are built with accessibility in mind, following WCAG 2.1 AA guidelines. This includes proper ARIA attributes, keyboard navigation, and focus management.</p>`,publishItem:`Yes`}]},m=await d.markup(p),h={render:e=>d(e),args:p,argTypes:{items:{control:`object`,description:`Accordion items: { title, content, publishItem }.`},showToggleAll:{control:`boolean`,description:`Shows "Open all" / "Close all" button when true.`}},parameters:{docs:{source:{code:m,language:`html`,type:`code`}}},play:async({canvasElement:e})=>{let t=await u(e).findByText(`What is the NTG Design System?`),n=t.closest(`button`);await c(n).toHaveAttribute(`aria-expanded`,`false`),await l.click(t),await c(n).toHaveAttribute(`aria-expanded`,`true`),await l.click(t),await c(n).toHaveAttribute(`aria-expanded`,`false`)}},g={items:[{title:`Design Principles`,content:`<p>Our design principles emphasize clarity, consistency, and accessibility. Every decision we make is guided by these core values.</p>`,publishItem:`Yes`},{title:`Component Library`,content:`<p>The component library includes buttons, forms, navigation elements, and more. All components are fully customizable through design tokens.</p>`,publishItem:`Yes`},{title:`Design Tokens`,content:`<p>Design tokens are the design decisions that define the visual characteristics of your design system, such as colors, spacing, and typography.</p>`,publishItem:`Yes`},{title:`Documentation`,content:`<p>Comprehensive documentation is available for each component, including usage examples, API references, and accessibility guidelines.</p>`,publishItem:`Yes`}],showToggleAll:!0},_=await d.markup(g),v={render:()=>d(g),parameters:{docs:{source:{code:_,language:`html`,type:`code`}}}},y={items:[{title:`Installation`,content:`<p>Install the design system using npm:<br><code>npm install @ntg/design-system</code></p>`,publishItem:`Yes`},{title:`Configuration (draft, not yet published)`,content:`<p>Import the CSS and components in your application entry point.</p>`,publishItem:`No`},{title:`Usage`,content:`<p>Start using components by importing them from the package:<br><code>import { Button } from '@ntg/design-system'</code></p>`,publishItem:`Yes`}]},b=await d.markup(y),x={render:()=>d(y),parameters:{docs:{description:{story:`The "Configuration" item has publishItem set to "No", so it is left out of the rendered accordion entirely (only "Installation" and "Usage" appear) -- letting an item be authored ahead of time without being deleted or shown.`},source:{code:b,language:`html`,type:`code`}}}},S={items:[{title:`Product Features`,content:`<h4>Key Features:</h4><ul><li>Responsive design out of the box</li><li>Themeable with design tokens</li><li>TypeScript support included</li><li>Comprehensive documentation</li></ul>`,publishItem:`Yes`},{title:`Technical Specifications`,content:`<p><strong>Framework:</strong> React 19+</p><p><strong>Styling:</strong> CSS Custom Properties</p><p><strong>Build:</strong> Vite + PostCSS</p>`,publishItem:`Yes`},{title:`Browser Support`,content:`<table><thead><tr><th>Browser</th><th>Minimum Version</th></tr></thead><tbody><tr><td>Chrome</td><td>90+</td></tr><tr><td>Firefox</td><td>88+</td></tr><tr><td>Safari</td><td>14+</td></tr><tr><td>Edge</td><td>90+</td></tr></tbody></table>`,publishItem:`Yes`}],showToggleAll:!0},C=await d.markup(S),w={render:()=>d(S),parameters:{docs:{source:{code:C,language:`html`,type:`code`}}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: basicArgs,
  argTypes: {
    items: {
      control: "object",
      description: "Accordion items: { title, content, publishItem }."
    },
    showToggleAll: {
      control: "boolean",
      description: 'Shows "Open all" / "Close all" button when true.'
    }
  },
  parameters: {
    docs: {
      source: {
        code: basicHtml,
        language: "html",
        type: "code"
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByText("What is the NTG Design System?");
    const button = trigger.closest("button");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger);
    await expect(button).toHaveAttribute("aria-expanded", "false");
  }
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => squiz(withToggleAllArgs),
  parameters: {
    docs: {
      source: {
        code: withToggleAllHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => squiz(withUnpublishedItemArgs),
  parameters: {
    docs: {
      description: {
        story: 'The "Configuration" item has publishItem set to "No", so it is left out of the rendered accordion entirely (only "Installation" and "Usage" appear) -- letting an item be authored ahead of time without being deleted or shown.'
      },
      source: {
        code: withUnpublishedItemHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => squiz(richContentArgs),
  parameters: {
    docs: {
      source: {
        code: richContentHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...w.parameters?.docs?.source}}},T=[`Basic`,`WithToggleAll`,`WithUnpublishedItem`,`RichContent`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: basicArgs,
  argTypes: {
    items: {
      control: "object",
      description: "Accordion items: { title, content, publishItem }."
    },
    showToggleAll: {
      control: "boolean",
      description: 'Shows "Open all" / "Close all" button when true.'
    }
  },
  parameters: {
    docs: {
      source: {
        code: basicHtml,
        language: "html",
        type: "code"
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByText("What is the NTG Design System?");
    const button = trigger.closest("button");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger);
    await expect(button).toHaveAttribute("aria-expanded", "false");
  }
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => squiz(withToggleAllArgs),
  parameters: {
    docs: {
      source: {
        code: withToggleAllHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => squiz(withUnpublishedItemArgs),
  parameters: {
    docs: {
      description: {
        story: 'The "Configuration" item has publishItem set to "No", so it is left out of the rendered accordion entirely (only "Installation" and "Usage" appear) -- letting an item be authored ahead of time without being deleted or shown.'
      },
      source: {
        code: withUnpublishedItemHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => squiz(richContentArgs),
  parameters: {
    docs: {
      source: {
        code: richContentHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}await E();export{h as Basic,w as RichContent,v as WithToggleAll,x as WithUnpublishedItem,T as __namedExportsOrder,f as default};