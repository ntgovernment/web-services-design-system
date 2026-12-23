import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,l as n}from"./directive-helpers-CI_F2HJq.js";import{t as r}from"./component.helper-BpGNd_RF.js";import{n as i,t as a}from"./squizStoryRenderer-B_0Y5mCz.js";function o(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\"/g,`&quot;`).replace(/'/g,`&#039;`)}var s,c;function l(){return(l=e((()=>{s=`<i class="floating-button__icon fa-thin fa-arrow-right" aria-hidden="true"></i>`,c={async main(e={}){var t;let{label:n=`Label`,link:i=null,ariaLabel:a=``,landmarkLabel:c=`Floating action button`}=e,l=`floating-button__action button`,u=a&&a!==n?` aria-label="${o(a)}"`:``,d=(t=i)?typeof t==`string`?{url:t,target:`_self`}:typeof t==`object`&&t.url?{url:t.url,target:t.target||`_self`}:null:null,f=`<span data-sq-field="label">${o(n)}</span>${s}`,p=d?`<a class="${l}" href="${o(d.url)}"${d.target===`_self`?``:` target="${o(d.target)}" rel="noopener noreferrer"`}${u}>${f}</a>`:`<button type="button" class="${l}"${u}>${f}</button>`;return`
<div ${r(`floating-button`,e)} data-cc="fullwidth background" role="complementary" aria-label="${o(c)}">
  <div class="floating-button__container">
    <div class="floating-button__button-wrapper">
      ${p}
    </div>
  </div>
</div>
`}}})))()}var u,d,f,p,m,h;function g(){return(g=e((async()=>{t(),a(),l(),u=i(c.main),d={title:`dxp components/Floating Button`},f={label:`Label`},p=await u.markup(f),m={render:e=>function(e){return n`
    <div style="padding-block-end: 140px; min-height: 260px;">
      <div style="max-width: 800px; margin: 0 auto; padding: 24px;">
        <p>This preview simulates page content above the fixed button below, so the docs canvas has enough height to show it in full.</p>
      </div>
      ${u(e)}
    </div>
  `}(e),args:f,argTypes:{label:{control:`text`},link:{control:`text`,description:`Optional URL. When set, renders as a link instead of a plain button.`},ariaLabel:{control:`text`},landmarkLabel:{control:`text`}},parameters:{docs:{source:{code:p,language:`html`,type:`code`}}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => withPageContent(args),
  args: defaultArgs,
  argTypes: {
    label: {
      control: 'text'
    },
    link: {
      control: 'text',
      description: 'Optional URL. When set, renders as a link instead of a plain button.'
    },
    ariaLabel: {
      control: 'text'
    },
    landmarkLabel: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      source: {
        code: defaultHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h=[`Default`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => withPageContent(args),
  args: defaultArgs,
  argTypes: {
    label: {
      control: 'text'
    },
    link: {
      control: 'text',
      description: 'Optional URL. When set, renders as a link instead of a plain button.'
    },
    ariaLabel: {
      control: 'text'
    },
    landmarkLabel: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      source: {
        code: defaultHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}await g();export{m as Default,h as __namedExportsOrder,d as default};