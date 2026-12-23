import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as i,t as a}from"./squizInfo.mock-BSkXIREW.js";var o;function s(){return(s=e((()=>{o={main:async(e={})=>{let{text:n=`Hello World!`,variant:r=`default`}=e,i=r&&r!=="default"?` class="my-component--${r}"`:``;return`
      <div ${t(`my-component`,e)}${i}>
        <div class="my-component__text">
          ${n}
        </div>
      </div>
    `}}})))()}var c,l,u,d,f,p,m,h,g;function _(){return(_=e((async()=>{r(),a(),s(),c=n(o.main),i(),l={title:`Z dev tests/My Component`},u={text:`Hello World!`},d=await c.markup(u),f={render:e=>c(e),args:u,argTypes:{text:{control:`text`},variant:{control:`text`}},parameters:{docs:{source:{code:d,language:`html`,type:`code`}}}},p={text:`I'm Special!`,variant:`special`},m=await c.markup(p),h={render:()=>c(p),parameters:{docs:{source:{code:m,language:`html`,type:`code`}}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: defaultArgs,
  argTypes: {
    text: {
      control: 'text'
    },
    variant: {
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
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => squiz(specialArgs),
  parameters: {
    docs: {
      source: {
        code: specialHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g=[`Default`,`Special`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: defaultArgs,
  argTypes: {
    text: {
      control: 'text'
    },
    variant: {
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
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => squiz(specialArgs),
  parameters: {
    docs: {
      source: {
        code: specialHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}await _();export{f as Default,h as Special,g as __namedExportsOrder,l as default};