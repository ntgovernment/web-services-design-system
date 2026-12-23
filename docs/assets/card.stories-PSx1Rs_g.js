import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import"./card-Cqex3PrH.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as i,t as a}from"./xss-V8YS8A9W.js";import{n as o,t as s}from"./squizInfo.mock-BSkXIREW.js";async function c(e,t){if(!e)return null;try{let n=await t?.resolveUri?.(e);return n&&`data`in n?n.data:n??null}catch{return null}}function l(e){let t=/^matrix-asset:\/\/([a-zA-Z0-9.-]+)\/(\d+)(?::.+)?$/.exec(String(e??``));return{domain:t?.[1]??null,id:t?.[2]??null}}async function u(e,t){let{domain:n,id:r}=l(e);if(!n||!r||!t)return[];let i=`${t}?${T}=${encodeURIComponent(r)}`,a;try{let e=await fetch(i);if(!e.ok)return[];a=await e.json()}catch{return[]}return Array.isArray(a)?a.map(e=>e?.id).filter(Boolean).map(e=>`matrix-asset://${n}/${e}`):[]}async function d(e,t,n){let r=f(e.metadata||{},`content-cardImagePhoto`);if(r){let e=/^matrix-asset:\/\//.test(r)?r:t?`matrix-asset://${t}/${r}`:null,i=e?await c(e,n):null,a=i?.url||(Array.isArray(i?.urls)?i.urls[0]:``)||``;if(a)return{url:a,alt:i.name||``,width:null,height:null}}let i=e.thumbnail;return i?{url:i.url||``,alt:i.alt||i.title||``,width:i.width||null,height:i.height||null}:null}function f(e,t){let n=e?.[t];return Array.isArray(n)&&n[0]||``}async function p(e,t,n){if(!e)return null;let r=e.metadata||{};return{title:f(r,`content-cardTitle`)||e.name||``,description:f(r,`content-cardDescription`),image:await d(e,t,n),date:f(r,`Date`),tagLabel:f(r,`Category`),href:e.url||``,actionText:f(r,`content-cardButtonText`)||S}}async function ee(e,t,n){return(await Promise.all((Array.isArray(e)?e:[]).map(async e=>n(await c(e,t),l(e).domain,t)))).filter(Boolean)}function m(e,t){let n=t.showImage?e.image:null,r=t.showTags?e.tagLabel:``,o=t.showDate?e.date:``,s=`card-title-${Math.random().toString(36).slice(2,9)}`,c=n?`
    <div class="card__image">
      <img src="${i(n.url)}" alt="${a(n.alt)}"${n.width?` width="${n.width}"`:``}${n.height?` height="${n.height}"`:``} />
    </div>`:``,l=r||o?`
      <div class="card__header">
        ${r?`<span class="card__tag">${a(r)}</span>`:``}
        ${o?`<span class="card__date">${a(o)}</span>`:``}
      </div>`:``,u=t.showDescription&&e.description?`<p class="card__description">${a(e.description)}</p>`:``,d=t.showActionLink&&e.actionText?`
      <div class="card__footer">
        <span class="card__action">${a(e.actionText)} <span class="card__action-icon">${x}</span></span>
      </div>`:``,f=`${c}
    <div class="card__content">${l}
      <div class="card__body">
        <h3 class="card__title" id="${s}">${a(e.title)}</h3>
        ${u}
      </div>${d}
    </div>`;return e.href?`<a class="card" href="${i(e.href)}" aria-labelledby="${s}">${f}</a>`:`<article class="card">${f}</article>`}function h(e){return e?{icon:f(e.metadata||{},`content-cardIcon`),label:e.name||``,href:e.url||``}:null}function g(e){if(!e)return null;let t=e.metadata||{};return{icon:f(t,`content-cardIcon`),title:f(t,`content-cardTitle`)||e.name||``,description:f(t,`content-cardDescription`),href:e.url||``}}function _(e){let t=`homepage-card-title-${Math.random().toString(36).slice(2,9)}`,n=e.icon?`<i class="fal fa-lg fa-${a(e.icon)}" aria-hidden="true"></i>`:``,r=e.description?`<p class="homepage-card__description">${a(e.description)}</p>`:``,o=`
    <h3 class="homepage-card__title" id="${t}">${n}${a(e.title)}</h3>
    <div class="homepage-card__divider" aria-hidden="true"></div>
    ${r}`;return e.href?`<a class="homepage-card" href="${i(e.href)}" aria-labelledby="${t}">${o}</a>`:`<div class="homepage-card">${o}</div>`}function v(e){let t=`card-icon-title-${Math.random().toString(36).slice(2,9)}`,n=e.icon?`<div class="card__icon"><i class="fa-thin fa-${a(e.icon)}" aria-hidden="true"></i></div>`:``,r=e.description?`<p class="card__description">${a(e.description)}</p>`:``,o=`${n}
    <div class="card__content">
      <div class="card__body">
        <h3 class="card__title" id="${t}">${a(e.title)}</h3>
        ${r}
      </div>
    </div>`;return e.href?`<a class="card" href="${i(e.href)}" aria-labelledby="${t}">${o}</a>`:`<article class="card">${o}</article>`}function te(e){let{icon:t=``,label:n=``,href:r=``}=e||{},o=`
    <span class="mini-card__icon" aria-hidden="true">${t?`<i class="fa-thin fa-${a(t)}"></i>`:``}</span>
    <span class="mini-card__label">${a(n)}</span>`;return r?`<a class="mini-card" href="${i(r)}">${o}</a>`:`<div class="mini-card">${o}</div>`}async function y(e,t,n){if(!e)return null;let r=e.metadata||{};return{title:f(r,`content-cardTitle`)||e.name||``,description:f(r,`content-cardDescription`),image:await d(e,t,n),date:f(r,`news-datePublished`),href:e.url||``}}function b(e){let t=Date.parse(e||``);return Number.isNaN(t)?-1/0:t}function ne(e,t){let n=t.showImage?e.image:null,r=t.showDate?e.date:``,o=`news-card-title-${Math.random().toString(36).slice(2,9)}`,s=n?`
    <div class="card__image">
      <img src="${i(n.url)}" alt="${a(n.alt)}"${n.width?` width="${n.width}"`:``}${n.height?` height="${n.height}"`:``} />
    </div>`:``,c=t.showDescription&&e.description?`<p class="card__description">${a(e.description)}</p>`:``,l=`${s}
    <div class="card__content">
      <div class="news-card__header">
        ${t.showTags?`<span class="card__tag">${a(C)}</span>`:``}
        ${r?`<span class="news-card__date">${a(r)}</span>`:``}
      </div>
      <div class="news-card__divider" aria-hidden="true"></div>
      <div class="card__body">
        <h3 class="card__title" id="${o}">${a(e.title)}</h3>
        ${c}
      </div>
    </div>`;return e.href?`<a class="card" href="${i(e.href)}" aria-labelledby="${o}">${l}</a>`:`<article class="card">${l}</article>`}function re(e,t,n,r,o,s){let c=n?String(r??``).trim():``,l=c?`<h2 class="card-section__title">${a(c)}</h2>`:``,u=s?.target&&s.target!==`_self`?` target="${a(s.target)}" rel="noopener noreferrer"`:``,d=o&&s?.url?`<a class="button card-section__view-all" href="${i(s.url)}"${u}>${a(s.text||s.url)}</a>`:``;return`
