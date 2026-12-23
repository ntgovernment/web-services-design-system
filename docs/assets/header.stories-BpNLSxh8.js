import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,l as n}from"./directive-helpers-CI_F2HJq.js";import{r,t as i}from"./component.helper-BpGNd_RF.js";import{n as a,t as o}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as s,t as c}from"./xss-V8YS8A9W.js";function l(e){if(!e)return null;if(typeof e==`string`)return{href:e,label:``,target:``,rel:``};if(typeof e!=`object`)return null;let t=e.href||e.url||e.asset_url||e.assetUrl||e.linkUrl||``;if(!t)return null;let n=e.label||e.title||e.name||e.text||e.linkText||``;return{href:String(t),label:String(n||``),target:e.target||``,rel:e.rel||(e.target===`_blank`?`noopener noreferrer`:``)}}async function u(e,t){if(!e||typeof e!=`object`)return null;if(typeof e.label==`string`){let n=e.label.trim();if(n){let r=(e.linkType===`matrix-asset`?`matrix-asset`:`custom-url`)==`matrix-asset`?await f(e.linkAsset,t):d(e.customUrl,``);if(r)return{href:r,label:n,target:``,rel:``}}}let n=l(Object.prototype.hasOwnProperty.call(e,`link`)?e.link:e);if(!n?.href)return null;let r=(typeof e.label==`string`?e.label.trim():``)||n.label;return r?{...n,label:r}:null}function d(e,t=``){return l(e)?.href||t}async function f(e,t){let n=String(e||``).trim();if(!n)return``;if(/^(https?:|\/|\.\/|\.\.\/)/i.test(n))return n;try{let e=await t?.resolveUri?.(n),r=e&&`data`in e?e.data:e;return!r||typeof r!=`object`?``:r.url||(Array.isArray(r.urls)?r.urls[0]:``)||``}catch{return``}}function p(e,t,n=``){return`<img class="${[`ntg-header__logo-image`,n].filter(Boolean).join(` `)}" src="${s(e)}" alt="${c(t||x)}" />`}function m(e){let t=String(e||``).trim();if(!t)return``;let n=/^department of\s+/i.exec(t);if(!n)return`<span class="ntg-header__agency-name">${c(t)}</span>`;let r=t.slice(0,n[0].length).trimEnd(),i=t.slice(n[0].length).trim();return i?`<span class="ntg-header__agency-name"><span class="ntg-header__agency-name-prefix">${c(r)}</span><span class="ntg-header__agency-name-rest">${c(i)}</span></span>`:`<span class="ntg-header__agency-name">${c(r)}</span>`}function h({variant:e,resolvedLogoUrl:t,logoAlt:n,logoText:r,logoHref:i,agencyName:a,agencyHref:o}){if(e===`agency-internet`){let e=t||S,l=e?p(e,n,`ntg-header__logo-image--agency`):`<span class="ntg-header__logo-space" aria-hidden="true"></span>`;return`
    <div class="ntg-header__brand-group ntg-header__brand--agency-internet">
      <a class="ntg-header__brand ntg-header__brand--logo plain" href="${s(i||D)}" aria-label="${c(n||r||x)}">
        ${l}
      </a>
      ${a?`<span class="ntg-header__agency-separator" aria-hidden="true"></span><a class="ntg-header__agency-link plain" href="${s(o||i||`/`)}">${m(a)}</a>`:``}
    </div>`}let l=t?p(t,n,`ntg-header__logo-image--mono`):function(e){return`<span class="ntg-header__logo-text">${c(e||b)}</span>`}(r||b);return`<a class="ntg-header__brand ntg-header__brand--home plain" href="${s(i||D)}" aria-label="${c(n||r||x)}">${l}</a>`}function g(e,t={}){if(!e.length)return``;let{navClass:n=`ntg-header__nav`,listClass:r=`ntg-header__nav-list`,itemClass:i=`ntg-header__nav-item`,linkClass:a=`ntg-header__nav-link`,textClass:o=`ntg-header__nav-text`}=t;return`
      <nav class="${n}" aria-label="Header links">
        <ul class="${r}">
${e.map(e=>{let t=e.target?` target="${c(e.target)}"`:``,n=e.rel?` rel="${c(e.rel)}"`:``;return`<li class="${i}"><a class="${a}" href="${s(e.href)}"${t}${n}><span class="${o}">${c(e.label)}</span></a></li>`}).join(`
`)}
        </ul>
      </nav>`}function _({searchAction:e,searchQueryParam:t,searchPlaceholder:n,inputId:r,searchClass:i=`ntg-header__search`,searchGroupClass:a=`ntg-header__search-group`}){return`
      <form class="${i}" action="${s(e)}" method="get" role="search" aria-label="Site search">
        <label class="ntg-header__search-label" for="${r}">${C}</label>
        <div class="${a}">
          <input
            id="${r}"
            class="ntg-header__search-input"
            type="search"
            name="${c(t)}"
            placeholder="${c(n)}"
            value=""
            autocomplete="off"
          />
          <button class="ntg-header__search-button" type="submit" aria-label="${C}">
            <span class="ntg-header__search-icon" aria-hidden="true">${w}</span>
          </button>
        </div>
      </form>`}function v({attrs:e,logoHtml:t,links:n,searchAction:r,searchQueryParam:i,searchPlaceholder:a,instanceId:o}){let s=n.length>0,c=`ntg-header-search-panel-${o}`,l=`ntg-header-menu-panel-${o}`;return`
<header ${e} class="fullwidth ntg-header ntg-header--nt-gov-au" role="banner" data-header-root>
  <div class="ntg-header__bar">
    <div class="ntg-header__container">
      <div class="ntg-header__primary">
        ${s?`<button class="ntg-header__menu-toggle" type="button" aria-label="Open menu" aria-controls="${l}" aria-expanded="false" data-header-menu-toggle>
          <span class="ntg-header__button-icon" aria-hidden="true">${T}</span>
        </button>`:``}
        ${t}
      </div>
      <div class="ntg-header__actions">
        ${g(n)}
        ${_({searchAction:r,searchQueryParam:i,searchPlaceholder:a,inputId:`ntg-header-search-inline-${o}`})}
        <button class="ntg-header__search-toggle" type="button" aria-label="Open search" aria-controls="${c}" aria-expanded="false" data-header-search-toggle>
          <span class="ntg-header__button-icon" aria-hidden="true">${w}</span>
        </button>
      </div>
    </div>
  </div>
  <div id="${c}" class="ntg-header__search-panel" data-header-search-panel hidden>
    <div class="ntg-header__search-panel-inner">
      ${_({searchAction:r,searchQueryParam:i,searchPlaceholder:a,inputId:`ntg-header-search-panel-${o}`,searchClass:`ntg-header__search ntg-header__search--panel`,searchGroupClass:`ntg-header__search-group ntg-header__search-group--panel`})}
      <button class="ntg-header__panel-close ntg-header__panel-close--search" type="button" aria-label="Close search" data-header-search-close>
        <span class="ntg-header__button-icon" aria-hidden="true">${E}</span>
      </button>
    </div>
  </div>
  ${s?`<div id="${l}" class="ntg-header__menu-panel" data-header-menu-panel hidden>
    <button class="ntg-header__menu-backdrop" type="button" aria-label="Close menu" data-header-menu-close></button>
    <div class="ntg-header__menu-drawer">
      <div class="ntg-header__menu-header">
        <button class="ntg-header__panel-close" type="button" aria-label="Close menu" data-header-menu-close>
          <span class="ntg-header__button-icon" aria-hidden="true">${E}</span>
        </button>
      </div>
      ${g(n,{navClass:`ntg-header__menu-nav`,listClass:`ntg-header__menu-list`,itemClass:`ntg-header__menu-item`,linkClass:`ntg-header__menu-link`,textClass:`ntg-header__menu-text`})}
    </div>
  </div>`:``}
</header>
`}function y({attrs:e,logoHtml:t,links:n,searchAction:r,searchQueryParam:i,searchPlaceholder:a,instanceId:o}){let s=`ntg-header-search-panel-${o}`;return`
<header ${e} class="ntg-header ntg-header--agency-internet" role="banner" data-header-root>
  <div class="ntg-header__bar">
    <div class="ntg-header__container">
      <div class="ntg-header__primary">
        ${t}
      </div>
      <div class="ntg-header__actions">
        ${g(n)}
        ${_({searchAction:r,searchQueryParam:i,searchPlaceholder:a,inputId:`ntg-header-search-inline-${o}`})}
        <button class="ntg-header__search-toggle" type="button" aria-label="Open search" aria-controls="${s}" aria-expanded="false" data-header-search-toggle>
          <span class="ntg-header__button-icon" aria-hidden="true">${w}</span>
        </button>
      </div>
    </div>
  </div>
  <div id="${s}" class="ntg-header__search-panel" data-header-search-panel hidden>
    <div class="ntg-header__search-panel-inner">
      ${_({searchAction:r,searchQueryParam:i,searchPlaceholder:a,inputId:`ntg-header-search-panel-${o}`,searchClass:`ntg-header__search ntg-header__search--panel`,searchGroupClass:`ntg-header__search-group ntg-header__search-group--panel`})}
      <button class="ntg-header__panel-close ntg-header__panel-close--search" type="button" aria-label="Close search" data-header-search-close>
        <span class="ntg-header__button-icon" aria-hidden="true">${E}</span>
      </button>
    </div>
  </div>
</header>
`}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{x=b=`NT.GOV.AU`,S=`https://dcdd.nt.gov.au/_design/latest/images/ntg-primary-reverse.svg`,C=`Search`,w=`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" focusable="false"><path d="M11.5 11.5 15 15M7 12.5A5.5 5.5 0 1 0 7 1.5a5.5 5.5 0 0 0 0 11Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,T=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,E=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,D=`https://nt.gov.au`,O={async main(e={},t={}){let{variant:n=`nt-gov-au`,logoSource:a=``,logoLink:o=D,agencyName:s=``,agencyHref:c=``,agencyLinkType:l=`custom-url`,agencyLinkAsset:p=``,agencyCustomUrl:m=``,logoText:g=b,logoAlt:_=x,logoHref:S=D,links:C=[],searchPlaceholder:w=`Search`,searchAction:T=`/search`,searchQueryParam:E=`q`}=e,O=Math.random().toString(36).slice(2,8),k=[`nt-gov-au`,`agency-internet`].includes(n)?n:`nt-gov-au`,A=(await Promise.all((Array.isArray(C)?C:[]).map(e=>u(e,t?.fns)))).filter(Boolean),j=k===`nt-gov-au`?``:await f(a,t?.fns),M=k===`nt-gov-au`?D:d(o,S||D),N=d(c,M||`/`),P=h({variant:k,resolvedLogoUrl:j,logoAlt:_,logoText:g,logoHref:M,agencyName:s,agencyHref:k===`agency-internet`?l===`matrix-asset`?await f(p,t?.fns)||N:d(m,N):N}),F=i(`header`,r(e,[`fullwidth background`]));return k===`nt-gov-au`?v({attrs:F,logoHtml:P,links:A,searchAction:T,searchQueryParam:E,searchPlaceholder:w,instanceId:O}):y({attrs:F,logoHtml:P,links:A,searchAction:T,searchQueryParam:E,searchPlaceholder:w,instanceId:O})}}})))()}var A;function j(){return(j=e((()=>{A=new URL(`ntg-primary-reverse-B6LTU4kV.svg`,import.meta.url).href})))()}function M(e){return n`
    <div>
      ${I(e)}
      <main>
        <div class="content-area">
          <p>Some sample content</p>
        </div>
      </main>
    </div>
  `}var N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((async()=>{t(),o(),k(),j(),{expect:N,userEvent:P,waitFor:F}=__STORYBOOK_MODULE_TEST__,I=a(O.main),L=[[`Bus timetables and maps`,`https://nt.gov.au/driving/public-transport-cycling/public-buses`],[`Check your rego`,`https://nt.gov.au/driving/rego/existing-nt-registration/rego-check`],[`Find a Motor Vehicle Registry (MVR)`,`https://nt.gov.au/driving/mvr`],[`Government priorities`,`https://nt.gov.au/about-government/government-priorities`],[`School term dates`,`https://nt.gov.au/learning/primary-and-secondary-students/school-term-dates-in-nt`],[`Litchfield National Park`,`https://nt.gov.au/parks/find-a-park/litchfield-national-park`],[`Ochre card`,`https://nt.gov.au/emergency/child-safety/working-with-children-clearance`]],R={title:`dxp components/Header`,parameters:{noContentArea:!0,controls:{expanded:!0,sort:`requiredFirst`}}},z={variant:{control:`select`,options:[`nt-gov-au`,`agency-internet`],table:{category:`1. Layout`}},agencyName:{control:`text`,if:{arg:`variant`,neq:`nt-gov-au`},table:{category:`2. Agency Variant Only`}},agencyLinkType:{control:`select`,options:[`matrix-asset`,`custom-url`],if:{arg:`variant`,neq:`nt-gov-au`},table:{category:`2. Agency Variant Only`}},agencyLinkAsset:{control:`text`,if:{arg:`agencyLinkType`,eq:`matrix-asset`},table:{category:`2. Agency Variant Only`}},agencyCustomUrl:{control:`text`,if:{arg:`agencyLinkType`,eq:`custom-url`},table:{category:`2. Agency Variant Only`}},links:{control:`object`,if:{arg:`variant`,neq:`agency-internet`},table:{category:`3. Navigation`}}},B={variant:`nt-gov-au`,links:[{label:`Find online services`,linkType:`custom-url`,customUrl:`https://nt.gov.au/services`},{label:`Contacts`,linkType:`custom-url`,customUrl:`https://nt.gov.au/contacts`}]},V=await I.markup(B),H={name:`NTG`,render:e=>e.variant===`nt-gov-au`?n`
    <div class="ntg-homepage-story">
      ${I(e)}
      <main class="ntg-homepage-story__hero">
        <div class="ntg-homepage-story__content">
          <h1>Northern Territory Government</h1>
          <p>Find information and services</p>
          <form class="ntg-homepage-story__search" action=${e.searchAction||`/search`} method="get" role="search" aria-label="Homepage search">
            <input type="search" name=${e.searchQueryParam||`q`} aria-label="Search" />
            <button type="submit">
              <svg viewBox="0 0 16 16" width="18" height="18" fill="none" aria-hidden="true">
                <path d="M11.5 11.5 15 15M7 12.5A5.5 5.5 0 1 0 7 1.5a5.5 5.5 0 0 0 0 11Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
              Search
            </button>
          </form>
          <nav class="ntg-homepage-story__popular" aria-label="Popular">
            <h2>Popular</h2>
            <ul>
              ${L.map(([e,t])=>n`<li><a href=${t}>${e}</a></li>`)}
            </ul>
          </nav>
        </div>
      </main>
    </div>
  `:M(e),args:B,argTypes:z,parameters:{docs:{description:{story:`The homepage banner and desktop search placement are story-only examples. The Header component retains its own search.`},source:{code:V,language:`html`,type:`code`}}},play:async({args:e,canvasElement:t})=>{if(e.variant!==`nt-gov-au`)return;let n=t.querySelector(`[data-header-root]`),r=n?.querySelector(`[data-header-search-toggle]`),i=n?.querySelector(`[data-header-search-panel]`),a=n?.querySelector(`[data-header-search-close]`),o=n?.querySelector(`[data-header-menu-toggle]`),s=n?.querySelector(`[data-header-menu-panel]`),c=n?.querySelector(`[data-header-menu-close]`);await N(n).toBeTruthy();let l=t.querySelector(`.ntg-homepage-story__search`);if(await N(l).toHaveAttribute(`method`,`get`),await N(l).toHaveAttribute(`action`,e.searchAction||`/search`),await N(l?.querySelector(`input`)).toHaveAttribute(`name`,e.searchQueryParam||`q`),t.ownerDocument.hasFocus()){let e=l?.querySelector(`input`),t=l?.querySelector(`button`);await P.click(e),await N(e).toHaveFocus(),await F(()=>N(e).toHaveStyle({outlineStyle:`none`})),await N(l).toHaveStyle({outlineStyle:`solid`,outlineWidth:`4px`}),await P.tab(),await N(t).toHaveFocus(),await F(()=>N(t).toHaveStyle({outlineStyle:`none`})),await N(l).toHaveStyle({outlineStyle:`solid`,outlineWidth:`4px`}),t.blur()}await N(r).toHaveAttribute(`aria-expanded`,`false`),await N(i?.hidden).toBe(!0),r?.getClientRects().length&&(await P.click(r),await N(r).toHaveAttribute(`aria-expanded`,`true`),await N(i?.hidden).toBe(!1),await P.click(a),await N(r).toHaveAttribute(`aria-expanded`,`false`),await N(i?.hidden).toBe(!0)),o&&(await N(o).toHaveAttribute(`aria-expanded`,`false`),await N(s?.hidden).toBe(!0),o.getClientRects().length&&(await P.click(o),await N(o).toHaveAttribute(`aria-expanded`,`true`),await N(s?.hidden).toBe(!1),await P.click(c),await N(o).toHaveAttribute(`aria-expanded`,`false`),await N(s?.hidden).toBe(!0)))}},U={variant:`agency-internet`,agencyName:`Department of Corporate and Digital Development`,agencyLinkType:`custom-url`,agencyCustomUrl:`https://dcdd.nt.gov.au`,logoSource:A,links:[{label:`Find online services`,linkType:`custom-url`,customUrl:`https://nt.gov.au/services`},{label:`Contacts`,linkType:`custom-url`,customUrl:`https://nt.gov.au/contacts`}]},W=await I.markup(U),G={render:e=>M(e),args:U,argTypes:z,parameters:{docs:{source:{code:W,language:`html`,type:`code`}}},play:async({canvasElement:e})=>{await F(()=>{let t=e.querySelector(`.ntg-header__logo-image--agency`);N(t?.naturalWidth).toBeGreaterThan(0)})}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "NTG",
  render: args => withNtGovAuPage(args),
  args: ntGovAuArgs,
  argTypes,
  parameters: {
    docs: {
      description: {
        story: "The homepage banner and desktop search placement are story-only examples. The Header component retains its own search."
      },
      source: {
        code: ntGovAuHtml,
        language: "html",
        type: "code"
      }
    }
  },
  play: async ({
    args,
    canvasElement
  }) => {
    if (args.variant !== "nt-gov-au") return;
    const root = canvasElement.querySelector("[data-header-root]");
    const searchToggle = root?.querySelector("[data-header-search-toggle]");
    const searchPanel = root?.querySelector("[data-header-search-panel]");
    const searchClose = root?.querySelector("[data-header-search-close]");
    const menuToggle = root?.querySelector("[data-header-menu-toggle]");
    const menuPanel = root?.querySelector("[data-header-menu-panel]");
    const menuClose = root?.querySelector("[data-header-menu-close]");
    await expect(root).toBeTruthy();
    const homepageSearch = canvasElement.querySelector(".ntg-homepage-story__search");
    await expect(homepageSearch).toHaveAttribute("method", "get");
    await expect(homepageSearch).toHaveAttribute("action", args.searchAction || "/search");
    await expect(homepageSearch?.querySelector("input")).toHaveAttribute("name", args.searchQueryParam || "q");
    if (canvasElement.ownerDocument.hasFocus()) {
      const homepageSearchInput = homepageSearch?.querySelector("input");
      const homepageSearchButton = homepageSearch?.querySelector("button");
      await userEvent.click(homepageSearchInput);
      await expect(homepageSearchInput).toHaveFocus();
      await waitFor(() => expect(homepageSearchInput).toHaveStyle({
        outlineStyle: "none"
      }));
      await expect(homepageSearch).toHaveStyle({
        outlineStyle: "solid",
        outlineWidth: "4px"
      });
      await userEvent.tab();
      await expect(homepageSearchButton).toHaveFocus();
      await waitFor(() => expect(homepageSearchButton).toHaveStyle({
        outlineStyle: "none"
      }));
      await expect(homepageSearch).toHaveStyle({
        outlineStyle: "solid",
        outlineWidth: "4px"
      });
      homepageSearchButton.blur();
    }
    await expect(searchToggle).toHaveAttribute("aria-expanded", "false");
    await expect(searchPanel?.hidden).toBe(true);
    if (searchToggle?.getClientRects().length) {
      await userEvent.click(searchToggle);
      await expect(searchToggle).toHaveAttribute("aria-expanded", "true");
      await expect(searchPanel?.hidden).toBe(false);
      await userEvent.click(searchClose);
      await expect(searchToggle).toHaveAttribute("aria-expanded", "false");
      await expect(searchPanel?.hidden).toBe(true);
    }
    if (menuToggle) {
      await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
      await expect(menuPanel?.hidden).toBe(true);
      if (menuToggle.getClientRects().length) {
        await userEvent.click(menuToggle);
        await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
        await expect(menuPanel?.hidden).toBe(false);
        await userEvent.click(menuClose);
        await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
        await expect(menuPanel?.hidden).toBe(true);
      }
    }
  }
}`,...H.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => withPageContent(args),
  args: agencyInternetArgs,
  argTypes,
  parameters: {
    docs: {
      source: {
        code: agencyInternetHtml,
        language: "html",
        type: "code"
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => {
      const logo = canvasElement.querySelector(".ntg-header__logo-image--agency");
      expect(logo?.naturalWidth).toBeGreaterThan(0);
    });
  }
}`,...G.parameters?.docs?.source}}},K=[`NtGovAu`,`AgencyInternet`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "NTG",
  render: args => withNtGovAuPage(args),
  args: ntGovAuArgs,
  argTypes,
  parameters: {
    docs: {
      description: {
        story: "The homepage banner and desktop search placement are story-only examples. The Header component retains its own search."
      },
      source: {
        code: ntGovAuHtml,
        language: "html",
        type: "code"
      }
    }
  },
  play: async ({
    args,
    canvasElement
  }) => {
    if (args.variant !== "nt-gov-au") return;
    const root = canvasElement.querySelector("[data-header-root]");
    const searchToggle = root?.querySelector("[data-header-search-toggle]");
    const searchPanel = root?.querySelector("[data-header-search-panel]");
    const searchClose = root?.querySelector("[data-header-search-close]");
    const menuToggle = root?.querySelector("[data-header-menu-toggle]");
    const menuPanel = root?.querySelector("[data-header-menu-panel]");
    const menuClose = root?.querySelector("[data-header-menu-close]");
    await expect(root).toBeTruthy();
    const homepageSearch = canvasElement.querySelector(".ntg-homepage-story__search");
    await expect(homepageSearch).toHaveAttribute("method", "get");
    await expect(homepageSearch).toHaveAttribute("action", args.searchAction || "/search");
    await expect(homepageSearch?.querySelector("input")).toHaveAttribute("name", args.searchQueryParam || "q");
    if (canvasElement.ownerDocument.hasFocus()) {
      const homepageSearchInput = homepageSearch?.querySelector("input");
      const homepageSearchButton = homepageSearch?.querySelector("button");
      await userEvent.click(homepageSearchInput);
      await expect(homepageSearchInput).toHaveFocus();
      await waitFor(() => expect(homepageSearchInput).toHaveStyle({
        outlineStyle: "none"
      }));
      await expect(homepageSearch).toHaveStyle({
        outlineStyle: "solid",
        outlineWidth: "4px"
      });
      await userEvent.tab();
      await expect(homepageSearchButton).toHaveFocus();
      await waitFor(() => expect(homepageSearchButton).toHaveStyle({
        outlineStyle: "none"
      }));
      await expect(homepageSearch).toHaveStyle({
        outlineStyle: "solid",
        outlineWidth: "4px"
      });
      homepageSearchButton.blur();
    }
    await expect(searchToggle).toHaveAttribute("aria-expanded", "false");
    await expect(searchPanel?.hidden).toBe(true);
    if (searchToggle?.getClientRects().length) {
      await userEvent.click(searchToggle);
      await expect(searchToggle).toHaveAttribute("aria-expanded", "true");
      await expect(searchPanel?.hidden).toBe(false);
      await userEvent.click(searchClose);
      await expect(searchToggle).toHaveAttribute("aria-expanded", "false");
      await expect(searchPanel?.hidden).toBe(true);
    }
    if (menuToggle) {
      await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
      await expect(menuPanel?.hidden).toBe(true);
      if (menuToggle.getClientRects().length) {
        await userEvent.click(menuToggle);
        await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
        await expect(menuPanel?.hidden).toBe(false);
        await userEvent.click(menuClose);
        await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
        await expect(menuPanel?.hidden).toBe(true);
      }
    }
  }
}`,...H.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => withPageContent(args),
  args: agencyInternetArgs,
  argTypes,
  parameters: {
    docs: {
      source: {
        code: agencyInternetHtml,
        language: "html",
        type: "code"
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => {
      const logo = canvasElement.querySelector(".ntg-header__logo-image--agency");
      expect(logo?.naturalWidth).toBeGreaterThan(0);
    });
  }
}`,...G.parameters?.docs?.source}}}})))()}await q();export{G as AgencyInternet,H as NtGovAu,K as __namedExportsOrder,R as default};