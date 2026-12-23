import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import"./footer-CKKUz6OS.js";import{r as t,t as n}from"./component.helper-BpGNd_RF.js";import{n as r,t as i}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as a,t as o}from"./xss-V8YS8A9W.js";import{n as s,t as c}from"./squiz-links-C9ViILGj.js";var l,u;function d(){return(d=e((()=>{l=[{match:/facebook/i,iconClass:`fab fa-facebook-square`},{match:/linkedin/i,iconClass:`fab fa-linkedin`},{match:/youtube|youtu\.be/i,iconClass:`fab fa-youtube-square`},{match:/instagram/i,iconClass:`fab fa-instagram`},{match:/have\s*your\s*say|consult|engage|comment/i,iconClass:`fal fa-comment`},{match:/x\.com|twitter/i,iconClass:`fab fa-x-twitter`}],u={iconClass:`fa-light fa-arrow-up-right-from-square`}})))()}function f(e,t){if(!e||typeof e!=`object`)return``;let n=String(e.menuTitle??``).trim(),r=[`bullet`,`icon`,`none`].includes(e.menuType)?e.menuType:`bullet`,i=(Array.isArray(e.menuItems)?e.menuItems:[]).map(e=>`<li>${p(e,r)}</li>`).filter(Boolean).join(``);if(!n&&!i)return``;let a=r==`bullet`?``:` unstyled-list`;return`
        <section class="footer__group footer__group--${o(r)}" aria-labelledby="footer-group-${t}">
          ${n?`<h2 id="footer-group-${t}">${o(n)}</h2>`:``}
          ${i?`<ul class="footer__menu${a}">${i}</ul>`:``}
        </section>`}function p(e,t){let{text:n,attrs:r}=c(e),i=t===`icon`,a=o(n);if(i){let{iconClass:t}=function(e){let t=[e.url,e.title,e.label].filter(Boolean).join(` `);return l.find(e=>e.match.test(t))||u}(e);a=function(e,t){return`<span class="footer__icon" aria-hidden="true"><i class="${o(e)}"></i></span><span>${o(t)}</span>`}(t,n)}return`<a ${r} class="plain"><span class="decorate">${a}</span></a>`}var m,h,g,_;function v(){return(v=e((()=>{s(),d(),m=`https://nt.gov.au`,h=`Northern Territory Government of Australia`,g=`The Northern Territory Government acknowledges the Traditional Owners of the Northern Territory and recognises their continuing cultural and spiritual connections to the lands, waters and communities. We pay our respects to all Aboriginal and Torres Strait Islander people and their cultures, their Elders past and present, and to future generations.`,_={async main(e={},r){let{menus:i=[],ancillary:s=[],finalText:c=``}=e;return`<!-- ${JSON.stringify(e,null,2)} -->
    <footer ${n(`footer`,t(e,[`fullwidth background`]))} role="contentinfo">
        ${function(e){let t=(Array.isArray(e)?e:[]).map((e,t)=>f(e,t)).filter(Boolean).join(``);return t?`
    <div class="footer__top">
      <div class="footer__groups">
${t}
      </div>
    </div>`:``}(i)}
        ${function(e){let t=(Array.isArray(e)?e:[]).map(e=>`<li>${p(e)}</li>`).filter(Boolean).join(``);return`
    <div class="footer__middle">
      <div class="footer__brand">
        <a class="logo__ntg-primary" href="${a(m)}" title="Visit NT.GOV.AU">
          <span class="sr-only">Visit NT.GOV.AU</span>
        </a>
      </div>
      ${t?`<nav class="footer__ancillary" aria-label="Footer links"><ul class="footer__ancillary-list">${t}</ul></nav>`:``}
    </div>`}(s)}
        ${function(e){let t=new Date().getFullYear(),n=String(e??``).trim()||g;return`
    <div class="footer__bottom">
      <div>${o(n)}</div>
      <div>&copy; ${t} ${o(h)}</div>
    </div>`}(c)}
    </footer>`}}})))()}var y,b,x,S;function C(){return(C=e((()=>{y=[{menuTitle:`BULLET`,menuItems:[{url:`https://google.com`,text:`google`},{assetId:`3`,url:`http://nt.gov.au`,text:`asset`}]},{menuTitle:`NONE`,menuType:`none`,menuItems:[{url:`https://google.com`,text:`google`},{assetId:`3`,url:`http://nt.gov.au`,text:`asset`}]},{menuTitle:`ICONS`,menuType:`icon`,menuItems:[{url:`https://google.com`,text:`google`},{url:`http://facebook.com`,text:`asset`},{url:`http://qld.gov.au`,text:`other`}]}],b=[{url:`https://google.com`,text:`google`},{url:`http://facebook.com`,text:`asset`},{url:`http://qld.gov.au`,text:`other`}],x=`hello finalText`,S={menus:y,ancillary:b,finalText:x}})))()}function w(){document.body.removeEventListener(`click`,T),document.body.addEventListener(`click`,T)}function T(e){e.preventDefault()}var E,D,O,k,A;function j(){return(j=e((async()=>{i(),v(),C(),E=r(_.main),D={title:`dxp components/Footer`,parameters:{noContentArea:!0}},O=await E.markup(S),k={render:e=>(requestAnimationFrame(w),E(e)),args:S,argTypes:{menus:{control:`object`},ancillary:{control:`object`},finalText:{control:`text`}},parameters:{docs:{source:{code:O,language:`html`,type:`code`}}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    requestAnimationFrame(supressClick);
    return squiz(args);
  },
  args: defaultArgs,
  argTypes: {
    menus: {
      control: 'object'
    },
    ancillary: {
      control: 'object'
    },
    finalText: {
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
}`,...k.parameters?.docs?.source}}},A=[`Default`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    requestAnimationFrame(supressClick);
    return squiz(args);
  },
  args: defaultArgs,
  argTypes: {
    menus: {
      control: 'object'
    },
    ancillary: {
      control: 'object'
    },
    finalText: {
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
}`,...k.parameters?.docs?.source}}}})))()}await j();export{k as Default,A as __namedExportsOrder,D as default};