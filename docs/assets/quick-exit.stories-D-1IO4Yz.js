import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,l as n}from"./directive-helpers-CI_F2HJq.js";import{r,t as i}from"./component.helper-BpGNd_RF.js";import{n as a,t as o}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as s,t as c}from"./xss-V8YS8A9W.js";import{n as l,t as u}from"./squizInfo.mock-BSkXIREW.js";function d(e){return e?typeof e==`string`?{url:e,target:`_self`}:typeof e==`object`&&e.url?{url:e.url,target:e.target||`_self`}:null:null}var f,p;function m(){return(m=e((()=>{f=`<i class="fa-light fa-right-from-bracket" aria-hidden="true"></i>`,p={async main(e,t){let{Quick_Exit:n={}}=e,{label:a=`Quick exit`,message:o=`Click anywhere in this banner to exit. Call 000 if you're in immediate danger.`,exitUrl:l=`https://www.google.com`,whatIsThisHref:u=null,ariaLabel:p=``}=n,{QUICK_EXIT_INSERT_TARGET:m=`[data-component=global-alerts]`,QUICK_EXIT_INSERT_POSITION:h=`afterend`}=t?.env??{},g=[h,m],_=d(l)||{url:`https://www.google.com`,target:`_self`},v=d(u),y=p||a,b=v?`<a class="quick-exit__link mono" href="${s(v.url)}"${v.target===`_self`?``:` target="${c(v.target)}" rel="noopener noreferrer"`}>What is this?</a>`:``;return`
<div ${i(`quick-exit`,r(e,[`fullwidth background`]))} role="region" aria-label="${c(y)}" data-inject="${g}">
  <button type="button" class="quick-exit__action" data-quick-exit-url="${s(_.url)}">
    <div class="quick-exit__heading">
      <span class="quick-exit__icon" aria-hidden="true">${f}</span>
      <span class="quick-exit__title" data-sq-field="label">${c(a)}</span>
    </div>
    <p class="quick-exit__message" data-sq-field="message">${c(o)}</p>
  </button>
  ${b}
</div>
`}}})))()}var h,g;function _(){return(_=e((()=>{h={label:`Quick exit`,message:`Click anywhere in this banner to exit. Call 000 if you're in immediate danger.`,exitUrl:{text:`Google`,url:`https://www.whattimeisitrightnow.com/`}},g={Quick_Exit:h}})))()}var v,y;function b(){return(b=e((()=>{v={label:`Quick exit`,message:`Click anywhere in this banner to exit. Call 000 if you're in immediate danger.`,exitUrl:{text:`Google`,url:`https://www.whattimeisitrightnow.com`},whatIsThisHref:{text:`What is this?`,url:`https://nt.gov.au`}},y={Quick_Exit:v}})))()}function x(e){return n`
    <div style="min-height: 260px;">
      ${E(e,l({env:{QUICK_EXIT_INSERT_TARGET:`#root-inner`}}))}
      <div class="content-area">
        <p>Any elements after Quick Exit should naturally push down.</p>
      </div>
    </div>
  `}function S(e){e.preventDefault(),e.stopPropagation(),alert(`This is a preview only: activating the banner in this Storybook will not navigate the browser to the exit URL.`)}async function C(){[...document.querySelectorAll(`.quick-exit`)].forEach(e=>{e.removeEventListener(`click`,S),e.addEventListener(`click`,S)})}function w(){C(),setTimeout(window?.__ntgds__?.run(`quick-exit`),1e3)}var T,E,D,O,k,A,j,M;function N(){return(N=e((async()=>{t(),o(),u(),m(),_(),b(),{within:T}=__STORYBOOK_MODULE_TEST__,E=a(p.main),D={title:`dxp components/Quick Exit`,parameters:{noContentArea:!0,controls:{expanded:!0,sort:`requiredFirst`}}},O=await E.markup(g),k={render:e=>(requestAnimationFrame(w),x(e)),args:g,argTypes:{label:{control:`text`},message:{control:`text`},exitUrl:{control:`object`,description:`SquizLink object: { text, url, target? }. Note: activating the banner in this preview will really navigate the browser there.`},whatIsThisHref:{control:`object`,description:`SquizLink object: { text, url, target? }.`},ariaLabel:{control:`text`}},parameters:{docs:{source:{code:O,language:`html`,type:`code`}}}},A=await E.markup(y),j={render:()=>(requestAnimationFrame(w),x(y)),parameters:{docs:{source:{code:A,language:`html`,type:`code`}}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    requestAnimationFrame(customSetup);
    return withPageContent(args);
  },
  args: defaultArgs,
  argTypes: {
    label: {
      control: 'text'
    },
    message: {
      control: 'text'
    },
    exitUrl: {
      control: 'object',
      description: 'SquizLink object: { text, url, target? }. Note: activating the banner in this preview will really navigate the browser there.'
    },
    whatIsThisHref: {
      control: 'object',
      description: 'SquizLink object: { text, url, target? }.'
    },
    ariaLabel: {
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
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => {
    requestAnimationFrame(customSetup);
    return withPageContent(withWhatIsThisLinkArgs);
  },
  parameters: {
    docs: {
      source: {
        code: withWhatIsThisLinkHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...j.parameters?.docs?.source}}},M=[`Default`,`WithWhatIsThisLink`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    requestAnimationFrame(customSetup);
    return withPageContent(args);
  },
  args: defaultArgs,
  argTypes: {
    label: {
      control: 'text'
    },
    message: {
      control: 'text'
    },
    exitUrl: {
      control: 'object',
      description: 'SquizLink object: { text, url, target? }. Note: activating the banner in this preview will really navigate the browser there.'
    },
    whatIsThisHref: {
      control: 'object',
      description: 'SquizLink object: { text, url, target? }.'
    },
    ariaLabel: {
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
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => {
    requestAnimationFrame(customSetup);
    return withPageContent(withWhatIsThisLinkArgs);
  },
  parameters: {
    docs: {
      source: {
        code: withWhatIsThisLinkHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...j.parameters?.docs?.source}}}})))()}await N();export{k as Default,j as WithWhatIsThisLink,M as __namedExportsOrder,D as default};