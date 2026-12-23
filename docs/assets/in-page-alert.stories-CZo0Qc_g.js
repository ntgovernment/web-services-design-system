import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";function i(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\"/g,`&quot;`).replace(/'/g,`&#039;`)}var a,o;function s(){return(s=e((()=>{a={info:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><line x1="12" y1="11" x2="12" y2="16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg>`,success:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,warning:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false"><path d="M12 3.5 21 20H3L12 3.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><line x1="12" y1="10" x2="12" y2="14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="17.25" r="1" fill="currentColor"/></svg>`,danger:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`},o={async main(e={}){let{alertType:n=`Info`,title:r=`Information alert`,message:o=`Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.`}=e,s=String(n).toLowerCase(),c=a[s]?s:`info`;return`
<div ${t(`in-page-alert`,e)} class="in-page-alert--${c}">
  <div class="in-page-alert__content">
    <div class="in-page-alert__header">
      <span class="in-page-alert__icon">${a[c]}</span>
      <div class="in-page-alert__text">
        <h3 class="in-page-alert__title" data-sq-field="title">${i(r)}</h3>
        <p class="in-page-alert__message" data-sq-field="message">${i(o)}</p>
      </div>
    </div>
  </div>
</div>
`}}})))()}var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((async()=>{r(),s(),c=n(o.main),l={title:`dxp components/In-page Alert`},u=`Callout content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.`,d={alertType:`Info`,title:`Information alert`,message:u},f=await c.markup(d),p={render:e=>c(e),args:d,argTypes:{alertType:{control:`select`,options:[`Info`,`Success`,`Warning`,`Danger`]},title:{control:`text`},message:{control:`text`}},parameters:{docs:{description:{story:`Default alert type -- blue accent and outline, info icon.`},source:{code:f,language:`html`,type:`code`}}}},m={alertType:`Success`,title:`Success alert`,message:u},h=await c.markup(m),g={render:()=>c(m),parameters:{docs:{description:{story:`Green accent and outline, check-circle icon.`},source:{code:h,language:`html`,type:`code`}}}},_={alertType:`Warning`,title:`Warning alert`,message:u},v=await c.markup(_),y={render:()=>c(_),parameters:{docs:{description:{story:`Orange accent and outline, warning-triangle icon.`},source:{code:v,language:`html`,type:`code`}}}},b={alertType:`Danger`,title:`Danger alert`,message:u},x=await c.markup(b),S={render:()=>c(b),parameters:{docs:{description:{story:`Red accent and outline, cross-circle icon.`},source:{code:x,language:`html`,type:`code`}}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: infoArgs,
  argTypes: {
    alertType: {
      control: 'select',
      options: ['Info', 'Success', 'Warning', 'Danger']
    },
    title: {
      control: 'text'
    },
    message: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Default alert type -- blue accent and outline, info icon.'
      },
      source: {
        code: infoHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => squiz(successArgs),
  parameters: {
    docs: {
      description: {
        story: 'Green accent and outline, check-circle icon.'
      },
      source: {
        code: successHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(warningArgs),
  parameters: {
    docs: {
      description: {
        story: 'Orange accent and outline, warning-triangle icon.'
      },
      source: {
        code: warningHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => squiz(dangerArgs),
  parameters: {
    docs: {
      description: {
        story: 'Red accent and outline, cross-circle icon.'
      },
      source: {
        code: dangerHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...S.parameters?.docs?.source}}},C=[`Info`,`Success`,`Warning`,`Danger`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: infoArgs,
  argTypes: {
    alertType: {
      control: 'select',
      options: ['Info', 'Success', 'Warning', 'Danger']
    },
    title: {
      control: 'text'
    },
    message: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Default alert type -- blue accent and outline, info icon.'
      },
      source: {
        code: infoHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => squiz(successArgs),
  parameters: {
    docs: {
      description: {
        story: 'Green accent and outline, check-circle icon.'
      },
      source: {
        code: successHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(warningArgs),
  parameters: {
    docs: {
      description: {
        story: 'Orange accent and outline, warning-triangle icon.'
      },
      source: {
        code: warningHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => squiz(dangerArgs),
  parameters: {
    docs: {
      description: {
        story: 'Red accent and outline, cross-circle icon.'
      },
      source: {
        code: dangerHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}await w();export{S as Danger,p as Info,g as Success,y as Warning,C as __namedExportsOrder,l as default};