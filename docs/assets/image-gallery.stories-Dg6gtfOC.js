import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{t as i}from"./xss-V8YS8A9W.js";import{n as a,t as o}from"./squizInfo.mock-BSkXIREW.js";function s(e){if(!e)return{url:``,thumbUrl:``,alt:``,caption:``,width:null,height:null};if(typeof e==`string`)return{url:e,thumbUrl:e,alt:``,caption:``,width:null,height:null};let t=e.imageVariations||{},n=t.original||{},r=t.small?.[0]||n;return{url:n.url||``,thumbUrl:r.url||n.url||``,alt:e.alt||e.name||``,caption:e.caption||``,width:n.width||null,height:n.height||null}}function c(e){if(!e||!e.url)return null;let t=Array.isArray(e.cardDescription)?e.cardDescription[0]:``;return{url:e.url,thumbUrl:e.url,alt:e.name||``,caption:t||``,width:null,height:null}}async function l(e,t){let n=function(e){let t=/^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)(?::.+)?$/.exec(String(e??``));return t?t[1]:null}(e);if(!n||!t)return[];let r=`${t}?${y}=${encodeURIComponent(n)}`,i;try{let e=await fetch(r);if(!e.ok)return[];i=await e.json()}catch{return[]}return Array.isArray(i)?i.map(c).filter(Boolean):[]}async function u(e,t){if(!e)return null;try{let n=await t?.resolveUri?.(e);return n&&`data`in n?n.data:n??null}catch{return null}}function d(e){if(!e)return null;if(e.imageVariations?.original?.url)return s(e);let t=e.url||(Array.isArray(e.urls)?e.urls[0]:``)||``;return t?{url:t,thumbUrl:t,alt:e.alt||e.name||e.short_name||``,caption:e.caption||e.name||``,width:null,height:null}:null}async function f(e,t){return!Array.isArray(e)||e.length===0?[]:(await Promise.all(e.map(async e=>{let n=d(await u(e,t));return n?[n]:[]}))).flat()}async function p(e,t,n,r){let[i,a]=await Promise.all([f(e,n),l(t,r)]),o=new Set;return[...i,...a].filter(e=>!o.has(e.url)&&(o.add(e.url),!0))}var m,h,g,_,v,y,b;function x(){return(x=e((()=>{m=`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="2"/><line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="7" y1="10" x2="13" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="10" y1="7" x2="10" y2="13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,h=`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="2"/><line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="7" y1="10" x2="13" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,g=4,_=16,v=`320 / 240`,y=`rootId`,b={async main(e={},n={}){let{imageSources:r=[],imageFolder:a=``}=e,o=await p(r,a,n.fns,n.env?.CONTENT_API_URL),s=`--gallery-columns: ${g}; --gallery-gap: ${_}px; --gallery-aspect-ratio: ${v};`,c=o.map((e,t)=>{let n=e.caption?`<span class="image-gallery__overlay"><span class="image-gallery__overlay-caption">${i(e.caption)}</span></span>`:``;return`
      <button type="button" class="image-gallery__item" data-gallery-index="${t}" aria-label="Open image ${t+1}${e.alt?`: ${i(e.alt)}`:``}">
        <img class="image-gallery__thumb" src="${i(e.thumbUrl)}" alt="${i(e.alt)}" loading="lazy" data-gallery-loading${e.width?` width="${e.width}"`:``}${e.height?` height="${e.height}"`:``} />
        ${n}
      </button>`}).join(``),l=o.length>1,u=o.map((e,t)=>{let n=e.caption?`<figcaption class="image-gallery-lightbox__caption"><p class="image-gallery-lightbox__title">${i(e.caption)}</p></figcaption>`:``;return`
      <figure class="image-gallery-lightbox__slide" data-slide-index="${t}"${t===0?``:` hidden`}>
        <img class="image-gallery-lightbox__image" src="${i(e.url)}" alt="${i(e.alt)}"${e.width?` width="${e.width}"`:``}${e.height?` height="${e.height}"`:``} />
        ${n}
      </figure>`}).join(``),d=l?o.map((e,t)=>`
      <button type="button" class="image-gallery-lightbox__thumbnail-button${t===0?` image-gallery-lightbox__thumbnail-button--selected`:``}" data-thumbnail-index="${t}" aria-label="Go to image ${t+1}">
        <img class="image-gallery-lightbox__thumbnail-image" src="${i(e.thumbUrl)}" alt="" />
      </button>`).join(``):``,f=l?`<button type="button" class="image-gallery-lightbox__nav-prev" aria-label="Previous image">&#8249;</button>`:``,y=l?`<button type="button" class="image-gallery-lightbox__nav-next" aria-label="Next image">&#8250;</button>`:``;return`
<div ${t(`image-gallery`,e)} class="image-gallery-root">
  <div class="image-gallery" style="${s}">
    ${c}
  </div>

  <div class="image-gallery-lightbox" data-image-gallery-lightbox hidden role="dialog" aria-modal="true" aria-label="Image viewer">
    <div class="image-gallery-lightbox__container">
      <div class="image-gallery-lightbox__header">
        <span class="image-gallery-lightbox__counter"><span data-lightbox-current>1</span> / ${o.length}</span>
        <div class="image-gallery-lightbox__controls">
          <button type="button" class="image-gallery-lightbox__zoom-out" data-zoom-out aria-label="Zoom out" disabled>${h}</button>
          <button type="button" class="image-gallery-lightbox__zoom-in" data-zoom-in aria-label="Zoom in">${m}</button>
          <button type="button" class="image-gallery-lightbox__close" aria-label="Close image viewer">&#10005;</button>
        </div>
      </div>
      <div class="image-gallery-lightbox__main">
        ${f}
        <div class="image-gallery-lightbox__viewer">
          ${u}
        </div>
        ${y}
      </div>
      ${l?`<div class="image-gallery-lightbox__thumbnails">${d}</div>`:``}
    </div>
  </div>
</div>
`}}})))()}function S({id:e,name:t,alt:n}){return{type:`type_image`,name:t,alt:n,caption:t,imageVariations:{original:{url:`https://picsum.photos/id/${e}/640/480`,width:640,height:480,mimeType:`image/jpeg`,byteSize:65536,sha1Hash:`${e}aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`.slice(0,40),aspectRatio:`4:3`}}}}function C(e){return w[e]??null}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((async()=>{r(),o(),x(),w={"matrix-asset://demo-single-image":S({id:1015,name:`Mountain Serenity`,alt:`Scenic mountain landscape with gradient sky and green fields`}),"matrix-asset://demo-single-image-2":S({id:1016,name:`Urban Exploration`,alt:`Urban scene with grey tones and industrial elements`})},T=n(b.main),E=a({mock:{resolveUri:C}}),D={title:`dxp components/Image Gallery`},O={imageSources:[`matrix-asset://demo-single-image`]},k=await T.markup(O,E),A={render:e=>T(e,E),args:O,argTypes:{imageSources:{control:`object`,description:`Array of matrix-asset-uri strings, each a single image. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://demo-single-image, matrix-asset://demo-single-image-2.`}},parameters:{docs:{description:{story:`imageSources has one entry pointing directly at a single image asset -- the gallery shows just that one image.`},source:{code:k,language:`html`,type:`code`}}}},j={imageSources:[`matrix-asset://demo-single-image`,`matrix-asset://demo-single-image-2`]},M=await T.markup(j,E),N={render:()=>T(j,E),parameters:{docs:{description:{story:`imageSources has two individually-picked image entries. Demonstrates that the field supports selecting several images directly, not just one.`},source:{code:M,language:`html`,type:`code`}}}},P={imageSources:[`matrix-asset://does-not-exist`]},F=await T.markup(P,E),I={render:()=>T(P,E),parameters:{docs:{description:{story:`A source that fails to resolve at all contributes nothing, rendering an empty gallery rather than throwing.`},source:{code:F,language:`html`,type:`code`}}}},L=[{id:`2001`,name:`coastal-track.jpg`,url:`https://picsum.photos/id/1043/1200/800`,cardTitle:[`coastal-track.jpg`],cardDescription:[`Coastal walking track at sunrise.`],cardPhoto:[],cardIcon:[`briefcase`],"content-cardButtonText":[],"content-cardTopic":[],cardGroupLinks:[]},{id:`2002`,name:`lighthouse.jpg`,url:`https://picsum.photos/id/1044/1200/800`,cardTitle:[`lighthouse.jpg`],cardDescription:[],cardPhoto:[],cardIcon:[`briefcase`],"content-cardButtonText":[],"content-cardTopic":[],cardGroupLinks:[]}],R=`https://fake-content-api.example/child-list`,z=globalThis.fetch?.bind(globalThis),globalThis.fetch=async(e,...t)=>typeof e==`string`&&e.startsWith(R)?{ok:!0,json:async()=>L}:z(e,...t),B={...E,env:{...E.env,CONTENT_API_URL:R}},V={imageFolder:`matrix-asset://ntg/2000`},H=await T.markup(V,B),U={render:()=>T(V,B),parameters:{docs:{description:{story:`imageFolder is set to a folder asset -- the gallery shows every image CONTENT_API_URL returns for it (mocked here via a stubbed global fetch; real shape confirmed against a live Squiz backend via the content-api-picker debug component).`},source:{code:H,language:`html`,type:`code`}}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: singleImageArgs,
  argTypes: {
    imageSources: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings, each a single image. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://demo-single-image, matrix-asset://demo-single-image-2.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'imageSources has one entry pointing directly at a single image asset -- the gallery shows just that one image.'
      },
      source: {
        code: singleImageHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...A.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => squiz(multipleImagesArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'imageSources has two individually-picked image entries. Demonstrates that the field supports selecting several images directly, not just one.'
      },
      source: {
        code: multipleImagesHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...N.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'A source that fails to resolve at all contributes nothing, rendering an empty gallery rather than throwing.'
      },
      source: {
        code: unresolvableHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...I.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz(folderArgs, folderInfo),
  parameters: {
    docs: {
      description: {
        story: 'imageFolder is set to a folder asset -- the gallery shows every image CONTENT_API_URL returns for it (mocked here via a stubbed global fetch; real shape confirmed against a live Squiz backend via the content-api-picker debug component).'
      },
      source: {
        code: folderHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...U.parameters?.docs?.source}}},W=[`SingleImage`,`MultipleImages`,`Unresolvable`,`Folder`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: singleImageArgs,
  argTypes: {
    imageSources: {
      control: 'object',
      description: 'Array of matrix-asset-uri strings, each a single image. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://demo-single-image, matrix-asset://demo-single-image-2.'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'imageSources has one entry pointing directly at a single image asset -- the gallery shows just that one image.'
      },
      source: {
        code: singleImageHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...A.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => squiz(multipleImagesArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'imageSources has two individually-picked image entries. Demonstrates that the field supports selecting several images directly, not just one.'
      },
      source: {
        code: multipleImagesHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...N.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'A source that fails to resolve at all contributes nothing, rendering an empty gallery rather than throwing.'
      },
      source: {
        code: unresolvableHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...I.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz(folderArgs, folderInfo),
  parameters: {
    docs: {
      description: {
        story: 'imageFolder is set to a folder asset -- the gallery shows every image CONTENT_API_URL returns for it (mocked here via a stubbed global fetch; real shape confirmed against a live Squiz backend via the content-api-picker debug component).'
      },
      source: {
        code: folderHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}await G();export{U as Folder,N as MultipleImages,A as SingleImage,I as Unresolvable,W as __namedExportsOrder,D as default};