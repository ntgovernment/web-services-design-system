import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./component.helper-BpGNd_RF.js";import{n,t as r}from"./squizStoryRenderer-B_0Y5mCz.js";import{t as i}from"./xss-V8YS8A9W.js";import{n as a,t as o}from"./squizInfo.mock-BSkXIREW.js";function s(e,t){let n=e?.[t];return Array.isArray(n)&&n[0]||``}function c(e){if(!e)return null;let t=e.metadata||{};return{title:e.name||``,description:s(t,`page-description`),href:e.url||``}}function l(e,t){if(!e)return null;let n=e.name||``,r=e.url||``;if(!n)return null;if(t===`document`){let t=e.file_type||``,i=function(e){let t=Number(e);return!Number.isFinite(t)||t<=0?``:`${Math.round(t/1024)} KB`}(e.file_size);return{kind:`document`,title:n,href:r,fileType:t,meta:[t.toUpperCase(),i].filter(Boolean).join(` | `),iconClass:function(e){let t=String(e??``).toLowerCase();return y[t]||b}(t)}}return t===`topics`?{kind:`child`,title:n,href:r,description:s(e.metadata,`page-description`)}:{kind:`link`,title:n,href:r}}async function u(e,t){if(!e)return null;try{let n=await t?.resolveUri?.(e);return n&&`data`in n?n.data:n??null}catch{return null}}async function d(e,t){return c(await u(e,t))}async function f(e,t,n){return(await Promise.all((Array.isArray(e)?e:[]).map(async e=>l(await u(e,t),n)))).filter(Boolean)}async function p(e,t,n){let r=await m(t,n);return[...new Set([...Array.isArray(e)?e:[],...r])]}async function m(e,t){let{domain:n,id:r}=function(e){let t=/^matrix-asset:\/\/([a-zA-Z0-9.-]+)\/(\d+)(?::.+)?$/.exec(String(e??``));return{domain:t?.[1]??null,id:t?.[2]??null}}(e);if(!n||!r||!t)return[];let i=`${t}?${x}=${encodeURIComponent(r)}`,a;try{let e=await fetch(i);if(!e.ok)return[];a=await e.json()}catch{return[]}return Array.isArray(a)?a.map(e=>e?.id).filter(Boolean).map(e=>`matrix-asset://${n}/${e}`):[]}function h(e,t){if(!e)return``;let n=t.showDescription&&e.description?`<p class="topic-listing__description">${i(e.description)}</p>`:``,r=t.showActionLink&&e.href?`<a href="${i(e.href)}" class="button button-secondary topic-listing__button">Find out more</a>`:``;return`
      <div class="topic-listing__topic">
        <h2 class="topic-listing__title">${i(e.title)}</h2>
        ${n}
        ${r}
      </div>`}function g(e){return`
        <li class="topic-listing__item topic-listing__item--link">
          <span class="topic-listing__bullet" aria-hidden="true"></span>
          <a href="${i(e.href)}" class="topic-listing__link">${i(e.title)}</a>
        </li>`}function _(e,t){let n=t.showItemDescription&&e.description?`<p class="topic-listing__child-description">${i(e.description)}</p>`:``;return`
        <li class="topic-listing__item topic-listing__item--child">
          <a href="${i(e.href)}" class="topic-listing__child-title">${i(e.title)}</a>
          ${n}
        </li>`}function v(e){return`
        <li class="topic-listing__item topic-listing__item--document">
          <i class="fa-thin ${e.iconClass} topic-listing__doc-icon" aria-hidden="true"></i>
          <div class="topic-listing__doc-body">
            <a href="${i(e.href)}" class="topic-listing__doc-title">${i(e.title)}</a>
            ${e.meta?`<span class="topic-listing__doc-meta">${i(e.meta)}</span>`:``}
          </div>
        </li>`}var y,b,x,S,C;function w(){return(w=e((()=>{y={pdf:`fa-file-pdf`,doc:`fa-file-word`,docx:`fa-file-word`,ppt:`fa-file-powerpoint`,pptx:`fa-file-powerpoint`,xls:`fa-file-excel`,xlsx:`fa-file-excel`},b=`fa-file`,x=`rootId`,S={document:v,child:_,link:g},C={async main(e,n){let{listMode:r=`Links`,topicSource:i=``,topicName:a=``,linkSources:o=[],parentAsset:s=``,visibilityOptions:c={}}=e||{},{showDescription:l=!0,showActionLink:u=!0,showItemDescription:m=!0}=c,g={showDescription:l,showActionLink:u,showItemDescription:m},_=n?.fns,v=[`topics`,`links`,`document`].includes(String(r).toLowerCase())?String(r).toLowerCase():`links`,y=await p(o,s,n?.env?.CONTENT_API_URL),[b,x]=await Promise.all([d(i,_),f(y,_,v)]),C=function(e,t){let n=String(t??``).trim()||e?.title||``;return n?{title:n,description:e?.description||``,href:e?.href||``}:null}(b,a);return!C&&x.length===0?``:`
