import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as i,t as a}from"./squizInfo.mock-BSkXIREW.js";function o(e){if(e.status===`fulfilled`)return{ok:!0,data:e.value};let t=e.reason;return{ok:!1,error:t?.message??String(t)}}async function s(e,t){if(!t)return{skipped:!0,reason:`CONTENT_API_URL environment variable is not set.`};if(!e)return{skipped:!0,reason:`No parentAsset selected, or its URI didn't parse into an asset ID.`};let n=function(e,t){return e?e.includes(`{assetId}`)?e.replaceAll(`{assetId}`,encodeURIComponent(t)):`${e}?${c}=${encodeURIComponent(t)}`:null}(t,e);try{let e=await fetch(n),t=await e.text(),r;try{r=JSON.parse(t)}catch{r=t.slice(0,2e3)}return{call:`GET ${n}`,status:e.status,ok:e.ok,body:r}}catch(e){return{call:`GET ${n}`,ok:!1,error:e?.message??String(e)}}}var c,l;function u(){return(u=e((()=>{c=`rootId`,l={async main(e={},n){let{parentAsset:r=``}=e,{fns:i,env:a}=n,c=a?.CONTENT_API_URL,l=r?function(e){let t=/^matrix-asset:\/\/([a-zA-Z0-9.-]+)\/(\d+)(?::.+)?$/.exec(String(e??``));return t?{domain:t[1],id:t[2]}:null}(r):null,u=r?i.resolveUri(r):Promise.resolve({skipped:!0,reason:`No parentAsset selected.`}),[d,f]=await Promise.allSettled([u,s(l?l.id:null,c)]),p={parentAsset:r||`(none)`,contentApiUrl:c||`(CONTENT_API_URL not set)`,parentAssetResolved:o(d),children:o(f)};return`<div ${t(`content-api-picker`,e)}>
      <details open>
        <summary>Content API Picker</summary>
        <small>Component is configured for <code>CONTENT_API_URL</code> (optionally containing a literal <code>{assetId}</code> placeholder) -- point it at your Matrix REST resource's URL, which handles auth and returns JSON directly</small>
        <pre><code>${JSON.stringify(p,null,2)}</code></pre>
      </details>
    </div>`}}})))()}var d,f,p,m;function h(){return(h=e((()=>{r(),a(),u(),d=n(l.main),f={title:`Z dev tests/content-api-picker`},p={render:e=>{let t=i({ctx:e.ctx});return d(e,t)},args:{ctx:{url:`mocked`,assetId:1},parentAsset:``}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => {
    const info = squizInfoMock({
      ctx: args.ctx
    });
    return squiz(args, info);
  },
  args: {
    ctx: {
      url: "mocked",
      assetId: 1
    },
    parentAsset: ""
  }
}`,...p.parameters?.docs?.source}}},m=[`NoArgs`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => {
    const info = squizInfoMock({
      ctx: args.ctx
    });
    return squiz(args, info);
  },
  args: {
    ctx: {
      url: "mocked",
      assetId: 1
    },
    parentAsset: ""
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as NoArgs,m as __namedExportsOrder,f as default};