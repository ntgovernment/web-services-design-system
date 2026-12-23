import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as i,t as a}from"./xss-V8YS8A9W.js";import{n as o,t as s}from"./squizInfo.mock-BSkXIREW.js";async function c(e,t){if(!e)return null;try{let n=await t?.resolveUri?.(e);return n&&`data`in n?n.data:n??null}catch{return null}}function l(e){if(!e)return null;let t=e.imageVariations?.original||{};if(t.url)return{url:t.url,alt:e.alt||e.name||``};let n=e.url||(Array.isArray(e.urls)?e.urls[0]:``)||``;return n?{url:n,alt:e.alt||e.name||``}:null}function u(e,t){let n=e?.text||``,{url:r,target:o}=e?.link||{};if(!n||!r)return``;let s=o&&o!==`_self`?` target="${a(o)}" rel="noopener noreferrer"`:``;return`<a class="${t}" href="${i(r)}"${s}>${a(n)}</a>`}var d,f,p;function m(){return(m=e((()=>{d=new Set([`Left`,`Right`]),f=new Set([`White`,`Gray`]),p={async main(e={},n={}){let{image:r=``,imagePosition:o=`Right`,background:s=`White`,border:p=!0,title:m=``,body:h=``,primaryButton:g={},secondaryButton:_={}}=e,v=d.has(o)?o:`Right`,y=f.has(s)?s:`White`,b=l(await c(r,n.fns)),x=b?`<img class="featured-content__image" src="${i(b.url)}" alt="${a(b.alt)}" loading="lazy" />`:``,S=h?`<div class="featured-content__body" data-sq-field="body">${h}</div>`:``,C=function(e,t){let n=u(e,`button featured-content__button`),r=u(t,`button button-secondary featured-content__button`);return!n&&!r?``:`<div class="featured-content__actions">${n}${r}</div>`}(g,_);return`
<div ${t(`featured-content`,e)} data-position="${a(v)}" data-background="${a(y)}" data-border="${p?`true`:`false`}">
  <div class="featured-content__media">
    ${x}
  </div>
  <div class="featured-content__text">
    ${m?`<h2 class="featured-content__title" data-sq-field="title">${a(m)}</h2>`:``}
    ${S}
    ${C}
  </div>
</div>
`}}})))()}function h({id:e,name:t,url:n,alt:r}){let i={id:String(e),type:`image`,name:t,alt:r,url:n,urls:[n],imageVariations:{original:{url:n,width:900,height:700}}};return g[String(e)]=i,i}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((async()=>{r(),s(),m(),g={},h({id:5001,name:`Placeholder image`,url:`https://picsum.photos/id/1039/900/700`,alt:`Placeholder image`}),_=o({mock:{resolveUri(e){let t=/^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(e??``))?.[1];return{ok:!0,data:g[t]??null}}}}),v=o({mock:{resolveUri(e){let t=/^matrix-asset:\/\/[a-zA-Z0-9.-]+\/(\d+)/.exec(String(e??``))?.[1];return g[t]??null}}}),y=n(p.main),b=`<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ac nunc neque. Praesent posuere lobortis purus, ac laoreet est volutpat in.</p><p>Nulla facilisi. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>`,x={title:`dxp components/Featured Content`,parameters:{layout:`padded`}},S={image:`matrix-asset://ntg/5001`,imagePosition:`Right`,background:`White`,border:!0,title:`Example event title`,body:b,primaryButton:{text:`Read more`,link:{url:`https://example.com/example-event`}},secondaryButton:{text:`Register for this event`,link:{url:`https://example.com/example-event/register`}}},C=await y.markup(S,_),w={render:e=>y(e,_),args:S,argTypes:{image:{control:`text`,description:`matrix-asset-uri. Only matrix-asset://ntg/5001 resolves in this Storybook preview (mocked).`},imagePosition:{control:`radio`,options:[`Left`,`Right`]},background:{control:`radio`,options:[`White`,`Gray`]},border:{control:`boolean`},title:{control:`text`},body:{control:`text`,description:`Raw HTML (FormattedText).`},primaryButton:{control:`object`,description:"SquizLink object under `link`: { text, url, target? }. Button only renders once both `text` and `link` are set."},secondaryButton:{control:`object`,description:`Same shape as primaryButton. Blank by default -- only renders once an editor fills it in.`}},parameters:{docs:{source:{code:C,language:`html`,type:`code`}}}},T={...S,imagePosition:`Left`},E=await y.markup(T,v),D={render:()=>y(T,v),parameters:{docs:{description:{story:`imagePosition is "Left" -- image and text swap sides.`},source:{code:E,language:`html`,type:`code`}}}},O={...S,background:`Gray`},k=await y.markup(O,_),A={render:()=>y(O,_),parameters:{docs:{description:{story:`background is "Gray".`},source:{code:k,language:`html`,type:`code`}}}},j={...S,border:!1},M=await y.markup(j,_),N={render:()=>y(j,_),parameters:{docs:{description:{story:`border is false -- no border around the card.`},source:{code:M,language:`html`,type:`code`}}}},P={...S,secondaryButton:{text:``,link:null}},F=await y.markup(P,_),I={render:()=>y(P,_),parameters:{docs:{description:{story:`secondaryButton is left blank (the default) -- only the primary button renders.`},source:{code:F,language:`html`,type:`code`}}}},L={image:`matrix-asset://ntg/9999999`,title:`Example event title`,body:b,primaryButton:{text:``,link:null},secondaryButton:{text:``,link:null}},R=await y.markup(L,_),z={render:()=>y(L,_),parameters:{docs:{description:{story:`image doesn't resolve and both buttons are blank -- no image, no buttons, but title/body text still render.`},source:{code:R,language:`html`,type:`code`}}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: defaultArgs,
  argTypes: {
    image: {
      control: 'text',
      description: 'matrix-asset-uri. Only matrix-asset://ntg/5001 resolves in this Storybook preview (mocked).'
    },
    imagePosition: {
      control: 'radio',
      options: ['Left', 'Right']
    },
    background: {
      control: 'radio',
      options: ['White', 'Gray']
    },
    border: {
      control: 'boolean'
    },
    title: {
      control: 'text'
    },
    body: {
      control: 'text',
      description: 'Raw HTML (FormattedText).'
    },
    primaryButton: {
      control: 'object',
      description: 'SquizLink object under \`link\`: { text, url, target? }. Button only renders once both \`text\` and \`link\` are set.'
    },
    secondaryButton: {
      control: 'object',
      description: 'Same shape as primaryButton. Blank by default -- only renders once an editor fills it in.'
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
}`,...w.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => squiz(imageLeftArgs, mockInfoBare),
  parameters: {
    docs: {
      description: {
        story: 'imagePosition is "Left" -- image and text swap sides.'
      },
      source: {
        code: imageLeftHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...D.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => squiz(grayBackgroundArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'background is "Gray".'
      },
      source: {
        code: grayBackgroundHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...A.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => squiz(noBorderArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'border is false -- no border around the card.'
      },
      source: {
        code: noBorderHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...N.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryOnlyArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'secondaryButton is left blank (the default) -- only the primary button renders.'
      },
      source: {
        code: primaryOnlyHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...I.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'image doesn\\'t resolve and both buttons are blank -- no image, no buttons, but title/body text still render.'
      },
      source: {
        code: unresolvableHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...z.parameters?.docs?.source}}},B=[`Default`,`ImageLeft`,`GrayBackground`,`NoBorder`,`PrimaryButtonOnly`,`Unresolvable`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: defaultArgs,
  argTypes: {
    image: {
      control: 'text',
      description: 'matrix-asset-uri. Only matrix-asset://ntg/5001 resolves in this Storybook preview (mocked).'
    },
    imagePosition: {
      control: 'radio',
      options: ['Left', 'Right']
    },
    background: {
      control: 'radio',
      options: ['White', 'Gray']
    },
    border: {
      control: 'boolean'
    },
    title: {
      control: 'text'
    },
    body: {
      control: 'text',
      description: 'Raw HTML (FormattedText).'
    },
    primaryButton: {
      control: 'object',
      description: 'SquizLink object under \`link\`: { text, url, target? }. Button only renders once both \`text\` and \`link\` are set.'
    },
    secondaryButton: {
      control: 'object',
      description: 'Same shape as primaryButton. Blank by default -- only renders once an editor fills it in.'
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
}`,...w.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => squiz(imageLeftArgs, mockInfoBare),
  parameters: {
    docs: {
      description: {
        story: 'imagePosition is "Left" -- image and text swap sides.'
      },
      source: {
        code: imageLeftHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...D.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => squiz(grayBackgroundArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'background is "Gray".'
      },
      source: {
        code: grayBackgroundHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...A.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => squiz(noBorderArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'border is false -- no border around the card.'
      },
      source: {
        code: noBorderHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...N.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => squiz(primaryOnlyArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'secondaryButton is left blank (the default) -- only the primary button renders.'
      },
      source: {
        code: primaryOnlyHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...I.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => squiz(unresolvableArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'image doesn\\'t resolve and both buttons are blank -- no image, no buttons, but title/body text still render.'
      },
      source: {
        code: unresolvableHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...z.parameters?.docs?.source}}}})))()}await V();export{w as Default,A as GrayBackground,D as ImageLeft,N as NoBorder,I as PrimaryButtonOnly,z as Unresolvable,B as __namedExportsOrder,x as default};