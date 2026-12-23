import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t as ee}from"./component.helper-BpGNd_RF.js";import{n as t,t as te}from"./squizStoryRenderer-B_0Y5mCz.js";function n(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\"/g,`&quot;`).replace(/'/g,`&#039;`)}var r,i,a;function o(){return(o=e((()=>{r=new Set([`primary`,`secondary`]),i=new Set([`default`,`hover`,`focus`,`populated`]),a={async main(e={}){let{label:t=`Search`,placeholder:te=`Search`,value:a=``,variant:o=`primary`,state:s=`default`,showClear:c=!0,searchIconLabel:l=`Search`}=e,u=r.has(o)?o:`primary`,d=a?`populated`:`default`,f=i.has(s)?s:d,p=a&&s==="default"?`populated`:f,m=!!(c&&a&&p===`populated`),h=`search-field--${u} search-field--${p}`;return`
<div ${ee(`search-field`,e)} class="${h}" data-variant="${u}" data-state="${p}">
  <label class="search-field__label">${n(t)}</label>
  <div class="search-field__control" role="group" aria-label="${n(t)}">
    <input
      class="search-field__input"
      type="search"
      name="q"
      value="${n(a)}"
      placeholder="${n(te)}"
      autocomplete="off"
    />
    ${m?`<button class="search-field__clear" type="button" aria-label="Clear search text">&#10005;</button>`:``}
    <button class="search-field__search" type="button" aria-label="${n(l)}">
      <span class="search-field__search-icon" aria-hidden="true">&#128269;</span>
      <span class="search-field__sr-only">${n(l)}</span>
    </button>
  </div>
</div>
`}}})))()}var s,c,l,u,d;function f(){return(f=e((()=>{s=`Primary`,c=`Search`,l=`primary`,u=`default`,d={label:s,placeholder:c,variant:l,state:u}})))()}var p,m,h,g,_;function v(){return(v=e((()=>{p=`Primary`,m=`Search`,h=`primary`,g=`hover`,_={label:p,placeholder:m,variant:h,state:g}})))()}var ne,re,ie,ae,y;function oe(){return(oe=e((()=>{ne=`Primary`,re=`Search`,ie=`primary`,ae=`focus`,y={label:ne,placeholder:re,variant:ie,state:ae}})))()}var se,ce,le,ue,de,b;function x(){return(x=e((()=>{se=`Primary`,ce=`Text`,le=`Search`,ue=`primary`,de=`populated`,b={label:se,value:ce,placeholder:le,variant:ue,state:de,showClear:!0}})))()}var S,C,w,T,E;function D(){return(D=e((()=>{S=`Secondary`,C=`Search`,w=`secondary`,T=`default`,E={label:S,placeholder:C,variant:w,state:T}})))()}var O,k,A,j,M;function N(){return(N=e((()=>{O=`Secondary`,k=`Search`,A=`secondary`,j=`hover`,M={label:O,placeholder:k,variant:A,state:j}})))()}var P,F,I,L,R;function z(){return(z=e((()=>{P=`Secondary`,F=`Search`,I=`secondary`,L=`focus`,R={label:P,placeholder:F,variant:I,state:L}})))()}var B,V,H,et,tt,U;function nt(){return(nt=e((()=>{B=`Secondary`,V=`Text`,H=`Search`,et=`secondary`,tt=`populated`,U={label:B,value:V,placeholder:H,variant:et,state:tt,showClear:!0}})))()}var W,rt,it,G,at,K,ot,q,J,Y,st,X,ct,Z,lt,Q,ut,$,dt;function en(){return(en=e((async()=>{te(),o(),f(),v(),oe(),x(),D(),N(),z(),nt(),W=t(a.main),rt={title:`Z dev tests/Search Field`},it=await W.markup(d),G={render:e=>W(e),args:d,argTypes:{label:{control:`text`},placeholder:{control:`text`},value:{control:`text`},variant:{control:`select`,options:[`primary`,`secondary`]},state:{control:`select`,options:[`default`,`hover`,`focus`,`populated`]},showClear:{control:`boolean`},searchIconLabel:{control:`text`}},parameters:{docs:{source:{code:it,language:`html`,type:`code`}}}},at=await W.markup(_),K={render:()=>W(_),parameters:{docs:{source:{code:at,language:`html`,type:`code`}}}},ot=await W.markup(y),q={render:()=>W(y),parameters:{docs:{source:{code:ot,language:`html`,type:`code`}}}},J=await W.markup(b),Y={render:()=>W(b),parameters:{docs:{source:{code:J,language:`html`,type:`code`}}}},st=await W.markup(E),X={render:()=>W(E),parameters:{docs:{source:{code:st,language:`html`,type:`code`}}}},ct=await W.markup(M),Z={render:()=>W(M),parameters:{docs:{source:{code:ct,language:`html`,type:`code`}}}},lt=await W.markup(R),Q={render:()=>W(R),parameters:{docs:{source:{code:lt,language:`html`,type:`code`}}}},ut=await W.markup(U),$={render:()=>W(U),parameters:{docs:{source:{code:ut,language:`html`,type:`code`}}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: primaryDefaultArgs,
  argTypes: {
    label: {
      control: 'text'
    },
    placeholder: {
      control: 'text'
    },
    value: {
      control: 'text'
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary']
    },
    state: {
      control: 'select',
      options: ['default', 'hover', 'focus', 'populated']
    },
    showClear: {
      control: 'boolean'
    },
    searchIconLabel: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      source: {
        code: primaryDefaultHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryHoverArgs),
  parameters: {
    docs: {
      source: {
        code: primaryHoverHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryFocusArgs),
  parameters: {
    docs: {
      source: {
        code: primaryFocusHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryPopulatedArgs),
  parameters: {
    docs: {
      source: {
        code: primaryPopulatedHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryDefaultArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryDefaultHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryHoverArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryHoverHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryFocusArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryFocusHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryPopulatedArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryPopulatedHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...$.parameters?.docs?.source}}},dt=[`PrimaryDefault`,`PrimaryHover`,`PrimaryFocus`,`PrimaryPopulated`,`SecondaryDefault`,`SecondaryHover`,`SecondaryFocus`,`SecondaryPopulated`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args),
  args: primaryDefaultArgs,
  argTypes: {
    label: {
      control: 'text'
    },
    placeholder: {
      control: 'text'
    },
    value: {
      control: 'text'
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary']
    },
    state: {
      control: 'select',
      options: ['default', 'hover', 'focus', 'populated']
    },
    showClear: {
      control: 'boolean'
    },
    searchIconLabel: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      source: {
        code: primaryDefaultHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryHoverArgs),
  parameters: {
    docs: {
      source: {
        code: primaryHoverHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryFocusArgs),
  parameters: {
    docs: {
      source: {
        code: primaryFocusHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryPopulatedArgs),
  parameters: {
    docs: {
      source: {
        code: primaryPopulatedHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryDefaultArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryDefaultHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryHoverArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryHoverHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryFocusArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryFocusHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => squiz(secondaryPopulatedArgs),
  parameters: {
    docs: {
      source: {
        code: secondaryPopulatedHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}await en();export{G as PrimaryDefault,q as PrimaryFocus,K as PrimaryHover,Y as PrimaryPopulated,X as SecondaryDefault,Q as SecondaryFocus,Z as SecondaryHover,$ as SecondaryPopulated,dt as __namedExportsOrder,rt as default};