<div ${t(`topic-listing`,e)}>
  <div class="topic-listing__container">
    <div class="topic-listing__content">${h(C,g)}${function(e,t){return!e||e.length===0?``:`

      <ul class="topic-listing__items">${e.map(e=>S[e.kind](e,t)).join(`
`)}
      </ul>`}(x,g)}
    </div>
  </div>
</div>
`}}})))()}function T({id:e,name:t,description:n}){return{id:String(e),type:`pageStandard`,name:t,url:`https://example.com/pages/${e}`,metadata:n?{"page-description":[n]}:{},child_count:0}}function E({id:e,name:t,fileType:n,fileSize:r}){return{id:String(e),type:`file`,name:t,url:`https://example.com/assets/${e}.${n}`,file_type:n,file_size:r}}function D(e){return O[e]??null}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((async()=>{r(),o(),w(),O={"matrix-asset://ntg/5001":T({id:5001,name:`Topic title`,description:`A short description about the topic and what the user expect to find here.`}),"matrix-asset://ntg/5101":T({id:5101,name:`Link sample text`}),"matrix-asset://ntg/5102":T({id:5102,name:`Link sample text`}),"matrix-asset://ntg/5201":E({id:5201,name:`This is the document title`,fileType:`pdf`,fileSize:186368}),"matrix-asset://ntg/5202":E({id:5202,name:`This is the document title`,fileType:`docx`,fileSize:186368}),"matrix-asset://ntg/5203":E({id:5203,name:`This is the document title`,fileType:`pptx`,fileSize:186368}),"matrix-asset://ntg/5204":E({id:5204,name:`This is the document title`,fileType:`xlsx`,fileSize:186368}),"matrix-asset://ntg/5301":T({id:5301,name:`Child care subsidies`,description:`Find eligibility criteria, payment schedules, and how to apply.`}),"matrix-asset://ntg/5302":T({id:5302,name:`Support for carers`,description:`Access respite programs, allowances, and local support groups.`}),"matrix-asset://ntg/5303":T({id:5303,name:`Community grants`,description:`Explore funding rounds for local projects and community initiatives.`}),"matrix-asset://ntg/5304":T({id:5304,name:`Parenting resources`,description:`Guidance for early years, school readiness, and family wellbeing.`})},k=n(C.main),A=a({mock:{resolveUri:D}}),j={title:`dxp components/Topic Listing`,parameters:{layout:`padded`}},M={listMode:`Topics`,topicSource:`matrix-asset://ntg/5001`,linkSources:[`matrix-asset://ntg/5301`,`matrix-asset://ntg/5302`,`matrix-asset://ntg/5303`,`matrix-asset://ntg/5304`]},N=await k.markup(M,A),P={render:e=>k(e,A),args:M,argTypes:{listMode:{control:`select`,options:[`Topics`,`Links`,`Document`]},topicSource:{control:`text`,description:`Optional matrix-asset-uri for the main topic page. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/5001 (topic), matrix-asset://ntg/5101, matrix-asset://ntg/5102 (plain-link pages), matrix-asset://ntg/5201-5204 (documents), matrix-asset://ntg/5301-5304 (child-topic pages, each with its own description).`},topicName:{control:`text`,description:`Overrides the heading. Blank falls back to the resolved topicSource asset's name.`},linkSources:{control:`object`},parentAsset:{control:`text`,description:`Optional matrix-asset-uri for a folder/parent asset whose children are unioned into linkSources.`},visibilityOptions:{control:`object`}},parameters:{docs:{description:{story:'`listMode: "Topics"` renders every `linkSources` item as title + description (from metadata.page-description), no bullet -- distinct from the plain bulleted links in the Links story.'},source:{code:N,language:`html`,type:`code`}}}},F={listMode:`Links`,topicSource:`matrix-asset://ntg/5001`,linkSources:[`matrix-asset://ntg/5101`,`matrix-asset://ntg/5102`,`matrix-asset://ntg/5101`,`matrix-asset://ntg/5102`,`matrix-asset://ntg/5101`,`matrix-asset://ntg/5102`,`matrix-asset://ntg/5101`,`matrix-asset://ntg/5102`,`matrix-asset://ntg/5101`,`matrix-asset://ntg/5102`]},I=await k.markup(F,A),L={render:()=>k(F,A),parameters:{docs:{description:{story:'`listMode: "Links"` (the default) renders every `linkSources` item as a plain bulleted link, in a two-column grid at the `md` breakpoint and up, one column on mobile.'},source:{code:I,language:`html`,type:`code`}}}},R={listMode:`Document`,topicSource:`matrix-asset://ntg/5001`,linkSources:[`matrix-asset://ntg/5201`,`matrix-asset://ntg/5202`,`matrix-asset://ntg/5203`,`matrix-asset://ntg/5204`,`matrix-asset://ntg/5201`,`matrix-asset://ntg/5202`,`matrix-asset://ntg/5203`,`matrix-asset://ntg/5204`,`matrix-asset://ntg/5201`,`matrix-asset://ntg/5202`]},z=await k.markup(R,A),B={render:()=>k(R,A),parameters:{docs:{description:{story:'`listMode: "Document"` renders every `linkSources` item as a document item (file-type icon, bold title, format + size), in a two-column grid at the `md` breakpoint and up, one column on mobile.'},source:{code:z,language:`html`,type:`code`}}}},V={listMode:`Links`,linkSources:[`matrix-asset://ntg/5101`,`matrix-asset://ntg/5102`]},H=await k.markup(V,A),U={render:()=>k(V,A),parameters:{docs:{description:{story:"No `topicSource` and no `topicName` -- the topic block is omitted entirely, and the items list spans the full width instead of sitting in the narrow left column."},source:{code:H,language:`html`,type:`code`}}}},W={listMode:`Links`,topicSource:`matrix-asset://ntg/5001`,topicName:`A Custom Heading, Not the Page Name`,linkSources:[`matrix-asset://ntg/5101`,`matrix-asset://ntg/5102`]},G=await k.markup(W,A),K={render:()=>k(W,A),parameters:{docs:{description:{story:'`topicName` overrides the heading text even though `topicSource` (matrix-asset://ntg/5001, named "Topic title") also resolves -- description and button still come from the resolved asset, only the title text changes.'},source:{code:G,language:`html`,type:`code`}}}},q={listMode:`Topics`,topicSource:`matrix-asset://ntg/5001`,linkSources:[`matrix-asset://ntg/5301`,`matrix-asset://ntg/5302`],visibilityOptions:{showDescription:!1,showActionLink:!1,showItemDescription:!1}},J=await k.markup(q,A),Y={render:()=>k(q,A),parameters:{docs:{description:{story:"`visibilityOptions.showDescription`/`showActionLink`/`showItemDescription` all set to `false` -- the topic renders as a bare heading, and each Topics-mode item renders as title only, no description."},source:{code:J,language:`html`,type:`code`}}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: topicsArgs,
  argTypes: {
    listMode: {
      control: 'select',
      options: ['Topics', 'Links', 'Document']
    },
    topicSource: {
      control: 'text',
      description: 'Optional matrix-asset-uri for the main topic page. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/5001 (topic), matrix-asset://ntg/5101, matrix-asset://ntg/5102 (plain-link pages), matrix-asset://ntg/5201-5204 (documents), matrix-asset://ntg/5301-5304 (child-topic pages, each with its own description).'
    },
    topicName: {
      control: 'text',
      description: 'Overrides the heading. Blank falls back to the resolved topicSource asset\\'s name.'
    },
    linkSources: {
      control: 'object'
    },
    parentAsset: {
      control: 'text',
      description: 'Optional matrix-asset-uri for a folder/parent asset whose children are unioned into linkSources.'
    },
    visibilityOptions: {
      control: 'object'
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`listMode: "Topics"\` renders every \`linkSources\` item as title + description (from metadata.page-description), no bullet -- distinct from the plain bulleted links in the Links story.'
      },
      source: {
        code: topicsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...P.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => squiz(linksArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`listMode: "Links"\` (the default) renders every \`linkSources\` item as a plain bulleted link, in a two-column grid at the \`md\` breakpoint and up, one column on mobile.'
      },
      source: {
        code: linksHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => squiz(documentsArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`listMode: "Document"\` renders every \`linkSources\` item as a document item (file-type icon, bold title, format + size), in a two-column grid at the \`md\` breakpoint and up, one column on mobile.'
      },
      source: {
        code: documentsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz(noTopicArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'No \`topicSource\` and no \`topicName\` -- the topic block is omitted entirely, and the items list spans the full width instead of sitting in the narrow left column.'
      },
      source: {
        code: noTopicHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => squiz(customTopicNameArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`topicName\` overrides the heading text even though \`topicSource\` (matrix-asset://ntg/5001, named "Topic title") also resolves -- description and button still come from the resolved asset, only the title text changes.'
      },
      source: {
        code: customTopicNameHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...K.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(hiddenElementsArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`visibilityOptions.showDescription\`/\`showActionLink\`/\`showItemDescription\` all set to \`false\` -- the topic renders as a bare heading, and each Topics-mode item renders as title only, no description.'
      },
      source: {
        code: hiddenElementsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Y.parameters?.docs?.source}}},X=[`Topics`,`Links`,`Documents`,`NoTopic`,`CustomTopicName`,`HiddenElements`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: args => squiz(args, mockInfo),
  args: topicsArgs,
  argTypes: {
    listMode: {
      control: 'select',
      options: ['Topics', 'Links', 'Document']
    },
    topicSource: {
      control: 'text',
      description: 'Optional matrix-asset-uri for the main topic page. Only these demo URIs resolve to anything in this Storybook preview (mocked): matrix-asset://ntg/5001 (topic), matrix-asset://ntg/5101, matrix-asset://ntg/5102 (plain-link pages), matrix-asset://ntg/5201-5204 (documents), matrix-asset://ntg/5301-5304 (child-topic pages, each with its own description).'
    },
    topicName: {
      control: 'text',
      description: 'Overrides the heading. Blank falls back to the resolved topicSource asset\\'s name.'
    },
    linkSources: {
      control: 'object'
    },
    parentAsset: {
      control: 'text',
      description: 'Optional matrix-asset-uri for a folder/parent asset whose children are unioned into linkSources.'
    },
    visibilityOptions: {
      control: 'object'
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`listMode: "Topics"\` renders every \`linkSources\` item as title + description (from metadata.page-description), no bullet -- distinct from the plain bulleted links in the Links story.'
      },
      source: {
        code: topicsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...P.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => squiz(linksArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`listMode: "Links"\` (the default) renders every \`linkSources\` item as a plain bulleted link, in a two-column grid at the \`md\` breakpoint and up, one column on mobile.'
      },
      source: {
        code: linksHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => squiz(documentsArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`listMode: "Document"\` renders every \`linkSources\` item as a document item (file-type icon, bold title, format + size), in a two-column grid at the \`md\` breakpoint and up, one column on mobile.'
      },
      source: {
        code: documentsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => squiz(noTopicArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: 'No \`topicSource\` and no \`topicName\` -- the topic block is omitted entirely, and the items list spans the full width instead of sitting in the narrow left column.'
      },
      source: {
        code: noTopicHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => squiz(customTopicNameArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`topicName\` overrides the heading text even though \`topicSource\` (matrix-asset://ntg/5001, named "Topic title") also resolves -- description and button still come from the resolved asset, only the title text changes.'
      },
      source: {
        code: customTopicNameHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...K.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => squiz(hiddenElementsArgs, mockInfo),
  parameters: {
    docs: {
      description: {
        story: '\`visibilityOptions.showDescription\`/\`showActionLink\`/\`showItemDescription\` all set to \`false\` -- the topic renders as a bare heading, and each Topics-mode item renders as title only, no description.'
      },
      source: {
        code: hiddenElementsHtml,
        language: 'html',
        type: 'code'
      }
    }
  }
}`,...Y.parameters?.docs?.source}}}})))()}await Z();export{K as CustomTopicName,B as Documents,Y as HiddenElements,L as Links,U as NoTopic,P as Topics,X as __namedExportsOrder,j as default};