import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,l as n}from"./directive-helpers-CI_F2HJq.js";import{n as r,t as i}from"./squizStoryRenderer-B_0Y5mCz.js";import{n as a,t as o}from"./squizInfo.mock-BSkXIREW.js";import{t as s}from"./createAssetResolver-BS5Fr-mc.js";var c;function l(){return(l=e((()=>{c={async main({title:e=`On this page`,advanced:{hn:t=`h2`,area:n=`.content-area`}},r){let{ctx:{assetId:i},fns:a,editor:o,env:{MATRIX_API_IDENTIFIER:c}={}}=r;if(!c)return`<span data-anchor-nav>${o?``:`<!--`}
                <code>MATRIX_API_IDENTIFIER</code> must be set in the DXP Components Set.
            ${o?``:`-->`}</div>`;let l=s(c,r),u=`anchor_nav`;return`${(await l(i))?.data?.metadata?.sidebar_items?.includes(u)?`<span data-anchor-nav='${JSON.stringify({title:e,hn:t,area:n})}'></span>`:`<!-- ${u}: disabled -->`}`}}})))()}var u,d,f;function p(){return(p=e((()=>{u=`On this page`,d={hn:`h2`,area:`.content-area`},f={title:u,advanced:d}})))()}function m(e=[`anchor_nav`]){return a({ctx:{assetId:`5001`},env:{MATRIX_API_IDENTIFIER:`mock`},mock:{resolveUri:()=>({ok:!0,data:{metadata:{sidebar_items:e}}})}})}function h(e,t){return requestAnimationFrame(()=>{window.__ntgds__?.run?.(`anchor-nav`)}),n`
    <article class="content-area">
      ${g(e,t)}
      <p>This preview simulates a content page with multiple section headings.</p>
      <h2>Getting started</h2>
      <p>Introductory guidance for the first section.</p>
      <h2>What you need</h2>
      <p>Checklist content for the second section.</p>
      <h2>Next steps</h2>
      <p>Follow-up content for the final section.</p>
    </article>
  `}var g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),i(),o(),l(),p(),g=r(c.main),_={title:`dxp components/Anchor Navigation`},v=m(),y={render:e=>h(e,v),args:f,argTypes:{title:{control:`text`},hn:{control:`text`},area:{control:`text`}},parameters:{docs:{description:{story:"A page opted into `anchor_nav` renders an in-page navigation list from the h2 headings inside `.content-area`."}}}},b=m([`sidebar_nav`]),x={render:()=>h(f,b),parameters:{docs:{description:{story:"When `sidebar_items` does not include `anchor_nav`, the component emits nothing and the page content renders without the in-page navigation block."}}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => renderStory(args, defaultInfo),
  args: defaultArgs,
  argTypes: {
    title: {
      control: 'text'
    },
    hn: {
      control: 'text'
    },
    area: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'A page opted into \`anchor_nav\` renders an in-page navigation list from the h2 headings inside \`.content-area\`.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => renderStory(defaultArgs, disabledInfo),
  parameters: {
    docs: {
      description: {
        story: 'When \`sidebar_items\` does not include \`anchor_nav\`, the component emits nothing and the page content renders without the in-page navigation block.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}},S=[`Default`,`NotOptedIn`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => renderStory(args, defaultInfo),
  args: defaultArgs,
  argTypes: {
    title: {
      control: 'text'
    },
    hn: {
      control: 'text'
    },
    area: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'A page opted into \`anchor_nav\` renders an in-page navigation list from the h2 headings inside \`.content-area\`.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => renderStory(defaultArgs, disabledInfo),
  parameters: {
    docs: {
      description: {
        story: 'When \`sidebar_items\` does not include \`anchor_nav\`, the component emits nothing and the page content renders without the in-page navigation block.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Default,x as NotOptedIn,S as __namedExportsOrder,_ as default};