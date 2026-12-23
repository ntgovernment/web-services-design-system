import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as i,t as a}from"./squizInfo.mock-BSkXIREW.js";function o(e){return e instanceof URL?e.href:e??``}function s(e){if(!e||typeof e!=`object`)return{type:typeof e};let t=Object.keys(e),n=Object.getOwnPropertyNames(e),r=new Set,i=Object.getPrototypeOf(e);for(;i&&i!==Object.prototype;)Object.getOwnPropertyNames(i).filter(e=>e!==`constructor`).forEach(e=>r.add(e)),i=Object.getPrototypeOf(i);let a={};for(let t of new Set([...n,...r]))try{let n=e[t];a[t]=typeof n==`function`?`(function)`:n===void 0?`(undefined)`:n}catch(e){a[t]={_accessError:e?.message??String(e)}}return{ownEnumerableKeys:t,ownAllPropertyNames:n,prototypeOwnPropertyNames:[...r],allPropertyValues:a}}function c(e){if(e.status===`fulfilled`)return{ok:!0,data:e.value};let t=e.reason;return{ok:!1,error:t?.message??String(t)}}function l(e,t){return`${e}(${t.map(e=>JSON.stringify(e)).join(`, `)})`}async function u(e){if(!e)return{skipped:!0,reason:`No fetchUrlArg provided.`};try{let t=await fetch(e),n=await t.text();return{ok:t.ok,status:t.status,statusText:t.statusText,bodyLength:n.length,bodySnippet:n.slice(0,500),looksLikeCloudflareChallenge:/Just a moment|cf-browser-verification|challenges\.cloudflare\.com/i.test(n)}}catch(e){return{ok:!1,error:e?.message??String(e)}}}var d;function f(){return(f=e((()=>{d={async main(e={},n){var r;let{resolveUriArg:i=``,rawUriArg:a=``,assetIdOverride:d=``,urlOverride:f=``,attributes:p=[],fetchUrlArg:m=``}=e,{env:h,ctx:g,fns:_}=n,v=(r=g,{...r,url:o(r?.url),note:r?.editor?`In Page Builder, ctx.url is usually the DXP preview URL, not the public site URL.`:void 0,_shapeInspection:s(r)}),y=function(e,t,n){let r=e||n||``,i=Array.isArray(t)?t.filter(Boolean):[];return[String(r),i]}(d,p,g?.assetId),b=function(e,t,n){return[o(e||n),Array.isArray(t)?t.filter(Boolean):[]]}(f,p,g?.url),x=i?_.resolveUri(i):Promise.resolve({skipped:!0,reason:`No resolveUriArg provided. resolveUri requires a matrix-asset-uri, not ctx.url.`}),S=a?_.resolveUri(a):Promise.resolve({skipped:!0,reason:`No rawUriArg provided.`}),C=y[0]?_.resolveMatrixAssetById(y[0],y[1]):Promise.resolve({skipped:!0,reason:`No asset ID available in override or ctx.assetId.`}),w=b[0]?_.resolveMatrixAssetByUrl(b[0],b[1]):Promise.resolve({skipped:!0,reason:`No URL available in override or ctx.url.`}),T=u(m),[E,D,O,k,A]=await Promise.allSettled([x,S,C,w,T]),j={byIdArgs:y,byUrlArgs:b,resolveUri:{call:i?l(`resolveUri`,[i]):`(skipped)`,result:c(E)},resolveUriRaw:{call:a?l(`resolveUri`,[a]):`(skipped)`,note:`Free-text variant of resolveUri, bypassing the Asset Tree picker -- for testing non-standard URI suffixes.`,result:c(D)},resolveMatrixAssetById:{call:l(`resolveMatrixAssetById`,y),result:c(O)},resolveMatrixAssetByUrl:{call:l(`resolveMatrixAssetByUrl`,b),note:g?.editor&&!f?`Using ctx.url default. Set urlOverride to test with the public site URL.`:void 0,result:c(k)},fetchTest:{call:m?`fetch(${JSON.stringify(m)})`:`(skipped)`,note:`Raw server-side fetch() -- checks whether THIS edge runtime can reach the given URL (e.g. blocked by Cloudflare/bot-protection or not), independent of what a CLI/sandbox test shows.`,result:c(A)}};return`<div ${t(`dxp-inspector`,e)}>
            <details open>
                <summary>DXP Inspector</summary>
                <details open>
                    <summary>ctx</summary>
                    <pre><code>${JSON.stringify(v,null,2)}</code></pre>
                </details>
                <details open>
                    <summary>fns</summary>
                    <small>${Object.keys(_).join(`, `)}</small>
                    <pre><code>${JSON.stringify(j,null,2)}</code></pre>
                </details>
                <details open>
                    <summary>env</summary>
                    <small>Component is configured for <code>INSPECTOR_ENV</code> you can set that to test if you need to</small>
                    <pre><code>${JSON.stringify(h,null,2)}</code></pre>
                </details>
            </details>
        </div>`}}})))()}var p,m,h,g;function _(){return(_=e((()=>{r(),a(),f(),p=n(d.main),m={title:`Z dev tests/dxp-inxpector`},h={render:e=>{let t=i({ctx:e.ctx});return p(e,t)},args:{ctx:{url:`mocked`,assetId:1},resolveUriArg:`mocked`,resolveMatrixAssetByIdArgs:`["mocked", []]`,resolveMatrixAssetByUrlArgs:`["mocked", []]`}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => {
    const info = squizInfoMock({
      ctx: args.ctx
      // mock: {
      //     resolveUri() {
      //         return 
      //     }
      // }
    });
    return squiz(args, info);
  },
  args: {
    ctx: {
      url: 'mocked',
      assetId: 1
    },
    resolveUriArg: "mocked",
    resolveMatrixAssetByIdArgs: '["mocked", []]',
    resolveMatrixAssetByUrlArgs: '["mocked", []]'
  }
  // argTypes: {
  //     ctx: {
  //         url: { copntrol: 'text' },
  //         assetId: 'number'
  //     },
  //     resolveUriArg: { control: "text" },
  //     resolveMatrixAssetByIdArgs: { control: "text" },
  //     resolveMatrixAssetByUrlArgs: { control: "text" }
  // }
}`,...h.parameters?.docs?.source}}},g=[`InspectorKitchenSink`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => {
    const info = squizInfoMock({
      ctx: args.ctx
      // mock: {
      //     resolveUri() {
      //         return 
      //     }
      // }
    });
    return squiz(args, info);
  },
  args: {
    ctx: {
      url: 'mocked',
      assetId: 1
    },
    resolveUriArg: "mocked",
    resolveMatrixAssetByIdArgs: '["mocked", []]',
    resolveMatrixAssetByUrlArgs: '["mocked", []]'
  }
  // argTypes: {
  //     ctx: {
  //         url: { copntrol: 'text' },
  //         assetId: 'number'
  //     },
  //     resolveUriArg: { control: "text" },
  //     resolveMatrixAssetByIdArgs: { control: "text" },
  //     resolveMatrixAssetByUrlArgs: { control: "text" }
  // }
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as InspectorKitchenSink,g as __namedExportsOrder,m as default};