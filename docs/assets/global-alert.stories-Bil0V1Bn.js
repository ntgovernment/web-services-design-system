import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t}from"./directive-helpers-CI_F2HJq.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{t as i}from"./xss-V8YS8A9W.js";import{n as a,t as o}from"./squiz-links-C9ViILGj.js";function s(e,t,n=c){let r=new URL(t?.ctx?.url??t?.url??`nope://nope.nope`)[n===c?n:`href`],i=t?.ctx?.assetId??t?.assetId??``,a=JSON.stringify({value:e,url:r,id:i}),o=0x811c9dc5;for(let e=0;e<a.length;e++)o=Math.imul(o^a.charCodeAt(e),16777619);return(o>>>0).toString(36)}var c;function l(){return(l=e((()=>{c=`hostname`})))()}function u(e,t){let n=s(e,t),{alertType:r,message:a,actions:c,dismissible:l}=e,u=d[r]||`info`,f=l.startsWith(`Session`)?`session`:l.startsWith(`Local`)?`local`:null,p=c.map(o).map(e=>`<a class="button button-secondary button-sm" ${e.attrs}>${i(e.text)}</a>`),m=c.length?`<div class="global-alert__action">${p.join(``)}</div>`:``,h=f?`<button type="button" class="global-alert__dismiss" aria-label="Dismiss alert">
        <i class="fa-light fa-xmark"></i>
      </button>`:``;return`
  <div class="global-alert global-alert--${u} content ${u===`info-alt`?``:`with-mono-links`}" data-cc="fullwidth background" data-global-alert-id="${n}" ${f?`data-dismissible="${f}"`:``} role="region">
    <div class="global-alert__content">
      ${a}
      ${m}
    </div>
    ${h}
  </div>
  `}var d,f;function p(){return(p=e((()=>{a(),l(),d={Info:`info`,Warning:`warning`,Critical:`critical`,"Info-alt":`info-alt`},f={async main(e,t){return`<div data-component="global-alerts">${e?.alerts?.length?`<div class="content-area">
            ${e.alerts.map(e=>u(e,t)).join(`
`)}
          </div>
        </div>`:`<!-- no alerts set -->`}`}}})))()}var m,h;function g(){return(g=e((()=>{m=[{alertType:`Critical`,message:`<h2>Global alert title</h2> <p>This alert provides important information for users. Please read this to understand how this may affect you. This might also contain a relevant actions to provide user with or just have <a href="#">Links in the message</a>.</p>`,actions:[{text:`More information`,url:`#`}],dismissible:`No`},{alertType:`Warning`,message:`<h2>Global alert title</h2> <p>This alert provides important information for users. Please read this to understand how this may affect you. This might also contain a relevant actions to provide user with or just have <a href="#">Links in the message</a>.</p>`,actions:[{text:`More information`,url:`#`}],dismissible:`Session: until new browser restarts`},{alertType:`Info`,message:`<h2>Global alert title</h2> <p>This alert provides important information for users. Please read this to understand how this may affect you. This might also contain a relevant actions to provide user with or just have <a href="#">Links in the message</a>.</p>`,actions:[{text:`More information`,url:`#`},{text:`More information`,url:`#`}],dismissible:`Session: until new browser restarts`},{alertType:`Info-alt`,message:`<h2>Global alert title</h2> <p>This alert provides important information for users. Please read this to understand how this may affect you. This might also contain a relevant actions to provide user with or just have <a href="#">Links in the message</a>.</p>`,actions:[{text:`More information`,url:`#`}],dismissible:`Local: semi-permanent, until user clears data`}],h={alerts:m}})))()}var _,v,y,b,x,S;function C(){return(C=e((async()=>{r(),t(),p(),g(),_=n(f.main),v={title:`dxp components/Global Alert`,parameters:{noContentArea:!0,controls:{expanded:!0,sort:`requiredFirst`}}},y=await _.markup(h),b=()=>{sessionStorage.removeItem(`global-alerts`),localStorage.removeItem(`global-alerts`)},x={render:e=>{requestAnimationFrame(()=>{b(),window.__ntgds__?.run?.(`global-alerts`)});let t={alerts:[{...e,actions:[e.actions]},...h.alerts||[]]};return _(t)},args:{alertType:`info-alt`,message:`Hello`,actions:{url:`#!hello`,text:`Hello`},dismissible:`NO`},argTypes:{alertType:{control:`select`,options:[`Info`,`Warning`,`Critical`,`Info-alt`]},message:{control:`text`},actions:{control:`object`,description:`SquizLink object: { text, url, target? }.`},dismissible:{control:`select`,options:[`NO`,`Session`,`Local`]}},parameters:{docs:{description:{story:`Info variant, with an inline link at the end of the message.`},source:{code:y,language:`html`,type:`code`}}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => {
    requestAnimationFrame(() => {
      resetStore();
      window.__ntgds__?.run?.('global-alerts');
    });
    const input = {
      alerts: [{
        ...args,
        actions: [args.actions]
      }, ...(defaultArgs.alerts || [])]
    };
    return squiz(input);
  },
  args: {
    alertType: 'info-alt',
    message: 'Hello',
    actions: {
      url: "#!hello",
      text: 'Hello'
    },
    dismissible: "NO"
  },
  argTypes: {
    alertType: {
      control: "select",
      options: ["Info", "Warning", "Critical", "Info-alt"]
    },
    message: {
      control: "text"
    },
    actions: {
      control: "object",
      description: 'SquizLink object: { text, url, target? }.'
    },
    dismissible: {
      control: "select",
      options: ["NO", "Session", "Local"]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "Info variant, with an inline link at the end of the message."
      },
      source: {
        code: defaultHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...x.parameters?.docs?.source}}},S=[`Default`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => {
    requestAnimationFrame(() => {
      resetStore();
      window.__ntgds__?.run?.('global-alerts');
    });
    const input = {
      alerts: [{
        ...args,
        actions: [args.actions]
      }, ...(defaultArgs.alerts || [])]
    };
    return squiz(input);
  },
  args: {
    alertType: 'info-alt',
    message: 'Hello',
    actions: {
      url: "#!hello",
      text: 'Hello'
    },
    dismissible: "NO"
  },
  argTypes: {
    alertType: {
      control: "select",
      options: ["Info", "Warning", "Critical", "Info-alt"]
    },
    message: {
      control: "text"
    },
    actions: {
      control: "object",
      description: 'SquizLink object: { text, url, target? }.'
    },
    dismissible: {
      control: "select",
      options: ["NO", "Session", "Local"]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "Info variant, with an inline link at the end of the message."
      },
      source: {
        code: defaultHtml,
        language: "html",
        type: "code"
      }
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}await C();export{x as Default,S as __namedExportsOrder,v as default};