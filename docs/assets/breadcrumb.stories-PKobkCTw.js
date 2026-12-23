import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{r as t,t as n}from"./component.helper-BpGNd_RF.js";import{n as r,t as i}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as a,t as o}from"./xss-V8YS8A9W.js";import{n as s,t as c}from"./squizInfo.mock-BSkXIREW.js";function l(e){let t=u(e),n={label:`Home`,href:t?`${t.origin}/`:`/`},r=t?t.pathname.split(`/`).filter(Boolean).filter(e=>!m.test(e)):[];if(r.length===0)return[{...n,current:!0}];let i=r.slice(-2),a=r.length-i.length;return[n,...i.map((e,n)=>{let o=r.slice(0,a+n+1);return{label:d(e),href:`${t.origin}/${o.join(`/`)}`,current:n===i.length-1}})]}function u(e){try{if(e instanceof URL)return e;if(typeof e==`string`&&e)return new URL(e)}catch{}return null}function d(e){let t;try{t=decodeURIComponent(e)}catch{t=e}let n=t.replace(/^-+|-+$/g,``).split(/[-_]+/).filter(Boolean);if(n.length===0)return e;let r=n.join(` `).toLowerCase();return r.charAt(0).toUpperCase()+r.slice(1)}function f(e,t){return`
<nav ${t} aria-label="Breadcrumb">
  <ol class="breadcrumb__list">
    ${e.map((e,t)=>`<li class="breadcrumb__item">${t>0?`<span class="breadcrumb__separator" aria-hidden="true">${p}</span>`:``}${e.current?`<span class="breadcrumb__current" aria-current="page">${o(e.label)}</span>`:`<a class="breadcrumb__link" href="${a(e.href)}">${o(e.label)}</a>`}</li>`).join(``)}
  </ol>
</nav>
`}var p,m,h;function g(){return(g=e((()=>{p=`<svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true" focusable="false"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,m=/^_?(no|re)cache(=.*)?$/i,h={async main(e={},r={}){return f(l(r?.ctx?.url),n(`breadcrumb`,t(e,[`fullwidth background`])))}}})))()}function _(e={},t=``){return{...e,componentCustomisation:{modifiers:t.split(`, `).map(e=>e.trim())}}}var v,y;function b(){return(b=e((()=>{v=[`background: alt`,`background: inherit`,`background: transparent`,`fullwidth background`,`spacious`],y={control:`text`,name:`componentCustomisation.modifiers (array)`,description:`For storybook use comma seperated string of any of these: `+v.join(`, `)}})))()}function x(e){return s({ctx:{url:e}})}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((async()=>{i(),c(),g(),b(),S=r(h.main),C={title:`dxp components/Breadcrumb`},w=`https://example.com/example-section/example-page`,T=x(w),E={customModifiers:``},D=await S.markup(E,T),O={render:e=>S(_(e,e.customModifiers),T),args:E,argTypes:{customModifiers:y},parameters:{controls:{exclude:[`componentCustomisation`]},docs:{description:{story:`A page two levels deep (${w}) -- the full 3-level trail: Home > Example section > Example page.`},source:{code:D,language:`html`,type:`code`}}}},k=`https://example.com/example-page`,A=x(k),j=await S.markup({},A),M={render:()=>S({},A),parameters:{docs:{description:{story:`A page directly under Home (${k}) -- 2 levels, not padded to 3: Home > Example page.`},source:{code:j,language:`html`,type:`code`}}}},N=x(`https://example.com/`),P=await S.markup({},N),F={render:()=>S({},N),parameters:{docs:{description:{story:`The homepage itself (0 URL segments) -- just "Home", rendered as the current, non-linked item.`},source:{code:P,language:`html`,type:`code`}}}},I=`https://example.com/level-one/level-two/level-three/example-section/example-page`,L=x(I),R=await S.markup({},L),z={render:()=>S({},L),parameters:{docs:{description:{story:`A page 5 levels deep (${I}) -- only the 2 segments closest to the current page show; everything nearer Home is dropped silently, no ellipsis: Home > Example section > Example page.`},source:{code:R,language:`html`,type:`code`}}}},B=`https://example.com/example-section/-example-page`,V=x(B),H=await S.markup({},V),U={render:()=>S({},V),parameters:{docs:{description:{story:`A slug with a leading hyphen (${B}) -- humanizeSlug() strips it: Home > Example section > Example page.`},source:{code:H,language:`html`,type:`code`}}}},W=`https://example.com/example-section/example-page/_nocache`,G=x(W),K=await S.markup({},G),q={render:()=>S({},G),parameters:{docs:{description:{story:`A URL with a trailing Squiz cache-buster token (${W}) -- filtered out entirely, never rendered as a crumb: Home > Example section > Example page.`},source:{code:K,language:`html`,type:`code`}}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => squiz(addCustomisationObject(args, args.customModifiers), defaultInfo),
  args: defaultArgs,
  argTypes: {
    customModifiers: componentCustomisationModifiersType
  },
  parameters: {
    controls: {
      exclude: ['componentCustomisation']
    },
    docs: {
      description: {
        story: \`A page two levels deep (\${defaultUrl}) -- the full 3-level trail: Home > Example section > Example page.\`
      },
      source: {
        code: defaultHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...O.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, shallowInfo),
  parameters: {
    docs: {
      description: {
        story: \`A page directly under Home (\${shallowUrl}) -- 2 levels, not padded to 3: Home > Example page.\`
      },
      source: {
        code: shallowHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, homepageInfo),
  parameters: {
    docs: {
      description: {
        story: "The homepage itself (0 URL segments) -- just \\"Home\\", rendered as the current, non-linked item."
      },
      source: {
        code: homepageHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...F.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, deepInfo),
  parameters: {
    docs: {
      description: {
        story: \`A page 5 levels deep (\${deepUrl}) -- only the 2 segments closest to the current page show; everything nearer Home is dropped silently, no ellipsis: Home > Example section > Example page.\`
      },
      source: {
        code: deepHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...z.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, hyphenInfo),
  parameters: {
    docs: {
      description: {
        story: \`A slug with a leading hyphen (\${hyphenUrl}) -- humanizeSlug() strips it: Home > Example section > Example page.\`
      },
      source: {
        code: hyphenHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...U.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, cacheBusterInfo),
  parameters: {
    docs: {
      description: {
        story: \`A URL with a trailing Squiz cache-buster token (\${cacheBusterUrl}) -- filtered out entirely, never rendered as a crumb: Home > Example section > Example page.\`
      },
      source: {
        code: cacheBusterHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...q.parameters?.docs?.source}}},J=[`Default`,`Shallow`,`Homepage`,`DeepPath`,`LeadingHyphenSlug`,`CacheBusterToken`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => squiz(addCustomisationObject(args, args.customModifiers), defaultInfo),
  args: defaultArgs,
  argTypes: {
    customModifiers: componentCustomisationModifiersType
  },
  parameters: {
    controls: {
      exclude: ['componentCustomisation']
    },
    docs: {
      description: {
        story: \`A page two levels deep (\${defaultUrl}) -- the full 3-level trail: Home > Example section > Example page.\`
      },
      source: {
        code: defaultHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...O.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, shallowInfo),
  parameters: {
    docs: {
      description: {
        story: \`A page directly under Home (\${shallowUrl}) -- 2 levels, not padded to 3: Home > Example page.\`
      },
      source: {
        code: shallowHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, homepageInfo),
  parameters: {
    docs: {
      description: {
        story: "The homepage itself (0 URL segments) -- just \\"Home\\", rendered as the current, non-linked item."
      },
      source: {
        code: homepageHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...F.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, deepInfo),
  parameters: {
    docs: {
      description: {
        story: \`A page 5 levels deep (\${deepUrl}) -- only the 2 segments closest to the current page show; everything nearer Home is dropped silently, no ellipsis: Home > Example section > Example page.\`
      },
      source: {
        code: deepHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...z.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, hyphenInfo),
  parameters: {
    docs: {
      description: {
        story: \`A slug with a leading hyphen (\${hyphenUrl}) -- humanizeSlug() strips it: Home > Example section > Example page.\`
      },
      source: {
        code: hyphenHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...U.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => squiz({}, cacheBusterInfo),
  parameters: {
    docs: {
      description: {
        story: \`A URL with a trailing Squiz cache-buster token (\${cacheBusterUrl}) -- filtered out entirely, never rendered as a crumb: Home > Example section > Example page.\`
      },
      source: {
        code: cacheBusterHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}await Y();export{q as CacheBusterToken,z as DeepPath,O as Default,F as Homepage,U as LeadingHyphenSlug,M as Shallow,J as __namedExportsOrder,C as default};