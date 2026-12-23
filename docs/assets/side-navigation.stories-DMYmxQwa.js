import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as i,t as a}from"./xss-V8YS8A9W.js";import{n as o,t as s}from"./squizInfo.mock-BSkXIREW.js";import{t as c}from"./createAssetResolver-BS5Fr-mc.js";async function l(e,t){if(!e||!t)return[];let n=`${t}?${m}=${encodeURIComponent(e)}`;try{let e=await fetch(n);if(!e.ok)return[];let t=await e.json();return Array.isArray(t)?t:[]}catch{return[]}}function u(e,t,n){if(!e||!e.url)return null;let r=!!t&&String(e.id)===String(t);return{label:e.name||``,href:e.url,current:r,children:r?n.map(d).filter(Boolean):[]}}function d(e){return!e||!e.url?null:{label:e.name||``,href:e.url}}function f(e,t,n){return`
<nav ${n} class="side-navigation" aria-label="Section navigation">
  ${e?`
    <a class="side-navigation__back" href="${i(e.url)}">
      ${p}
      <span>${a(e.name)}</span>
    </a>`:``}
  <ol class="side-navigation__list">
    ${t.map(e=>{let t=e.current?`<span class="side-navigation__link side-navigation__link--current" aria-current="page">${a(e.label)}</span>`:`<a class="side-navigation__link" href="${i(e.href)}">${a(e.label)}</a>`,n=e.children.length?`<ol class="side-navigation__sublist">${e.children.map(e=>`<li class="side-navigation__subitem"><a class="side-navigation__link side-navigation__link--sub" href="${i(e.href)}">${a(e.label)}</a></li>`).join(``)}</ol>`:``;return`<li class="side-navigation__item${e.current?` side-navigation__item--current`:``}">${t}${n}</li>`}).join(``)}
  </ol>
</nav>
`}var p,m,h,g;function _(){return(_=e((()=>{p=`<svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true" focusable="false"><path d="M10 4 6 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,m=`rootId`,h=`sidebar_nav`,g={async main(e={},n={}){let{editor:r,env:{MATRIX_API_IDENTIFIER:i}={}}=n;if(!i)return`<span data-sidebar-nav>${r?``:`<!--`}
          <code>MATRIX_API_IDENTIFIER</code> must be set in the DXP Components Set.
      ${r?``:`-->`}</div>`;let a=c(i,n),o=t(`side-navigation`,e),s=n?.env?.CONTENT_API_URL;n?.fns;let{data:d}=await a(n?.ctx?.assetId),p=d?.metadata||{};if(!p?.sidebar_items?.includes(h))return`<!-- ${h}: disabled -->`;let m=p?.sidebar_parent?.[0]??``,g=p?.sidebar_current_asset?.[0]??n?.ctx?.assetId??``,[{data:_},v,y]=(await Promise.allSettled([a(m),l(m,s),l(g,s)])).map(e=>e.value),b=v.map(e=>u(e,g,y)).filter(Boolean);return f(_?.url?{name:_.name||_.short_name||``,url:_.url}:null,b,o)}}})))()}function v(e){let t=o({ctx:{assetId:e},env:{MATRIX_API_IDENTIFIER:`mock`},mock:{resolveUri:e=>{let t=/^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(e??``))?.[1];return{ok:!0,data:x[t]??null}}}});return{...t,env:{...t.env,CONTENT_API_URL:w}}}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((async()=>{r(),s(),_(),y=n(g.main),b={title:`dxp components/Side Navigation`},x={5002:{id:`5002`,metadata:{sidebar_items:[`sidebar_nav`],sidebar_parent:[`5001`],sidebar_current_asset:[`5002`]}},5003:{id:`5003`,metadata:{sidebar_items:[`sidebar_nav`],sidebar_parent:[`5001`],sidebar_current_asset:[`5003`]}},9999:{id:`9999`,metadata:{sidebar_items:[`sidebar_nav`],sidebar_parent:[`5001`],sidebar_current_asset:[`9999`]}},5008:{id:`5008`,metadata:{sidebar_items:[`anchor_nav`],sidebar_parent:[`5001`],sidebar_current_asset:[`5008`]}},5001:{id:`5001`,name:`Section page`,short_name:`Section page`,url:`https://example.com/section-page`,metadata:{}}},S=[{id:`5002`,name:`Sub-page one`,url:`https://example.com/section-page/sub-page-one`},{id:`5003`,name:`Sub-page two`,url:`https://example.com/section-page/sub-page-two`},{id:`5004`,name:`Sub-page three`,url:`https://example.com/section-page/sub-page-three`},{id:`5005`,name:`Sub-page four`,url:`https://example.com/section-page/sub-page-four`}],C={5001:S,5003:[{id:`5006`,name:`Nested page one`,url:`https://example.com/section-page/sub-page-two/nested-page-one`},{id:`5007`,name:`Nested page two`,url:`https://example.com/section-page/sub-page-two/nested-page-two`}],9999:S},w=`https://fake-content-api.example/child-list`,T=globalThis.fetch?.bind(globalThis),globalThis.fetch=async(e,...t)=>{if(typeof e==`string`&&e.startsWith(w)){let t=new URL(e).searchParams.get(`rootId`);return{ok:!0,json:async()=>C[t]??[]}}return T(e,...t)},E={},D=v(`5002`),O=await y.markup(E,D),k={render:()=>y(E,D),parameters:{docs:{description:{story:`The current page ("Sub-page one") is highlighted -- bold, with a left border accent, rendered as non-interactive text rather than a link. It has no sub-pages of its own here, so nothing is nested beneath it.`},source:{code:O,language:`html`,type:`code`}}}},A=v(`5003`),j=await y.markup(E,A),M={render:()=>y(E,A),parameters:{docs:{description:{story:`The current page ("Sub-page two") has its own sub-pages -- they render nested, indented, directly beneath it in the list.`},source:{code:j,language:`html`,type:`code`}}}},N=v(`9999`),P=await y.markup(E,N),F={render:()=>y(E,N),parameters:{docs:{description:{story:`sidebar_current_asset doesn't match any child's id (e.g. this component placed on a page outside the section) -- the full list still renders, just with nothing highlighted.`},source:{code:P,language:`html`,type:`code`}}}},I=o({ctx:{assetId:`no-metadata`},env:{MATRIX_API_IDENTIFIER:`mock`},mock:{resolveUri:()=>({ok:!0,data:null})}}),L=await y.markup(E,I),R={render:()=>y(E,I),parameters:{docs:{description:{story:`The current page itself fails to resolve via fns.resolveUri (e.g. resolveMatrixAssetById-style auth issue) -- no sidebar_parent/sidebar_current_asset can be read, so the component renders an empty nav rather than throwing.`},source:{code:L,language:`html`,type:`code`}}}},z=v(`5008`),B=await y.markup(E,z),V={render:()=>y(E,z),parameters:{docs:{description:{story:`The current page's sidebar_items metadata doesn't include "sidebar_nav" (e.g. it only has "anchor_nav") -- the component renders nothing at all, not an empty nav shell.`},source:{code:B||`(empty string -- component renders nothing)`,language:`html`,type:`code`}}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, defaultInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page (\\"Sub-page one\\") is highlighted -- bold, with a left border accent, rendered as non-interactive text rather than a link. It has no sub-pages of its own here, so nothing is nested beneath it."
      },
      source: {
        code: defaultHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...k.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, nestedInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page (\\"Sub-page two\\") has its own sub-pages -- they render nested, indented, directly beneath it in the list."
      },
      source: {
        code: nestedHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, noCurrentInfo),
  parameters: {
    docs: {
      description: {
        story: "sidebar_current_asset doesn't match any child's id (e.g. this component placed on a page outside the section) -- the full list still renders, just with nothing highlighted."
      },
      source: {
        code: noCurrentHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...F.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, unresolvableInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page itself fails to resolve via fns.resolveUri (e.g. resolveMatrixAssetById-style auth issue) -- no sidebar_parent/sidebar_current_asset can be read, so the component renders an empty nav rather than throwing."
      },
      source: {
        code: unresolvableHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, notOptedInInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page's sidebar_items metadata doesn't include \\"sidebar_nav\\" (e.g. it only has \\"anchor_nav\\") -- the component renders nothing at all, not an empty nav shell."
      },
      source: {
        code: notOptedInHtml || "(empty string -- component renders nothing)",
        language: "html",
        type: "code"
      }
    }
  }
}`,...V.parameters?.docs?.source}}},H=[`Default`,`WithNestedSubPages`,`NoCurrentPageMatch`,`CurrentPageUnresolvable`,`NotOptedIn`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, defaultInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page (\\"Sub-page one\\") is highlighted -- bold, with a left border accent, rendered as non-interactive text rather than a link. It has no sub-pages of its own here, so nothing is nested beneath it."
      },
      source: {
        code: defaultHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...k.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, nestedInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page (\\"Sub-page two\\") has its own sub-pages -- they render nested, indented, directly beneath it in the list."
      },
      source: {
        code: nestedHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, noCurrentInfo),
  parameters: {
    docs: {
      description: {
        story: "sidebar_current_asset doesn't match any child's id (e.g. this component placed on a page outside the section) -- the full list still renders, just with nothing highlighted."
      },
      source: {
        code: noCurrentHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...F.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, unresolvableInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page itself fails to resolve via fns.resolveUri (e.g. resolveMatrixAssetById-style auth issue) -- no sidebar_parent/sidebar_current_asset can be read, so the component renders an empty nav rather than throwing."
      },
      source: {
        code: unresolvableHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => squiz(args, notOptedInInfo),
  parameters: {
    docs: {
      description: {
        story: "The current page's sidebar_items metadata doesn't include \\"sidebar_nav\\" (e.g. it only has \\"anchor_nav\\") -- the component renders nothing at all, not an empty nav shell."
      },
      source: {
        code: notOptedInHtml || "(empty string -- component renders nothing)",
        language: "html",
        type: "code"
      }
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}await U();export{R as CurrentPageUnresolvable,k as Default,F as NoCurrentPageMatch,V as NotOptedIn,M as WithNestedSubPages,H as __namedExportsOrder,b as default};