<div ${t} class="card-section">
  ${l||d?`<div class="card-section__header">${l}${d}</div>`:``}
  <div class="card-grid">
    ${e}
  </div>
</div>
`}async function ie(e,t,n){let r=await u(t,n);return[...new Set([...Array.isArray(e)?e:[],...r])]}var x,S,C,w,T,E,ae;function oe(){return(oe=e((()=>{x=`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" focusable="false"><path d="M3 8h10m0 0-4-4m4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,S=`Find out more`,C=`News`,w=3,T=`rootId`,E={"Display Cards":{map:p,render:m},"Display Cards Icons":{map:g,render:v},"Mini Cards":{map:h,render:te},"Homepage Cards":{map:g,render:_},"News Cards":{map:y,render:ne,arrange:e=>[...e].sort((e,t)=>b(t.date)-b(e.date)).slice(0,w)}},ae={async main(e={},n={}){let{cardMode:r=`Display Cards`,assets:i=[],parentAsset:a=``,visibilityOptions:o={},layoutOptions:s={}}=e,{showImage:c=!0,showTags:l=!0,showDate:u=!0,showDescription:d=!0,showActionLink:f=!0}=o,{showSectionHeading:p,sectionHeading:m=`What we are doing`,showViewAllButton:h,viewAllButton:g}=s,_=p===void 0?r===`News Cards`:!!p,v=h===void 0?r===`News Cards`:!!h,te=await ie(i,a,n.env?.CONTENT_API_URL),y=t(`card`,e),b={showImage:c,showTags:l,showDate:u,showDescription:d,showActionLink:f},{map:ne,render:x,arrange:S=e=>e}=E[r]??E[`Display Cards`],C=S(await ee(te,n.fns,ne)).map(e=>x(e,b)).join(``);return!_&&!v?`
<div ${y} class="card-grid">
  ${C}
</div>
`:re(C,y,_,m,v,g)}}})))()}function se({id:e,name:t,category:n,date:r,description:i,mockImage:a}){let o=``;a&&(o=`${e}9`,A[o]={id:o,type:`image`,name:`${t} photo`,url:`https://picsum.photos/id/${e}/640/480`,urls:[`https://picsum.photos/id/${e}/640/480`]});let s={id:String(e),type:`pageStandard`,name:t,url:`https://example.com/pages/${e}`,metadata:{Category:[n],Date:[r],"content-cardDescription":[i],...o?{"content-cardImagePhoto":[o]}:{}},child_count:0};return A[String(e)]=s,s}function D({id:e,name:t,icon:n,href:r}){let i={id:String(e),type:`dataRecord`,name:t,url:r,metadata:{"content-cardIcon":[n]},child_count:0};return A[String(e)]=i,i}function O({id:e,name:t,icon:n,description:r,href:i}){let a={id:String(e),type:`pageStandard`,name:t,url:i,metadata:{"content-cardIcon":[n],"content-cardDescription":[r]},child_count:0};return A[String(e)]=a,a}function k({id:e,name:t,date:n,description:r,href:i}){let a=`${e}9`;A[a]={id:a,type:`image`,name:`${t} photo`,url:`https://picsum.photos/id/${e}/640/480`,urls:[`https://picsum.photos/id/${e}/640/480`]};let o={id:String(e),type:`pageStandard`,name:t,url:i,metadata:{"content-cardDescription":[r],"content-cardImagePhoto":[a],"news-datePublished":[n]},child_count:0};return A[String(e)]=o,o}var A,j,M,N,ce,P,le,F,I,ue,L,R,z,B,V,H,U,W,de,G,K,et,q,J,tt,Y,X,nt,Z,Q,rt,$,it;function at(){return(at=e((async()=>{r(),s(),oe(),A={},se({mockImage:!0,id:1001,name:`Community Consultation Opens for Major Project`,category:`News`,date:`17 Feb 2025`,description:`Residents invited to provide feedback on proposed infrastructure improvements in the greater Darwin area.`}),se({mockImage:!0,id:1003,name:`Grants Information Session`,category:`Event`,date:`2 Mar 2025`,description:`Join a free information session on the upcoming community grants round.`}),D({id:3101,name:`Grant applicants`,icon:`briefcase`,href:`#`}),D({id:3102,name:`Service providers`,icon:`earth-americas`,href:`#`}),D({id:3103,name:`Get in touch`,icon:`circle-info`,href:`#`}),D({id:3104,name:`No icon, no link`,icon:``,href:``}),O({id:2101,name:`Card title 1`,icon:`circle`,description:`Placeholder description text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,href:`#`}),O({id:2102,name:`Card title 2`,icon:`square`,description:`Placeholder description text. Nam ac nunc neque, praesent posuere lobortis purus.`,href:`#`}),O({id:2103,name:`Card title 3`,icon:`star`,description:`Placeholder description text. Ac laoreet est volutpat in, vestibulum ante ipsum primis.`,href:`#`}),O({id:2104,name:`Card title 4`,icon:`bell`,description:`Placeholder description text. Sed do eiusmod tempor incididunt ut labore et dolore.`,href:`#`}),O({id:2105,name:`Card title 5`,icon:`gear`,description:`Placeholder description text. Ut enim ad minim veniam, quis nostrud exercitation.`,href:`#`}),k({id:4101,name:`News card title 1`,date:`10 Jun 2026`,description:`Placeholder description text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,href:`#`}),k({id:4102,name:`News card title 2`,date:`26 Jun 2026`,description:`Placeholder description text. Nam ac nunc neque, praesent posuere lobortis purus.`,href:`#`}),k({id:4103,name:`News card title 3`,date:`1 Jun 2026`,description:`Placeholder description text. Ac laoreet est volutpat in, vestibulum ante ipsum primis.`,href:`#`}),O({id:6101,name:`Icon card title 1`,icon:`briefcase`,description:`Placeholder description text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,href:`#`}),O({id:6102,name:`Icon card title 2`,icon:`book-open`,description:`Placeholder description text. Nam ac nunc neque, praesent posuere lobortis purus.`,href:`#`}),O({id:6103,name:`Icon card title 3`,icon:`books`,description:`Placeholder description text. Ac laoreet est volutpat in, vestibulum ante ipsum primis.`,href:`#`}),j=n(ae.main),M=o({mock:{resolveUri(e){let t=/^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(e??``))?.[1];return{ok:!0,data:A[t]??null}}}}),N=o({mock:{resolveUri(e){let t=/^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(e??``))?.[1];return A[t]??null}}}),ce={title:`dxp components/Card`},P={cardMode:`Display Cards`,assets:[`matrix-asset://ntg/1001`]},le=await j.markup(P,M),F={render:e=>j(e,M),args:P,argTypes:{assets:{control:`object`,description:`Array of matrix-asset-uri strings. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/1001, matrix-asset://ntg/1003.`}},parameters:{docs:{description:{story:`One selected asset -- one card, populated entirely from that asset's own metadata (title, description, image, date, category, url). Hover/tab-focus the card to see the hover/focus states.`},source:{code:le,language:`html`,type:`code`}}}},I={cardMode:`Display Cards`,assets:[`matrix-asset://ntg/1001`,`matrix-asset://ntg/1003`]},ue=await j.markup(I,M),L={render:()=>j(I,M),parameters:{docs:{description:{story:`Multiple selected assets -- the grid is the union of every asset's card.`},source:{code:ue,language:`html`,type:`code`}}}},R={cardMode:`Display Cards`,assets:[`matrix-asset://ntg/9999999`]},z=await j.markup(R,M),B={render:()=>j(R,M),parameters:{docs:{description:{story:`An asset that fails to resolve at all contributes nothing, rendering an empty grid rather than throwing.`},source:{code:z,language:`html`,type:`code`}}}},V={cardMode:`Display Cards Icons`,assets:[`matrix-asset://ntg/6101`,`matrix-asset://ntg/6102`,`matrix-asset://ntg/6103`]},H=await j.markup(V,M),U={render:()=>j(V,M),argTypes:{cardMode:{control:`radio`,options:[`Display Cards`,`Display Cards Icons`,`Homepage Cards`,`Mini Cards`,`News Cards`]},assets:{control:`object`,description:`Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Homepage Cards mode.`}},parameters:{docs:{description:{story:`Card mode "Display Cards Icons" switches the grid to bordered icon + title + description cards -- same box styling as Display Cards mode, but an icon in place of an image and no tag/date/action-link elements at all.`},source:{code:H,language:`html`,type:`code`}}}},W={cardMode:`Homepage Cards`,assets:[`matrix-asset://ntg/2101`,`matrix-asset://ntg/2102`,`matrix-asset://ntg/2103`,`matrix-asset://ntg/2104`,`matrix-asset://ntg/2105`]},de=await j.markup(W,N),G={render:()=>j(W,N),argTypes:{cardMode:{control:`radio`,options:[`Display Cards`,`Display Cards Icons`,`Homepage Cards`,`Mini Cards`,`News Cards`]},assets:{control:`object`,description:`Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Display Cards mode.`}},parameters:{docs:{description:{story:'Card mode "Homepage Cards" switches the grid to icon + title + dotted-divider + description items, no card border/background -- same responsive 3/2/1-column layout as the other two modes, same `assets` field.'},source:{code:de,language:`html`,type:`code`}}}},K={cardMode:`Mini Cards`,assets:[`matrix-asset://ntg/3101`,`matrix-asset://ntg/3102`,`matrix-asset://ntg/3103`]},et=await j.markup(K,M),q={render:()=>j(K,M),argTypes:{cardMode:{control:`radio`,options:[`Display Cards`,`Display Cards Icons`,`Homepage Cards`,`Mini Cards`,`News Cards`]},assets:{control:`object`,description:`Array of matrix-asset-uri strings. Icon is read from the asset's "Icon" metadata field (a Font Awesome classic/thin name without the "fa-" prefix); label is the asset name; href is the asset url.`}},parameters:{docs:{description:{story:'Card mode "Mini Cards" switches the grid to asset-derived icon + label link items, in the same responsive 3/2/1-column layout as "Page" mode -- same `assets` field, different rendering.'},source:{code:et,language:`html`,type:`code`}}}},J={cardMode:`Mini Cards`,assets:[`matrix-asset://ntg/3101`,`matrix-asset://ntg/3104`]},tt=await j.markup(J,M),Y={render:()=>j(J,M),parameters:{docs:{description:{story:`An asset with no url renders as a non-interactive div instead of a link; an asset with no Icon metadata value simply omits the icon markup -- both degrade gracefully rather than erroring.`},source:{code:tt,language:`html`,type:`code`}}}},X={cardMode:`News Cards`,assets:[`matrix-asset://ntg/4101`,`matrix-asset://ntg/4102`,`matrix-asset://ntg/4103`],layoutOptions:{sectionHeading:`What we are doing`,viewAllButton:{text:`View all`,url:`/news`}}},nt=await j.markup(X,M),Z={render:()=>j(X,M),argTypes:{cardMode:{control:`radio`,options:[`Display Cards`,`Display Cards Icons`,`Homepage Cards`,`Mini Cards`,`News Cards`]},assets:{control:`object`,description:`Array of matrix-asset-uri strings. Rendered newest-first by news-datePublished, regardless of selection order -- try reordering these three demo URIs, the rendered order stays the same.`},layoutOptions:{control:`object`}},parameters:{docs:{description:{story:'Card mode "News Cards" defaults both `layoutOptions.showSectionHeading` and `showViewAllButton` on, wrapping the grid in an editable heading and "View all" button (both off by default in every other mode), and sorts the selected assets newest-first by news-datePublished. The three demo assets are deliberately selected out of date order to demonstrate the sort.'},source:{code:nt,language:`html`,type:`code`}}}},Q={cardMode:`Display Cards Icons`,assets:[`matrix-asset://ntg/6101`,`matrix-asset://ntg/6102`,`matrix-asset://ntg/6103`],layoutOptions:{showSectionHeading:!0,sectionHeading:`Get help with`}},rt=await j.markup(Q,M),$={render:()=>j(Q,M),argTypes:{cardMode:{control:`radio`,options:[`Display Cards`,`Display Cards Icons`,`Homepage Cards`,`Mini Cards`,`News Cards`]},layoutOptions:{control:`object`}},parameters:{docs:{description:{story:"`showSectionHeading` and `showViewAllButton` are two independent tick options, both off by default outside News Cards -- here only `showSectionHeading` is turned on, on Display Cards Icons, so no button renders."},source:{code:rt,language:`html`,type:`code`}}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: singlePageArgs,
  argTypes: {
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/1001, matrix-asset://ntg/1003.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'One selected asset -- one card, populated entirely from that asset\\'s own metadata (title, description, image, date, category, url). Hover/tab-focus the card to see the hover/focus states.'
      },
      source: {
        code: singlePageHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => squiz(multiplePagesArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'Multiple selected assets -- the grid is the union of every asset\\'s card.'
      },
      source: {
        code: multiplePagesHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'An asset that fails to resolve at all contributes nothing, rendering an empty grid rather than throwing.'
      },
      source: {
        code: unresolvableHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz(displayCardsIconsArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Homepage Cards mode.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "Display Cards Icons" switches the grid to bordered icon + title + description cards -- same box styling as Display Cards mode, but an icon in place of an image and no tag/date/action-link elements at all.'
      },
      source: {
        code: displayCardsIconsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => squiz(homepageCardsArgs, mockInfoBare),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Display Cards mode.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "Homepage Cards" switches the grid to icon + title + dotted-divider + description items, no card border/background -- same responsive 3/2/1-column layout as the other two modes, same \`assets\` field.'
      },
      source: {
        code: homepageCardsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => squiz(miniCardsArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon is read from the asset\\'s "Icon" metadata field (a Font Awesome classic/thin name without the "fa-" prefix); label is the asset name; href is the asset url.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "Mini Cards" switches the grid to asset-derived icon + label link items, in the same responsive 3/2/1-column layout as "Page" mode -- same \`assets\` field, different rendering.'
      },
      source: {
        code: miniCardsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(miniCardsNoLinkArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'An asset with no url renders as a non-interactive div instead of a link; an asset with no Icon metadata value simply omits the icon markup -- both degrade gracefully rather than erroring.'
      },
      source: {
        code: miniCardsNoLinkHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => squiz(newsCardsArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Rendered newest-first by news-datePublished, regardless of selection order -- try reordering these three demo URIs, the rendered order stays the same.'
    },
    layoutOptions: {
      control: 'object'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "News Cards" defaults both \`layoutOptions.showSectionHeading\` and \`showViewAllButton\` on, wrapping the grid in an editable heading and "View all" button (both off by default in every other mode), and sorts the selected assets newest-first by news-datePublished. The three demo assets are deliberately selected out of date order to demonstrate the sort.'
      },
      source: {
        code: newsCardsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Z.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => squiz(displayCardsIconsWithHeadingArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    layoutOptions: {
      control: 'object'
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`showSectionHeading\` and \`showViewAllButton\` are two independent tick options, both off by default outside News Cards -- here only \`showSectionHeading\` is turned on, on Display Cards Icons, so no button renders.'
      },
      source: {
        code: displayCardsIconsWithHeadingHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...$.parameters?.docs?.source}}},it=[`SinglePage`,`MultiplePages`,`Unresolvable`,`DisplayCardsIcons`,`HomepageCards`,`MiniCards`,`MiniCardsNoLink`,`NewsCards`,`DisplayCardsIconsWithHeading`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: singlePageArgs,
  argTypes: {
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/1001, matrix-asset://ntg/1003.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'One selected asset -- one card, populated entirely from that asset\\'s own metadata (title, description, image, date, category, url). Hover/tab-focus the card to see the hover/focus states.'
      },
      source: {
        code: singlePageHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => squiz(multiplePagesArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'Multiple selected assets -- the grid is the union of every asset\\'s card.'
      },
      source: {
        code: multiplePagesHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'An asset that fails to resolve at all contributes nothing, rendering an empty grid rather than throwing.'
      },
      source: {
        code: unresolvableHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz(displayCardsIconsArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Homepage Cards mode.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "Display Cards Icons" switches the grid to bordered icon + title + description cards -- same box styling as Display Cards mode, but an icon in place of an image and no tag/date/action-link elements at all.'
      },
      source: {
        code: displayCardsIconsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => squiz(homepageCardsArgs, mockInfoBare),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon/title/description are read from the same content-cardIcon/content-cardTitle/content-cardDescription metadata fields used by Display Cards mode.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "Homepage Cards" switches the grid to icon + title + dotted-divider + description items, no card border/background -- same responsive 3/2/1-column layout as the other two modes, same \`assets\` field.'
      },
      source: {
        code: homepageCardsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => squiz(miniCardsArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Icon is read from the asset\\'s "Icon" metadata field (a Font Awesome classic/thin name without the "fa-" prefix); label is the asset name; href is the asset url.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "Mini Cards" switches the grid to asset-derived icon + label link items, in the same responsive 3/2/1-column layout as "Page" mode -- same \`assets\` field, different rendering.'
      },
      source: {
        code: miniCardsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(miniCardsNoLinkArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'An asset with no url renders as a non-interactive div instead of a link; an asset with no Icon metadata value simply omits the icon markup -- both degrade gracefully rather than erroring.'
      },
      source: {
        code: miniCardsNoLinkHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => squiz(newsCardsArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    assets: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings. Rendered newest-first by news-datePublished, regardless of selection order -- try reordering these three demo URIs, the rendered order stays the same.'
    },
    layoutOptions: {
      control: 'object'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Card mode "News Cards" defaults both \`layoutOptions.showSectionHeading\` and \`showViewAllButton\` on, wrapping the grid in an editable heading and "View all" button (both off by default in every other mode), and sorts the selected assets newest-first by news-datePublished. The three demo assets are deliberately selected out of date order to demonstrate the sort.'
      },
      source: {
        code: newsCardsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Z.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => squiz(displayCardsIconsWithHeadingArgs, mockInfo),
  argTypes: {
    cardMode: {
      control: 'radio',
      options: ['Display Cards', 'Display Cards Icons', 'Homepage Cards', 'Mini Cards', 'News Cards']
    },
    layoutOptions: {
      control: 'object'
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`showSectionHeading\` and \`showViewAllButton\` are two independent tick options, both off by default outside News Cards -- here only \`showSectionHeading\` is turned on, on Display Cards Icons, so no button renders.'
      },
      source: {
        code: displayCardsIconsWithHeadingHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}await at();export{U as DisplayCardsIcons,$ as DisplayCardsIconsWithHeading,G as HomepageCards,q as MiniCards,Y as MiniCardsNoLink,L as MultiplePages,Z as NewsCards,F as SinglePage,B as Unresolvable,it as __namedExportsOrder,ce as default};